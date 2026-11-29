import './env.mjs';
import http from 'node:http';
import { readFileSync, writeFileSync, mkdirSync, existsSync, createReadStream } from 'node:fs';
import { extname, join, resolve, normalize, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomBytes, createHash, scryptSync, timingSafeEqual } from 'node:crypto';
import { db, id, now, audit, notify, hashPassword } from './db.mjs';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const PUBLIC = join(ROOT, 'public');
const HOST = process.env.HOST || '127.0.0.1';
const PORT = Number(process.env.PORT || 4170);
const TTL = Math.max(900, Number(process.env.SESSION_TTL_SECONDS || 28800));
const COOKIE_SECURE = String(process.env.COOKIE_SECURE || 'false').toLowerCase() === 'true';
const INVESTMENT_ENABLED = String(process.env.ENABLE_INVESTMENT_WORKFLOW || 'false').toLowerCase() === 'true';
const COOKIE_NAME = 'masjidcom_session';
const loginAttempts = new Map();

const ROLE_LABELS = {
  admin: 'Administration', local_cell: 'Cellule locale', central_commission: 'Commission centrale',
  social_committee: 'Comité social', expert: 'Expert', project_owner: 'Porteur de projet',
  donor: 'Donateur', investor: 'Investisseur', auditor: 'Auditeur'
};
const ALLOWED_ROLES = Object.keys(ROLE_LABELS);
const mime = { '.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.ico':'image/x-icon','.json':'application/json; charset=utf-8' };

function sha(value) { return createHash('sha256').update(value).digest('hex'); }
function safeEqual(a, b) {
  const aa = Buffer.from(String(a || '')); const bb = Buffer.from(String(b || ''));
  return aa.length === bb.length && timingSafeEqual(aa, bb);
}
function verifyPassword(password, stored) {
  try {
    const [salt, expected] = String(stored).split(':');
    const actual = scryptSync(password, salt, 64).toString('hex');
    return safeEqual(actual, expected);
  } catch { return false; }
}
function cookieValue(req, name) {
  const cookies = String(req.headers.cookie || '').split(';');
  for (const item of cookies) {
    const index = item.indexOf('=');
    if (index < 0) continue;
    if (item.slice(0, index).trim() === name) return decodeURIComponent(item.slice(index + 1).trim());
  }
  return '';
}
function setCookie(res, token, maxAge) {
  const flags = [`${COOKIE_NAME}=${encodeURIComponent(token)}`, 'Path=/', 'HttpOnly', 'SameSite=Strict', `Max-Age=${maxAge}`];
  if (COOKIE_SECURE) flags.push('Secure');
  res.setHeader('Set-Cookie', flags.join('; '));
}
function clearCookie(res) {
  const flags = [`${COOKIE_NAME}=`, 'Path=/', 'HttpOnly', 'SameSite=Strict', 'Max-Age=0'];
  if (COOKIE_SECURE) flags.push('Secure');
  res.setHeader('Set-Cookie', flags.join('; '));
}
function send(res, status, payload, headers = {}) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options':'nosniff', ...headers });
  res.end(JSON.stringify(payload));
}
function fail(res, status, code, message) { send(res, status, { error: { code, message } }); }
async function readBody(req, maxBytes = 1024 * 1024) {
  let data = ''; let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > maxBytes) throw Object.assign(new Error(`Le corps de la requête dépasse la limite autorisée (${Math.round(maxBytes/1024/1024)} Mo).`), { status: 413, code: 'BODY_TOO_LARGE' });
    data += chunk;
  }
  if (!data) return {};
  try { return JSON.parse(data); } catch { throw Object.assign(new Error('Le format JSON est invalide.'), { status: 400, code: 'INVALID_JSON' }); }
}
function clean(value, max = 4000) { return String(value ?? '').trim().slice(0, max); }
function positiveAmount(value, allowZero = false) {
  const n = Number(value);
  if (!Number.isFinite(n) || (allowZero ? n < 0 : n <= 0) || n > 1_000_000_000_000) return null;
  return n;
}
function userView(row) {
  return row ? { id: row.id, name: row.name, email: row.email, role: row.role, role_label: ROLE_LABELS[row.role], organization_id: row.organization_id || null } : null;
}
function getSession(req) {
  const token = cookieValue(req, COOKIE_NAME);
  if (!token) return null;
  const session = db.prepare(`SELECT s.token_hash,s.csrf_token,s.expires_at,u.id,u.name,u.email,u.role,u.organization_id,u.active
    FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=?`).get(sha(token));
  if (!session || session.expires_at < Date.now() || !session.active) {
    db.prepare('DELETE FROM sessions WHERE token_hash=?').run(sha(token));
    return null;
  }
  return { tokenHash: session.token_hash, csrf: session.csrf_token, user: userView(session) };
}
function role(user, roles) { return roles.includes(user.role); }
function needRole(res, user, roles) {
  if (!role(user, roles)) { fail(res, 403, 'FORBIDDEN', 'Vous ne disposez pas des droits nécessaires pour cette opération.'); return false; }
  return true;
}
function required(value, label, max = 4000) {
  const result = clean(value, max);
  if (!result) throw Object.assign(new Error(`Le champ « ${label} » est obligatoire.`), { status: 400, code: 'VALIDATION_ERROR' });
  return result;
}
function caseView(row, viewerRole) {
  const base = {
    id: row.id, reference: row.reference, category: row.category, territory: row.territory,
    summary: row.summary, requested_support: row.requested_support, status: row.status,
    recommendation: row.recommendation, central_decision: row.central_decision,
    decision_amount: row.decision_amount, created_at: row.created_at
  };
  if (viewerRole === 'social_committee' || viewerRole === 'local_cell') {
    base.private_name = row.private_name; base.private_phone = row.private_phone;
    base.private_address = row.private_address; base.vulnerability = row.vulnerability;
  }
  return base;
}
function getProject(idValue) { return db.prepare(`SELECT p.*,u.name AS owner_name,o.name AS organization_name FROM projects p
 LEFT JOIN users u ON u.id=p.owner_id LEFT JOIN organizations o ON o.id=p.organization_id WHERE p.id=?`).get(idValue); }
function isProjectVisible(p, user) {
  if (['admin','central_commission','auditor','social_committee'].includes(user.role)) return true;
  if (user.role === 'local_cell') {
    const org = user.organization_id ? db.prepare('SELECT territory FROM organizations WHERE id=?').get(user.organization_id) : null;
    return Boolean(org && org.territory && p.territory === org.territory);
  }
  if (user.role === 'expert') return Boolean(db.prepare('SELECT 1 FROM expert_assignments WHERE expert_user_id=? AND project_id=?').get(user.id,p.id));
  if (user.role === 'project_owner') return p.owner_id === user.id;
  return p.status === 'published';
}

async function api(req, res, url) {
  const path = url.pathname;
  const method = req.method || 'GET';
  const body = ['POST','PUT','PATCH','DELETE'].includes(method) ? await readBody(req, path === '/api/documents' ? 8 * 1024 * 1024 : 1024 * 1024) : {};
  if (method === 'GET' && path === '/api/healthz') return send(res, 200, { status:'ok', service:'masjidcom', version:'1.0.0' });

  if (method === 'POST' && path === '/api/auth/login') {
    const ip = req.socket.remoteAddress || 'unknown';
    const attempts = loginAttempts.get(ip) || { count:0, since:Date.now() };
    if (Date.now() - attempts.since > 10 * 60 * 1000) { attempts.count = 0; attempts.since = Date.now(); }
    if (attempts.count >= 12) return fail(res, 429, 'RATE_LIMITED', 'Trop de tentatives. Réessayez dans quelques minutes.');
    const email = clean(body.email, 254).toLowerCase();
    const password = String(body.password || '');
    const row = db.prepare('SELECT * FROM users WHERE email=? AND active=1').get(email);
    if (!row || !verifyPassword(password, row.password_hash)) {
      attempts.count += 1; loginAttempts.set(ip, attempts);
      return fail(res, 401, 'INVALID_CREDENTIALS', 'Adresse e-mail ou mot de passe incorrect.');
    }
    loginAttempts.delete(ip);
    const token = randomBytes(32).toString('base64url');
    const csrf = randomBytes(24).toString('base64url');
    db.prepare('INSERT INTO sessions(token_hash,user_id,csrf_token,expires_at,created_at) VALUES(?,?,?,?,?)')
      .run(sha(token), row.id, csrf, Date.now() + TTL * 1000, now());
    setCookie(res, token, TTL);
    audit(row.id, 'login', 'session', '', 'Connexion réussie.');
    return send(res, 200, { user:userView(row), csrf_token:csrf });
  }

  const session = getSession(req);
  if (method === 'GET' && path === '/api/session') {
    if (!session) return send(res, 200, { authenticated:false });
    return send(res, 200, { authenticated:true, user:session.user, csrf_token:session.csrf, investment_workflow_enabled:INVESTMENT_ENABLED });
  }
  if (method === 'POST' && path === '/api/auth/logout') {
    if (session) { db.prepare('DELETE FROM sessions WHERE token_hash=?').run(session.tokenHash); audit(session.user.id,'logout','session'); }
    clearCookie(res);
    return send(res, 200, { ok:true });
  }
  if (!session) return fail(res, 401, 'AUTH_REQUIRED', 'Connectez-vous pour accéder à cette fonction.');
  if (['POST','PUT','PATCH','DELETE'].includes(method) && !safeEqual(req.headers['x-csrf-token'], session.csrf)) {
    return fail(res, 403, 'CSRF_REJECTED', 'Jeton de sécurité manquant ou invalide. Actualisez la session.');
  }
  const user = session.user;

  if (method === 'GET' && path === '/api/dashboard') {
    const counts = {
      projects: db.prepare("SELECT COUNT(*) n FROM projects WHERE status NOT IN ('rejected','archived')").get().n,
      projects_followed: db.prepare('SELECT COUNT(*) n FROM projects WHERE owner_id=?').get(user.id).n,
      clusters: db.prepare("SELECT COUNT(*) n FROM clusters WHERE status='active'").get().n,
      social_cases: ['local_cell','social_committee','central_commission','admin'].includes(user.role)
        ? (user.role === 'local_cell' ? db.prepare('SELECT COUNT(*) n FROM social_cases WHERE local_cell_user_id=?').get(user.id).n : db.prepare('SELECT COUNT(*) n FROM social_cases').get().n) : null,
      experts: db.prepare("SELECT COUNT(*) n FROM expert_profiles WHERE status='active'").get().n,
      active_campaigns: db.prepare("SELECT COUNT(*) n FROM campaigns WHERE status='published'").get().n,
      pending_decisions: db.prepare("SELECT COUNT(*) n FROM committee_decisions WHERE status='pending_second_approval'").get().n
    };
    const recentProjects = db.prepare(`SELECT id,title,category,territory,status,budget,created_at FROM projects ORDER BY created_at DESC LIMIT 6`).all().filter(p => isProjectVisible(p,user));
    const campaigns = db.prepare(`SELECT c.id,c.title,c.type,c.target_amount,c.status,p.title project_title FROM campaigns c JOIN projects p ON p.id=c.project_id WHERE c.status='published' ORDER BY c.created_at DESC LIMIT 5`).all();
    return send(res,200,{ counts, recent_projects:recentProjects, campaigns, role_label:ROLE_LABELS[user.role] });
  }

  if (method === 'GET' && path === '/api/projects') {
    const rows = db.prepare(`SELECT p.*,u.name owner_name FROM projects p JOIN users u ON u.id=p.owner_id ORDER BY p.created_at DESC`).all().filter(p=>isProjectVisible(p,user));
    return send(res,200,{ items:rows });
  }
  if (method === 'POST' && path === '/api/projects') {
    if (!needRole(res,user,['admin','project_owner','local_cell','central_commission'])) return;
    const title=required(body.title,'titre',180), category=required(body.category,'catégorie',80), description=required(body.description,'description');
    const territory=clean(body.territory,120);
    if(user.role==='local_cell'){
      const org=user.organization_id?db.prepare('SELECT territory FROM organizations WHERE id=?').get(user.organization_id):null;
      if(!org||org.territory!==territory)return fail(res,403,'TERRITORY_SCOPE','Votre cellule ne peut créer un projet qu’au sein de son territoire habilité.');
    }
    const budget=positiveAmount(body.budget ?? 0,true); if (budget===null) return fail(res,400,'VALIDATION_ERROR','Le budget doit être un nombre positif ou nul.');
    const projectId=id('prj'), stamp=now();
    db.prepare(`INSERT INTO projects(id,title,category,description,territory,owner_id,organization_id,budget,status,created_at,updated_at)
      VALUES(?,?,?,?,?,?,?,?,?,?,?)`).run(projectId,title,category,description,territory,user.id,user.organization_id,budget,'draft',stamp,stamp);
    audit(user.id,'create','project',projectId,title);
    return send(res,201,{ item:getProject(projectId) });
  }
  let match = path.match(/^\/api\/projects\/([^/]+)$/);
  if (match && method === 'PATCH') {
    const p=getProject(match[1]); if (!p) return fail(res,404,'NOT_FOUND','Projet introuvable.');
    if (!(user.role==='admin'||user.role==='central_commission'||(user.role==='project_owner'&&p.owner_id===user.id))) return fail(res,403,'FORBIDDEN','Modification non autorisée.');
    if((user.role==='project_owner'&&!['draft','under_review'].includes(p.status))||(['admin','central_commission'].includes(user.role)&&['approved','published','rejected','archived','completed'].includes(p.status)))
      return fail(res,403,'WORKFLOW_LOCKED','Ce projet ne peut plus être modifié à cette étape du workflow.');
    let status=p.status;
    if (body.status!==undefined) {
      if (user.role!=='project_owner' || body.status!=='submitted' || p.status!=='draft')
        return fail(res,403,'WORKFLOW_BYPASS','Le statut d’un projet ne peut être modifié que par les étapes du workflow.');
      status='submitted';
    }
    const title=body.title ? clean(body.title,180) : p.title;
    const description=body.description ? clean(body.description,4000) : p.description;
    const budget=body.budget===undefined?p.budget:positiveAmount(body.budget,true);
    if (budget===null) return fail(res,400,'VALIDATION_ERROR','Budget invalide.');
    db.prepare('UPDATE projects SET title=?,description=?,budget=?,status=?,updated_at=? WHERE id=?').run(title,description,budget,status,now(),p.id);
    audit(user.id,'update','project',p.id,`Statut=${status}`);
    if (status==='submitted') notify('usr_commission','Nouveau projet soumis',`${title} attend une évaluation centrale.`);
    return send(res,200,{item:getProject(p.id)});
  }
  match = path.match(/^\/api\/projects\/([^/]+)\/review$/);
  if (match && method === 'POST') {
    const p=getProject(match[1]); if (!p || !isProjectVisible(p,user)) return fail(res,404,'NOT_FOUND','Projet introuvable.');
    if (user.role==='local_cell') {
      if(!['draft','submitted','under_review'].includes(p.status))return fail(res,409,'WORKFLOW_INVALID','Ce projet n’est plus dans une étape de vérification locale.');
      const recommendation=required(body.recommendation,'recommandation',2000);
      db.prepare("UPDATE projects SET status='local_reviewed',updated_at=? WHERE id=?").run(now(),p.id);
      audit(user.id,'local_recommendation','project',p.id,recommendation);
      notify('usr_commission','Recommandation locale reçue',`Le projet « ${p.title} » a reçu une recommandation locale.`);
      return send(res,200,{ok:true,status:'local_reviewed'});
    }
    if (!needRole(res,user,['central_commission'])) return;
    if(!['submitted','under_review','local_reviewed','recommended'].includes(p.status))return fail(res,409,'WORKFLOW_INVALID','Ce projet n’est pas prêt pour une décision centrale.');
    const decision=required(body.decision,'décision',40);
    if (!['approved','rejected','request_changes','published'].includes(decision)) return fail(res,400,'VALIDATION_ERROR','Décision centrale invalide.');
    const rationale=required(body.rationale,'motif',2000);
    const amount=positiveAmount(body.amount ?? p.budget,true); if(amount===null) return fail(res,400,'VALIDATION_ERROR','Montant invalide.');
    const decisionId=id('dec');
    db.prepare("UPDATE projects SET status='pending_second_approval',updated_at=? WHERE id=?").run(now(),p.id);
    db.prepare('INSERT INTO committee_decisions(id,entity_type,entity_id,decision,amount,rationale,decided_by,status,created_at) VALUES(?,?,?,?,?,?,?,?,?)')
      .run(decisionId, 'project', p.id, decision, amount, rationale, user.id, 'pending_second_approval', now());
    audit(user.id,'central_decision_submitted','project',p.id,`${decision}; ${amount}; en attente de seconde approbation`);
    for(const member of db.prepare("SELECT id FROM users WHERE role='central_commission' AND id<>?").all(user.id))notify(member.id,'Seconde approbation requise',`Une décision concernant le projet « ${p.title} » attend une seconde approbation.`);
    return send(res,202,{ok:true,status:'pending_second_approval',decision_id:decisionId});
  }
  match=path.match(/^\/api\/projects\/([^/]+)\/milestones$/);
  if (match && method==='GET') {
    const p=getProject(match[1]); if(!p||!isProjectVisible(p,user))return fail(res,404,'NOT_FOUND','Projet introuvable.');
    return send(res,200,{items:db.prepare('SELECT * FROM milestones WHERE project_id=? ORDER BY due_date').all(p.id)});
  }
  if(match && method==='POST') {
    const p=getProject(match[1]);if(!p||!isProjectVisible(p,user))return fail(res,404,'NOT_FOUND','Projet introuvable.');
    if(!(user.role==='central_commission'||(user.role==='expert'&&isProjectVisible(p,user))||(user.role==='project_owner'&&p.owner_id===user.id)))return fail(res,403,'FORBIDDEN','Ajout d’étape non autorisé.');
    const title=required(body.title,'intitulé',180),mid=id('mil');
    db.prepare('INSERT INTO milestones(id,project_id,title,due_date,status,notes,created_at) VALUES(?,?,?,?,?,?,?)').run(mid,p.id,title,clean(body.due_date,30),clean(body.status,30)||'planned',clean(body.notes,1200),now());
    audit(user.id,'create','milestone',mid,title);return send(res,201,{item:db.prepare('SELECT * FROM milestones WHERE id=?').get(mid)});
  }

  if (method==='GET' && path==='/api/clusters') {
    const items=db.prepare(`SELECT c.*,COUNT(cp.project_id) project_count FROM clusters c LEFT JOIN cluster_projects cp ON cp.cluster_id=c.id GROUP BY c.id ORDER BY c.created_at DESC`).all();
    return send(res,200,{items});
  }
  if (method==='POST' && path==='/api/clusters') {
    if(!needRole(res,user,['admin','central_commission','local_cell','project_owner']))return;
    const cid=id('clu'),name=required(body.name,'nom',160),theme=required(body.theme,'thématique',120);
    db.prepare('INSERT INTO clusters(id,name,theme,description,territory,created_by,created_at) VALUES(?,?,?,?,?,?,?)').run(cid,name,theme,clean(body.description,2000),clean(body.territory,120),user.id,now());
    audit(user.id,'create','cluster',cid,name);return send(res,201,{item:db.prepare('SELECT * FROM clusters WHERE id=?').get(cid)});
  }
  match=path.match(/^\/api\/clusters\/([^/]+)\/projects$/);
  if(match&&method==='POST'){
    if(!needRole(res,user,['admin','central_commission','local_cell']))return;
    const p=getProject(clean(body.project_id,100));if(!p||!isProjectVisible(p,user))return fail(res,404,'NOT_FOUND','Projet introuvable.');
    try { db.prepare('INSERT INTO cluster_projects(cluster_id,project_id,contribution_role,created_at) VALUES(?,?,?,?)').run(match[1],p.id,clean(body.contribution_role,100)||'participant',now()); }
    catch{return fail(res,400,'LINK_ERROR','Association impossible : vérifiez le cluster et le projet.');}
    audit(user.id,'add_project_to_cluster','cluster',match[1],p.id);return send(res,201,{ok:true});
  }

  if (method==='GET' && path==='/api/social-cases') {
    if(!needRole(res,user,['admin','local_cell','social_committee','central_commission']))return;
    let rows;
    if(user.role==='local_cell') rows=db.prepare('SELECT * FROM social_cases WHERE local_cell_user_id=? ORDER BY created_at DESC').all(user.id);
    else rows=db.prepare('SELECT * FROM social_cases ORDER BY created_at DESC').all();
    return send(res,200,{items:rows.map(r=>caseView(r,user.role))});
  }
  if (method==='POST' && path==='/api/social-cases') {
    if(!needRole(res,user,['local_cell','social_committee']))return;
    const sid=id('soc'),ref=`SOC-${new Date().getFullYear()}-${randomBytes(3).toString('hex').toUpperCase()}`;
    const category=required(body.category,'type de besoin',100),territory=required(body.territory,'territoire',120),summary=required(body.summary,'résumé',2000),privateName=required(body.private_name,'identité confidentielle',180),support=required(body.requested_support,'soutien demandé',1000);
    if(user.role==='local_cell'){
      const org=user.organization_id?db.prepare('SELECT territory FROM organizations WHERE id=?').get(user.organization_id):null;
      if(!org||org.territory!==territory)return fail(res,403,'TERRITORY_SCOPE','Votre cellule ne peut ouvrir un dossier que dans son territoire habilité.');
    }
    db.prepare(`INSERT INTO social_cases(id,reference,category,territory,summary,private_name,private_phone,private_address,vulnerability,requested_support,status,local_cell_user_id,created_at,updated_at)
      VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)`).run(sid,ref,category,territory,summary,privateName,clean(body.private_phone,60),clean(body.private_address,240),clean(body.vulnerability,500),support,'local_review',user.id,now(),now());
    audit(user.id,'create_confidential_case','social_case',sid,'Dossier social confidentiel créé.');
    notify('usr_social','Nouveau dossier social',`Le dossier ${ref} est disponible pour le comité social.`);
    return send(res,201,{item:{id:sid,reference:ref,status:'local_review'}});
  }
  match=path.match(/^\/api\/social-cases\/([^/]+)\/recommendation$/);
  if(match&&method==='POST'){
    if(!needRole(res,user,['local_cell','social_committee']))return;
    const row=db.prepare('SELECT * FROM social_cases WHERE id=?').get(match[1]);if(!row)return fail(res,404,'NOT_FOUND','Dossier introuvable.');
    if(!['local_review','recommended'].includes(row.status))return fail(res,409,'WORKFLOW_INVALID','Ce dossier ne peut plus être recommandé à cette étape.');
    if(user.role==='local_cell'&&row.local_cell_user_id!==user.id)return fail(res,403,'FORBIDDEN','Ce dossier ne relève pas de votre cellule.');
    const recommendation=required(body.recommendation,'recommandation',2000);
    db.prepare("UPDATE social_cases SET status='recommended',recommendation=?,updated_at=? WHERE id=?").run(recommendation,now(),row.id);
    audit(user.id,'local_recommendation','social_case',row.id,recommendation);
    notify('usr_commission','Dossier social recommandé',`Le dossier ${row.reference} attend une décision centrale.`);
    return send(res,200,{ok:true,status:'recommended'});
  }
  match=path.match(/^\/api\/social-cases\/([^/]+)\/decision$/);
  if(match&&method==='POST'){
    if(!needRole(res,user,['central_commission']))return;
    const row=db.prepare('SELECT * FROM social_cases WHERE id=?').get(match[1]);if(!row)return fail(res,404,'NOT_FOUND','Dossier introuvable.');
    if(row.status!=='recommended')return fail(res,409,'WORKFLOW_INVALID','Le dossier doit être recommandé par le comité ou la cellule habilitée avant la décision centrale.');
    const decision=required(body.decision,'décision',40);
    if(!['approved','rejected','request_information'].includes(decision))return fail(res,400,'VALIDATION_ERROR','Décision non valide.');
    const amount=positiveAmount(body.amount??0,true);if(amount===null)return fail(res,400,'VALIDATION_ERROR','Montant invalide.');
    const rationale=required(body.rationale,'motif',2000);
    const decisionId=id('dec');
    db.prepare("UPDATE social_cases SET status='awaiting_second_approval',central_decision=?,decision_amount=?,updated_at=? WHERE id=?").run(decision,amount,now(),row.id);
    db.prepare('INSERT INTO committee_decisions(id,entity_type,entity_id,decision,amount,rationale,decided_by,status,created_at) VALUES(?,?,?,?,?,?,?,?,?)').run(decisionId,'social_case',row.id,decision,amount,rationale,user.id,'pending_second_approval',now());
    audit(user.id,'central_social_decision_submitted','social_case',row.id,`${decision}; ${amount}; en attente de seconde approbation`);
    for(const member of db.prepare("SELECT id FROM users WHERE role='central_commission' AND id<>?").all(user.id))notify(member.id,'Seconde approbation requise',`Une décision concernant le dossier ${row.reference} attend une seconde approbation.`);
    return send(res,202,{ok:true,status:'pending_second_approval',decision_id:decisionId});
  }

  if(method==='GET'&&path==='/api/experts'){
    if(user.role==='donor'||user.role==='investor')return fail(res,403,'FORBIDDEN','Annuaire professionnel non accessible avec ce profil.');
    const rows=db.prepare(`SELECT u.id,u.name,ep.speciality,ep.biography,ep.verified,ep.status FROM expert_profiles ep JOIN users u ON u.id=ep.user_id WHERE ep.status='active' ORDER BY u.name`).all();
    const assignments = user.role==='expert'
      ? db.prepare(`SELECT ea.*,p.title project_title FROM expert_assignments ea JOIN projects p ON p.id=ea.project_id WHERE ea.expert_user_id=? ORDER BY ea.created_at DESC`).all(user.id)
      : db.prepare(`SELECT ea.*,p.title project_title,u.name expert_name FROM expert_assignments ea JOIN projects p ON p.id=ea.project_id JOIN users u ON u.id=ea.expert_user_id ORDER BY ea.created_at DESC`).all();
    return send(res,200,{items:rows,assignments});
  }
  if(method==='POST'&&path==='/api/experts/assignments'){
    if(!needRole(res,user,['central_commission']))return;
    const expert=db.prepare(`SELECT u.id FROM users u JOIN expert_profiles e ON e.user_id=u.id WHERE u.id=? AND e.status='active'`).get(clean(body.expert_user_id,100));
    const project=getProject(clean(body.project_id,100));if(!expert||!project)return fail(res,400,'VALIDATION_ERROR','Expert ou projet non valide.');
    const aid=id('asg'),mission=required(body.mission,'mission',1200);
    db.prepare('INSERT INTO expert_assignments(id,expert_user_id,project_id,mission,deliverable,created_by,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?)').run(aid,expert.id,project.id,mission,clean(body.deliverable,1000),user.id,now(),now());
    audit(user.id,'assign_expert','expert_assignment',aid,mission);notify(expert.id,'Nouvelle mission attribuée',`Une mission vous a été attribuée sur le projet « ${project.title} ».`);
    return send(res,201,{item:db.prepare('SELECT * FROM expert_assignments WHERE id=?').get(aid)});
  }
  match=path.match(/^\/api\/expert-assignments\/([^/]+)$/);
  if(match&&method==='PATCH'){
    const a=db.prepare('SELECT * FROM expert_assignments WHERE id=?').get(match[1]);if(!a)return fail(res,404,'NOT_FOUND','Mission introuvable.');
    if(!(user.role==='central_commission'||(user.role==='expert'&&a.expert_user_id===user.id)))return fail(res,403,'FORBIDDEN','Modification non autorisée.');
    const status=clean(body.status,30);if(!['assigned','in_progress','completed','blocked'].includes(status))return fail(res,400,'VALIDATION_ERROR','Statut invalide.');
    db.prepare('UPDATE expert_assignments SET status=?,updated_at=? WHERE id=?').run(status,now(),a.id);audit(user.id,'update','expert_assignment',a.id,status);return send(res,200,{ok:true,status});
  }

  if(method==='GET'&&path==='/api/campaigns'){
    const rows=db.prepare(`SELECT c.*,p.title project_title,p.territory FROM campaigns c JOIN projects p ON p.id=c.project_id ORDER BY c.created_at DESC`).all();
    const visible=rows.filter(c=>c.status==='published'||['admin','central_commission','auditor'].includes(user.role)||(user.role==='project_owner'&&getProject(c.project_id)?.owner_id===user.id));
    return send(res,200,{items:visible,investment_workflow_enabled:INVESTMENT_ENABLED});
  }
  if(method==='POST'&&path==='/api/campaigns'){
    if(!needRole(res,user,['admin','central_commission','project_owner']))return;
    const project=getProject(clean(body.project_id,100));if(!project)return fail(res,400,'VALIDATION_ERROR','Projet introuvable.');
    if(!['approved','published'].includes(project.status))return fail(res,409,'PROJECT_NOT_APPROVED','Le projet doit être approuvé avant la création d’une campagne.');
    if(user.role==='project_owner'&&project.owner_id!==user.id)return fail(res,403,'FORBIDDEN','Vous ne pouvez lancer une campagne que pour votre projet.');
    const type=clean(body.type,20);if(!['donation','investment'].includes(type))return fail(res,400,'VALIDATION_ERROR','Type de campagne invalide.');
    if(type==='investment'&&!INVESTMENT_ENABLED)return fail(res,423,'FEATURE_DISABLED','Le parcours investissement est désactivé en attente de validation et de partenaire habilité.');
    const title=required(body.title,'titre',180),summary=required(body.summary,'description',1200),target=positiveAmount(body.target_amount,true);if(target===null)return fail(res,400,'VALIDATION_ERROR','Objectif financier invalide.');
    const cid=id('cam');db.prepare('INSERT INTO campaigns(id,project_id,type,title,summary,target_amount,status,created_by,created_at) VALUES(?,?,?,?,?,?,?,?,?)').run(cid,project.id,type,title,summary,target,'draft',user.id,now());
    audit(user.id,'create','campaign',cid,type);return send(res,201,{item:db.prepare('SELECT * FROM campaigns WHERE id=?').get(cid)});
  }
  match=path.match(/^\/api\/campaigns\/([^/]+)\/publish$/);
  if(match&&method==='POST'){
    if(!needRole(res,user,['central_commission']))return;
    const c=db.prepare('SELECT * FROM campaigns WHERE id=?').get(match[1]);if(!c)return fail(res,404,'NOT_FOUND','Campagne introuvable.');
    const campaignProject=getProject(c.project_id);if(!campaignProject||!['approved','published'].includes(campaignProject.status))return fail(res,409,'PROJECT_NOT_APPROVED','Le projet lié doit être approuvé avant publication.');
    if(c.type==='investment'&&!INVESTMENT_ENABLED)return fail(res,423,'FEATURE_DISABLED','Le circuit investissement reste désactivé.');
    if(c.status!=='draft')return fail(res,409,'CAMPAIGN_NOT_DRAFT','La campagne n’est plus au statut brouillon.');
    const decisionId=id('dec');
    db.prepare('INSERT INTO committee_decisions(id,entity_type,entity_id,decision,amount,rationale,decided_by,status,created_at) VALUES(?,?,?,?,?,?,?,?,?)')
      .run(decisionId,'campaign',c.id,'published',c.target_amount,'Autorisation de publication de la campagne.',user.id,'pending_second_approval',now());
    audit(user.id,'campaign_publication_submitted','campaign',c.id,'En attente de seconde approbation.');
    for(const member of db.prepare("SELECT id FROM users WHERE role='central_commission' AND id<>?").all(user.id))notify(member.id,'Publication à confirmer',`La campagne « ${c.title} » attend une seconde approbation.`);
    return send(res,202,{ok:true,status:'pending_second_approval',decision_id:decisionId});
  }
  match=path.match(/^\/api\/campaigns\/([^/]+)\/pledges$/);
  if(match&&method==='POST'){
    if(!needRole(res,user,['donor']))return;
    const c=db.prepare("SELECT * FROM campaigns WHERE id=? AND type='donation' AND status='published'").get(match[1]);if(!c)return fail(res,404,'NOT_FOUND','Campagne de don non disponible.');
    const amount=positiveAmount(body.amount);if(amount===null)return fail(res,400,'VALIDATION_ERROR','Montant du souhait de don invalide.');
    const cid=id('pledge');db.prepare('INSERT INTO contributions(id,campaign_id,donor_user_id,amount,note,status,created_at) VALUES(?,?,?,?,?,?,?)').run(cid,c.id,user.id,amount,clean(body.note,500),'pledge_only',now());
    audit(user.id,'record_donation_pledge','contribution',cid,'Intention de don enregistrée sans paiement.');
    return send(res,201,{ok:true,status:'pledge_only',message:'Votre intention de don est enregistrée. Aucun paiement ni transfert n’a été effectué.'});
  }
  match=path.match(/^\/api\/campaigns\/([^/]+)\/investment-interest$/);
  if(match&&method==='POST'){
    if(!needRole(res,user,['investor']))return;
    if(!INVESTMENT_ENABLED)return fail(res,423,'FEATURE_DISABLED','Le parcours investissement est désactivé jusqu’à validation du partenaire et du cadre applicable.');
    const c=db.prepare("SELECT * FROM campaigns WHERE id=? AND type='investment' AND status='published'").get(match[1]);if(!c)return fail(res,404,'NOT_FOUND','Offre d’investissement non disponible.');
    const amount=positiveAmount(body.amount);if(amount===null)return fail(res,400,'VALIDATION_ERROR','Montant indicatif invalide.');
    const structure=required(body.structure,'structure envisagée',100);
    const iid=id('interest');db.prepare('INSERT INTO investment_interests(id,campaign_id,investor_user_id,amount,structure,created_at) VALUES(?,?,?,?,?,?)').run(iid,c.id,user.id,amount,structure,now());
    audit(user.id,'record_investment_interest','investment_interest',iid,'Intérêt indicatif sans engagement ni paiement.');
    return send(res,201,{ok:true,status:'interest_only',message:'Votre intérêt est enregistré à titre indicatif. Aucun engagement ni transfert financier n’a été créé.'});
  }

  if(method==='GET'&&path==='/api/decisions'){
    if(!needRole(res,user,['central_commission','auditor']))return;
    const items=db.prepare(`SELECT d.*,u.name decided_by_name,s.name second_approved_by_name
      FROM committee_decisions d JOIN users u ON u.id=d.decided_by
      LEFT JOIN users s ON s.id=d.second_approved_by ORDER BY d.created_at DESC LIMIT 200`).all();
    return send(res,200,{items});
  }
  match=path.match(/^\/api\/decisions\/([^/]+)\/second-approval$/);
  if(match&&method==='POST'){
    if(!needRole(res,user,['central_commission']))return;
    const d=db.prepare('SELECT * FROM committee_decisions WHERE id=?').get(match[1]);
    if(!d)return fail(res,404,'NOT_FOUND','Décision introuvable.');
    if(d.status!=='pending_second_approval')return fail(res,409,'DECISION_NOT_PENDING','Cette décision n’attend pas de seconde approbation.');
    if(d.decided_by===user.id)return fail(res,403,'SEPARATION_OF_DUTIES','La seconde approbation doit être réalisée par un autre membre de la commission centrale.');
    db.prepare("UPDATE committee_decisions SET status='approved',second_approved_by=?,second_approved_at=? WHERE id=?").run(user.id,now(),d.id);
    if(d.entity_type==='project'){
      const nextStatus=d.decision==='request_changes'?'under_review':d.decision;
      db.prepare('UPDATE projects SET status=?,updated_at=? WHERE id=?').run(nextStatus,now(),d.entity_id);
      const p=getProject(d.entity_id);if(p)notify(p.owner_id,'Décision centrale confirmée',`La décision concernant « ${p.title} » a reçu sa seconde approbation.`);
    } else if(d.entity_type==='social_case') {
      db.prepare('UPDATE social_cases SET status=?,updated_at=? WHERE id=?').run(d.decision,now(),d.entity_id);
      const sc=db.prepare('SELECT * FROM social_cases WHERE id=?').get(d.entity_id);if(sc)notify(sc.local_cell_user_id,'Décision centrale confirmée',`La décision pour le dossier ${sc.reference} est confirmée.`);
    } else if(d.entity_type==='campaign') {
      db.prepare("UPDATE campaigns SET status='published' WHERE id=?").run(d.entity_id);
    }
    audit(user.id,'second_approval','committee_decision',d.id,`Seconde approbation de ${d.entity_type} ${d.entity_id}`);
    return send(res,200,{ok:true,status:'approved'});
  }

  if(method==='GET'&&path==='/api/organizations'){
    if(!needRole(res,user,['admin','central_commission','local_cell','social_committee','auditor','expert']))return;
    return send(res,200,{items:db.prepare('SELECT id,name,type,territory,contact_email,status,created_at FROM organizations ORDER BY name').all()});
  }
  if(method==='POST'&&path==='/api/organizations'){
    if(!needRole(res,user,['admin','central_commission']))return;
    const oid=id('org'),name=required(body.name,'nom',180),type=required(body.type,'type',60);
    db.prepare('INSERT INTO organizations(id,name,type,territory,contact_email,created_at) VALUES(?,?,?,?,?,?)').run(oid,name,type,clean(body.territory,120),clean(body.contact_email,254),now());
    audit(user.id,'create','organization',oid,name);return send(res,201,{item:db.prepare('SELECT id,name,type,territory,contact_email,status FROM organizations WHERE id=?').get(oid)});
  }
  if(method==='GET'&&path==='/api/users'){
    if(!needRole(res,user,['admin','auditor']))return;
    return send(res,200,{items:db.prepare('SELECT id,name,email,role,organization_id,active,created_at FROM users ORDER BY created_at DESC').all().map(u=>({...u,role_label:ROLE_LABELS[u.role]}))});
  }
  if(method==='POST'&&path==='/api/users'){
    if(!needRole(res,user,['admin']))return;
    const name=required(body.name,'nom',140),email=required(body.email,'e-mail',254).toLowerCase(),password=required(body.password,'mot de passe',128),newRole=required(body.role,'rôle',40);
    if(!ALLOWED_ROLES.includes(newRole))return fail(res,400,'VALIDATION_ERROR','Rôle non reconnu.');
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return fail(res,400,'VALIDATION_ERROR','Adresse e-mail non valide.');
    if(password.length<12)return fail(res,400,'VALIDATION_ERROR','Le mot de passe doit contenir au moins 12 caractères.');
    const uid=id('usr');try{db.prepare('INSERT INTO users(id,name,email,role,organization_id,password_hash,created_at) VALUES(?,?,?,?,?,?,?)').run(uid,name,email,newRole,clean(body.organization_id,100)||null,hashPassword(password),now());}
    catch{return fail(res,409,'EMAIL_EXISTS','Cette adresse e-mail existe déjà.');}
    if(newRole==='expert'&&body.speciality)db.prepare('INSERT INTO expert_profiles(user_id,speciality,biography,verified,status) VALUES(?,?,?,?,?)').run(uid,clean(body.speciality,120),clean(body.biography,1000),0,'pending');
    audit(user.id,'create','user',uid,`role=${newRole}`);return send(res,201,{item:userView(db.prepare('SELECT * FROM users WHERE id=?').get(uid))});
  }

  if(method==='POST'&&path==='/api/documents'){
    if(!needRole(res,user,['admin','central_commission','project_owner','expert']))return;
    const project=getProject(clean(body.project_id,100));if(!project||!isProjectVisible(project,user))return fail(res,404,'NOT_FOUND','Projet introuvable ou non accessible.');
    if(user.role==='project_owner'&&project.owner_id!==user.id)return fail(res,403,'FORBIDDEN','Vous ne pouvez joindre un document qu’à votre projet.');
    const originalName=basename(required(body.filename,'nom du fichier',180)).replace(/[\\/\x00-\x1f]/g,'_');
    const contentType=clean(body.content_type,80).toLowerCase();
    const extension=extname(originalName).toLowerCase();
    const allowed={'.pdf':['application/pdf'],'.png':['image/png'],'.jpg':['image/jpeg'],'.jpeg':['image/jpeg'],'.txt':['text/plain']};
    if(!allowed[extension]||!allowed[extension].includes(contentType))return fail(res,415,'FILE_TYPE_NOT_ALLOWED','Formats acceptés : PDF, PNG, JPG et TXT uniquement.');
    const encoded=String(body.content_base64||'');if(!encoded||encoded.length>7*1024*1024)return fail(res,413,'FILE_TOO_LARGE','Le fichier est vide ou dépasse 5 Mo.');
    let bytes;try{bytes=Buffer.from(encoded,'base64');}catch{return fail(res,400,'INVALID_FILE','Contenu du fichier invalide.');}
    if(bytes.length===0||bytes.length>5*1024*1024)return fail(res,413,'FILE_TOO_LARGE','Le fichier doit peser 5 Mo maximum.');
    const validMagic=extension==='.pdf'?bytes.subarray(0,5).toString()==='%PDF-':extension==='.png'?bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])):extension==='.jpg'||extension==='.jpeg'?bytes[0]===0xff&&bytes[1]===0xd8&&bytes[2]===0xff:true;
    if(!validMagic)return fail(res,400,'FILE_SIGNATURE_MISMATCH','Le contenu ne correspond pas au type de fichier déclaré.');
    const storageRoot=join(dirname(resolve(process.env.MASJIDCOM_DB||'./data/masjidcom.sqlite')),'private_documents');mkdirSync(storageRoot,{recursive:true});
    const storageKey=`${randomBytes(24).toString('hex')}${extension}`;writeFileSync(join(storageRoot,storageKey),bytes,{flag:'wx',mode:0o600});
    const docId=id('doc');db.prepare('INSERT INTO documents(id,project_id,owner_id,original_name,storage_key,mime_type,size_bytes,created_at) VALUES(?,?,?,?,?,?,?,?)').run(docId,project.id,user.id,originalName,storageKey,contentType,bytes.length,now());
    audit(user.id,'upload','document',docId,`Projet=${project.id}; taille=${bytes.length}`);return send(res,201,{item:{id:docId,project_id:project.id,original_name:originalName,mime_type:contentType,size_bytes:bytes.length}});
  }
  match=path.match(/^\/api\/projects\/([^/]+)\/documents$/);
  if(match&&method==='GET'){
    const project=getProject(match[1]);if(!project||!isProjectVisible(project,user))return fail(res,404,'NOT_FOUND','Projet introuvable ou non accessible.');
    const items=db.prepare('SELECT id,project_id,original_name,mime_type,size_bytes,created_at FROM documents WHERE project_id=? ORDER BY created_at DESC').all(project.id);
    return send(res,200,{items});
  }
  match=path.match(/^\/api\/documents\/([^/]+)\/download$/);
  if(match&&method==='GET'){
    if(!['admin','central_commission','local_cell','project_owner','expert'].includes(user.role))return fail(res,403,'FORBIDDEN','Accès documentaire réservé aux personnes habilitées.');
    const doc=db.prepare('SELECT * FROM documents WHERE id=?').get(match[1]);if(!doc)return fail(res,404,'NOT_FOUND','Document introuvable.');
    const project=getProject(doc.project_id);if(!project||!isProjectVisible(project,user))return fail(res,404,'NOT_FOUND','Document introuvable ou non accessible.');
    if(user.role==='project_owner'&&project.owner_id!==user.id)return fail(res,403,'FORBIDDEN','Téléchargement non autorisé.');
    const storageRoot=join(dirname(resolve(process.env.MASJIDCOM_DB||'./data/masjidcom.sqlite')),'private_documents');const filePath=join(storageRoot,doc.storage_key);
    if(!existsSync(filePath))return fail(res,404,'FILE_MISSING','Fichier non disponible.');
    const file=readFileSync(filePath);audit(user.id,'download','document',doc.id,doc.original_name);
    res.writeHead(200,{'Content-Type':'application/octet-stream','Content-Length':file.length,'Content-Disposition':`attachment; filename="${doc.original_name.replace(/["\\]/g,'_')}"`,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(file);return;
  }

  if(method==='GET'&&path==='/api/notifications'){
    return send(res,200,{items:db.prepare('SELECT * FROM notifications WHERE user_id=? ORDER BY created_at DESC LIMIT 50').all(user.id)});
  }
  match=path.match(/^\/api\/notifications\/([^/]+)\/read$/);
  if(match&&method==='POST'){
    db.prepare('UPDATE notifications SET read_at=? WHERE id=? AND user_id=?').run(now(),match[1],user.id);return send(res,200,{ok:true});
  }
  if(method==='GET'&&path==='/api/reports'){
    if(!needRole(res,user,['admin','central_commission','auditor']))return;
    const projectsByStatus=db.prepare('SELECT status,COUNT(*) count FROM projects GROUP BY status').all();
    const campaignsByType=db.prepare(`SELECT type,COUNT(*) count,COALESCE(SUM(target_amount),0) target FROM campaigns GROUP BY type`).all();
    const donationPledges=db.prepare(`SELECT COALESCE(SUM(amount),0) total,COUNT(*) count FROM contributions`).get();
    const investmentInterest=db.prepare(`SELECT COALESCE(SUM(amount),0) total,COUNT(*) count FROM investment_interests`).get();
    const decisions=db.prepare('SELECT entity_type,decision,COUNT(*) count,COALESCE(SUM(amount),0) amount FROM committee_decisions GROUP BY entity_type,decision').all();
    return send(res,200,{projects_by_status:projectsByStatus,campaigns_by_type:campaignsByType,donation_pledges:donationPledges,investment_interest:investmentInterest,decisions,notes:['Les intentions de dons ne sont pas des fonds reçus.','Les intérêts d’investissement sont indicatifs et ne constituent pas une souscription ni un engagement.','Aucun paiement, virement ou décaissement réel n’est traité par cette version.']});
  }
  if(method==='GET'&&path==='/api/audit'){
    if(!needRole(res,user,['admin','central_commission','auditor']))return;
    const items=db.prepare(`SELECT a.id,a.action,a.entity_type,a.entity_id,a.detail,a.created_at,u.name actor_name FROM audit_events a LEFT JOIN users u ON u.id=a.actor_id ORDER BY a.created_at DESC LIMIT 250`).all();
    return send(res,200,{items});
  }
  return fail(res,404,'ROUTE_NOT_FOUND','Cette adresse API n’existe pas.');
}

function serveStatic(req,res,url){
  let pathname=decodeURIComponent(url.pathname);
  if(pathname==='/') pathname='/index.html';
  const full=normalize(join(PUBLIC,pathname));
  if(!full.startsWith(PUBLIC)) { res.writeHead(403);res.end('Forbidden');return; }
  if(!existsSync(full)){res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'});res.end('Not found');return;}
  const type=mime[extname(full)]||'application/octet-stream';
  res.writeHead(200,{'Content-Type':type,'Cache-Control':extname(full)==='.html'?'no-cache':'public, max-age=3600','X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin','Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'"});
  createReadStream(full).pipe(res);
}

const server=http.createServer(async(req,res)=>{
  const url=new URL(req.url||'/',`http://${req.headers.host||'localhost'}`);
  try {
    if(url.pathname.startsWith('/api/')) return await api(req,res,url);
    if(req.method!=='GET'&&req.method!=='HEAD'){res.writeHead(405,{'Content-Type':'text/plain'});res.end('Method Not Allowed');return;}
    return serveStatic(req,res,url);
  } catch(error) {
    const status=error.status||500;
    if(status>=500) console.error('[MASJIDCOM]',error);
    return fail(res,status,error.code||'INTERNAL_ERROR',status>=500?'Une erreur interne est survenue.':error.message);
  }
});

if(!Number.isInteger(PORT)||PORT<1||PORT>65535)throw new Error('PORT invalide.');
server.listen(PORT,HOST,()=>console.log(`MASJIDCOM démarré : http://${HOST}:${PORT}`));
process.on('SIGINT',()=>{server.close(()=>process.exit(0));});
process.on('SIGTERM',()=>{server.close(()=>process.exit(0));});

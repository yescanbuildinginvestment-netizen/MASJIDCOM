import './env.mjs';
import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { randomUUID, scryptSync, randomBytes } from 'node:crypto';

const dbPath = resolve(process.env.MASJIDCOM_DB || './data/masjidcom.sqlite');
mkdirSync(dirname(dbPath), { recursive: true });
export const db = new DatabaseSync(dbPath);
db.exec('PRAGMA foreign_keys = ON; PRAGMA journal_mode = WAL; PRAGMA busy_timeout = 5000;');

const schema = `
CREATE TABLE IF NOT EXISTS organizations (
 id TEXT PRIMARY KEY, name TEXT NOT NULL, type TEXT NOT NULL, territory TEXT NOT NULL DEFAULT '',
 contact_email TEXT NOT NULL DEFAULT '', status TEXT NOT NULL DEFAULT 'active', created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS users (
 id TEXT PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE, role TEXT NOT NULL,
 organization_id TEXT REFERENCES organizations(id), password_hash TEXT NOT NULL,
 active INTEGER NOT NULL DEFAULT 1, created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS sessions (
 token_hash TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 csrf_token TEXT NOT NULL, expires_at INTEGER NOT NULL, created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS projects (
 id TEXT PRIMARY KEY, title TEXT NOT NULL, category TEXT NOT NULL, description TEXT NOT NULL,
 territory TEXT NOT NULL DEFAULT '', owner_id TEXT NOT NULL REFERENCES users(id), organization_id TEXT REFERENCES organizations(id),
 budget REAL NOT NULL DEFAULT 0, status TEXT NOT NULL DEFAULT 'draft', created_at TEXT NOT NULL, updated_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS clusters (
 id TEXT PRIMARY KEY, name TEXT NOT NULL, theme TEXT NOT NULL, description TEXT NOT NULL DEFAULT '',
 territory TEXT NOT NULL DEFAULT '', status TEXT NOT NULL DEFAULT 'active', created_by TEXT NOT NULL REFERENCES users(id), created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS cluster_projects (
 cluster_id TEXT NOT NULL REFERENCES clusters(id) ON DELETE CASCADE,
 project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
 contribution_role TEXT NOT NULL DEFAULT 'participant', created_at TEXT NOT NULL,
 PRIMARY KEY(cluster_id, project_id)
);
CREATE TABLE IF NOT EXISTS social_cases (
 id TEXT PRIMARY KEY, reference TEXT NOT NULL UNIQUE, category TEXT NOT NULL, territory TEXT NOT NULL,
 summary TEXT NOT NULL, private_name TEXT NOT NULL, private_phone TEXT NOT NULL DEFAULT '',
 private_address TEXT NOT NULL DEFAULT '', vulnerability TEXT NOT NULL DEFAULT '', requested_support TEXT NOT NULL,
 status TEXT NOT NULL DEFAULT 'local_review', local_cell_user_id TEXT NOT NULL REFERENCES users(id),
 recommendation TEXT NOT NULL DEFAULT '', central_decision TEXT NOT NULL DEFAULT '', decision_amount REAL NOT NULL DEFAULT 0,
 created_at TEXT NOT NULL, updated_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS expert_profiles (
 user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE, speciality TEXT NOT NULL,
 biography TEXT NOT NULL DEFAULT '', verified INTEGER NOT NULL DEFAULT 0, status TEXT NOT NULL DEFAULT 'pending'
);
CREATE TABLE IF NOT EXISTS expert_assignments (
 id TEXT PRIMARY KEY, expert_user_id TEXT NOT NULL REFERENCES users(id), project_id TEXT NOT NULL REFERENCES projects(id),
 mission TEXT NOT NULL, deliverable TEXT NOT NULL DEFAULT '', status TEXT NOT NULL DEFAULT 'assigned',
 created_by TEXT NOT NULL REFERENCES users(id), created_at TEXT NOT NULL, updated_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS milestones (
 id TEXT PRIMARY KEY, project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
 title TEXT NOT NULL, due_date TEXT NOT NULL DEFAULT '', status TEXT NOT NULL DEFAULT 'planned',
 notes TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS campaigns (
 id TEXT PRIMARY KEY, project_id TEXT NOT NULL REFERENCES projects(id), type TEXT NOT NULL CHECK(type IN ('donation','investment')),
 title TEXT NOT NULL, summary TEXT NOT NULL, target_amount REAL NOT NULL DEFAULT 0,
 status TEXT NOT NULL DEFAULT 'draft', created_by TEXT NOT NULL REFERENCES users(id), created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS contributions (
 id TEXT PRIMARY KEY, campaign_id TEXT NOT NULL REFERENCES campaigns(id), donor_user_id TEXT NOT NULL REFERENCES users(id),
 amount REAL NOT NULL CHECK(amount > 0), note TEXT NOT NULL DEFAULT '', status TEXT NOT NULL DEFAULT 'pledge_only', created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS investment_interests (
 id TEXT PRIMARY KEY, campaign_id TEXT NOT NULL REFERENCES campaigns(id), investor_user_id TEXT NOT NULL REFERENCES users(id),
 amount REAL NOT NULL CHECK(amount > 0), structure TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'interest_only', created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS committee_decisions (
 id TEXT PRIMARY KEY, entity_type TEXT NOT NULL, entity_id TEXT NOT NULL, decision TEXT NOT NULL,
 amount REAL NOT NULL DEFAULT 0, rationale TEXT NOT NULL, decided_by TEXT NOT NULL REFERENCES users(id), created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS documents (
 id TEXT PRIMARY KEY, project_id TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
 owner_id TEXT NOT NULL REFERENCES users(id), original_name TEXT NOT NULL, storage_key TEXT NOT NULL UNIQUE,
 mime_type TEXT NOT NULL, size_bytes INTEGER NOT NULL, created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS notifications (
 id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 title TEXT NOT NULL, message TEXT NOT NULL, read_at TEXT, created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS audit_events (
 id TEXT PRIMARY KEY, actor_id TEXT REFERENCES users(id), action TEXT NOT NULL,
 entity_type TEXT NOT NULL, entity_id TEXT NOT NULL DEFAULT '', detail TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_projects_status ON projects(status);
CREATE INDEX IF NOT EXISTS idx_social_cases_cell ON social_cases(local_cell_user_id);
CREATE INDEX IF NOT EXISTS idx_campaigns_status ON campaigns(status);
CREATE INDEX IF NOT EXISTS idx_audit_created ON audit_events(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_sessions_expiry ON sessions(expires_at);
`;
db.exec(schema);
// Migrations légères pour les bases créées par une version précédente du prototype.
const decisionColumns = db.prepare('PRAGMA table_info(committee_decisions)').all().map(c => c.name);
if (!decisionColumns.includes('status')) db.exec("ALTER TABLE committee_decisions ADD COLUMN status TEXT NOT NULL DEFAULT 'pending_second_approval'");
if (!decisionColumns.includes('second_approved_by')) db.exec('ALTER TABLE committee_decisions ADD COLUMN second_approved_by TEXT REFERENCES users(id)');
if (!decisionColumns.includes('second_approved_at')) db.exec('ALTER TABLE committee_decisions ADD COLUMN second_approved_at TEXT');

export const now = () => new Date().toISOString();
export const id = (prefix = 'id') => `${prefix}_${randomUUID()}`;
export const hashPassword = (password) => {
  const salt = randomBytes(16).toString('hex');
  return `${salt}:${scryptSync(password, salt, 64).toString('hex')}`;
};

function seed() {
  const count = db.prepare('SELECT COUNT(*) AS n FROM users').get().n;
  if (count > 0) return;
  const stamp = now();
  const orgs = [
    ['org_central', 'MASJIDCOM — Coordination centrale', 'central', 'National'],
    ['org_mosque_01', 'Cellule locale — Médéa Centre', 'mosque', 'Médéa'],
    ['org_asso_01', 'Association Initiative & Solidarité', 'association', 'Médéa'],
    ['org_partner_01', 'Réseau des professionnels partenaires', 'professional_network', 'National']
  ];
  const putOrg = db.prepare('INSERT INTO organizations(id,name,type,territory,created_at) VALUES(?,?,?,?,?)');
  for (const o of orgs) putOrg.run(...o, stamp);
  const users = [
    ['usr_admin','Administrateur MASJIDCOM','admin@masjidcom.local','admin','org_central','AdminDemo!2026'],
    ['usr_cell','Responsable cellule locale','cellule@masjidcom.local','local_cell','org_mosque_01','CelluleDemo!2026'],
    ['usr_commission','Commission centrale — Membre 1','commission@masjidcom.local','central_commission','org_central','CommissionDemo!2026'],
    ['usr_commission2','Commission centrale — Membre 2','commission2@masjidcom.local','central_commission','org_central','Commission2Demo!2026'],
    ['usr_social','Comité social','social@masjidcom.local','social_committee','org_central','SocialDemo!2026'],
    ['usr_expert','Expert accompagnateur','expert@masjidcom.local','expert','org_partner_01','ExpertDemo!2026'],
    ['usr_owner','Porteur de projet','porteur@masjidcom.local','project_owner','org_asso_01','PorteurDemo!2026'],
    ['usr_donor','Donateur de démonstration','donateur@masjidcom.local','donor',null,'DonateurDemo!2026'],
    ['usr_investor','Investisseur de démonstration','investisseur@masjidcom.local','investor',null,'InvestisseurDemo!2026'],
    ['usr_auditor','Auditeur indépendant','auditeur@masjidcom.local','auditor','org_central','AuditeurDemo!2026']
  ];
  const putUser = db.prepare('INSERT INTO users(id,name,email,role,organization_id,password_hash,created_at) VALUES(?,?,?,?,?,?,?)');
  for (const u of users) putUser.run(u[0],u[1],u[2],u[3],u[4],hashPassword(u[5]),stamp);
  db.prepare('INSERT INTO expert_profiles(user_id,speciality,biography,verified,status) VALUES(?,?,?,?,?)')
    .run('usr_expert','Gestion de projet et développement économique','Accompagnement de projets pilotes, structuration et suivi des indicateurs.',1,'active');

  const projectRows = [
    ['prj_agri','Unité de transformation agroalimentaire','economic','Création d’une petite unité locale pour transformer et valoriser les produits agricoles de la région.','Médéa', 'usr_owner','org_asso_01',3800000,'under_review'],
    ['prj_training','Atelier de formation aux métiers artisanaux','collaborative','Un programme collectif de formation et de production associant artisans, jeunes et professionnels.','Médéa','usr_owner','org_asso_01',1450000,'approved'],
    ['prj_green','Valorisation et recyclage de proximité','environmental','Projet pilote de collecte, tri et valorisation de matières recyclables avec suivi d’impact.','Berrouaghia','usr_owner','org_asso_01',2100000,'published']
  ];
  const putProject = db.prepare('INSERT INTO projects(id,title,category,description,territory,owner_id,organization_id,budget,status,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?)');
  for (const p of projectRows) putProject.run(...p,stamp,stamp);
  db.prepare('INSERT INTO clusters(id,name,theme,description,territory,created_by,created_at) VALUES(?,?,?,?,?,?,?)')
    .run('clu_artisans','Cluster métiers et artisanat','Artisanat & formation','Coopération entre artisans, formateurs et porteurs de projets pour mutualiser compétences et débouchés.','Médéa','usr_cell',stamp);
  db.prepare('INSERT INTO cluster_projects(cluster_id,project_id,created_at) VALUES(?,?,?)').run('clu_artisans','prj_training',stamp);
  db.prepare('INSERT INTO milestones(id,project_id,title,due_date,status,notes,created_at) VALUES(?,?,?,?,?,?,?)')
    .run('mil_training_1','prj_training','Étude des besoins et sélection des formateurs','2027-01-15','in_progress','Première étape de démonstration.',stamp);
  db.prepare('INSERT INTO campaigns(id,project_id,type,title,summary,target_amount,status,created_by,created_at) VALUES(?,?,?,?,?,?,?,?,?)')
    .run('cam_training','prj_training','donation','Équipement de l’atelier de formation','Campagne de solidarité dédiée à l’équipement et aux outils de formation.',650000,'published','usr_commission',stamp);
  db.prepare('INSERT INTO social_cases(id,reference,category,territory,summary,private_name,private_phone,private_address,vulnerability,requested_support,status,local_cell_user_id,recommendation,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)')
    .run('sc_demo_01','SOC-MED-0001','Soutien familial','Médéa','Situation nécessitant une évaluation sociale et un soutien temporaire.','Dossier fictif — Famille Démo','0000000000','Adresse fictive','Précarité temporaire','Aide alimentaire et soutien scolaire','local_review','usr_cell','En attente de vérification locale.',stamp,stamp);
  db.prepare('INSERT INTO notifications(id,user_id,title,message,created_at) VALUES(?,?,?,?,?)')
    .run(id('ntf'),'usr_cell','Bienvenue dans MASJIDCOM','Le dossier de démonstration est fictif. La cellule locale peut le vérifier puis formuler une recommandation.',stamp);
  db.prepare('INSERT INTO audit_events(id,actor_id,action,entity_type,entity_id,detail,created_at) VALUES(?,?,?,?,?,?,?)')
    .run(id('aud'),'usr_admin','seed_demo','platform','MASJIDCOM','Initialisation des données fictives de démonstration.',stamp);
}
seed();

export function audit(actorId, action, entityType, entityId = '', detail = '') {
  db.prepare('INSERT INTO audit_events(id,actor_id,action,entity_type,entity_id,detail,created_at) VALUES(?,?,?,?,?,?,?)')
    .run(id('aud'), actorId || null, action, entityType, entityId, detail, now());
}
export function notify(userId, title, message) {
  db.prepare('INSERT INTO notifications(id,user_id,title,message,created_at) VALUES(?,?,?,?,?)')
    .run(id('ntf'), userId, title, message, now());
}

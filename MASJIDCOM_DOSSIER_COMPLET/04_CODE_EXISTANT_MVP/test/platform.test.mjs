import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import net from 'node:net';
import { setTimeout as delay } from 'node:timers/promises';

async function freePort(){
  return await new Promise((resolve,reject)=>{
    const s=net.createServer();s.once('error',reject);s.listen(0,'127.0.0.1',()=>{const p=s.address().port;s.close(()=>resolve(p));});
  });
}

async function login(base,email,password){
  const r=await fetch(base+'/api/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,password})});
  const data=await r.json();assert.equal(r.status,200,JSON.stringify(data));
  const cookie=r.headers.get('set-cookie').split(';')[0];
  return {cookie,csrf:data.csrf_token,user:data.user};
}
async function call(base,auth,path,method='GET',body){
  const headers={};if(body!==undefined)headers['Content-Type']='application/json';if(auth?.cookie)headers.Cookie=auth.cookie;if(method!=='GET'&&auth?.csrf)headers['X-CSRF-Token']=auth.csrf;
  const r=await fetch(base+path,{method,headers,body:body===undefined?undefined:JSON.stringify(body)});
  const data=await r.json().catch(()=>({}));return {status:r.status,data};
}

test('MASJIDCOM — parcours principaux et séparation des rôles', {timeout:30000}, async()=>{
  const temp=mkdtempSync(join(tmpdir(),'masjidcom-test-'));
  const port=await freePort();const base=`http://127.0.0.1:${port}`;
  const child=spawn(process.execPath,['src/server.mjs'],{cwd:new URL('..',import.meta.url),env:{...process.env,HOST:'127.0.0.1',PORT:String(port),MASJIDCOM_DB:join(temp,'test.sqlite'),ENABLE_INVESTMENT_WORKFLOW:'false'},stdio:'ignore'});
  try{
    let ready=false;
    for(let i=0;i<100;i++){
      try{const r=await fetch(base+'/api/healthz');if(r.ok){ready=true;break;}}catch{}
      await delay(100);
    }
    assert.ok(ready,'Le serveur doit démarrer');
    assert.equal((await fetch(base+'/')).status,200,'L’interface web doit être servie');
    assert.equal((await call(base,null,'/api/projects')).status,401,'Un visiteur anonyme ne peut lire les projets privés');

    const cell=await login(base,'cellule@masjidcom.local','CelluleDemo!2026');
    const createdCase=await call(base,cell,'/api/social-cases','POST',{category:'Aide de test',territory:'Médéa',summary:'Résumé fictif de test.',private_name:'Identité très confidentielle',private_phone:'000',private_address:'Adresse privée',vulnerability:'Donnée sensible de test',requested_support:'Soutien ponctuel'});
    assert.equal(createdCase.status,201);
    const caseId=createdCase.data.item.id;
    const localCases=await call(base,cell,'/api/social-cases');
    assert.equal(localCases.status,200);assert.ok(localCases.data.items.some(x=>x.private_name==='Identité très confidentielle'));
    const forbiddenDecision=await call(base,cell,`/api/social-cases/${caseId}/decision`,'POST',{decision:'approved',amount:5000,rationale:'Test'});
    assert.equal(forbiddenDecision.status,403,'La cellule locale ne peut décider du financement');
    const outOfTerritory=await call(base,cell,'/api/social-cases','POST',{category:'Aide hors zone',territory:'Alger',summary:'Dossier de test',private_name:'Personne fictive',requested_support:'Soutien'});
    assert.equal(outOfTerritory.status,403,'La cellule est limitée à son territoire habilité');
    const recommendation=await call(base,cell,`/api/social-cases/${caseId}/recommendation`,'POST',{recommendation:'Vérification locale réalisée.'});
    assert.equal(recommendation.status,200);

    const donor=await login(base,'donateur@masjidcom.local','DonateurDemo!2026');
    const privateAccess=await call(base,donor,'/api/social-cases');
    assert.equal(privateAccess.status,403,'Le donateur ne peut même pas ouvrir le module social');
    const restrictedDoc=await fetch(base+`/api/documents/${'doc_fake'}/download`,{headers:{Cookie:donor.cookie}});
    assert.equal(restrictedDoc.status,403,'Un document privé reste non accessible au donateur');
    const published=await call(base,donor,'/api/campaigns');
    const donationCampaign=published.data.items.find(x=>x.type==='donation'&&x.status==='published');
    assert.ok(donationCampaign,'Une campagne de don fictive est disponible');
    const pledge=await call(base,donor,`/api/campaigns/${donationCampaign.id}/pledges`,'POST',{amount:2500,note:'Intention de test'});
    assert.equal(pledge.status,201);assert.equal(pledge.data.status,'pledge_only');

    const investor=await login(base,'investisseur@masjidcom.local','InvestisseurDemo!2026');
    const locked=await call(base,investor,'/api/campaigns/campaign-inexistante/investment-interest','POST',{amount:25000,structure:'musharaka'});
    assert.equal(locked.status,423,'Le parcours investissement reste verrouillé par défaut');

    const owner=await login(base,'porteur@masjidcom.local','PorteurDemo!2026');
    const project=await call(base,owner,'/api/projects','POST',{title:'Projet test automatisé',category:'economic',description:'Description de test',territory:'Médéa',budget:100000});
    assert.equal(project.status,201);const projectId=project.data.item.id;
    const bypass=await call(base,owner,`/api/projects/${projectId}`,'PATCH',{status:'approved'});
    assert.equal(bypass.status,403,'Un porteur ne peut pas approuver son propre projet');
    const textFile=Buffer.from('Document de test MASJIDCOM');
    const upload=await call(base,owner,'/api/documents','POST',{project_id:projectId,filename:'note-test.txt',content_type:'text/plain',content_base64:textFile.toString('base64')});
    assert.equal(upload.status,201,'Le dépôt documentaire privé fonctionne');
    const docDownload=await fetch(base+`/api/documents/${upload.data.item.id}/download`,{headers:{Cookie:owner.cookie}});
    assert.equal(docDownload.status,200);assert.equal(await docDownload.text(),'Document de test MASJIDCOM');
    assert.equal((await call(base,owner,`/api/projects/${projectId}`,'PATCH',{status:'submitted'})).status,200);
    const cellRecommendation=await call(base,cell,`/api/projects/${projectId}/review`,'POST',{recommendation:'Avis favorable de test.'});
    assert.equal(cellRecommendation.status,200);
    const commission=await login(base,'commission@masjidcom.local','CommissionDemo!2026');
    const privateDataAtCentral=await call(base,commission,'/api/social-cases');
    const centralCase=privateDataAtCentral.data.items.find(x=>x.id===caseId);
    assert.ok(centralCase);assert.equal(centralCase.private_name,undefined,'La commission ne voit pas directement les identifiants dans la liste centrale');
    const decision=await call(base,commission,`/api/social-cases/${caseId}/decision`,'POST',{decision:'approved',amount:12000,rationale:'Décision centrale documentée.'});
    assert.equal(decision.status,202,'La première décision attend une seconde approbation');
    const selfApproval=await call(base,commission,`/api/decisions/${decision.data.decision_id}/second-approval`,'POST',{});
    assert.equal(selfApproval.status,403,'Le même membre ne peut confirmer sa décision');
    const commission2=await login(base,'commission2@masjidcom.local','Commission2Demo!2026');
    const secondApproval=await call(base,commission2,`/api/decisions/${decision.data.decision_id}/second-approval`,'POST',{});
    assert.equal(secondApproval.status,200,'Un autre membre central peut confirmer');
    const projectDecision=await call(base,commission,`/api/projects/${projectId}/review`,'POST',{decision:'approved',amount:90000,rationale:'Décision centrale testée.'});
    assert.equal(projectDecision.status,202);
    const projectSecondApproval=await call(base,commission2,`/api/decisions/${projectDecision.data.decision_id}/second-approval`,'POST',{});
    assert.equal(projectSecondApproval.status,200);
    const approvedProjectDocs=await fetch(base+`/api/documents/${upload.data.item.id}/download`,{headers:{Cookie:donor.cookie}});
    assert.equal(approvedProjectDocs.status,403,'Le donateur ne peut pas télécharger les pièces internes du projet');
    const draftCampaign=await call(base,commission,'/api/campaigns','POST',{project_id:projectId,type:'donation',title:'Campagne test',summary:'Campagne de test à publier',target_amount:25000});
    assert.equal(draftCampaign.status,201);
    const publishedCampaign=await call(base,commission,`/api/campaigns/${draftCampaign.data.item.id}/publish`,'POST',{});
    assert.equal(publishedCampaign.status,202,'La publication doit également suivre la double approbation');
    const campaignSecondApproval=await call(base,commission2,`/api/decisions/${publishedCampaign.data.decision_id}/second-approval`,'POST',{});
    assert.equal(campaignSecondApproval.status,200);
    const audit=await call(base,commission,'/api/audit');assert.equal(audit.status,200);assert.ok(audit.data.items.length>=5);
  } finally {
    child.kill('SIGTERM');
    await delay(250);
    rmSync(temp,{recursive:true,force:true});
  }
});

async (page) => {
 const origin='http://127.0.0.1:51965';
 const check=(ok,msg)=>{if(!ok)throw new Error(msg)};
 const results=[];
 await page.setViewportSize({width:1440,height:1000});
 await page.goto(origin+'/contatos?period=all');
 await page.getByRole('heading',{name:'Contatos',exact:true}).waitFor();
 const first=await (await page.request.get(origin+'/api/contacts')).json();
 const sessionId=first.sessionId;
 const create=async(ref)=>{
  const r=await page.request.post(origin+'/api/contacts',{data:{sessionId,storeId:'esquina',operationId:ref,data:{reference:ref,contactName:'QA',phone:'11900000001',message:'Verificar atualização automática do admin.'}}});
  check(r.status()===201,'create '+await r.text());
  return (await r.json()).contact;
 };
 const confirm=async(id)=>{
  const r=await page.request.post(origin+'/api/contacts/'+id+'/confirm',{data:{sessionId,courierId:'rafael'}});
  check(r.ok(),'confirm '+await r.text());
 };
 const suffix=Date.now().toString().slice(-7);
 const liveRef='LIVE-'+suffix;
 const started=Date.now();
 const live=await create(liveRef);
 const liveRow=page.getByRole('row').filter({hasText:liveRef});
 await liveRow.waitFor({timeout:4000});
 results.push({name:'nova solicitação por SSE',ms:Date.now()-started,passed:true});
 const statusStarted=Date.now();
 await confirm(live.id);
 await liveRow.getByText('Conversa confirmada',{exact:true}).waitFor({timeout:4000});
 results.push({name:'mudança de status por SSE',ms:Date.now()-statusStarted,passed:true});
 const snapshot=await (await page.request.get(origin+'/api/contacts')).json();
 await page.addInitScript(({sessionId,revision})=>{
  class QuietEventSource extends EventTarget{
   onerror=null;
   constructor(){super();setTimeout(()=>this.dispatchEvent(new MessageEvent('changed',{data:JSON.stringify({sessionId,revision})})),0);}
   close(){}
  }
  window.EventSource=QuietEventSource;
 },snapshot);
 await page.reload();
 await page.getByRole('row').filter({hasText:liveRef}).waitFor();
 const missedRef='MISSED-'+suffix;
 const missedStarted=Date.now();
 const missed=await create(missedRef);
 const missedRow=page.getByRole('row').filter({hasText:missedRef});
 await missedRow.waitFor({timeout:17500});
 results.push({name:'aviso SSE perdido recuperado sem F5',ms:Date.now()-missedStarted,passed:true});
 await page.evaluate(()=>{
  Object.defineProperty(document,'visibilityState',{configurable:true,get:()=> 'hidden'});
  window.dispatchEvent(new Event('visibilitychange'));
 });
 await confirm(missed.id);
 check(await missedRow.getByText('Aguardando retorno',{exact:true}).count()===1,'status should remain before focus recovery');
 const focusStarted=Date.now();
 await page.evaluate(()=>{
  Object.defineProperty(document,'visibilityState',{configurable:true,get:()=> 'visible'});
  window.dispatchEvent(new Event('visibilitychange'));
 });
 await missedRow.getByText('Conversa confirmada',{exact:true}).waitFor({timeout:4000});
 results.push({name:'retorno à aba atualiza cache recente sem F5',ms:Date.now()-focusStarted,passed:true});
 await page.screenshot({path:'/var/lib/pandora-visual-browser/admin-live-update.png',fullPage:true});
 return {origin,realApi:true,publicWrites:false,results};
}

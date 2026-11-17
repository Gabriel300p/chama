async (page) => {
 const origin='https://chama-admin.vercel.app', api='http://127.0.0.1:4338';
 const check=(ok,msg)=>{if(!ok)throw new Error(msg)};
 const initial=await (await page.request.get(api+'/api/contacts')).json();
 let reads=0;
 await page.route(origin+'/api/**',async route=>{
  const path=route.request().url().slice(origin.length);
  if(path==='/api/contacts' && route.request().method()==='GET') reads++;
  const response=await route.fetch({url:api+path});
  await route.fulfill({response});
 });
 await page.addInitScript(({sessionId,revision})=>{
  class QuietEventSource extends EventTarget{
   onerror=null;
   constructor(){super();setTimeout(()=>this.dispatchEvent(new MessageEvent('changed',{data:JSON.stringify({sessionId,revision})})),0);}
   close(){}
  }
  window.EventSource=QuietEventSource;
 },initial);
 await page.setViewportSize({width:1440,height:1000});
 await page.goto(origin+'/contatos?period=all');
 await page.getByRole('heading',{name:'Contatos',exact:true}).waitFor({timeout:8000});
 await page.waitForFunction(()=>{
  const button=document.querySelector('button[aria-label="Atualizar contatos"]');
  return button && !button.disabled;
 });
 const reference='PUBLIC-QA-'+Date.now().toString().slice(-7);
 const started=Date.now();
 const response=await page.request.post(api+'/api/contacts',{data:{sessionId:initial.sessionId,storeId:'esquina',operationId:reference,data:{reference,contactName:'QA',phone:'11900000001',message:'Verificar atualização do admin com API isolada.'}}});
 check(response.status()===201,'create '+await response.text());
 const contact=(await response.json()).contact;
 const row=page.getByRole('row').filter({hasText:reference});
 await row.waitFor({timeout:18000});
 const recoveryMs=Date.now()-started;
 await page.evaluate(()=>{
  Object.defineProperty(document,'visibilityState',{configurable:true,get:()=> 'hidden'});
  window.dispatchEvent(new Event('visibilitychange'));
 });
 const confirmation=await page.request.post(api+'/api/contacts/'+contact.id+'/confirm',{data:{sessionId:initial.sessionId,courierId:'rafael'}});
 check(confirmation.ok(),'confirm');
 const focusStarted=Date.now();
 await page.evaluate(()=>{
  Object.defineProperty(document,'visibilityState',{configurable:true,get:()=> 'visible'});
  window.dispatchEvent(new Event('visibilitychange'));
 });
 await row.getByText('Conversa confirmada',{exact:true}).waitFor({timeout:4000});
 await page.screenshot({path:'/var/lib/pandora-visual-browser/admin-live-public.png',fullPage:true});
 return {origin,api:'isolated real API via browser routing',publicWrites:false,recoveryMs,foregroundMs:Date.now()-focusStarted,contactReads:reads,passed:true};
}

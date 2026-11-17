async (page) => {
 const origin='http://127.0.0.1:51965';
 const check=(ok,msg)=>{if(!ok)throw new Error(msg)};
 const results=[];
 const number=async key=>Number(await page.getByTestId(key).locator('.sr-only').textContent());
 const visible=async(key,value)=>page.waitForFunction(({key,value})=>{
  const node=document.querySelector('[data-testid="'+key+'"] [aria-hidden="true"]');
  return node && Number(node.textContent)===value;
 },{key,value},{timeout:4000});
 await page.emulateMedia({reducedMotion:'reduce'});
 for(const offset of [0,-120000,86400000]){
  await page.clock.setFixedTime(new Date(Date.now()+offset));
  await page.goto(origin+'/?period=today&page=1&search=&hidden=&status=all&store=all&courier=all&sort=createdAt&direction=desc&availability=all');
  await page.getByTestId('period-total').waitFor();
  const before={total:await number('period-total'),confirmed:await number('period-confirmed'),pending:await number('now-pending')};
  const snapshot=await (await page.request.get(origin+'/api/contacts')).json();
  const reference='CLOCK-'+offset+'-'+Date.now().toString().slice(-6);
  const started=Date.now();
  const response=await page.request.post(origin+'/api/contacts',{data:{sessionId:snapshot.sessionId,storeId:'esquina',operationId:reference,data:{reference,contactName:'QA',phone:'11900000001',message:'Verificar o dashboard Hoje com horário da API.'}}});
  check(response.status()===201,'create '+await response.text());
  const contact=(await response.json()).contact;
  await visible('period-total',before.total+1);
  await visible('now-pending',before.pending+1);
  const activity=page.locator('section').filter({has:page.getByRole('heading',{name:'Atividade recente',exact:true})});
  await activity.getByRole('button',{name:'Ver pedido '+reference,exact:true}).waitFor({timeout:4000});
  const creationMs=Date.now()-started;
  const confirming=Date.now();
  const confirmation=await page.request.post(origin+'/api/contacts/'+contact.id+'/confirm',{data:{sessionId:snapshot.sessionId,courierId:'rafael'}});
  check(confirmation.ok(),'confirm');
  await visible('period-confirmed',before.confirmed+1);
  await visible('now-pending',before.pending);
  await activity.locator('li').filter({hasText:'Pedido '+reference}).getByText('Conversa confirmada',{exact:true}).waitFor({timeout:4000});
  const confirmationMs=Date.now()-confirming;
  await page.reload();
  await page.getByTestId('period-total').waitFor();
  await visible('period-total',before.total+1);
  await visible('period-confirmed',before.confirmed+1);
  results.push({offsetMs:offset,creationMs,confirmationMs,afterReload:{total:await number('period-total'),confirmed:await number('period-confirmed')},passed:true});
 }
 await page.screenshot({path:'/var/lib/pandora-visual-browser/admin-clock-fixed.png',fullPage:true});
 return {origin,period:'today',realApi:true,publicWrites:false,results};
}

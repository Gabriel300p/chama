async (page) => {
 const live=await (await page.request.get('https://chama-admin.vercel.app/api/contacts')).json();
 const newest=[...live.contacts].sort((a,b)=>b.createdAt.localeCompare(a.createdAt))[0];
 const behind=Date.parse(newest.createdAt)-120000;
 await page.clock.setFixedTime(new Date(behind));
 await page.goto('https://chama-admin.vercel.app/?period=today&page=1&search=&hidden=&status=all&store=all&courier=all&sort=createdAt&direction=desc&availability=all');
 await page.getByTestId('period-total').waitFor();
 const read=async()=>({total:await page.getByTestId('period-total').innerText(),pending:await page.getByTestId('now-pending').innerText(),recentReference:await page.getByRole('button',{name:'Ver pedido '+newest.reference,exact:true}).count()});
 const before=await read();
 await page.reload();
 await page.getByTestId('period-total').waitFor();
 const reloaded=await read();
 await page.getByRole('link',{name:'Contatos',exact:true}).first().click();
 await page.getByRole('heading',{name:'Contatos',exact:true}).waitFor();
 await page.waitForFunction(()=>Boolean(document.querySelector('table')));
 return {apiReference:newest.reference,createdAt:newest.createdAt,browserClock:new Date(behind).toISOString(),before,reloaded,listHasNewest:await page.getByRole('row').filter({hasText:newest.reference}).count()};
}

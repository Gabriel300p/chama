async (page) => {
 const check = (ok, message) => { if (!ok) throw new Error(message); };
 await page.emulateMedia({ reducedMotion: 'reduce' });
 const errors = [];
 page.on('pageerror', e => errors.push(e.message));
 const results = [];
 for (const width of [1440, 390, 320]) {
  await page.setViewportSize({ width, height: 1000 });
  await page.goto('http://127.0.0.1:51964/?scenario=empty');
  const phone = page.getByLabel('Telefone com DDD');
  await phone.fill('');
  await phone.pressSequentially('11987654321');
  check(await phone.inputValue() === '(11) 98765-4321', 'mask typing ' + width);
  await phone.press('Backspace');
  check(await phone.inputValue() === '(11) 9876-5432', 'mask 11 to 10 digits');
  await phone.fill('(21) 99876-5432');
  check(await phone.inputValue() === '(21) 99876-5432', 'formatted paste');
  await phone.evaluate(e => e.setSelectionRange(11,11));
  await phone.press('Backspace');
  check(await phone.inputValue() === '(21) 9987-5432', 'backspace separator');
  await phone.fill('2134567890');
  check(await phone.inputValue() === '(21) 3456-7890', 'landline');
  await phone.evaluate(e => e.setSelectionRange(9,9));
  await phone.press('Delete');
  check((await phone.inputValue()).replace(/\D/g,'') === '213456890', 'delete separator');
  await phone.fill('11987654321');
  await phone.evaluate(e => e.setSelectionRange(6,7));
  await phone.press('4');
  check(await phone.inputValue() === '(11) 94765-4321', 'middle edit');
  check(await phone.evaluate(e => e.selectionStart) === 7, 'middle cursor');
  await page.getByLabel('Seu nome (opcional)').focus();
  await page.keyboard.press('Tab');
  const focus = await phone.evaluate(input => {
   const rect=input.getBoundingClientRect(), style=getComputedStyle(input);
   const extent=parseFloat(style.outlineWidth)+parseFloat(style.outlineOffset);
   const clipped=[];
   for(let node=input.parentElement;node;node=node.parentElement){
    const s=getComputedStyle(node), r=node.getBoundingClientRect();
    if(/hidden|clip|auto|scroll/.test(s.overflowX) && (rect.left-extent < r.left-.5 || rect.right+extent > r.right+.5)) clipped.push(node.className);
    if(/hidden|clip|auto|scroll/.test(s.overflowY) && (rect.top-extent < r.top-.5 || rect.bottom+extent > r.bottom+.5)) clipped.push(node.className);
   }
   return {visible:input.matches(':focus-visible'),extent,clipped};
  });
  check(focus.visible && focus.clipped.length === 0, 'focus clipped: ' + JSON.stringify(focus));
  const button=page.getByRole('button',{name:'Revisar solicitação',exact:true});
  const contrast=await button.evaluate(el => {
   const s=getComputedStyle(el);
   const rgb=x => x.match(/[\d.]+/g).slice(0,3).map(Number);
   const lum=c=>rgb(c).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4}).reduce((n,v,i)=>n+v*[.2126,.7152,.0722][i],0);
   const ratio=(a,b)=>(Math.max(a,b)+.05)/(Math.min(a,b)+.05);
   return {color:s.color, background:s.backgroundColor,padding:s.paddingInline,ratio:ratio(lum(s.color),lum(s.backgroundColor)),icon:getComputedStyle(el.querySelector('svg')).color};
  });
  check(contrast.ratio>=4.5 && contrast.icon===contrast.color && contrast.padding==='12px','button contrast');
  await phone.scrollIntoViewIfNeeded();
  await page.screenshot({path:'/var/lib/pandora-visual-browser/loja-phone-'+width+'.png',fullPage:true});
  check(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow');
  await page.getByLabel('Referência do pedido').fill('PHONE-1045');
  await page.getByLabel('O que precisa combinar?').fill('Combinar o retorno pelo telefone atualizado.');
  await button.click();
  await page.getByRole('heading',{name:'Tudo certo para chamar?'}).waitFor();
  check(await page.getByText('(11) 94765-4321',{exact:true}).count()>0,'review phone');
  await page.getByRole('button',{name:'Editar dados',exact:true}).click();
  await phone.waitFor();
  check(await phone.inputValue()==='(11) 94765-4321','edit preserves mask');
  await phone.fill('');
  await phone.pressSequentially('21912345678');
  check(await phone.inputValue()==='(21) 91234-5678','change phone again');
  await page.getByRole('button',{name:'Revisar solicitação',exact:true}).click();
  await page.getByRole('button',{name:'Confirmar e pedir retorno',exact:true}).click();
  const toast=page.locator('[data-slot="toast"]');
  await toast.waitFor();
  await toast.hover();
  check((await toast.innerText()).includes('Chama enviado!'),'toast title');
  const shape=await toast.evaluate(el=>{const s=getComputedStyle(el);return {background:s.backgroundColor,radius:s.borderRadius,font:getComputedStyle(el.querySelector('h3')).fontFamily};});
  check(shape.background==='rgb(23, 25, 27)' && !shape.font.includes('Bricolage'),'standard admin toast: '+JSON.stringify(shape));
  await page.screenshot({path:'/var/lib/pandora-visual-browser/loja-toast-'+width+'.png',fullPage:true});
  await toast.getByRole('button',{name:'Fechar notificação',exact:true}).click();
  await toast.waitFor({state:'detached'});
  results.push({width,focus,contrast,toast:shape,passed:true});
 }
 check(errors.length===0,'page errors: '+errors.join(';'));
 return {results,errors};
}

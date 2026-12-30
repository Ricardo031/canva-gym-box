import {chromium} from 'playwright-core'
import sharp from 'sharp'
const browser=await chromium.launch({channel:'msedge',headless:true})
const page=await browser.newPage()
page.setDefaultTimeout(3500)
page.on('pageerror',console.error)
const shot=async name=>{
 await page.waitForTimeout(260)
 const data=await page.screenshot()
 await sharp(data).resize({width:Math.min(950,page.viewportSize().width)}).png().toFile('.impeccable/review/'+name+'.png')
}
try{
 for(const width of [1500,1024,390,320]){
 await page.setViewportSize({width,height:width>1000?960:844})
 await page.goto(process.argv[2] || new URL('./Canva-Gym-Box.html',import.meta.url).href)
 await page.waitForSelector('astro-island:not([ssr])')
 await page.evaluate(()=>document.fonts.ready)
 console.log(width,await page.evaluate(()=>[document.body.scrollWidth,document.querySelector('h1').scrollWidth,document.querySelector('h1 span').getBoundingClientRect().right]))
 await shot(width)
 if(width===1024||width===320) continue
 const click=t=>page.getByText(t,{exact:true}).filter({visible:true}).last().click()
 await click('Ver planes')
 await shot('plans'+width)
 for(const label of ['Base','Ilimitado']){
   await click('Elegir '+label)
   if(!(await page.locator('dialog dl').innerText()).includes(label)) throw Error(label)
   await page.keyboard.press('Escape')
 }
 await click('Trimestral')
 await click('Elegir Pro')
 await shot('cycle'+width)
 await click('Continuar')
 await click('Usar datos de ejemplo')
 await click('Continuar al pago')
 if(width===390){
 await click('WhatsApp')
 await shot('chat')
 await click('Abrir enlace de pago')
 }
 await page.check('input[type=checkbox]')
 await page.locator('dialog .primary').click()
 await page.waitForSelector('dialog img')
 await shot('pass'+width)
 await click('Finalizar')
  await page.locator('[data-start]').click()
 await click('Continuar')
 await click('Continuar al pago')
 if(!await page.locator('input[aria-invalid=true]').count())throw Error('Validation')
 await page.getByText('Sí',{exact:true}).first().click()
 if(!await page.locator('.warning').isVisible())throw Error('PAR-Q')
 await page.keyboard.press('Escape')
 await click('Anual')
 await shot('annual'+width)
 if(width<900)await page.locator('#menu').click()
 await click('Horarios WOD')
 await shot('summary'+width)
 await click('Ver entrenamiento por día')
 await page.getByRole('button',{name:'Sábado'}).click()
 if(await page.locator('#horarios li').count()!==2)throw Error('Sábado')
 await page.locator('#horarios details').evaluate(el=>el.scrollIntoView())
 await shot('hours'+width)
 for(const id of ['benefits-title','box','opiniones','ubicacion']){
  await page.locator('#'+id).evaluate(el=>el.scrollIntoView())
  await shot(id+width)
 }
 }
}finally{await browser.close()}







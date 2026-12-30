<script>
 import {onMount,tick} from 'svelte'
 import {Check,ArrowUpRight,ArrowLeft,X,MessageCircle,CreditCard,Download} from '@lucide/svelte'
 import {plans,cycles,fee,money,amount,nextDebit,questions} from './plans'
 let plan=1,cycle=1,dialog,step=1,now=new Date(),name='',phone='',answers=[],tried=false
 let chat=false,link=false,authorized=false,busy=false,qr='',error='',token=''
 $: [period,frequency,,discount]=cycles[cycle]
 $: [label,,classes,access]=plans[plan]
 $: price=amount(plan,cycle)
 $: total=money(price+fee)
 $: date=nextDebit(cycle,now).toLocaleDateString('es-CO',{dateStyle:'long'})
 $: badName=name.trim().length<2
 $: badPhone=!/^(57)?3\d{9}$/.test(phone.replace(/[ +()-]/g,''))
 $: flagged=answers.includes('Sí')
 $: missing=questions.some((_,i)=>!answers[i])
 onMount(()=>{
   const button=document.querySelector('[data-start]')
   button.addEventListener('click',start)
   return ()=>button.removeEventListener('click',start)
 })
 function start(){
   now=new Date()
   name='';phone='';answers=[];tried=false;chat=false;qr='';token=''
   dialog.showModal()
   go(1)
 }
 async function go(n){
   step=n;authorized=false;link=false;error=''
   await tick()
   dialog.scrollTop=0
   dialog.querySelector('h2').focus({preventScroll:true})
 }
 async function proceed(){
   tried=true
   await tick()
   if(badName||badPhone||flagged||missing){
     dialog.querySelector('[aria-invalid="true"], .warning')?.focus()
     return
   }
   go(3)
 }
 async function pay(){
   if(!authorized||busy)return
   busy=true
   try{
     const {default:QR}=await import('qrcode')
     const id=Array.from(crypto.getRandomValues(new Uint32Array(2))).join('-')
     const image=await QR.toDataURL('CANVA-GYM-BOX:DEMO:'+id,{width:320,color:{dark:'#0A1628'}})
     if(!dialog.open)return
     token='demo_'+id
     qr=image
     go(4)
   }catch{error='No se pudo generar el pase. Intenta de nuevo.'}
   finally{busy=false}
 }
</script>

{#snippet selector()}
 <div class="cycles" role="group" aria-label="Frecuencia de pago">
 {#each cycles as c,i}
   <button aria-pressed={cycle===i} onclick={()=>cycle=i}>{c[0]}</button>
 {/each}
 </div>
{/snippet}
{#snippet choose()}
 <select aria-label="Plan de entrenamiento" bind:value={plan}>
 {#each plans as p,i}<option value={i}>Plan {p[0]}</option>{/each}
 </select>
{/snippet}
<div class="section-head">
 <h2>Elige tu <span>plan</span></h2>
 {@render selector()}
</div>
<p>Tarifas de ejemplo en COP · Matrícula única de {money(fee)}</p>
<div class="plans" aria-live="polite">
 {#each plans as p,i}
  <article class:chosen={plan===i}>
    <div class="flex items-center justify-between"><h3>{p[0]}</h3>{#if plan===i}<small>Seleccionado</small>{/if}</div>
    <div class="rate"><strong>{money(amount(i,cycle))}</strong> {frequency}</div>
    {#if discount}<small class="saving">Ahorras {discount}% frente al mensual</small>{/if}
    <ul>{#each [p[2],p[3],'Entrenamiento guiado','Pase de acceso QR'] as item}
      <li><Check size={18} strokeWidth={3}/>{item}</li>
    {/each}</ul>
    <button class:primary={plan===i} onclick={()=>{plan=i;start()}}>Elegir {p[0]} <ArrowUpRight size={20}/></button>
  </article>
 {/each}
</div>
<dialog bind:this={dialog} aria-labelledby="title" oncancel={e=>{if(busy)e.preventDefault()}}>
 <div class="flex items-center justify-between">
   <b>Demo · Paso {step} de 4</b>
   <button aria-label="Cerrar" disabled={busy} onclick={()=>dialog.close()}><X/></button>
 </div>
 <div class="progress"><div style:width={step*25+'%'}></div></div>
 <h2 id="title" tabindex="-1">{['Tu inscripción','Tus datos','Método de pago','Tu pase de acceso'][step-1]}</h2>
 {#if step===1}
   <div class="flex items-center justify-between gap-2">{@render choose()}<span>{classes}</span></div>
   {@render selector()}
 {/if}
 {#if step===1||step===3}
   <dl aria-live="polite">
   <div><dt>{label} · {period} {discount?'(−'+discount+'%)':''}</dt><dd>{money(price)}</dd></div>
   <div><dt>Matrícula única</dt><dd>{money(fee)}</dd></div>
   <div class="total"><dt>Total hoy en COP</dt><dd>{total}</dd></div>
   <div><dt>Próximo débito automático</dt><dd>{date}</dd></div>
   <div><dt>Renovación {frequency}</dt><dd>{money(price)}</dd></div>
   </dl>
 {/if}
 {#if step===1}
   <p>Prueba la inscripción sin cargos. Podrás pagar en la web o abrir un enlace desde WhatsApp.</p>
   <button class="primary w-full" onclick={()=>go(2)}>Continuar</button>
 {:else if step===2}
   <button class="example" onclick={()=>{name='Andrea Pérez';phone='3000000000';answers=questions.map(()=>'No')}}>Usar datos de ejemplo</button>
   <form onsubmit={e=>{e.preventDefault();proceed()}} novalidate>
     <div class="grid gap-3 sm:grid-cols-2">
       <label>Nombre completo<input autocomplete="off" maxlength="70" bind:value={name} aria-invalid={!!(tried||name)&&badName}/>
       {#if (tried||name)&&badName}<small>Escribe tu nombre.</small>{/if}</label>
       <label>Celular de Colombia<input type="tel" autocomplete="off" maxlength="18" bind:value={phone} aria-invalid={!!(tried||phone)&&badPhone}/>
       {#if (tried||phone)&&badPhone}<small>Usa 10 dígitos que empiecen por 3.</small>{/if}</label>
     </div>
     <h3>Tamizaje PAR-Q</h3>
     <p>Versión ilustrativa. Usa datos ficticios. Las respuestas no se envían ni se guardan.</p>
     {#each questions as q,i}
       <div class="question" role="group" aria-label={q}>
       <span>{q}</span>
       {#each ['Sí','No'] as value}
         <button type="button" aria-pressed={answers[i]===value} aria-invalid={tried&&!answers[i]} onclick={()=>answers[i]=value}>{value}</button>
       {/each}
       </div>
     {/each}
     {#if flagged}<p class="warning" tabindex="-1" role="alert">Inscripción en pausa. Revisa tu caso con un profesional antes de continuar. <a href="https://eparmedx.com/" target="_blank" rel="noreferrer">Ver PAR-Q+ oficial</a></p>
     {:else if tried&&missing}<p role="alert">Responde todas las preguntas para continuar.</p>{/if}
     <button class="primary w-full" disabled={flagged}>Continuar al pago</button>
   </form>
 {:else if step===3}
   <div class="cycles">
     <button aria-pressed={!chat} disabled={busy} onclick={()=>{chat=false;authorized=false}}><CreditCard/>En la web</button>
     <button aria-pressed={chat} disabled={busy} onclick={()=>{chat=true;link=false;authorized=false}}><MessageCircle/>WhatsApp</button>
   </div>
   {#if chat&&!link}
     <small>Vista previa para {phone} · No se enviará ningún mensaje</small>
     <div class="message"><b>Canva Gym Box</b>
     <p>Hola, {name.trim().split(' ')[0]}. Tu inscripción al plan {label} ({period.toLowerCase()}) está pendiente. Paga {total} con matrícula incluida para activar tu pase.</p>
     <button class="example" onclick={()=>link=true}>Abrir enlace de pago <ArrowUpRight/></button></div>
   {:else}
     <div class="message">
     <b>{chat?'Enlace de WhatsApp':'Pago directo'} · Tarjeta de prueba •••• 4242</b>
     <p>Simulación de tokenización y débito automático. No se hará ningún cargo.</p>
     </div>
     <label class="flex gap-3 items-start"><input type="checkbox" bind:checked={authorized} disabled={busy}/>Autorizo el pago simulado de {total} y la renovación por {money(price)} {frequency}.</label>
     {#if error}<p role="alert">{error}</p>{/if}
     <button class="primary w-full" disabled={!authorized||busy} onclick={pay}>{busy?'Generando pase…':'Simular pago de '+total}</button>
   {/if}
 {:else}
   <div class="text-center">
   <b>Pago simulado aprobado · {total}</b>
   <p>{name} · {label} · {period}</p>
   <img class="mx-auto w-56" src={qr} alt="Pase QR de demostración"/>
   <p>Canva Gym Box · Sin validez de ingreso</p>
   <small>{chat?'WhatsApp':'Web'} · Token de prueba {token}</small>
   <a class="btn primary w-full" href={qr} download="Canva-Gym-Box-demo.png"><Download/>Descargar QR</a>
   <button onclick={()=>dialog.close()}>Finalizar</button>
   </div>
 {/if}
 {#if step===2||step===3}<button disabled={busy} onclick={()=>chat&&link?(link=false,authorized=false):go(step-1)}><ArrowLeft size={18}/>Volver</button>{/if}
</dialog>


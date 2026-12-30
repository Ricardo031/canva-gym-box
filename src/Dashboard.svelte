<script>
 import {onMount,tick} from 'svelte'
 import {CalendarDays,Wallet,Clock3,ChartPie,Search,MessageCircle,Send,CheckCheck,X,RotateCcw,Check,ArrowLeft} from '@lucide/svelte'
 import {money} from './plans'
 import {demoMonths,summarize} from './ledger'

 let months=demoMonths(),index=0,paidTab=false,query='',actions={},modal,person,mode='',message='',notice=''
 const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()
 const key=m=>'canva-demo-'+m[0].label+'-'+m[0].cutoff
 onMount(()=>{
   months=demoMonths()
   try{actions=JSON.parse(sessionStorage.getItem(key(months))||'{}')}catch{}
 })
 $: month=months[index]
 $: totals=summarize(month,actions)
 $: list=(paidTab?totals.paid:totals.pending).filter(r=>normalize(r.name).includes(normalize(query)))
 function save(next){
   actions=next
   try{sessionStorage.setItem(key(months),JSON.stringify(next))}catch{}
 }
 function changeTab(paid){paidTab=paid;query='';notice=''}
 function dueDate(r){return r.day+' '+month.short.replace('.','')}
 async function show(r,view){
   notice=''
   person=r
   mode=view
   if(view==='compose'){
     message='Hola, '+r.name.split(' ')[0]+'. Te saludamos de Canva Gym Box. Tienes un pago pendiente de '+money(r.value)+' COP por tu plan '+r.plan+' ('+r.period.toLowerCase()+'), con vencimiento el '+r.day+' de '+month.label.toLowerCase()+'. ¿Te compartimos el enlace de pago? Si ya pagaste, avísanos para revisarlo. ¡Gracias!'
   }
   await tick()
   if(!modal.open)modal.showModal()
   modal.scrollTop=0
   modal.querySelector('h2').focus()
 }
 function send(){
   if(!message.trim())return
   save({...actions,[person.id]:{reminded:true}})
   show(person,'sent')
 }
 function receive(){
   save({...actions,[person.id]:{...actions[person.id],paid:true,day:month.cutoff}})
   query='';notice='Pago simulado de '+person.name+' por '+money(person.value)+'. Recaudo actualizado.'
   modal.close()
 }
</script>

<div class="row heading">
 <h1>Resumen de <span>cobros</span></h1>
 <label class="period"><CalendarDays size={19}/><select aria-label="Mes del informe" bind:value={index} onchange={()=>changeTab(false)}>
 {#each months as m,i}<option value={i}>{m.label}</option>{/each}
 </select></label>
</div>
<p class="caption">Corte al {month.cutoff} de {month.label.toLowerCase()} · Valores en COP · Datos ficticios</p>
<section class="metrics" aria-label="Balance mensual" aria-live="polite">
 <div class="income">
  <h2><Wallet/>Recaudado en el mes</h2>
  <strong>{money(totals.received)}</strong>
  <small>{totals.paid.length} pagos recibidos</small>
  <svg class="trend" viewBox="0 0 200 64" role="img" aria-label="Recaudo acumulado hasta el día de corte" preserveAspectRatio="none">
   <polygon points={'0,64 '+totals.line+' 200,64'} fill="#e6eeff"/>
   <polyline points={totals.line} fill="none" stroke="#0D3B9E" stroke-width="3" vector-effect="non-scaling-stroke"/>
  </svg>
 </div>
 <div>
  <h2><Clock3/>Por cobrar</h2>
  <strong>{money(totals.due)}</strong>
  <small>{totals.pending.length} {totals.pending.length===1?'socio pendiente':'socios pendientes'}</small>
 </div>
 <div>
  <h2><ChartPie/>Meta de recaudo</h2>
  <strong>{totals.percent}%</strong>
  <small>de {money(totals.received+totals.due)}</small>
  <div class="meter"><div style:width={totals.percent+'%'}></div></div>
 </div>
</section>

<section class="ledger" aria-label="Pagos de socios">
 <div class="row tools">
  <div class="filters">
   <button aria-pressed={!paidTab} onclick={()=>changeTab(false)}>Pendientes <b>{totals.pending.length}</b></button>
   <button aria-pressed={paidTab} onclick={()=>changeTab(true)}>Pagados <b>{totals.paid.length}</b></button>
  </div>
  <label class="search"><Search size={18}/><input type="search" aria-label="Buscar socio" placeholder="Buscar socio" bind:value={query}/></label>
 </div>
 {#if notice}<p class="notice" role="status"><Check size={18}/>{notice}</p>{/if}
 <table>
  <thead><tr><th>Socio</th><th>Plan</th><th>{paidTab?'Fecha de pago':'Vencimiento'}</th><th>Valor</th><th>{paidTab?'Estado':'Recordatorio'}</th></tr></thead>
  <tbody>
   {#each list as r (r.id)}
    <tr>
     <td class="member"><div><span aria-hidden="true">{r.name.split(' ').map(n=>n[0]).join('')}</span><div><b>{r.name}</b><small>{r.phone}</small></div></div></td>
     <td class="plan">{r.plan} · {r.period}</td>
     <td class="date"><span>{paidTab?'Pagó':'Vence'} </span>{dueDate(r)}</td>
     <td class="value">{money(r.value)}</td>
     <td class="action">
      {#if paidTab}<span class="done"><CheckCheck size={18}/>Pagado</span>
      {:else}
       <button class="remind" aria-label={'WhatsApp para '+r.name} onclick={()=>show(r,'compose')}>
        {#if r.reminded}<CheckCheck size={18}/>Envío simulado{:else}<MessageCircle size={18}/>WhatsApp{/if}
       </button>
      {/if}
     </td>
    </tr>
   {/each}
  </tbody>
 </table>
 {#if !list.length}
  <div class="empty">{#if query}Sin resultados para «{query}». <button onclick={()=>query=''}>Borrar búsqueda</button>{:else}Todos los pagos del mes están al día.{/if}</div>
 {/if}
</section>
<div class="row end">
 <small>La demo no envía mensajes ni realiza cobros.</small>
 <button onclick={()=>show(null,'reset')}><RotateCcw size={16}/>Reiniciar demo</button>
</div>

<dialog bind:this={modal} aria-labelledby="dialog-title">
 <div class="row"><span class="demo">Simulación</span><button aria-label="Cerrar" onclick={()=>modal.close()}><X/></button></div>
 {#if mode==='reset'}
  <h2 id="dialog-title" tabindex="-1">¿Reiniciar la demo?</h2>
  <p>Se borrarán los recordatorios y pagos simulados de los tres meses en esta pestaña.</p>
  <button class="primary wide" onclick={()=>{save({});index=0;changeTab(false);modal.close()}}>Reiniciar demo</button>
  <button class="wide" onclick={()=>modal.close()}>Cancelar</button>
 {:else if person}
  <h2 id="dialog-title" tabindex="-1">{mode==='compose'?'Recordatorio por WhatsApp':mode==='sent'?'Envío simulado':'Simular pago recibido'}</h2>
  <div class="recipient"><b>{person.name}</b><small>{person.phone} · {person.plan} {person.period.toLowerCase()} · {money(person.value)}</small></div>
  {#if mode==='compose'}
   <label class="editor">Mensaje para el socio
    <textarea maxlength="500" bind:value={message}></textarea>
   </label>
   <small>Puedes editar el texto. No se enviará ningún mensaje real.</small>
   <button class="primary wide" disabled={!message.trim()} onclick={send}><Send size={18}/>Simular envío</button>
   <button class="wide" onclick={()=>show(person,'payment')}>Simular pago recibido</button>
  {:else if mode==='sent'}
   <div class="bubble">{message}<CheckCheck size={18}/></div>
   <small>El saldo sigue pendiente hasta registrar el pago.</small>
   <button class="primary wide" onclick={()=>show(person,'payment')}>Simular pago recibido</button>
   <button class="wide" onclick={()=>modal.close()}>Volver al panel</button>
  {:else}
   <p>Se sumarán <b>{money(person.value)}</b> al recaudo de {month.label.toLowerCase()} y el socio pasará a Pagados. No se moverá dinero real.</p>
   <button class="primary wide" onclick={receive}>Confirmar pago simulado</button>
   <button class="wide" onclick={()=>modal.close()}><ArrowLeft size={16}/>Cancelar</button>
  {/if}
 {/if}
</dialog>


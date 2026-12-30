<script>
 import {days,schedule} from './plans'
 import {Sunrise,Sunset,CalendarDays,ChevronDown} from '@lucide/svelte'
 let day=0
 const slots=[
   [Sunrise,'Lunes a viernes','Mañana',schedule.filter(row=>row[0]<'12')],
   [Sunset,'Lunes a viernes','Tarde',schedule.filter(row=>row[0]>='12')],
   [CalendarDays,'Sábado','Mañana',schedule.filter(row=>row[6])]
 ]
</script>
<section id="horarios">
 <div class="wrap block">
  <div class="section-head">
   <h2>Horarios <span>WOD</span></h2>
   <small>Clases de 60 minutos · Horario de ejemplo</small>
  </div>
  <div class="slots">
   {#each slots as [Icon,daysLabel,period,rows]}
    <div>
     <svelte:component this={Icon} size={26}/>
     <b>{daysLabel} · {period}</b>
     <strong>{rows.map(row=>row[0]).join('  ·  ')}</strong>
    </div>
   {/each}
  </div>
  <details>
   <summary>Ver entrenamiento por día <ChevronDown size={20}/></summary>
   <div class="days" role="group" aria-label="Día de entrenamiento">
    {#each days as name,i}
     <button aria-label={name} aria-pressed={day===i} onclick={()=>day=i}>{name.slice(0,3)}</button>
    {/each}
   </div>
   <ul aria-live="polite" aria-label={days[day]}>
    {#each schedule as row}
     {#if row[day+1]}<li><time>{row[0]}</time>{row[day+1]}</li>{/if}
    {/each}
   </ul>
  </details>
 </div>
</section>

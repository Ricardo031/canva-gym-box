<script>
 import {ScanLine, Dumbbell, Activity, UsersRound} from '@lucide/svelte'
 const items=[
   [ScanLine,'Guía del coach','Aprende cada movimiento con correcciones de postura y técnica.','Entrenadora guiando una sentadilla con pesa rusa'],
   [Dumbbell,'Más fuerza','Ajusta el peso de la barra según tu nivel y progresa a tu ritmo.','Atleta practicando peso muerto con barra'],
   [Activity,'Resistencia','Alterna ejercicios y descansos en circuitos de cardio.','Atleta haciendo subidas al cajón'],
   [UsersRound,'Comunidad','Entrena en pareja y comparte los retos de equipo del sábado.','Grupo de compañeros al terminar la clase']
 ]
</script>
<section class="benefits" aria-labelledby="benefits-title">
 <h2 id="benefits-title">Lo que ganas <span>al entrenar</span></h2>
 <div class="benefit-grid">
  {#each items as [Icon,title,copy,alt],i}
   <article>
    <img loading="lazy" width="619" height="619" src={'/benefit-'+i+'.webp'} {alt}/>
    <h3><svelte:component this={Icon} strokeWidth={2}/>{title}</h3>
    <p>{copy}</p>
   </article>
  {/each}
 </div>
 <small>Imágenes ilustrativas de los entrenamientos.</small>
</section>

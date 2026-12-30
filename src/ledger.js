import {amount,plans,cycles} from './plans.js'

const first=['Valentina','Andrés','Laura','Nicolás','Daniela','Mateo','Camila','David','Carolina','Juan','Isabella','José','Sofía','Luis','Ana','Santiago','Juliana','Felipe','María','Carlos']
const last=['Rojas','Mendoza','Castillo','Díaz','Herrera','Gómez','Vargas','Torres','Martínez','Ruiz','Pérez','Acosta','Reyes','Santos','Ortiz','Molina','Cruz','Moreno','Mejía','Vega']

export function demoMonths(now=new Date()){
  const [year,month,today]=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Bogota'}).format(now).split('-').map(Number)
  return Array.from({length:3},(_,offset)=>{
    const date=new Date(year,month-1-offset,1)
    const cutoff=offset?new Date(year,month-offset,0).getDate():today
    const label=date.toLocaleDateString('es-CO',{month:'long',year:'numeric'}).replace(' de ',' ')
    const count=[46,42,39][offset], unpaid=[6,4,3][offset]
    const rows=Array.from({length:count},(_,i)=>{
      const p=[1,0,2,1,0,1,2][i%7], c=i%13===3?2:i%9===4?0:1
      const day=i<unpaid?Math.max(1,cutoff-(unpaid-i-1)*2):1+((i*7+Math.floor(i/5)*3)%cutoff)
      return {id:offset+'-'+i,name:first[i%20]+' '+last[(i+Math.floor(i/20)*7)%20],
        plan:plans[p][0],period:cycles[c][0],value:amount(p,c),day,paid:i>=unpaid,
        phone:'+57 3•• ••• '+String(1032+i*67)}
    })
    return {label:label[0].toUpperCase()+label.slice(1),short:date.toLocaleDateString('es-CO',{month:'short'}),cutoff,rows}
  })
}

export function summarize(month,actions={}){
 const records=month.rows.map(r=>({...r,...actions[r.id]}))
 const pending=records.filter(r=>!r.paid)
 const paid=records.filter(r=>r.paid).sort((a,b)=>b.day-a.day)
 const sum=rows=>rows.reduce((a,r)=>a+r.value,0)
 const received=sum(paid),due=sum(pending)
 let running=0
 const points=Array.from({length:month.cutoff},(_,i)=>{
   running+=sum(paid.filter(r=>r.day===i+1))
   return [(i+1)*200/month.cutoff,60-56*running/(received||1)].join(',')
 })
 return {pending,paid,received,due,percent:Math.round(100*received/((due+received)||1)),line:'0,60 '+points.join(' ')}
}

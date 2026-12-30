export const fee = 30000
export const cycles = [
  ['Quincenal','cada 15 días',0,0],
  ['Mensual','cada mes',1,0],
  ['Trimestral','cada 3 meses',3,10],
  ['Anual','cada año',12,20]
]
export const plans = [
  ['Base',100000,'2 clases por semana','Acceso de lunes a viernes'],
  ['Pro',140000,'4 clases por semana','Acceso de lunes a sábado'],
  ['Ilimitado',180000,'Clases ilimitadas','Acceso de lunes a sábado']
]
export function amount(plan,cycle) {
  const [,,months,discount] = cycles[cycle]
  return Math.round(plans[plan][1]*(months || .5)*(100-discount)/100)
}
export function nextDebit(cycle,now=new Date()){
  const date = new Date(now)
  const months = cycles[cycle][2]
  if(!months) date.setDate(date.getDate()+15)
  else {
    date.setMonth(date.getMonth()+months+1,0)
    date.setDate(Math.min(now.getDate(),date.getDate()))
  }
  return date
}

export const money = n => '$'+n.toLocaleString('es-CO')
export const questions = [
  '¿Tienes un diagnóstico cardíaco o de hipertensión?',
  '¿Sientes dolor en el pecho en reposo o al hacer ejercicio?',
  '¿Has tenido desmayos o pérdida de equilibrio por mareos en el último año?',
  '¿Tienes otra enfermedad crónica diagnosticada?',
  '¿Tomas medicamentos recetados para una enfermedad crónica?',
  '¿Has tenido en el último año alguna lesión muscular, ósea o articular que pueda empeorar con la actividad?',
  '¿Te han indicado que solo hagas ejercicio con supervisión médica?'
]
export const days=['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado']
export const schedule=[
  ['05:00','Fuerza','Cardio','Técnica','Fuerza','Circuito',null],
  ['06:00','Circuito','Fuerza','Cardio','Técnica','Fuerza','Parejas'],
  ['07:00','Fuerza','Cardio','Técnica','Fuerza','Circuito','Equipo'],
  ['17:00','Circuito','Fuerza','Cardio','Técnica','Fuerza',null],
  ['18:00','Fuerza','Cardio','Técnica','Fuerza','Circuito',null],
  ['19:00','Circuito','Fuerza','Cardio','Técnica','Fuerza',null]
]

import {test} from 'node:test'
import assert from 'node:assert/strict'
import {amount,nextDebit} from './src/plans.js'
test('Tarifas de ejemplo',()=>{
  assert.deepEqual([0,1,2,3].map(c=>amount(1,c)),[70000,140000,378000,1344000])
})
test('Fechas de renovación',()=>{
  for(const [cycle,date,expected] of [
    [0,'2026-12-24','2027-01-08'],[1,'2028-01-31','2028-02-29'],
    [2,'2026-11-30','2027-02-28'],[3,'2028-02-29','2029-02-28']
  ]) assert.equal(nextDebit(cycle,new Date(date+'T12:00:00')).toLocaleDateString('sv-SE'),expected)
})

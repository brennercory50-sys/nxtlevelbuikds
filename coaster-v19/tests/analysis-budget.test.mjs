import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { reserveAnalysis } from '../analysis-budget.mjs';

function fixture(t) {
  const dir=mkdtempSync(join(tmpdir(),'nxt-budget-'));
  t.after(()=>rmSync(dir,{recursive:true,force:true}));
  return join(dir,'budget.json');
}
const at=s=>new Date('2026-12-'+s+'Z');
test('persistent reservations enforce hourly and daily caps across calls',t=>{
  const file=fixture(t);
  assert.equal(reserveAnalysis(file,3,2,at('25T12:00:00')),true);
  assert.equal(reserveAnalysis(file,3,2,at('25T12:30:00')),true);
  assert.equal(reserveAnalysis(file,3,2,at('25T12:59:00')),false);
  assert.equal(reserveAnalysis(file,3,2,at('25T13:00:00')),true);
  assert.equal(reserveAnalysis(file,3,2,at('25T14:00:00')),false);
  assert.equal(reserveAnalysis(file,3,2,at('26T00:00:00')),true);
});
test('missing path, missing directory, disabled caps and corrupt state fail closed',t=>{
  const file=fixture(t),now=at('25T12:00:00');
  assert.equal(reserveAnalysis(undefined,5,5,now),false);
  assert.equal(reserveAnalysis(file+'/missing/budget.json',5,5,now),false);
  assert.equal(reserveAnalysis(file,0,5,now),false);
  writeFileSync(file,'not json');
  assert.equal(reserveAnalysis(file,5,5,now),false);
  writeFileSync(file,JSON.stringify({day:'2026-12-25',hour:'2026-12-25T14',daily:2,hourly:1}));
  assert.equal(reserveAnalysis(file,5,5,now),false);
});

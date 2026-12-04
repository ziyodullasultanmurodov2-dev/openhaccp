const test=require('node:test');const assert=require('node:assert/strict');const {assess,toCSV}=require('../core.js');
test('all matrix cells',()=>{for(let s=1;s<=3;s++)for(let l=1;l<=3;l++)assert.equal(assess(s,l).score,s*l)});
test('severe impact always high',()=>{for(let l=1;l<=3;l++)assert.equal(assess(3,l).priority,'High')});
test('illustrative priority thresholds',()=>{assert.equal(assess(1,1).priority,'Lower');assert.equal(assess(2,2).priority,'Medium');assert.equal(assess(2,3).priority,'High')});
test('invalid input rejected',()=>{for(const n of [0,4,1.5,NaN,'2'])assert.throws(()=>assess(n,2),RangeError)});
test('CSV escaping and Unicode',()=>{const csv=toCSV([{step:'Tomato, "fresh"',hazard:'Опасность'}]);assert.ok(csv.includes('"Tomato, ""fresh"""'));assert.ok(csv.includes('Опасность'))});
test('CSV formula neutralization',()=>{for(const x of ['=1+1',' +cmd','@SUM(A1)','-2','\tunsafe'])assert.ok(toCSV([{step:x}]).includes('"\''+x+'"'))});

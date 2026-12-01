const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../dist');
global.window = global;
for (const file of ['structures', 'circuits', 'conditioning', 'illustration']) require(path.join(root, file+'.js'));
const ids = new Set(STRUCTURES.map(r=>r.id));
assert.equal(ids.size, STRUCTURES.length);
assert.deepEqual(new Set([...ATLAS_SVG.matchAll(/data-region="([^"]+)"/g)].map(m=>m[1])),ids);
assert.equal(ATLAS_SVG,fs.readFileSync(path.join(root,'atlas.svg'),'utf8'));
const sources = new Set();
function source(s){assert.ok(s.label && new URL(s.url).protocol==='https:');sources.add(s.url);}
for(const r of STRUCTURES){assert.ok(r.summary && r.functionText && r.dysfunction && r.nuance && r.sources.length);r.sources.forEach(source);assert.ok(CONNECTIONS.some(e=>[e.from,e.to].includes(r.id)));}
for(const e of CONNECTIONS){assert.ok(ids.has(e.from)&&ids.has(e.to)&&e.from!==e.to);assert.ok(e.label&&e.via&&['投射','中继','调节'].includes(e.kind));source(e.source);}
assert.equal(new Set(CIRCUITS.map(c=>c.id)).size,CIRCUITS.length);
for(const c of CIRCUITS){
 const valid = n=>Number.isInteger(n)&&n>=0&&n<c.steps.length;
 assert.ok(c.limit&&c.intro&&c.sources.length&&c.lesions.length);
 c.sources.forEach(source);
 c.regions.forEach(r=>assert.ok(ids.has(r)));
 for(const s of c.steps){assert.ok(s.title&&s.text);s.regions.forEach(r=>assert.ok(c.regions.includes(r)));}
 for(const [a,b] of c.edges)assert.ok(valid(a)&&valid(b)&&a!==b);
 for(const l of c.lesions){assert.ok(valid(l.at)&&l.affected.includes(l.at)&&l.affected.every(valid));assert.ok(l.effect&&l.spared&&l.why);}
}
console.log(STRUCTURES.length+' structures, '+CONNECTIONS.length+' connections, '+CIRCUITS.length+' circuits, '+CIRCUITS.flatMap(c=>c.steps).length+' steps, '+CIRCUITS.flatMap(c=>c.lesions).length+' perturbations, '+sources.size+' unique sources.');

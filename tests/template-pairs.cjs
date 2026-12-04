const assert=require('node:assert/strict'),fs=require('node:fs'),api=require('../assets/editable-templates.js');
const expected=[['sky',1,2,'neon','sky'],['glass',3,4,'orbit','glass'],['electric',5,6,'electric','geometry'],['metal',7,8,'metal-back','metal-front'],['violet',9,10,'violet-wave','violet'],['ocean',11,12,'ocean-back','ocean-front'],['neon-orbit',22,23,'neon-orbit','reference-pastel'],['cyan-edge',24,25,'cyan-edge','blue-ribbon'],['lime-wave',26,27,'lime-wave','reference-lime'],['tech-portal',28,29,'tech-portal','navy-panels'],['fresh-geometry',30,31,'fresh-geometry','teal-gradient'],['vibrant-ribbon',32,33,'vibrant-ribbon','magenta-glass'],['color-pop',34,35,'color-pop','reference-color'],['aurora-wave',36,37,'aurora-wave','pastel-flow'],['navy-gold',38,39,'navy-gold','gold-corporate']];
assert.equal(api.definitions.length,expected.length);
for(const [i,[id,brand,info,back,front]] of expected.entries()){
 const d=api.definitions[i];assert.equal(d.id,id);assert.deepEqual(d.referenceCards,[brand,info]);assert.equal(d.back,back);assert.equal(d.front,front);
 const t=api.build(id);assert.notEqual(t.front.find(x=>x.role==='card-bg-image').href,t.back.find(x=>x.role==='card-bg-image').href);
 assert(t.front.some(x=>x.templateField==='name'));assert(!t.back.some(x=>x.templateField==='name'));
}
const html=fs.readFileSync('index.html','utf8');
for(const base of ['editable-templates','template-editor'])assert(new RegExp('assets/'+base+'\\.[a-f0-9]{12}\\.js').test(html));
console.log('PASS: all 15 exact user-specified pairs, editable information sides, distinct backgrounds, and content-named assets');

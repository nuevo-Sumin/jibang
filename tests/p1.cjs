const fs=require('fs'),assert=require('node:assert/strict')
const src=fs.readFileSync(__dirname+'/../docs/app.js','utf8')
function part(a,b){const i=src.indexOf(a);assert(i>=0);const j=src.indexOf(b,i);assert(j>i);return src.slice(i,j)}
const test=part('const relations','labels.forEach')+part('let manual','function defaults')+part('function needsCheck',"$('restoreHan').onclick")+part('function catalogTree','function resetChoice')+part('function notes',"$('sortOrder').onclick")
eval(test+`
assert.equal(sample8.length,8)
assert.deepEqual(sample8.map(a=>a[0]),[0,1,2,3,4,5,6,7])
assert(src.includes('for(const m of [1,2,8])'))
assert(!src.includes('landscape('))
let fields={}
class Option{constructor(text,value){this.text=text;this.value=value}}
function $(id){return fields[id]??={dataset:{},value:'',options:[],add(a){this.options.push(a)},replaceChildren(...opts){this.options=opts}}}
idx=0
populateCatalog(6);assert($('titles').hidden)
$('major').value='현대 직위';populateCatalog(6);assert(!$('subgroup').hidden);assert($('titles').hidden)
$('minor').value='교육·연구';populateCatalog(6);assert(!$('titles').hidden);assert($('catalog').options.some(a=>a.value==='교장'))
populateCatalog(7);assert(!$('major').options.some(a=>a.value==='옛 관직'))
let all=new Set()
for(let r of [6,7])for(let g of Object.values(catalogTree(r)))for(let a of Object.values(g)){
assert(a.length<=10,a.join(" "))
for(let t of a){assert(allowed(r,t));assert(jobs[t]||alternatives[t]);all.add(t)}
}
assert.deepEqual(all,new Set(Object.keys({...jobs,...alternatives})))
people=[{r:7,k:'밀양박'},{r:3,k:'무안박'},{r:2},{r:3,k:'월성이'},{r:6}]
records=people.slice();assert(notes(people));sortPeople();assert(!notes(people));assert.deepEqual(people.map(o=>o.r),[2,3,3,6,7]);assert.equal(people[1].k,'무안박');assert.deepEqual(people,records)
assert(notes([{r:7,k:'밀양박'},{r:7,k:'밀양박'}]))
for(let [k,v] of Object.entries(namesMap)){assert.equal(k.length,v.length);assert.equal(problem({r:7,k,h:v+'氏'}),'')}
let changed={r:7,k:'무안박',h:'密陽朴氏'};assert(problem(changed));assert(problem({...changed,verified:true}));assert(!problem({r:7,k:'미등록김',h:'未登錄金氏',verified:true}))
console.log('P1: 8-person sample, menus, sorting, duplicate warning, 135 clan entries and manual confirmation passed')
`)
eval(test+`
let o={r:6,job:1,mode:'list',original:{tk:'교장',th:'校長'},tk:'교장',th:'校長'}
assert.equal(problem(o),'')
o.tk='전교장';o.th='前校長'
assert.equal(problem(o),checkEdit)
o.accepted=signatureOf(o);assert.equal(problem(o),'')
assert.equal(phrase(o,0),'顯考前校長府君神位')
o.th='名譽校長';assert.equal(problem(o),checkEdit)
o.th='貞夫人';assert.notEqual(problem(o),checkEdit);assert(problem(o))
ko=1;o.th='';assert.equal(problem(o),checkEdit)
o.accepted=signatureOf(o);assert.equal(problem(o),'')
console.log('Edited titles: confirmation, reuse, invalidation and blocked titles passed')
`)

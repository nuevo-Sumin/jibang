const fs=require('fs'),assert=require('node:assert/strict')
const src=fs.readFileSync(__dirname+'/../docs/app.js','utf8')
function part(a,b){const i=src.indexOf(a);assert(i>=0);const j=src.indexOf(b,i);assert(j>i);return src.slice(i,j)}
const test=part('const relations','const labels')+part('function needsCheck',"$('restoreHan').onclick")+part('function catalogTree','function populateCatalog')+part('function validForOutput','async function draw')
eval(test+`
const prefix=['高祖考','高祖妣','曾祖考','曾祖妣','祖考','祖妣','考','妣']
const kor=['고조고','고조비','증조고','증조비','조고','조비','고','비']
let n=1,step=2,redirects=0
function finish(){redirects++}
for(let r=0;r<8;r++){
 const base={r,seen:true,k:r%2?'무안박':'',h:r%2?'務安朴氏':'',tk:'',th:'',job:0}
 const items=Object.values(catalogTree(r)).flatMap(g=>Object.values(g).flat())
 assert(items.includes('교장'));assert(items.includes('공인회계사'))
 assert(items.includes(r%2?'유인':'처사'))
 for(ko of [0,1]){
 people=[base];assert(validForOutput())
 assert.equal(phrase(base,ko),ko?'현'+kor[r]+(r%2?'유인무안박씨':'학생부군')+'신위':'顯'+prefix[r]+(r%2?'孺人務安朴氏':'學生府君')+'神位')
 for(let tk of r%2?['학생','처사','진사','가선대부','판서']:['정부인','정경부인','영인','영부인','숙부인','유인','여사']){
 assert(!items.includes(tk));assert.equal(suggestTitle(r,tk),'')
 for(let o of [{...base,tk,th:'校長',job:1},{...base,tk:'교장',th:jobs[tk]||'令夫人',job:1}]){
 people=[o];assert(problem(o));assert(!validForOutput());assert.equal(phrase(o,ko),'')
 }
 }
 }
}
ko=0
assert.equal(suggestTitle(7,'목사'),'牧師')
assert.equal(suggestTitle(7,'감사'),'監事')
assert.equal(phrase({r:6,tk:'처사',th:'處士'},0),'顯考處士府君神位')
assert(problem({r:6,job:1,tk:'교장',th:'社長'}))
assert(problem({r:7,k:'',h:''}))
assert(problem({r:8}))
console.log('8 relationships, 2 scripts, blocked exports:',redirects)
`)

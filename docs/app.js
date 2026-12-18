const $=id=>document.getElementById(id)
const paths={book:'M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20',reset:'M4 10a8 8 0 1 1 1 7M4 4v6h6',add:'M12 4v16M4 12h16',zoom:'M9 4H4v5M15 4h5v5M4 15v5h5M15 20h5v-5',down:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',print:'M6 8V3h12v5M6 17H2V8h20v9h-4M6 13h12v8H6z',close:'M5 5l14 14M19 5L5 19',up:'M6 15l6-6 6 6',dn:'M6 9l6 6 6-6',edit:'M4 16L16 4l4 4L8 20H4zM13 7l4 4'}
const icon=k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[k]+'"/></svg>'
document.querySelectorAll('[data-icon]').forEach(b=>b.insertAdjacentHTML('afterbegin',icon(b.dataset.icon)))
const relations=['고조부','고조모','증조부','증조모','조부','조모','부','모'], hk=['高祖考','高祖妣','曾祖考','曾祖妣','祖考','祖妣','考','妣'],kk=['고조고','고조비','증조고','증조비','조고','조비','고','비']
const namesMap=Object.fromEntries('무안박:務安朴 월성이:月城李 성주이:星州李 밀양박:密陽朴 김녕김:金寧金 김해김:金海金 경주김:慶州金 경주이:慶州李 전주이:全州李 안동김:安東金 광산김:光山金 김해허:金海許 경주최:慶州崔 전주최:全州崔 해주최:海州崔 진주강:晉州姜 파평윤:坡平尹 청주한:淸州韓 안동권:安東權 남양홍:南陽洪 달성서:達城徐 창녕조:昌寧曺 풍양조:豐壤趙 함안조:咸安趙 경주정:慶州鄭 동래정:東萊鄭 영일정:迎日鄭 반남박:潘南朴 순천박:順天朴 고령신:高靈申 평산신:平山申 여흥민:驪興閔 문화류:文化柳 연안이:延安李 한산이:韓山李 광주이:廣州李 청송심:靑松沈 은진송:恩津宋 해주오:海州吳 수원백:水原白 순흥안:順興安 나주임:羅州林'.split(' ').map(x=>x.split(':')))
Object.assign(namesMap,Object.fromEntries('김해김:金海金 의성김:義城金 강릉김:江陵金 청풍김:淸風金 선산김:善山金 연안김:延安金 순천김:順天金 안산김:安山金 울산김:蔚山金 삼척김:三陟金 풍산김:豐山金 상주김:尙州金 언양김:彦陽金 덕수이:德水李 성산이:星山李 완산이:完山李 여주이:驪州李 진성이:眞城李 용인이:龍仁李 함평이:咸平李 한양조:漢陽趙 배천조:白川趙 경주손:慶州孫 밀양손:密陽孫 창원황:昌原黃 장수황:長水黃 평해황:平海黃 창원박:昌原朴 고령박:高靈朴 함양박:咸陽朴 죽산박:竹山朴 상주박:尙州朴 충주박:忠州朴 진원박:珍原朴 영해박:寧海朴 강릉최:江陵崔 수성최:隋城崔 삭녕최:朔寧崔 낭주최:朗州崔 하동정:河東鄭 초계정:草溪鄭 나주정:羅州丁 연일정:延日鄭 성주배:星州裵 경주배:慶州裵 해평윤:海平尹 해남윤:海南尹 칠원윤:漆原尹 고흥유:高興柳 문화유:文化柳 강릉유:江陵劉 기계유:杞溪俞 풍산류:豐山柳 풍산유:豐山柳 곡산연:谷山延 장흥고:長興高 제주고:濟州高 제주양:濟州梁 제주부:濟州夫 진주하:晉州河 남평문:南平文 이천서:利川徐 진주류:晉州柳 진주유:晉州柳 전의이:全義李 양천허:陽川許 양주조:楊州趙 경주황:慶州黃 해주정:海州鄭 진주정:晉州鄭 남원양:南原梁 능성구:綾城具 원주원:原州元 원주변:原州邊 경주노:慶州盧 평택임:平澤林 장흥임:長興任 금성나:錦城羅 나주나:羅州羅 한양한:漢陽韓 여산송:礪山宋 순창설:淳昌薛 이천이:利川李 태안이:泰安李 인동장:仁同張 안동장:安東張 덕수장:德水張 단양우:丹陽禹 경주석:慶州昔 담양전:潭陽田 정선전:旌善全 해주석:海州石 강진김:康津金 옥천전:沃川全'.split(' ').map(x=>x.split(':'))))
const jobs=Object.fromEntries('군수:郡守 현감:縣監 판서:判書 참판:參判 정승:政丞 영의정:領議政 좌의정:左議政 우의정:右議政 통정대부:通政大夫 가선대부:嘉善大夫 정경부인:貞敬夫人 정부인:貞夫人 숙부인:淑夫人 숙인:淑人 유인:孺人 학생:學生 부사:府使 목사:牧使 교장:校長 교감:校監 교사:敎師 교수:敎授 총장:總長 학장:學長 선생:先生 원장:院長 장관:長官 차관:次官 국장:局長 도지사:道知事 시장:市長 구청장:區廳長 읍장:邑長 면장:面長 동장:洞長 이장:里長 공무원:公務員 사무관:事務官 서기관:書記官 회장:會長 사장:社長 대표이사:代表理事 대표:代表 전무:專務 상무:常務 이사:理事 부장:部長 차장:次長 과장:課長 대리:代理 의사:醫師 약사:藥師 간호사:看護師 변호사:辯護士 판사:判事 검사:檢事 군인:軍人 대장:大將 중장:中將 소장:少將 준장:准將 대령:大領 중령:中領 소령:少領 대위:大尉 중위:中尉 소위:少尉 원사:元士 상사:上士 중사:中士 하사:下士 경찰관:警察官 소방관:消防官 국회의원:國會議員'.split(' ').map(x=>x.split(':')))
Object.assign(jobs,Object.fromEntries('처사:處士 여사:女士 거사:居士 생원:生員 진사:進士 참봉:參奉 별감:別監 훈장:訓長 현령:縣令 관찰사:觀察使 대사헌:大司憲 병조판서:兵曹判書 이조판서:吏曹判書 예조판서:禮曹判書 호조판서:戶曹判書 형조판서:刑曹判書 공조판서:工曹判書 봉사:奉事 봉직랑:奉直郞 공인:恭人 의인:宜人 안인:安人 단인:端人 영인:令人 부회장:副會長 부사장:副社長 전무이사:專務理事 상무이사:常務理事 이사장:理事長 지점장:支店長 공장장:工場長 본부장:本部長 실장:室長 대리점장:代理店長 사원:社員 주임:主任 반장:班長 조합장:組合長 지회장:支會長 총무:總務 위원장:委員長 위원:委員 의원:議員 시의원:市議員 군의원:郡議員 도의원:道議員 교육감:敎育監 교육장:敎育長 장학사:奬學士 부교수:副敎授 조교수:助敎授 명예교수:名譽敎授 연구원:硏究員 병원장:病院長 치과의사:齒科醫師 한의사:韓醫師 간호사:看護師 보건소장:保健所長 세무사:稅務士 회계사:會計士 법무사:法務士 공인회계사:公認會計士 경찰서장:警察署長 소방서장:消防署長 경정:警正 경감:警監 경위:警衛 경사:警査 경장:警長 순경:巡警 총경:總警 소방사:消防士 소방장:消防長 소방위:消防尉 소방경:消防警 병장:兵長 상병:上兵 중대장:中隊長 대대장:大隊長 연대장:聯隊長 사단장:師團長 장로:長老 권사:勸士 집사:執事 전도사:傳道師'.split(' ').map(v=>v.split(':'))))
const alternatives={감사:[['監事','회계·업무를 살피는 임원'],['監司','조선 시대 관찰사']],목사:[['牧使','조선 시대 지방관'],['牧師','교회 목사']],소장:[['少將','군 계급'],['所長','기관 책임자']],부사:[['府使','조선 시대 지방관'],['副使','사신의 부책임자']]}
const clean=s=>s.replace(/\s/g,'')
const jobAuto=s=>alternatives[clean(s)]?'':jobs[clean(s)]||''
const groups={
'전통 호칭·품계':'학생 처사 거사 유인 여사 생원 진사 통정대부 가선대부 정경부인 정부인 숙부인 숙인 영인 공인 의인 안인 단인',
'옛 관직':'참봉 별감 훈장 현감 현령 군수 부사 목사 관찰사 감사 판서 참판 정승 영의정 좌의정 우의정 대사헌 이조판서 병조판서 예조판서 호조판서 형조판서 공조판서 봉사 봉직랑',
'교육·연구':'교사 교감 교장 선생 교수 부교수 조교수 명예교수 학장 총장 원장 교육감 교육장 장학사 연구원',
'회사·단체':'사원 주임 대리 과장 차장 부장 실장 본부장 지점장 공장장 대리점장 반장 이사 상무 상무이사 전무 전무이사 부사장 사장 대표 대표이사 부회장 회장 이사장 조합장 지회장 총무 감사 위원장 위원 소장',
'공직·지역사회':'이장 동장 면장 읍장 군수 구청장 시장 도지사 공무원 사무관 서기관 국장 차관 장관 의원 군의원 시의원 도의원 국회의원',
'의료·법률·회계':'의사 치과의사 한의사 간호사 약사 병원장 보건소장 판사 검사 변호사 법무사 세무사 회계사 공인회계사',
'군인':'군인 상병 병장 하사 중사 상사 원사 소위 중위 대위 소령 중령 대령 준장 소장 중장 대장 중대장 대대장 연대장 사단장',
'경찰·소방':'경찰관 순경 경장 경사 경위 경감 경정 총경 경찰서장 소방관 소방사 소방장 소방위 소방경 소방서장',
'종교':'목사 장로 권사 집사 전도사'}
const femaleTitles='유인 여사 정경부인 정부인 숙부인 숙인 영인 공인 의인 안인 단인'.split(' ')
const maleTitles=['학생','처사','거사','생원','진사','통정대부','가선대부',...groups['옛 관직'].split(' ').filter(t=>!['감사','목사','군수'].includes(t))]
const forbidden=[
 [...femaleTitles,...femaleTitles.map(t=>jobs[t]),'영부인','令夫人','夫人','부인'],
 [...maleTitles,...maleTitles.map(t=>jobs[t]),'副使','監司','牧使','부군','府君']
]
const normalizeTitle=t=>clean(t||'').normalize('NFKC')
function incompatible(r,value){
 let text=normalizeTitle(value)
 if(['공인회계사','公認會計士','경영인'].includes(text))return false
 return forbidden[r%2].some(s=>text===s||text.endsWith(s)||text.startsWith(s))
}
function allowed(r,t){return !incompatible(r,t)}
function optionsFor(r,t){return (alternatives[t]||[]).filter(([h])=>!incompatible(r,h))}
function suggestTitle(r,t){
 t=clean(t)
 if(!allowed(r,t))return ''
 const choices=optionsFor(r,t)
 return choices.length===1?choices[0][0]:jobAuto(t)
}
function titleError(o){
 if(!Number.isInteger(o.r)||o.r<0||o.r>=8)return '제주와의 관계를 다시 선택해 주세요.'
 if(incompatible(o.r,o.tk)||incompatible(o.r,o.th))
  return relations[o.r]+'에 사용할 수 없는 호칭입니다. '+(o.r%2?'유인 또는 여성에게 맞는 호칭':'학생, 처사 또는 남성에게 맞는 호칭')+'을 선택해 주세요.'
 if(/신위|神位|부군|府君/.test((o.tk||'')+(o.th||'')))return '부군과 신위는 자동으로 들어갑니다. 호칭만 적어 주세요.'
 return ''
}
const norm=s=>s.replace(/\s/g,'').replace(/씨$/,'')
const format=k=>k.slice(0,-1)+' '+k.slice(-1)+'씨'
const auto=k=>namesMap[k]?namesMap[k]+'氏':''
const demo=[[2],[3,'무안박'],[3,'월성이'],[4],[5,'성주이'],[6],[7,'밀양박']]
const sample8=[[0],[1,'김해김'],[2],[3,'무안박'],[4],[5,'성주이'],[6],[7,'밀양박']]
function phrase(o,k){
 if(titleError(o))return ''

 let r=o.r,f=r%2
 return k?'현'+kk[r]+(o.tk||(f?'유인':'학생'))+(f?o.k+'씨':'부군')+'신위':'顯'+hk[r]+(o.th||(f?'孺人':'學生'))+(f?o.h:'府君')+'神位'
}
let people=[],idx,ko=0,font=0,version=0,ok=false
const labels=['고조할아버지','고조할머니','증조할아버지','증조할머니','할아버지','할머니','아버지','어머니']
labels.forEach((v,i)=>$('rel').add(new Option(v,i)))

let manual=false,wasSorted=false
let n=2,step=0,records=[],width,height,scale,editing=false
const dims=x=>[x===1?6:x===2?10:Math.min(19,Math.round((x*1.8+3)*10)/10),x<3?22:x<6?25:29.7]
function defaults(){[width,height]=dims(n);scale=100;$('cut').checked=true}
function page(s){
 if(s!==2){ok=false;version++}
 step=s;['home','info','finish'].forEach((id,i)=>$(id).hidden=i!==s)
 document.querySelectorAll('.steps button').forEach((v,i)=>{
 v.classList.toggle('now',s===i)
 if(i===s)v.setAttribute('aria-current','step');else v.removeAttribute('aria-current')
 })
 window.scrollTo(0,0)
}
function examples(){
 for(let b of $('cards').children){
 let m=+b.dataset.n,sheet=b.querySelector('.sheet')
 sheet.classList.toggle('kr',!!ko)
 sheet.replaceChildren()
 fill(sheet,m)
 }
}
function fill(sheet,m){
 let sample=m===8?sample8:sample8.slice(6,6+m)
 for(let [r,k=''] of sample){let col=document.createElement('div');for(let ch of phrase({r,k,h:auto(k)},ko)){let el=document.createElement('em');el.textContent=ch;col.append(el)}sheet.append(col)}
}
for(const m of [1,2,8]){
 let b=document.createElement('button');b.className='card';b.dataset.n=m
 b.innerHTML='<div class="art"><div class="sheet"></div></div><span>'+m+'명 예시</span>'
 let sheet=b.querySelector('.sheet');sheet.style.width=({1:26,2:42,8:86})[m]+'%'
 fill(sheet,m)
 b.onclick=()=>choose(m);$('cards').append(b)
}
function choose(x){
 if(!Number.isInteger(x)||x<1||x>10)return
 n=x;$('num').value=n
 document.querySelectorAll('.card').forEach(b=>{let active=+b.dataset.n===n;b.classList.toggle('on',active);b.setAttribute('aria-pressed',active)})
 let buttons=document.querySelectorAll('.count button');buttons[0].disabled=n===1;buttons[1].disabled=n===10
 $('next').textContent=n+'명 정보 입력하기 →';$('next').disabled=false
 $('suggest').textContent=''
}
$('num').oninput=e=>{let v=+e.target.value;if(v>=1&&v<=10&&Number.isInteger(v))choose(v);else{$('next').disabled=true;$('suggest').textContent='1부터 10까지 입력해 주세요.'}}
function go(target){
 if(step===1)sync()
 if(target===0){page(0);return}
 if(step===0){
 if($('next').disabled){$('suggest').textContent='인원을 1명부터 10명 사이로 입력해 주세요.';$('num').focus();return}
 prepare()
 }
 if(target===1){openOne(step===1?idx:0);return}
 finish()
}
function begin(){go(1)}
function prepare(){
 if(!records.length||n!==people.length){manual=false;wasSorted=false;defaults()}
 let init=n===7?demo.map(a=>a[0]):n%2?[6,4,5,2,3,0,1]:[0,1,2,3,4,5,6,7].slice(-n)
 for(let i=records.length;i<n;i++)records.push({r:init[i]??6,k:'',h:'',tk:'',th:'',job:0})
 people=records.slice(0,n)
}
function example7(){if(records.length)$('confirm').showModal();else loadDemo()}
function loadDemo(){
 $('confirm').close();choose(demo.length);manual=false;wasSorted=false;font=0;defaults()
 records=demo.map(([r,k=''])=>({r,k,h:auto(k),seen:true,job:0,tk:'',th:''}));people=records.slice();finish()
}
function openOne(i,fromEnd=false){
 idx=i;editing=fromEnd;let o=people[i];o.seen=true;page(1)
 $('which').textContent=(i+1)+'번째 분 / '+n+'명'
 $('major').dataset.key='';$('rel').value=o.r;$('clan').value=o.k?format(o.k):'';$('han').value=o.h;$('job').selectedIndex=o.job
 $('titleK').value=o.tk;$('titleH').value=o.th;$('err').textContent=''
 $('advance').textContent=editing||i===n-1?'미리보기 →':'다음 분 입력 →'
 sync()
}
function recommend(){
 const k=norm($('clan').value),t=clean($('titleK').value)
 const choices=$('clanChoices'),roles=$('jobChoices')
 choices.replaceChildren();roles.replaceChildren()
 function add(box,text,desc,fn){
 let b=document.createElement('button');b.type='button';b.textContent=text
 let d=document.createElement('small');d.textContent=desc;b.append(d);b.onclick=fn;box.append(b)
 }
 let matches=[];if(!auto(k)){
 matches=Object.keys(namesMap).filter(a=>k?(a.startsWith(k)||a.endsWith(k)):demo.some(o=>o[1]===a))
 for(let a of matches.slice(0,6))add(choices,format(a),auto(a),()=>{$('clan').value=format(a);$('han').value=auto(a);sync()})
 }
 if(matches.length>6)add(choices,'더 보기','+'+(matches.length-6),()=>{choices.lastChild.remove();for(let a of matches.slice(6))add(choices,format(a),auto(a),()=>{$('clan').value=format(a);$('han').value=auto(a);sync()})})
 $('clanHelp').textContent=$('han').value?($('han').value===auto(k)?'추천 한자 · '+format(k):'직접 입력한 한자'):!k?'한글로 입력하면 한자를 추천합니다.':choices.childElementCount?'위에서 본관과 성씨를 선택하세요.':'등록된 조합이 없습니다. 한글로 작성하거나 한자를 직접 적어 주세요.'
 let r=+$('rel').value
 if(!people[idx].revising&&alternatives[t]){
 for(let [h,desc] of optionsFor(r,t))add(roles,t+' · '+h,desc,()=>{$('titleH').value=h;sync()})
 }else if(!people[idx].revising&&!jobs[t]){
 let keys=t?Object.keys({...jobs,...alternatives}).filter(a=>allowed(r,a)&&a.includes(t)).slice(0,8):[]
 for(let a of keys)add(roles,a,alternatives[a]?'뜻 선택':jobs[a],()=>{$('titleK').value=a;$('titleH').value=suggestTitle(+$('rel').value,a);sync()})
 }
 $('jobHelp').textContent=titleError({r,tk:t,th:$('titleH').value})||(people[idx].revising?'수정한 호칭에 맞게 한자도 확인해 주세요.':$('titleH').value?'한자 표기 · '+t:alternatives[t]?'위에서 맞는 뜻을 선택하세요.':t?'추천이 없으면 한글로 작성하거나 한자를 직접 적어 주세요.':'한글로 입력하면 한자를 추천합니다.')
}
function catalogTree(r){
 const tree={}
 function put(major,minor,str){
 let items=str.split(' ').filter(t=>allowed(r,t))
 if(items.length)(tree[major]??={})[minor]=items
 }
 put('전통 호칭·품계','호칭','학생 처사 유인 여사 거사 생원 진사')
 put('전통 호칭·품계','품계·봉작','통정대부 가선대부 정경부인 정부인 숙부인 숙인 영인 공인 의인 안인 단인')
 if(!(r%2)){
 put('옛 관직','지방 관직·기타','참봉 별감 훈장 현감 현령 군수 부사 목사 관찰사 감사')
 put('옛 관직','기타 관직·품계','봉사 봉직랑')
 put('옛 관직','중앙 관직','판서 참판 정승 영의정 좌의정 우의정 대사헌')
 put('옛 관직','육조 판서','이조판서 병조판서 예조판서 호조판서 형조판서 공조판서')
 }
 put('현대 직위','교육·연구','교사 교감 교장 선생 원장 교육감 교육장 장학사 연구원')
 put('현대 직위','대학','교수 부교수 조교수 명예교수 학장 총장')
 put('회사·단체','회사·관리직','사원 주임 대리 과장 차장 부장 실장 본부장')
 put('회사·단체','사업장 책임자','지점장 공장장 대리점장 반장 소장')
 put('회사·단체','임원','이사 상무 상무이사 전무 전무이사')
 put('회사·단체','대표·경영진','부사장 사장 대표 대표이사 부회장 회장')
 put('회사·단체','단체·협회','이사장 조합장 지회장 총무 위원장 위원 감사')
 put('현대 직위','공직·지역사회','이장 동장 면장 읍장 군수 구청장 시장 도지사')
 put('현대 직위','공무원','공무원 사무관 서기관 국장 차관 장관')
 put('현대 직위','의회','의원 군의원 시의원 도의원 국회의원')
 put('현대 직위','의료','의사 치과의사 한의사 간호사 약사 병원장 보건소장')
 put('현대 직위','법률·회계','판사 검사 변호사 법무사 세무사 회계사 공인회계사')
 put('군인·경찰·소방','군인·병·부사관','군인 상병 병장 하사 중사 상사 원사')
 put('군인·경찰·소방','장교','소위 중위 대위 소령 중령 대령 준장 소장 중장 대장')
 put('군인·경찰·소방','지휘관','중대장 대대장 연대장 사단장')
 put('군인·경찰·소방','경찰','경찰관 순경 경장 경사 경위 경감 경정 총경 경찰서장')
 put('군인·경찰·소방','소방','소방관 소방사 소방장 소방위 소방경 소방서장')
 put('종교','종교',groups['종교'])
 return tree
}
function populateCatalog(r,t=''){
 const root=catalogTree(r),major=$('major'),minor=$('minor'),menu=$('catalog')
 const key=idx+'|'+r
 let m=major.value,d=minor.value
 if(major.dataset.key!==key){
 major.dataset.key=key;[m,d]=people[idx]?.branch||['','']
 major.replaceChildren(new Option('분야 선택',''))
 for(let name of Object.keys(root))major.add(new Option(name,name))
 }
 if(t&&!(root[m]?.[d]||[]).includes(t)){
 outer:for(let [name,sub] of Object.entries(root))for(let [kind,titles] of Object.entries(sub))if(titles.includes(t)){m=name;d=kind;break outer}
 }
 major.value=m
 let kinds=Object.keys(root[m]||{})
 if(kinds.length===1)d=kinds[0]
 minor.replaceChildren(new Option('세부 분류 선택',''))
 for(let name of kinds)minor.add(new Option(name,name))
 minor.value=kinds.includes(d)?d:''
 $('subgroup').hidden=kinds.length<2
 const titles=root[m]?.[minor.value]||[]
 $('titles').hidden=!titles.length
 menu.replaceChildren(new Option('호칭·직위 선택',''))
 for(let name of titles)menu.add(new Option(name+' · '+(suggestTitle(r,name)||'뜻 선택'),name))
 menu.value=titles.includes(t)?t:''
}
function resetChoice(mode=''){
 Object.assign(people[idx],{mode,original:null,revising:false,accepted:'',branch:null})
 $('major').dataset.key=''
}
function method(mode){
 if(people[idx].mode===mode)return
 resetChoice(mode)
 $('titleK').value=$('titleH').value=''
 sync()
}
$('revise').onclick=()=>{
 const o=people[idx]
 if(o.revising){
 $('titleK').value=o.original.tk;$('titleH').value=o.original.th
 o.accepted=''
 }
 o.revising=!o.revising;sync()
 if(o.revising)$('titleK').focus()
}
function changeGroup(e){
 Object.assign(people[idx],{original:null,revising:false,accepted:'',branch:null})

 e.stopPropagation()
 if(e.target.id==='major')$('minor').value=''
 $('titleK').value=$('titleH').value=''
 sync()
}
for(let id of ['major','minor']){
 $(id).oninput=e=>e.stopPropagation()
 $(id).onchange=changeGroup
}
$('catalog').oninput=e=>e.stopPropagation()
$('catalog').onchange=e=>{
 e.stopPropagation()
 let t=e.target.value,r=+$('rel').value
 $('titleK').value=t
 let old=$('major').value==='옛 관직'
 $('titleH').value=t==='목사'?(old?'牧使':'牧師'):t==='감사'?(old?'監司':'監事'):t==='소장'?($('major').value==='군인·경찰·소방'?'少將':'所長'):suggestTitle(r,t)
 Object.assign(people[idx],{original:t?{tk:t,th:$('titleH').value}:null,revising:false,accepted:'',branch:[$('major').value,$('minor').value]})
 sync()
}
function setTitle(i){
 resetChoice(i===2?'choose':'')
 let f=+$('rel').value%2,t=i===1?(f?'여사':'처사'):''
 $('job').selectedIndex=i?1:0;$('titleK').value=t;$('titleH').value=suggestTitle(+$('rel').value,t);sync()
}
Array.from($('common').children).forEach((b,i)=>b.onclick=()=>setTitle(i))
function common(o){
 let state=people[idx],mode=state.mode,original=state.original
 $('catalogArea').hidden=mode!=='list'
 $('typing').hidden=mode!=='type'&&!state.revising
 $('picked').hidden=!original
 if(mode==='list'){
 populateCatalog(o.r,original?.tk||'')
 if(original){
 $('original').textContent='목록 선택 · '+original.tk+(original.th?' ('+original.th+')':'')
 $('revise').textContent=state.revising?'목록 원문으로 되돌리기':'수정하기'
 }
 }
 Array.from($('method').children).forEach((b,i)=>{
 let on=mode===['type','list'][i];b.classList.toggle('selected',on);b.setAttribute('aria-pressed',on)
 })
 let f=o.r%2,opts=f?['유인','여사']:['학생','처사']
 let sel=!o.job?0:mode?2:o.tk===opts[1]&&o.th===jobs[o.tk]?1:2
 Array.from($('common').children).forEach((b,i)=>{
 if(i<2)b.innerHTML=opts[i]+'<br>'+jobs[opts[i]]
 b.classList.toggle('selected',sel===i);b.setAttribute('aria-pressed',sel===i)
 })
 $('explain').textContent=f?'기본 호칭은 유인입니다. 집안 관례에 맞게 선택하세요.':'관직이 없으면 보통 학생을 쓰며 집안에 따라 처사도 씁니다.'
 $('position').hidden=sel!==2

}
function sync(){
 if(people[idx].r%2!==+$('rel').value%2){
 resetChoice()
 $('job').selectedIndex=0
 for(let id of ['titleK','titleH','clan','han'])$(id).value=''
 }

 let r=+$('rel').value,f=r%2,k=norm($('clan').value),h=$('han').value.trim().replace(/氏$/,''),job=$('job').selectedIndex
 let o={r,k:f?k:'',h:f&&h?h+'氏':'',job,tk:job?clean($('titleK').value):'',th:job?$('titleH').value.trim():''}
 if(people[idx].r!==r){manual=false;wasSorted=false}
 const signature=k+'|'+o.h
 if(people[idx].checkKey!==signature)people[idx].verified=false
 Object.assign(people[idx],o,{checkKey:signature})
 $('verification').hidden=!needsCheck(o)
 $('verified').checked=!!people[idx].verified
 $('restoreHan').hidden=!auto(k)
 $('restoreHan').textContent='추천 한자로 변경 · '+auto(k)
 $('family').hidden=!f;$('hanpart').hidden=!!ko;common(o);$('jobH').hidden=!!ko;recommend()

 $('joblabel').htmlFor='titleK'
 $('job').options[0].text='없음 · '+(f?'유인':'학생부군')
 $('phrase').textContent=problem(people[idx])||phrase(o,ko);$('err').textContent='';tabs()
}
function needsCheck(o){
 return !!(o.r%2&&!ko&&o.k&&o.h&&o.h.normalize('NFKC')!==auto(o.k).normalize('NFKC'))
}
function signatureOf(o){return JSON.stringify([o.r,ko,o.original?.tk,o.original?.th,o.tk,o.th])}
function editedChoice(o){
 return o.mode==='list'&&o.original&&(o.original.tk!==o.tk||o.original.th!==o.th)
}
const checkEdit='목록에서 선택한 호칭과 다릅니다. 수정한 내용을 확인해 주세요.'
function askEdit(o,callback){
 const label=v=>v.tk+(v.th?' ('+v.th+')':'')
 $('diffBefore').textContent='목록에서 선택한 호칭 · '+label(o.original)
 $('diffAfter').textContent='수정한 호칭 · '+label(o)
 $('acceptEdit').onclick=()=>{o.accepted=signatureOf(o);$('difference').close();callback()}
 $('difference').showModal()
}
function problem(o){
 const error=titleError(o)
 if(error)return error
 if(o.r%2&&!/^[가-힣]{2,8}$/.test(o.k||''))return '본관과 성씨를 입력해 주세요.'
 if(o.r%2&&!ko&&!/^[一-鿿]{2,8}氏$/.test(o.h))return '본관과 성씨 한자를 확인해 주세요.'
 if(needsCheck(o)&&Object.entries(namesMap).some(([k,v])=>k!==o.k&&v+'氏'===o.h&&auto(o.k)&&auto(o.k)!==o.h))return '다른 본관·성씨의 한자입니다. 한글 입력과 추천 한자를 확인해 주세요.'
 if(needsCheck(o)&&!o.verified)return '직접 입력한 본관 한자를 확인해 주세요.'
 if(o.job&&o.mode==='choose')return '한글 직접 입력 또는 목록에서 선택을 눌러 주세요.'
 if(o.job&&o.mode==='list'&&!o.original)return '목록에서 호칭이나 직위를 골라 주세요.'
 if(o.job&&!/^[가-힣]{1,10}$/.test(o.tk||''))return '직위를 한글로 입력해 주세요.'
 if(o.job&&!ko&&o.th){
 let expected=optionsFor(o.r,o.tk).map(([h])=>h)
 if(!expected.length&&jobs[o.tk])expected=[jobs[o.tk]]
 if(!editedChoice(o)&&expected.length&&!expected.includes(normalizeTitle(o.th)))return '한글과 한자 호칭이 서로 맞는지 확인해 주세요.'
 }

 if(o.job&&!ko&&alternatives[o.tk]&&!o.th)return '직위의 뜻을 선택해 주세요.'
 if(o.job&&!(ko?/^[가-힣]+$/.test(o.tk):/^[一-鿿]+$/.test(o.th)))return (ko?'한글':'한자')+' 직위를 입력해 주세요.'
 if(editedChoice(o)&&o.accepted!==signatureOf(o))return checkEdit
 return ''
}
$('restoreHan').onclick=()=>{$('han').value=auto(norm($('clan').value));sync()}
$('entry').oninput=e=>{if(e.target.id==='verified')people[idx].verified=e.target.checked;if(e.target.id==='clan')$('han').value=auto(norm(e.target.value));if(e.target.id==='titleK'){
 const t=clean(e.target.value),old=people[idx].original
 const prefix=old&&t.endsWith(old.tk)?t.slice(0,-old.tk.length):''
 const extra={전:'前',명예:'名譽',초대:'初代',수석:'首席',부:'副',대리:'代理'}[prefix]
 $('titleH').value=old&&t===old.tk?old.th:suggestTitle(+$('rel').value,t)||(extra&&old.th?extra+old.th:'')
 }
 sync()}
$('entry').onchange=e=>{if(e.target.tagName==='SELECT')sync()}
$('entry').onsubmit=e=>{e.preventDefault();sync();let error=problem(people[idx]);if(error===checkEdit)return askEdit(people[idx],()=>$('entry').requestSubmit());if(error){notifyMissing(idx,error);return}if(idx===n-1||editing)finish();else openOne(idx+1)}
function back(){if(idx)openOne(idx-1);else page(0)}
function notes(list){
 let notes=[]
 if(list.some((o,i)=>i&&list[i-1].r>o.r))notes.push('윗대부터 남성, 여성 순으로 놓는 기본 배열과 다릅니다.')
 const seen=new Set()
 for(const o of list){
 let key=o.r+'|'+(o.r%2?o.k:'')
 if(seen.has(key)&&(!(o.r%2)||o.k))notes.push(labels[o.r]+(o.k?' '+format(o.k):'')+' 항목이 여러 번 나옵니다. 확인해 주세요.')
 seen.add(key)
 }
 return [...new Set(notes)].join(' ')
}
function sortPeople(){
 const before=people.slice(),current=people[idx]
 people.sort((a,b)=>a.r-b.r)
 people.forEach((o,i)=>records[i]=o)
 if(current)idx=people.indexOf(current)
 wasSorted=before.some((o,i)=>o!==people[i])
 manual=false
}
function showOrder(){
 $('arrangement').textContent=[manual?'직접 정한 순서입니다.':wasSorted?'윗대부터 자동 정렬했습니다.':'',notes(people)].filter(Boolean).join(' ')
}
$('sortOrder').onclick=()=>{
 sortPeople()
 if(step===2){showOrder();draw()}else openOne(idx,editing)
 review()
}
function review(){
 $('orderHint').textContent=notes(people)||'같은 관계는 입력 순서를 유지합니다.'

 let box=$('roster');box.replaceChildren()
 people.forEach((o,i)=>{
 let row=document.createElement('div');row.className='row'
 let a=document.createElement('button');a.className='plain';a.textContent=(i+1)+'. '+labels[o.r]+(o.k?' '+format(o.k):'');a.onclick=()=>{$('order').close();openOne(i,step===2)};row.append(a)
 for(let diff of [-1,1]){
 let b=document.createElement('button'),j=i+diff;b.textContent=diff<0?'↑':'↓';b.setAttribute('aria-label',diff<0?'앞으로':'뒤로');b.disabled=j<0||j>=n
 b.onclick=()=>{manual=true;wasSorted=false;[people[i],people[j]]=[people[j],people[i]];[records[i],records[j]]=[records[j],records[i]];if(step===2){showOrder();draw()}else openOne(idx===i?j:idx===j?i:idx,editing);review()};row.append(b)
 }
 let detail=document.createElement('small');detail.textContent=problem(o)||phrase(o,ko);row.append(detail);box.append(row)
 })
 if(!$('order').open)$('order').showModal()
}
function notifyMissing(i,message){
 $('err').textContent=(i+1)+'번째 분 · '+message
 $('err').focus()
}
function finish(){
 let i=people.findIndex(o=>!o.seen||problem(o))
 if(i!==-1){
 let reason=problem(people[i])||'제주와의 관계와 호칭을 확인해 주세요.'
 openOne(i);if(reason===checkEdit)return askEdit(people[i],finish);notifyMissing(i,reason);return
 }
 if(!manual)sortPeople();showOrder();page(2);draw()
}
function tabs(){
 const info=$('fontInfo')
 if(info){
  info.innerHTML=font===0?(ko?'덕온공주옛체 · <a href="https://hanfont.hangeul.go.kr/relaxfont/font/deokon.do">국립한글박물관</a>·윤디자인그룹 (공공누리 제3유형)':'<a href="https://fonts.google.com/specimen/Yuji+Mai">Yuji Mai</a> · 전통 붓글씨체'):font===1?'<a href="https://fonts.google.com/specimen/Noto+Serif+KR">Noto Serif KR</a> · 단정한 명조체':'기기 기본 궁서체 · 미설치 기기에서는 명조체로 표시됩니다.'
 }
 for(let [id,v] of [['lang',ko],['fonts',font]])Array.from($(id).children).forEach((b,i)=>{
 b.classList.toggle('selected',v===i);b.setAttribute('aria-pressed',v===i)
 b.onclick=()=>{if(id==='fonts'){font=i;draw()}else{ko=i;tabs();examples()}}
 })
}
function sizes(){
 $('sizes').replaceChildren()
 for(let [label,num,min,max,inc,set] of [['가로',width,Math.max(5,n*1.3),20,1,v=>width=v],['세로',height,15,29.7,1,v=>height=v],['글자',scale,65,115,5,v=>scale=v]]){
 let row=document.createElement('div');row.className='dim';row.innerHTML='<span>'+label+'</span><button>−</button><output>'+num+(label==='글자'?'%':' cm')+'</output><button>+</button>'
 row.querySelectorAll('button').forEach((b,i)=>{b.disabled=i?num>=max:num<=min;b.setAttribute('aria-label',label+(i?' 늘리기':' 줄이기'));b.onclick=()=>{set(Math.round(Math.min(max,Math.max(min,num+(i?inc:-inc)))*10)/10);draw()}})
 $('sizes').append(row)
 }
}
$('cut').onchange=draw
function zoom(){$('stage').classList.toggle('large')}
document.onkeydown=e=>{if(e.key==='Escape')$('stage').classList.remove('large')}
function paint(ctx,w,h,lines){
 let W=w*width/21,H=h*height/29.7,x=(w-W)/2,y=(h-H)/2
 ctx.fillStyle='white';ctx.fillRect(0,0,w,h)
 if($('cut').checked){
 ctx.save();ctx.strokeStyle='#898989';ctx.lineWidth=2;ctx.setLineDash([14,12]);ctx.strokeRect(x,y,W,H);ctx.restore()
 }
 let gap=Math.min(W/(n+.85),H*.134),vert=H*.595/(Math.max(...lines.map(l=>l.length))-3)
 let cap=Math.min(gap*.92,vert*.94,H*.056),size=Math.min(cap,Math.min(gap*.77,vert*.80,H*.045)*scale/100)
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#111';ctx.font=size+'px '+[ko?'pen':'brush','myung','kung'][font]+',myung,serif'
 lines.forEach((s,j)=>Array.from(s).forEach((ch,i)=>{
 let py=i===s.length-1?.918:i===s.length-2?.855:.137+i*.595/(s.length-3)
 ctx.fillText(ch,w/2+(j-(n-1)/2)*gap,y+H*py)
 }))
 return size
}
function validForOutput(){
 const invalid=people.findIndex(o=>!o.seen||problem(o))
 if(invalid>=0){ok=false;version++;finish();return false}
 return step===2&&people.length===n
}
async function draw(){
 if(!validForOutput())return
 tabs();sizes();let v=++version,canvas=$('paper'),ctx=canvas.getContext('2d'),lines=people.map(o=>phrase(o,ko)),face=[ko?'pen':'brush','myung','kung'][font]
 canvas.setAttribute('aria-label',lines.join(', '));ok=false;$('msg').textContent='글씨체를 불러오는 중입니다.'
 paint(ctx,canvas.width,canvas.height,lines)
 try{await Promise.all([face,'myung'].map(f=>document.fonts.load('40px '+f,lines.join(''))));if(version!==v)return
 let size=paint(ctx,canvas.width,canvas.height,lines);ok=true;$('msg').textContent='글자 크기 약 '+Math.round(size*72/300)+'pt · A4 한 장'}
 catch{$('msg').textContent='글씨체를 불러오지 못했습니다. 다른 글씨체를 선택해 주세요.'}
}
function ready(){if(!validForOutput())return false;if(!ok)alert($('msg').textContent||'서체를 불러오는 중입니다. 잠시 후 다시 시도하세요.');return ok}
function save(blob,ext){let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='지방_'+people.length+'위_'+(ko?'한글':'한자')+'.'+ext;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}
function savePNG(){if(ready())$('paper').toBlob(b=>save(b,'png'))}
function pdfBlob(){
 if(!ready())return
 let jpg=Uint8Array.from(atob($('paper').toDataURL('image/jpeg',.98).split(',')[1]),x=>x.charCodeAt(0))
 let parts=[],n=0,offsets=[]
 function put(s){parts.push(s);n+=s.length}
 function obj(i,s){offsets.push(n);put(i+' 0 obj\n'+s+'\nendobj\n')}
 put('%PDF-1.4\n');obj(1,'<< /Type /Catalog /Pages 2 0 R >>');obj(2,'<< /Type /Pages /Count 1 /Kids [3 0 R] >>')
 obj(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im 5 0 R >> >> /Contents 4 0 R >>')
 let ops='q 595.28 0 0 841.89 0 0 cm /Im Do Q'
 obj(4,'<< /Length '+ops.length+' >>\nstream\n'+ops+'\nendstream')
 offsets.push(n);put('5 0 obj\n<< /Type /XObject /Subtype /Image /Width 2480 /Height 3508 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpg.length+' >>\nstream\n');put(jpg);put('\nendstream\nendobj\n')
 let end=n;put('xref\n0 6\n0000000000 65535 f \n');offsets.forEach(x=>put(String(x).padStart(10,'0')+' 00000 n \n'));put('trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+end+'\n%%EOF');return new Blob(parts,{type:'application/pdf'})
}
function savePDF(){if(ready())save(pdfBlob(),'pdf')}
function mailOpen(){
 if(!ready())return
 let file=new File([pdfBlob()],'지방_'+people.length+'명.pdf',{type:'application/pdf'})
 let payload={files:[file],title:'제사 지방'}
 let can=false
 try{can=!!(navigator.share&&navigator.canShare?.(payload))}catch{}
 $('feedback').textContent='';$('share').hidden=!can
 $('instructions').textContent=can?'공유를 누르고 Gmail 등 메일 앱을 선택하세요. PDF가 첨부되면 받는 사람을 입력하고 보내세요.':'이 기기에서는 PDF를 먼저 저장한 후 메일에 첨부하세요.'
 $('share').onclick=async()=>{try{await navigator.share(payload)}catch(e){$('feedback').textContent=e.name==='AbortError'?'공유를 취소했습니다.':'아래 방법으로 PDF를 첨부해 주세요.'}}
 $('mail').showModal()
}
choose(2);tabs();page(0)

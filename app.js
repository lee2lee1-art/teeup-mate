/* TeeupMate — 화면 로직 (바닐라 JS). 데이터: data.js, extra.js */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(m){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]})};
var enc=encodeURIComponent;
var pad=function(n){return String(n).padStart(2,'0')};
var _d=new Date();
var TODAY=_d.getFullYear()+'-'+pad(_d.getMonth()+1)+'-'+pad(_d.getDate());
var main=$('#main');
(function(){var st=document.createElement('style');st.textContent='.cev{display:block;color:#a73a00;font-size:12px;font-weight:600;margin-top:2px}.ln{display:inline-block;vertical-align:-.2em;flex:none}.femo{display:inline-flex;align-items:center;vertical-align:middle;color:#a73a00}.cvsm{display:inline-flex;align-items:center;justify-content:center;border-radius:50%;font-weight:800;line-height:1;letter-spacing:-.02em;flex:none}.tbox.logo{position:relative;overflow:hidden;border-radius:50%;background:#eaf3ec;border:1px solid var(--line)}.tbox.logo b{font-size:17px;font-weight:800;color:#00652c}.tbox.logo.or{background:#fbe9e0}.tbox.logo.or b{color:#a73a00}.tbox.logo img{position:absolute;inset:0;width:100%;height:100%;box-sizing:border-box;padding:9px;object-fit:contain;background:#fff}.hintro{margin:6px 0 12px;font-size:13.5px;line-height:1.55;color:#4b5f52}.ctl{display:block;color:#00652c;font-size:12px;font-weight:600;margin-top:2px}.sortpill select{border:0;background:transparent;font:inherit;color:inherit;padding:0 2px;max-width:150px}.hgrid.slim{display:flex;gap:4px;overflow-x:auto;padding:10px 12px;margin-top:6px;row-gap:0;scrollbar-width:none}.hgrid.slim::-webkit-scrollbar{display:none}.hgrid.slim .htile{flex:0 0 auto;flex-direction:row;gap:6px;border:1px solid var(--line);border-radius:999px;padding:5px 12px 5px 5px;min-height:0;font-size:13px}.hgrid.slim .htile span{width:28px;height:28px;border-radius:50%}.hgrid.slim .htile span svg{width:16px;height:16px}@media(min-width:820px){.hgrid.slim{justify-content:center}}.pkmini{margin:2px 0 10px}.pkmh{display:flex;align-items:baseline;gap:8px;margin-bottom:6px}.pkmh b{font-size:14px}.pkmh small{color:var(--muted);font-size:11px}.pkrow{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding-bottom:2px}.pkrow::-webkit-scrollbar{display:none}.pkchip{flex:0 0 auto;max-width:220px;text-align:left;border:1px solid var(--line);background:#f6faf7;border-radius:12px;padding:8px 11px;cursor:pointer;color:#181d17}.pkchip strong{display:block;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pkchip small{font-size:11px;color:var(--muted);white-space:nowrap}.pkchip small b{color:#00652c}.plan-cta{display:flex;align-items:center;gap:10px;width:100%;text-align:left;border:1px solid #d9e8de;background:#f2f8f4;border-radius:14px;padding:12px 14px;margin:0 0 14px;cursor:pointer;color:#181d17;font-size:14px}.plan-cta span:nth-child(2){flex:1;display:flex;flex-direction:column}.plan-cta small{color:var(--muted);font-size:12px}.planner h3{margin-bottom:6px}.pl-step{display:flex;align-items:center;gap:8px;font-weight:700;font-size:15px;margin:16px 0 8px}.pl-step span{width:22px;height:22px;border-radius:50%;background:#00652c;color:#fff;font-size:12px;display:flex;align-items:center;justify-content:center}.pl-step small{font-weight:500;color:var(--muted)}.pl-search{margin:0}.pl-sug{display:flex;flex-direction:column;gap:4px;margin-top:6px}.pl-sug button{display:flex;justify-content:space-between;gap:8px;border:1px solid var(--line);background:#fff;border-radius:10px;padding:9px 12px;text-align:left;cursor:pointer;color:#181d17}.pl-sug small{color:var(--muted)}.pl-quick{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:8px}.pl-quick small{width:100%;color:var(--muted)}.pl-pick{display:flex;align-items:center;justify-content:space-between;gap:10px;background:#f2f8f4;border-radius:12px;padding:10px 12px}.pl-pick small{display:block;color:var(--muted);font-size:12px}.pl-lnk{border:1px solid var(--line);background:#fff;border-radius:999px;padding:6px 12px;font-size:13px;cursor:pointer}.pl-row{display:flex;gap:8px;flex-wrap:wrap}.pl-row input[type=date],.pl-in{border:1px solid var(--line);border-radius:10px;padding:9px 10px;font-size:15px;background:#fff;color:#181d17;box-sizing:border-box}.pl-row input[type=date]{flex:1;min-width:150px}.pl-in{width:100%;margin-top:8px}.pl-seg{margin:0}.pl-day,.pl-food{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:8px}.pl-day button,.pl-food button{border:1px solid var(--line);background:#fff;border-radius:999px;padding:6px 12px;font-size:13px;cursor:pointer;color:#181d17}.pl-day button.on,.pl-food button.on{background:#00652c;border-color:#00652c;color:#fff}.pl-day small{color:var(--muted);font-size:12px}.pl-res{background:#eef6f0;border-radius:14px;padding:12px 14px;margin-top:12px}.pl-res small{color:#4a6352;font-size:12px}.pl-res .pl-big{font-size:26px;font-weight:800;color:#163f29;margin:2px 0}.pl-more{margin-top:14px;border-top:1px solid var(--line);padding-top:10px}.pl-more summary{cursor:pointer;font-size:14px;color:#00652c;font-weight:600}.dpl{font-size:13px;color:var(--muted);margin:14px 0 6px;font-weight:600}.dpc{border:1px solid var(--line);background:#fff;border-radius:999px;padding:6px 12px;font-size:13px;cursor:pointer;color:#181d17;margin:0 5px 6px 0}.dpc.on{background:#00652c;border-color:#00652c;color:#fff}.dpo{display:flex;flex-wrap:wrap;align-items:center}.dpsel.on{background:#00652c;color:#fff;border-color:#00652c}.dpsel{border:1px solid var(--line);border-radius:999px;padding:6px 10px;font-size:13px;background:#fff;margin:0 0 6px}.dpsub{border-left:2px solid #d9e8de;padding-left:10px;margin-top:2px}.dpsub small{color:var(--muted)}.dpgo{width:100%;margin-top:16px;border:0;border-radius:12px;background:#00652c;color:#fff;font-weight:700;font-size:15px;padding:13px;cursor:pointer}.dpres{margin-top:16px;border:2px solid #00652c;border-radius:14px;padding:12px 14px}.dph{display:flex;justify-content:space-between;gap:10px;align-items:flex-start}.dph b{display:block;font-size:16px;margin-top:4px}.dph small{display:block;color:var(--muted);font-size:12px}.dptag{font-size:11px;background:#e7f1ea;color:#00652c;border-radius:6px;padding:2px 7px}.dpcost{text-align:right;flex:0 0 auto}.dpcost b{font-size:19px}.dpcost .w{color:#b7791f}.dptl{margin:6px 0 4px}.dpt{display:grid;grid-template-columns:46px 12px minmax(0,1fr);gap:0 8px;position:relative;padding-bottom:12px}.dpt:not(:last-child):after{content:"";position:absolute;left:59px;top:14px;bottom:0;width:1px;background:#d6dfd9}.dpt-t{font-size:13px;color:var(--muted);padding-top:1px}.dpt-d{width:10px;height:10px;border-radius:50%;border:1.5px solid;margin-top:5px;box-sizing:border-box}.dpt-b{font-size:14px}.dpt-b small{display:block;color:var(--muted);font-size:12px}.dpt-b.w{color:#a3660f}.dpt-b.w small{color:#a3660f}.dpt-b.b{font-weight:700}.dpalt{margin-top:12px}.dpalt>small{color:var(--muted)}.dpalt button{display:flex;justify-content:space-between;gap:8px;width:100%;text-align:left;border:1px solid var(--line);background:#fff;border-radius:10px;padding:8px 12px;margin-top:6px;cursor:pointer;color:#181d17;font-size:13px}.dpalt button small{display:block;color:var(--muted);font-size:12px}.pl-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:8px 0}@media(min-width:620px){.pl-grid{grid-template-columns:repeat(4,minmax(0,1fr))}}.pl-grid label,.pl-wide{display:flex;flex-direction:column;gap:3px;font-size:12px;color:var(--muted);font-weight:600}.pl-wide{margin:4px 0 8px}.pl-grid input,.pl-grid select,.pl-wide select{border:1px solid var(--line);border-radius:10px;padding:8px 9px;font-size:15px;color:#181d17;background:#fff;min-width:0;width:100%;box-sizing:border-box}.pl-sum{background:#eef6f0;border-radius:12px;padding:10px 12px;margin:6px 0}.pl-big{font-size:15px;color:#1d3b2a}.pl-big b{font-size:20px}.pl-btns{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0 4px}.pl-btns .aub{border:1px solid var(--line);background:#fff;border-radius:12px;padding:10px 14px;font-weight:700;font-size:14px;cursor:pointer;color:#181d17}.pl-btns .aub.s{background:#fee500;border-color:#fee500;color:#191600}';document.head.appendChild(st)})();
(function(){var st=document.createElement('style');st.textContent=':root{--c-mil:#8a6d1f}.tt{display:block;color:#00652c;font-weight:700;font-size:12px;margin-top:3px}.sun{font-size:12px;color:var(--muted)}.cmp td,.cmp th{vertical-align:top}.cmp td.l{text-align:left;font-size:12px;min-width:150px}.cmp th small{font-weight:400;color:var(--muted);font-size:11px}.cmp td b{font-size:14px;display:block;white-space:nowrap}.rb{display:block;position:relative;height:6px;border-radius:3px;background:#e9f0ea;margin-top:6px;min-width:90px}.rb i{position:absolute;top:0;bottom:0;border-radius:3px;background:var(--green2)}.cmp th a{color:var(--green);text-decoration:underline}';document.head.appendChild(st)})();

/* ---------- 저장소 (이 기기 전용, 실패해도 동작) ---------- */
var KEY='golfmap.v1',memStore=null;
function loadStore(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){return {}}}
var S=Object.assign({fav:{},rate:{},memo:{},recent:[],rounds:[],del:{}},loadStore());if(!Array.isArray(S.rounds))S.rounds=[];if(!S.del||typeof S.del!=='object')S.del={};
function save(){var ok=true;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){memStore=S;ok=false}syncSoon();return ok}

/* ---------- 데이터 조립 ---------- */
var R=window.RESEARCH||{},REN=Object.assign({},window.RENAME||{},window.RENAME_EXTRA||{},window.RENAME_KO||{}),VP=window.VERIFIED_POINTS||{};
(function(){var Mo=window.MONTHLY;if(!Mo)return;
 function arr(x){return Array.isArray(x)?x:(x?[x]:[])}
 Object.keys(Mo.price||{}).forEach(function(k){var r=R[k]||(R[k]={}),cur=arr(r.price).slice();arr(Mo.price[k]).forEach(function(p){if(!cur.some(function(q){return q.period===p.period&&q.source===p.source}))cur.push(p)});r.price=cur});
 Object.keys(Mo.events||{}).forEach(function(k){var r=R[k]||(R[k]={}),cur=(r.events||[]).slice();arr(Mo.events[k]).forEach(function(e){if(!cur.some(function(q){return q.title===e.title&&q.from===e.from}))cur.push(e)});r.events=cur});
 Object.keys(Mo.fees||{}).forEach(function(k){var r=R[k]||(R[k]={});if(!r.fees&&Mo.fees[k]&&Mo.fees[k].text){r.fees=Mo.fees[k].text;r.feesSource=Mo.fees[k].source}});
 Object.keys(Mo.teeinfo||{}).forEach(function(k){window.TEEINFO=window.TEEINFO||{};var t=window.TEEINFO[k]||(window.TEEINFO[k]={});['gap','mat'].forEach(function(f){var m=Mo.teeinfo[k][f];if(m&&(!t[f]||(m.checked||'')>(t[f].checked||'')))t[f]=m})});
 Object.keys(Mo.teelen||{}).forEach(function(k){window.TEELEN=window.TEELEN||{};var m=Mo.teelen[k],t=window.TEELEN[k];if(m&&m.tees&&(!t||(m.checked||'')>=(t.checked||'')))window.TEELEN[k]=m});
 Object.keys(Mo.spring||{}).forEach(function(k){window.SPRINGSPOT=window.SPRINGSPOT||{};var m=Mo.spring[k],t=window.SPRINGSPOT[k];if(!m)return;if(!t){window.SPRINGSPOT[k]=m;return}if(m.turf&&(!t.turf||(m.checked||'')>(t.checked||''))){var o=Object.assign({},t,{turf:m.turf,turfText:m.turfText});if(!t.blossom)Object.assign(o,{kind:m.kind,src:m.src,srcName:m.srcName,checked:m.checked});else Object.assign(o,{tkind:m.kind,tsrc:m.src,tsrcName:m.srcName,tchecked:m.checked});window.SPRINGSPOT[k]=o}});
 Object.keys(Mo.nocaddie||{}).forEach(function(k){window.NOCADDIE=window.NOCADDIE||{};if(!window.NOCADDIE[k])window.NOCADDIE[k]=Mo.nocaddie[k]});
 Object.keys(Mo.cmp||{}).forEach(function(k){window.CMP=window.CMP||{};window.CMP[k]=Mo.cmp[k]});
})();
var RECHECK={c170:1,c181:1,c182:1,c38:1,c82:1}; // 이전 초안에서 가져온 요금표: 원문 재확인 대상
var ALL=[];
window.COURSES.forEach(function(c,i){
  if((window.HIDE||{})['c'+i])return;
  var id='c'+i,pt=VP[id]||window.POINTS[id]||null;
  ALL.push({id:id,name:REN[id]||c[0],region:c[1],city:c[2],addr:c[3],holes:c[4],type:c[5],pt:pt,home:((window.HOMEFIX||{}).hasOwnProperty(id)?(window.HOMEFIX[id]||null):((R[id]&&R[id].home)||window.OFFICIAL[id]||null))});
});
/* 같은 골프장이 두 번 들어간 항목: 뒤 id를 앞 id로 합침 (저장된 기록·즐겨찾기도 옮김) */
var SAMEID={n6:'new-namhan'};
Object.keys(SAMEID).forEach(function(k){var to=SAMEID[k],A=window.AGENCYFIX||{};if(A[k])A[to]=Object.assign({},A[k],A[to]||{});
  (Array.isArray(S.rounds)?S.rounds:[]).forEach(function(r){if(r.cid===k)r.cid=to});
  if(Array.isArray(S.fav))S.fav=S.fav.map(function(x){return x===k?to:x}).filter(function(x,i,a){return a.indexOf(x)===i});
  else if(S.fav&&S.fav[k]){S.fav[to]=S.fav[to]||S.fav[k];delete S.fav[k]}
  ['rate','memo'].forEach(function(f){var o=S[f];if(o&&o[k]!==undefined){if(o[to]===undefined)o[to]=o[k];delete o[k]}})});
(window.EXTRA_COURSES||[]).forEach(function(e){
  if(SAMEID[e.id])return;
  var r=R[e.id]||{};
  ALL.push({id:e.id,name:e.name,region:e.region,city:e.city,addr:e.address,holes:e.holes||0,type:e.type,par3:!!e.par3,
    pt:(e.lat&&e.lon)?[e.lat,e.lon]:null,home:r.home||e.officialHome||null,src:e.source,opening:e.opening,extra:true,mil:e.mil||null});
});
var BY={};ALL.forEach(function(c){BY[c.id]=c});Object.keys(SAMEID).forEach(function(k){BY[k]=BY[SAMEID[k]]});
var PLACES=(window.PLACES||[]).slice(),PBY={};
function cvsReg(s){s=String(s||'');var m={'서울':'서울','부산':'부산','대구':'대구','인천':'인천','광주':'광주','대전':'대전','울산':'울산','세종':'세종','경기':'경기','강원':'강원','충북':'충북','충남':'충남','전북':'전북','전남':'전남','경북':'경북','경남':'경남','제주':'제주','충청북':'충북','충청남':'충남','전라북':'전북','전라남':'전남','경상북':'경북','경상남':'경남','전북특':'전북','강원특':'강원','제주특':'제주'};return m[s.slice(0,3)]||m[s.slice(0,2)]||s}
(function(){var L=window.CVS_LIST||[];window.PPHONE=window.PPHONE||{};
 L.forEach(function(v,i){var tk=String(v[2]||'').split(/\s+/);var id='v'+i;
  PLACES.push({id:id,kind:'food',cvs:true,name:v[1],type:'편의점',brand:v[6],region:cvsReg(tk[0]),city:tk[1]||'',address:v[2],pt:[v[3],v[4]],source:'https://place.map.kakao.com/'+v[0],checked:'2026.12.09'});
  if(v[5]&&!window.PPHONE[id])window.PPHONE[id]=v[5];});})();(window.PLACES2||[]).forEach(function(p){PLACES.push(p)});(window.PLACES3||[]).forEach(function(p){PLACES.push(p)});(function(P){PLACES.forEach(function(p){if(!p.pt&&P[p.id])p.pt=P[p.id]})})(window.PLACEPT||{});PLACES.forEach(function(p){PBY[p.id]=p});

function traitsOf(c){
  var t={};
  if(c.mil)t.mil=1;else if(c.type==='대중제')t.public=1;else if(c.type==='회원제')t.member=1;else if(!c.par3)t.other=1;
  if(c.par3)t.par3=1;
  if(c.holes&&c.holes<=9)t.nine=1;
  return t;
}
ALL.forEach(function(c){c.tr=traitsOf(c)});
function activePrices(c){
  var r=R[c.id]||{},all=Array.isArray(r.price)?r.price:(r.price?[r.price]:[]);
  var live=all.filter(function(p){return !p.to||p.to>=TODAY});
  live.sort(function(a,b){return (a.from||'').localeCompare(b.from||'')});
  return {live:live,ended:all.length-live.length};
}
function liveEv(c){var ev=(R[c.id]||{}).events||[];return activeNotices(c).filter(function(e){return ev.indexOf(e)>=0&&!/공지|운영|휴장/.test(e.cat||'')})}
function hasFee(c){return activePrices(c).live.some(function(p){return p.official!==false})}
function activeNotices(c){
  var r=R[c.id]||{};
  var X=(window.MONTHLY||{}).expire||{};
  return (r.events||[]).concat(r.notices||[]).filter(function(e){var to=e.to||X[c.id+'|'+e.title];return e.title&&(!to||to>=TODAY)});
}
var TRAITS=[['public','대중제','--c-public'],['member','회원제','--c-member'],['nine','9홀 이하','--c-nine'],['par3','파3','--c-par3'],['other','기타','--c-unknown'],['mil','군 체력단련장','--c-mil']];
/* 지도 원 색: 밝은 주황은 다녀온 곳에만 씀 (파3는 그 밖의 골프장과 같은 회색) */
function fillVar(c){return c.tr.mil?'--c-mil':c.tr.public?'--c-public':c.tr.member?'--c-member':'--c-unknown'}

/* ---------- 공통 ---------- */
function toast(m){
  var t=$('.toast');if(t)t.remove();
  t=document.createElement('div');t.className='toast';t.textContent=m;document.body.appendChild(t);
  setTimeout(function(){t.remove()},2200);
}
function closureOf(c){var L=activeNotices(c).filter(function(e){return e.closure==='closed'||e.closure==='noresv'});var best=null;
  L.forEach(function(e){var now=!e.from||e.from<=TODAY;var soon=!now&&e.from<=addDaysStr(TODAY,14);if(!now&&!soon)return;var o={e:e,now:now};if(!best||(o.now&&!best.now)||(o.now===best.now&&e.closure==='closed'&&best.e.closure!=='closed'))best=o});
  if(!best)return null;var e=best.e,md=function(d){return d?(+d.slice(5,7))+'/'+(+d.slice(8,10)):''};
  if(e.closure==='noresv')return best.now?{label:'예약 미오픈',title:e.title}:{label:md(e.from)+'부터 예약 미오픈',title:e.title};
  return best.now?{label:'휴장 중'+(e.to?' ~'+md(e.to):''),title:e.title}:{label:'휴장 예정 '+md(e.from)+(e.to?'~'+md(e.to):''),title:e.title}}
function addDaysStr(d,n){var t=new Date(d+'T00:00:00');t.setDate(t.getDate()+n);return t.getFullYear()+'-'+('0'+(t.getMonth()+1)).slice(-2)+'-'+('0'+t.getDate()).slice(-2)}
function closureBadge(c){var k=closureOf(c);return k?'<span class="badge" style="background:#eaefe6;color:#4b5f52" title="'+esc(k.title)+'">'+esc(k.label)+'</span>':''}
function badges(c){
  var h='';h+=closureBadge(c);
  if((window.CLOSED||{})[c.id])h+='<span class="badge" style="background:#fdecea;color:#b3261e">영업중지</span>';
  if(c.type==='대중제')h+='<span class="badge">대중제</span>';
  else if(c.type==='회원제')h+='<span class="badge member">회원제</span>';
  else if(c.type==='개장 예정'||c.type==='개장예정')h+='<span class="badge up">개장 예정</span>';
  else if(c.mil)h+='<span class="badge" style="background:#f6eed6;color:#6d5415">군 체력단련장</span>';
  else if(!c.par3)h+='<span class="badge info">'+esc(c.type)+'</span>';
  var ncd=(window.NOCADDIE||{})[c.id];if(ncd)h+='<span class="badge" style="background:#dae6d7;color:#00652c">'+(ncd.mode==='full'?'노캐디':'노캐디 가능')+'</span>';
  if(gapOK(c))h+='<span class="badge" style="background:#e8f6ee;color:#00652c">티간격 '+esc(TI(c).gap.label||TI(c).gap.min+'분+')+'</span>';var mt=TI(c).mat;if(mt)h+='<span class="badge" style="background:'+(mt.mode==='grass'?'#e8f6ee;color:#00652c':'#f2f2f2;color:#555')+'">'+MATL[mt.mode]+'</span>';
  var vn=visN()[c.id];if(vn)h+='<span class="badge" style="background:#fff4d6;color:#a73a00">가 본 곳 '+vn+'회</span>';
  if(c.par3)h+='<span class="badge par3">파3</span>';
  if(c.holes)h+='<span class="badge'+(c.tr.nine?' nine':'')+'">'+c.holes+'홀</span>';
  return h;
}
function slimBadges(c){var h='';h+=closureBadge(c);
  if((window.CLOSED||{})[c.id])h+='<span class="badge" style="background:#fdecea;color:#b3261e">영업중지</span>';
  if(c.mil)h+='<span class="badge" style="background:#f6eed6;color:#6d5415">군 체력단련장</span>';
  else if(c.par3)h+='<span class="badge par3">파3</span>';
  else if(c.type==='대중제')h+='<span class="badge">대중제</span>';else if(c.type==='회원제')h+='<span class="badge member">회원제</span>';else if(/개장/.test(c.type))h+='<span class="badge up">개장 예정</span>';
  if(c.holes)h+='<span class="badge '+(isShort(c)?'nine':'gray')+'">'+c.holes+'홀</span>';
  if((window.NOCADDIE||{})[c.id])h+='<span class="badge nc">노캐디</span>';
  return h}
function logoHTML(c){
  var nm=String(c.name||''),ch=nm.charAt(0),n=0,o='';for(var i=0;i<nm.length;i++)n+=nm.charCodeAt(i);
  try{if(c.home)o=new URL(c.home).origin}catch(e){}
  return '<span class="tbox logo'+(n%3===0?' or':'')+'"><b aria-hidden="true">'+esc(ch)+'</b>'+(o&&/^https:/.test(o)?'<img src="'+esc(o)+'/favicon.ico" alt="" loading="lazy" referrerpolicy="no-referrer" onload="if(this.naturalWidth<16)this.remove();else this.style.opacity=1" onerror="this.remove()">':'')+'</span>';
}
function card(c){
  var w=wdLow(c),we=weLow(c),tl=orgPt()?tlabel(c):'';
  var left=logoHTML(c);
  return '<button class="place" data-id="'+esc(c.id)+'">'+left+'<span class="pcopy"><strong class="pnm">'+esc(c.name)+'</strong><small>'+esc(c.region+' '+c.city)+(w!=null?' · 주중 '+man(w)+'~':'')+(we!=null?' · 주말 '+man(we)+'~':'')+'</small>'+(tl?'<small class="ctl">'+esc(tl)+'</small>':'')+(H.f.ev&&liveEv(c).length?'<small class="cev">'+esc(liveEv(c)[0].title)+'</small>':'')+'</span><span class="pbadges">'+slimBadges(c)+'</span></button>';
}
function pcard(p){
  var isP=p.kind==='practice',cat=isP?p.type:(foodCat(p)===p.type?p.type:foodCat(p)+' · '+p.type),open=isOpenNow(p)===true,tel=(window.PPHONE||{})[p.id];
  return '<button class="place" data-pid="'+esc(p.id)+'"><span class="tbox ico" style="background:'+(isP?'#fbe9e0':'#fbe9e0')+'">'+(isP?ICO.swing:'<span class="femo" aria-hidden="true">'+(p.cvs?cvsMark(p,26):foodIco(foodCat(p),24))+'</span>')+'</span><span class="pcopy"><strong class="pnm">'+esc(p.name)+'</strong><small>'+esc(p.city)+' · '+esc(cat)+(tel?' · 전화 가능':'')+'</small></span><span class="pbadges">'+(open?'<span class="badge">영업중</span>':'')+'</span></button>';
}
function link(url,label,cls){return '<a class="'+(cls||'src')+'" href="'+esc(url)+'" rel="noopener">'+label+'</a>'}
function chipRow(sel,attr){
  return TRAITS.map(function(t){
    return '<button class="chip'+(sel[t[0]]?' on':'')+'" '+attr+'="'+t[0]+'"><span class="dot" style="background:var('+t[2]+')"></span>'+t[1]+'</button>';
  }).join('');
}
function filterList(f){
  var q=(f.q||'').replace(/\s+/g,'').toLowerCase();
  return ALL.filter(function(c){
    if(!rgOk(f.region,c.region))return false;
    if(f.city&&c.city!==f.city)return false;
    if(!matchTr(c,f.tr))return false;
    if(f.f)for(var i=0;i<FLT.length;i++){if(f.f[FLT[i][0]]&&!FLT[i][2](c))return false}
    if(q){var hay=(c.name+c.region+c.city+(c.addr||'')).replace(/\s+/g,'').toLowerCase();if(hay.indexOf(q)<0)return false}
    if(f.tl&&orgPt()){var t=travel(c);if(!t||t.min>f.tl)return false}
    return true;
  });
}
function priceSort(list,k,desc){return list.slice().sort(function(a,b){var x=k==='we'?weLow(a):wdLow(a),y=k==='we'?weLow(b):wdLow(b);if(x==null&&y==null)return a.name.localeCompare(b.name,'ko');if(x==null)return 1;if(y==null)return -1;return desc?y-x:x-y})}
function rank(list,q){
  var qq=(q||'').replace(/\s+/g,'').toLowerCase();
  if(!qq&&H.sort&&H.sort!=='rec'){
    if(H.sort==='near')return list.slice().sort(function(a,b){var x=travel(a),y=travel(b);return (x?x.min:2e9)-(y?y.min:2e9)||a.name.localeCompare(b.name,'ko')});
    if(H.sort==='name')return list.slice().sort(function(a,b){return a.name.localeCompare(b.name,'ko')});
    if(H.sort==='wd')return priceSort(list,'wd',false);if(H.sort==='wdh')return priceSort(list,'wd',true);
    if(H.sort==='we')return priceSort(list,'we',false);if(H.sort==='weh')return priceSort(list,'we',true);
  }
  if(orgPt()&&!qq&&H.sortT)return list.slice().sort(function(a,b){var x=travel(a),y=travel(b);return (x?x.min:2e9)-(y?y.min:2e9)||a.name.localeCompare(b.name,'ko')});
  return list.slice().sort(function(a,b){
    function sc(c){var s=0;if(hasFee(c))s+=4;if(R[c.id])s+=2;if(qq&&c.name.replace(/\s+/g,'').toLowerCase().indexOf(qq)===0)s+=3;return s}
    var d=sc(b)-sc(a);return d||a.name.localeCompare(b.name,'ko');
  });
}

/* ---------- 홈 ---------- */
var H={q:'',region:{},city:'',tr:{},f:{},page:1,tl:0,sortT:true,cap:0,sort:'rec'};
var PL=window.PLAYERS||{};
function TI(c){return (window.TEEINFO||{})[c.id]||{}}
var MATL={grass:'전 홀 잔디 티',par3:'파3만 매트',partial:'일부 홀 매트',most:'대부분 매트',all:'전 홀 매트'};
var KINDL={official:'공식 안내',media:'언론 보도',review:'이용자 후기',user:'이용자 제보'};
var LADYRE=/레이디|여성|우먼|ladies|lady/i;
function ladyInfo(c){var m=(window.LADIES||{})[c.id];if(m)return {text:m.text,src:m.src,srcName:m.srcName,checked:m.checked,kind:m.kind||'official'};
 var e=activeNotices(c).filter(function(x){return LADYRE.test((x.title||'')+' '+(x.desc||x.text||''))})[0];
 if(e)return {text:e.title+(e.to?' (~'+e.to+')':''),src:e.source,srcName:e.sourceName||'공식 공지·이벤트',kind:'official'};
 var p=activePrices(c).live.filter(function(x){return x.official!==false&&LADYRE.test((x.note||'')+' '+JSON.stringify(x.rows||''))})[0];
 if(p){var mm=(p.note||'').match(/[^.。]*(레이디|여성|우먼|ladies|lady)[^.。]*/i);return {text:mm?mm[0].trim():'공식 요금표에 여성 할인 안내',src:p.source,srcName:p.sourceName||'공식 요금 안내',kind:'official'}}
 return null}
function teeOf(c,re){var t=(window.TEELEN||{})[c.id];if(!t||!t.tees)return null;var x=t.tees.filter(function(y){return re.test(y.name)})[0];if(!x)return null;return t.unit==='yd'?x.len*0.9144:x.len}
var EASY_M=5800,HARD_M=6700;
function easyOK(c){var w=teeOf(c,/화이트|레귤러|white/i);return w!=null&&w<=EASY_M}
function hardOK(c){var b=teeOf(c,/블랙|챔피언|black|프로|블루|blue/i),t=(window.TEELEN||{})[c.id];if(!t||!t.tees)return false;var mx=Math.max.apply(null,t.tees.map(function(y){return t.unit==='yd'?y.len*0.9144:y.len}));return (b!=null&&b>=HARD_M)||(t.tees.length>1&&mx>=HARD_M)}
function gapOK(c){var g=TI(c).gap;return !!(g&&g.min>=8)}
var FLT=[['nc','노캐디',function(c){return !!(window.NOCADDIE||{})[c.id]}],['two','2인 플레이 가능',function(c){return !!(PL[c.id]&&PL[c.id].two==='ok')}],['three','3인 플레이 가능',function(c){return !!(PL[c.id]&&PL[c.id].three==='ok')}],['gap','티간격 8분 이상',function(c){return gapOK(c)}],['grass','잔디 티샷',function(c){var m=TI(c).mat;return !!(m&&m.mode==='grass')}],['lady','레이디 우대',function(c){return !!ladyInfo(c)}],['easy','라베 노려볼 코스 (5,800m 이하)',function(c){return easyOK(c)}],['hard','도전 코스 (6,700m 이상)',function(c){return hardOK(c)}],['fee','공식 요금 확인',function(c){return hasFee(c)}],['vis','가 본 곳',function(c){return !!visN()[c.id]}],['fav','즐겨찾기',function(c){return !!S.fav[c.id]}],['ev','이벤트 진행 중',function(c){return liveEv(c).length>0}]];
var PAGE=40;
/* 출발지 · 이동 시간 (직선거리로 어림) */
var ORG=[['서울 시청',37.5665,126.978],['서울 강남',37.4979,127.0276],['서울 노원',37.6542,127.0568],['인천',37.4563,126.7052],['수원',37.2636,127.0286],['성남 분당',37.3827,127.1189],['고양 일산',37.6584,126.832],['용인',37.2411,127.1776],['춘천',37.8813,127.7298],['원주',37.3422,127.9202],['강릉',37.7519,128.8761],['청주',36.6424,127.489],['천안',36.8151,127.1139],['대전',36.3504,127.3845],['전주',35.8242,127.148],['광주',35.1595,126.8526],['대구',35.8714,128.6014],['포항',36.019,129.3435],['울산',35.5384,129.3114],['부산',35.1796,129.0756],['창원',35.228,128.6811],['제주',33.4996,126.5312]];
var MYPOS=null;if(S.origin==='me')S.origin='';
function orgPt(){var o=S.origin;if(!o)return null;if(o==='me')return MYPOS;for(var i=0;i<ORG.length;i++)if(ORG[i][0]===o)return [ORG[i][1],ORG[i][2]];return null}
function hav(a,b){var R6=6371,r=Math.PI/180,dl=(b[0]-a[0])*r,dn=(b[1]-a[1])*r,x=Math.sin(dl/2)*Math.sin(dl/2)+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin(dn/2)*Math.sin(dn/2);return 2*R6*Math.asin(Math.sqrt(x))}
function isJeju(p){return p[0]<34}
function travel(c){var o=orgPt();if(!o||!c.pt)return null;if(isJeju(o)!==isJeju(c.pt))return {sea:true,min:1e9};var km=hav(o,c.pt)*1.35;return {km:Math.round(km),min:Math.round((km/62+0.12)/0.25)*15}}
function hm(m){var h=Math.floor(m/60),r=m%60;return h?(h+'시간'+(r?' '+r+'분':'')):r+'분'}
function tlabel(c){var t=travel(c);if(!t)return '';if(t.sea)return '바다 건너 · 항공 이동';return '차로 약 '+hm(t.min)}
var TLIM=[[60,'1시간 이내'],[90,'1시간 30분 이내'],[120,'2시간 이내'],[180,'3시간 이내']];
function orgSel(id){return '<label class="sel">출발지 <select id="'+id+'"><option value="">선택 안 함</option><option value="me"'+(S.origin==='me'?' selected':'')+'>내 위치</option>'+ORG.map(function(o){return '<option'+(S.origin===o[0]?' selected':'')+'>'+o[0]+'</option>'}).join('')+'</select></label>'}
function bindOrg(id,after){var el=$('#'+id);if(!el)return;el.addEventListener('change',function(e){var v=e.target.value;if(v!=='me'){S.origin=v;save();after();return}
 var prev=S.origin&&S.origin!=='me'?S.origin:'';el.value=prev;askLoc(function(){el.value='me';after()})})}
function locBox(title,body,btns){openOverlay('<div class="shead"><div><div class="eyebrow">위치 사용</div><h2>'+title+'</h2></div><button class="x" data-close aria-label="닫기">×</button></div><div class="sbody"><div class="blk">'+body+'</div><div class="selects" style="margin-top:14px">'+btns+'</div></div>')}
function locHelp(why){locBox('위치를 가져오지 못했어요','<p>'+why+'</p><p style="margin-top:10px"><b>위치를 다시 켜는 방법</b></p><ul class="small" style="margin:6px 0 0 18px;line-height:1.7">'+
 '<li>컴퓨터 브라우저: 주소창 왼쪽 자물쇠(또는 설정) 아이콘 → 위치 → 허용 → 새로 고침</li>'+
 '<li>아이폰: 설정 → 개인정보 보호 및 보안 → 위치 서비스 켜기 → 사용하는 브라우저·Claude 앱에서 "앱을 사용하는 동안" 선택</li>'+
 '<li>안드로이드: 설정 → 위치 켜기 → 앱 → 사용하는 브라우저·Claude 앱 → 권한 → 위치 허용</li>'+
 '<li>보는 화면에 따라 위치 기능 자체가 막혀 있을 수 있어요. 그럴 때는 가까운 도시를 출발지로 골라 주세요.</li></ul>',
 '<button class="chip on" data-close>도시로 고를게요</button>')}
function askLoc(ok){
 if(!navigator.geolocation){locHelp('이 화면에서는 위치 기능을 쓸 수 없어요.');return}
 function go(){locBox('위치를 확인하는 중…','<p>잠시만 기다려 주세요. 위치 허용 창이 뜨면 "허용"을 눌러 주세요.</p>','');
  try{navigator.geolocation.getCurrentPosition(function(p){MYPOS=[p.coords.latitude,p.coords.longitude];S.origin='me';save();closeSheet();toast('내 위치를 출발지로 설정했어요');ok()},
   function(er){locHelp(er&&er.code===1?'위치 사용이 허용되지 않았어요.':er&&er.code===3?'위치를 찾는 데 시간이 너무 오래 걸렸어요.':'위치 신호를 찾지 못했어요.')},{timeout:12000,maximumAge:600000})}catch(x){locHelp('이 화면에서는 위치 기능을 쓸 수 없어요.')}}
 function intro(){locBox('내 위치를 출발지로 쓸까요?','<p>가까운 골프장 순으로 보여 드리고 이동 시간을 어림하려고 현재 위치를 한 번 확인해요.</p><ul class="small" style="margin:10px 0 0 18px;line-height:1.7"><li>위치는 이 화면 안에서 거리 계산에만 쓰고, 저장하거나 어디로도 보내지 않아요.</li><li>다음 버튼을 누르면 브라우저가 위치 허용 여부를 물어봐요.</li><li>원하지 않으면 도시를 출발지로 골라도 돼요.</li></ul>',
  '<button class="chip on" id="locgo">위치 허용하고 계속</button><button class="chip" data-close>도시로 고를게요</button>');$('#locgo').addEventListener('click',go)}
 try{if(navigator.permissions&&navigator.permissions.query){navigator.permissions.query({name:'geolocation'}).then(function(r){if(r.state==='denied')locHelp('이 브라우저에서 위치 사용이 꺼져 있어요.');else if(r.state==='granted')go();else intro()},intro);return}}catch(x){}
 intro()}
function svIco(d,z){return '<svg class="ln" width="'+z+'" height="'+z+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>'}
var LN={calc:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8.5 7h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01"/>',cal:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',flag:'<path d="M8 21V4l9 3.5L8 11M4 21h16"/>'};
var ICO={
 pin:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
 search:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3f493f" stroke-width="2.2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
 filter:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4"/></svg>',
 flag:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00652c" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M8 21V4l9 3.5L8 11"/><path d="M4 21h16"/></svg>',
 map:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00652c" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/></svg>',
 bars:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#a73a00" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
 swing:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#a73a00" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="7" r="3"/><path d="M12 10v5M8 21l4-6 4 6"/></svg>',
 food:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#a73a00" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M7 3v8a2 2 0 0 0 2 2h0a2 2 0 0 0 2-2V3M9 13v8M16 3c-2 1-3 4-3 7h3v11"/></svg>',
 gift:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#a73a00" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h16v11H4zM12 9v11M4 9l2-5h12l2 5"/></svg>',
 bloom:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#a73a00" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/></svg>',
 star:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00652c" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>'};
var CAPS=[[0,'상관없음'],[150000,'15만 원↓'],[200000,'20만 원↓'],[250000,'25만 원↓']],TLS=[[0,'상관없음'],[60,'1시간'],[90,'1시간 반'],[120,'2시간']];
function weLow(c){var p=(typeof cmpPick==='function')&&cmpPick(c.id);return p&&p.it&&p.it.we?p.it.we[0]:null}
function wdLow(c){var p=(typeof cmpPick==='function')&&cmpPick(c.id);return p&&p.it&&p.it.wd?p.it.wd[0]:null}
function nFilters(){var n=0;for(var k in H.tr)if(H.tr[k])n++;for(var k2 in H.f)if(H.f[k2])n++;n+=rgList(H.region).length;if(H.city)n++;if(H.tl)n++;if(H.cap)n++;return n}
function orgPill(){return '<label class="orgpill">'+ICO.pin+'<select id="org" aria-label="출발지"><option value="me"'+(S.origin==='me'?' selected':'')+'>내 위치</option>'+ORG.map(function(o){return '<option value="'+o[0]+'"'+(S.origin===o[0]?' selected':'')+'>'+o[0]+' 기준</option>'}).join('')+'</select></label>'}
/* ---------- 내 예약: 예약 문자 붙여넣기 → 티오프·코스·락커 정리 ---------- */
function bkToday(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function bkList(){S.book=S.book||[];return S.book.slice().sort(function(a,b){return (a.date+a.time).localeCompare(b.date+b.time)})}
function bkNext(){var t=bkToday();return bkList().filter(function(b){return b.date>=t})}
function bkParse(tx,img){
  var o={raw:tx},t=String(tx||''),m;
  if(img)t=t.replace(/([가-힣])[ \t]+(?=[가-힣])/g,'$1');
  function iso(y,mo,d){mo=+mo;d=+d;if(mo<1||mo>12||d<1||d>31)return '';if(!y){y=new Date().getFullYear();if(new Date(y,mo-1,d)<new Date(Date.now()-864e5*30))y++}else if(+y<100)y=2000+ +y;return y+'-'+('0'+mo).slice(-2)+'-'+('0'+d).slice(-2)}
  /* 날짜: '라운드일·이용일·티오프' 옆의 것을 먼저, 그다음 오늘 이후의 첫 날짜 */
  var dates=[],re=/(?:(20\d{2}|\b\d{2})\s*[.\-\/년]\s*)?(\d{1,2})\s*[.\-\/월]\s*(\d{1,2})(?!\d)/g;
  while((m=re.exec(t))){var v=iso(m[1],m[2],m[3]);if(v)dates.push({v:v,lab:/(라운드|라운딩|이용|내장|티오프|티업|일시|플레이)[^\n\d]{0,8}$/.test(t.slice(Math.max(0,m.index-16),m.index))})}
  var d=dates.filter(function(x){return x.lab})[0]||dates.filter(function(x){return x.v>=bkToday()})[0]||dates[0];if(d)o.date=d.v;
  /* 시간: 티오프 옆 → 오전·오후·'시' 표기 → 그 밖 (사진의 첫 줄은 휴대폰 시계라 뒤로) */
  var times=[],tr=/(오전|오후)?\s*(?<!\d)([01]?\d|2[0-3])\s*([:시])\s*([0-5]\d)(?!\d)/g,first=img?t.replace(/^\s+/,'').indexOf('\n')+(t.length-t.replace(/^\s+/,'').length):-1;
  while((m=tr.exec(t))){var h=+m[2];if(m[1]==='오후'&&h<12)h+=12;if(m[1]==='오전'&&h===12)h=0;var lab=/(티오프|티업|티타임|시간|일시|tee)[^\n]{0,24}$/i.test(t.slice(Math.max(0,m.index-30),m.index));
    times.push({v:('0'+h).slice(-2)+':'+m[4],r:lab?3:(m.index<first?0:(m[1]||m[3]==='시'?2:1))})}
  times.sort(function(x,y){return y.r-x.r});if(times[0])o.time=times[0].v;
  if((m=t.match(/(?:락커|락카|로커|라커|locker)\s*(?:번호)?\s*[:：]?\s*([A-Za-z]?\s*\d{1,4}(?:\s*[,\/·]\s*[A-Za-z]?\d{1,4})*)/i)))o.locker=m[1].replace(/\s+/g,'');
  if((m=t.match(/^[ \t]*코스[ \t]*[:：]?[ \t]*([가-힣A-Za-z]{1,8}[ \t]*코스)[ \t]*$/m)))o.course=m[1].replace(/\s*코스$/,' 코스');
  else if((m=t.match(/코스\s*[:：][ \t]*([^\n]{1,20})/)))o.course=m[1].trim();
  else if((m=t.match(/([가-힣A-Za-z]{1,8})[ \t]*코스/)))o.course=m[1]+' 코스';
  else if((m=t.match(/\b(OUT|IN|EAST|WEST|SOUTH|NORTH|동|서|남|북)\s*(?:→|->|\/)/i)))o.course=m[1].replace(/\s*코스$/,' 코스');
  if((m=t.match(/(?<!\d)([1-8])\s*(?:인(?!증)|명)/)))o.people=+m[1];
  if((m=t.match(/(?:예약번호|예약 번호|접수번호)\s*[:：]?\s*([A-Za-z0-9\-]{4,})/)))o.no=m[1];
  var best=null;ALL.forEach(function(c){var n=c.name.replace(/\s*\(.*?\)/g,'').replace(/(컨트리클럽|골프클럽|골프장|CC|GC|C\.C|G\.C|cc|gc)$/,'').trim();if(n.length>=2&&(img?t.replace(/\s/g,''):t).indexOf(img?n.replace(/\s/g,''):n)>=0&&(!best||n.length>best.n.length))best={c:c,n:n}});
  if(best){o.cid=best.c.id;o.name=best.c.name}
  if(/티스캐너|teescanner/i.test(t))o.src='티스캐너';else if(/카카오/.test(t))o.src='카카오골프예약';else if(/xgolf|엑스골프/i.test(t))o.src='XGOLF';
  return o;
}
function bkText(b){return '골프장: '+(b.name||'미정')+'\n일시: '+(b.date||'')+' '+(b.time||'')+' 티오프'+(b.course?'\n코스: '+b.course:'')+(b.locker?'\n락커: '+b.locker:'')+(b.people?'\n인원: '+b.people+'인':'')+(b.memo?'\n메모: '+b.memo:'')}
function bkDday(d){var t=new Date(bkToday()),x=new Date(d);var n=Math.round((x-t)/864e5);return n===0?'오늘':n===1?'내일':'D-'+n}
function bkCard(b,big){var c=b.cid&&BY[b.cid];
  return '<div class="bkc'+(big?' big':'')+'"><div class="bkt"><span class="bkd">'+bkDday(b.date)+'</span><strong>'+esc(b.name||'골프장 미지정')+'</strong></div>'+
   '<div class="bkg"><div><small>날짜</small><b>'+esc((b.date||'').slice(5).replace('-','/'))+'</b></div><div><small>티오프</small><b>'+esc(b.time||'-')+'</b></div><div><small>코스</small><b>'+esc(b.course||'-')+'</b></div><div><small>락커</small><b>'+esc(b.locker||'-')+'</b></div></div>'+
   '<div class="bka">'+(c?'<button data-open="'+esc(c.id)+'">골프장 정보</button>':'')+'<a href="https://map.kakao.com/link/search/'+encodeURIComponent((b.name||'').replace(/\s*\(.*?\)/g,''))+'" rel="noopener">길찾기</a><button data-bkshare="'+esc(b.id)+'">동반자에게 보내기</button><button data-bkedit="'+esc(b.id)+'">수정</button></div></div>'}
function bkHomeHTML(){var n=bkNext();if(!n.length)return '';return '<section class="hsec bkhome"><div class="hhead"><h2>다가오는 라운드</h2>'+(n.length>1?'<span>'+n.length+'건</span>':'')+'</div>'+bkCard(n[0],true)+'</section>'}
function webApp(){return /(^|\.)teeup-mate\.vercel\.app$|^localhost$|^127\.0\.0\.1$/.test(location.hostname)}
function bkForm(b){b=b||{};var opts=ALL.slice().sort(function(x,y){return x.name.localeCompare(y.name)});
  openOverlay('<div class="shead"><div><h2>'+(b.id?'예약 수정':'예약 추가')+'</h2></div><button class="x" data-close aria-label="닫기">×</button></div><div class="sbody bkform">'+
   (b.id?'':'<div class="scan">'+(webApp()?'<label class="scanbtn">예약 화면·문자 캡처 불러오기<input type="file" id="bkf" accept="image/*" hidden></label>':'')+'<textarea id="bkraw" rows="5" aria-label="예약 문자" placeholder="예약 문자를 여기에 붙여 넣기"></textarea><button class="ghostbtn" id="bkparse" style="margin:6px 0">내용에서 자동으로 채우기</button><p class="pnote" id="bkmsg" aria-live="polite">'+(webApp()?'캡처 사진은 이 기기 안에서만 읽어요. 처음에는 읽기 도구를 내려받느라 시간이 걸려요.':'사진 불러오기는 웹사이트에서 쓸 수 있어요.')+'</p></div>')+
   '<label>골프장<input id="bkname" list="bkcl" value="'+esc(b.name||'')+'" placeholder="골프장 이름"></label><datalist id="bkcl">'+opts.map(function(c){return '<option value="'+esc(c.name)+'">'}).join('')+'</datalist>'+
   '<div class="bk2"><label>날짜<input id="bkdate" type="date" value="'+esc(b.date||'')+'"></label><label>티오프<input id="bktime" type="time" value="'+esc(b.time||'')+'"></label></div>'+
   '<div class="bk2"><label>코스<input id="bkcourse" value="'+esc(b.course||'')+'" placeholder="예: 레이크 코스"></label><label>락커<input id="bklocker" value="'+esc(b.locker||'')+'" placeholder="예: 215"></label></div>'+
   '<div class="bk2"><label>인원<input id="bkpeople" type="number" min="1" max="8" value="'+esc(b.people||'')+'"></label><label>예약처<input id="bksrc" value="'+esc(b.src||'')+'" placeholder="티스캐너 등"></label></div>'+
   '<label>메모<input id="bkmemo" value="'+esc(b.memo||'')+'" placeholder="동반자, 준비물 등"></label>'+
   '<div class="fbtns">'+(b.id?'<button class="ghostbtn" id="bkdel">삭제</button>':'')+'<button class="primbtn" id="bksave">저장</button></div></div>');
  var sh=$('#sheet');
  var msg=$('#bkmsg',sh);
  function fill(text,img){var o=bkParse(text,img),got=[];
    [['bkname','name','골프장'],['bkdate','date','날짜'],['bktime','time','시간'],['bkcourse','course','코스'],['bklocker','locker','락커'],['bkpeople','people','인원'],['bksrc','src','예약처']].forEach(function(f){if(o[f[1]]!=null&&o[f[1]]!==''){$('#'+f[0],sh).value=o[f[1]];got.push(f[2])}});
    msg.textContent=got.length?'채운 항목: '+got.join(', ')+'. 저장하기 전에 꼭 맞는지 확인해 주세요.':'읽을 수 있는 내용을 찾지 못했어요. 직접 입력해 주세요.'}
  var pb=$('#bkparse',sh);if(pb)pb.addEventListener('click',function(){fill($('#bkraw',sh).value)});
  var bf=$('#bkf',sh);if(bf)bf.addEventListener('change',function(){var f=bf.files[0];bf.value='';if(!f)return;msg.textContent='읽는 중이에요…';
    TMScan.read(f,function(p){msg.textContent='읽는 중이에요… '+p+'%'}).then(function(t){if(!msg.isConnected)return;$('#bkraw',sh).value=t;fill(t,true)},function(){msg.textContent='사진을 읽지 못했어요. 인터넷 연결을 확인하거나 직접 입력해 주세요.'})});
  sh.fillShared=function(t,img){$('#bkraw',sh).value=t;fill(t,img)};
  $('#bksave',sh).addEventListener('click',function(){var nm=$('#bkname',sh).value.trim(),c=ALL.filter(function(x){return x.name===nm})[0];
    var r={id:b.id||('b'+Date.now()),name:nm,cid:c?c.id:(b.cid||null),date:$('#bkdate',sh).value,time:$('#bktime',sh).value,course:$('#bkcourse',sh).value.trim(),locker:$('#bklocker',sh).value.trim(),people:+$('#bkpeople',sh).value||null,src:$('#bksrc',sh).value.trim(),memo:$('#bkmemo',sh).value.trim()};
    if(!r.date){toast('날짜를 넣어 주세요');return}
    S.book=(S.book||[]).filter(function(x){return x.id!==r.id});S.book.push(r);save();closeSheet();toast('예약을 저장했어요');render()});
  var dl=$('#bkdel',sh);if(dl)dl.addEventListener('click',function(){S.book=(S.book||[]).filter(function(x){return x.id!==b.id});save();closeSheet();toast('삭제했어요');render()});
}
function bkShare(id){var b=(S.book||[]).filter(function(x){return x.id===id})[0];if(!b)return;var t=bkText(b);
  if(navigator.share){navigator.share({text:t}).catch(function(){})}else{try{navigator.clipboard.writeText(t).then(function(){toast('라운드 정보를 복사했어요. 단톡방에 붙여 넣으세요')})}catch(e){toast('복사하지 못했어요')}}}
function bkMyHTML(){var all=bkList(),t=bkToday(),up=all.filter(function(b){return b.date>=t}),past=all.filter(function(b){return b.date<t}).reverse();
  return '<div class="card"><h3>내 예약 <button class="qchip" id="bkadd" style="float:right;margin-top:-4px">+ 예약 추가</button></h3>'+
   (up.length?up.map(function(b){return bkCard(b)}).join(''):'')+
   (past.length?'<details style="margin-top:8px"><summary class="small">지난 예약 '+past.length+'건</summary>'+past.slice(0,10).map(function(b){return bkCard(b)}).join('')+'</details>':'')+'</div>'}
function bindBk(root){root=root||main;var a=$('#bkadd',root);if(a)a.addEventListener('click',function(){bkForm()});
  $$('[data-bkedit]',root).forEach(function(x){x.addEventListener('click',function(e){e.stopPropagation();bkForm((S.book||[]).filter(function(b){return b.id===x.getAttribute('data-bkedit')})[0])})});
  $$('[data-bkshare]',root).forEach(function(x){x.addEventListener('click',function(e){e.stopPropagation();bkShare(x.getAttribute('data-bkshare'))})});
  $$('.bkc [data-open]',root).forEach(function(x){x.addEventListener('click',function(e){e.stopPropagation();openSheet(x.getAttribute('data-open'))})});}
function viewHome(){
  if(!S.origin)S.origin='서울 시청';
  var tiles=[['go','home-list',ICO.flag,'골프장','#dae6d7'],['go','map',ICO.map,'지도','#dae6d7'],['go','compare',ICO.bars,'그린피 비교','#fbe9e0'],['go','practice',ICO.swing,'연습장','#fbe9e0'],['go','food',ICO.food,'식당','#fbe9e0'],['soon','spring',ICO.bloom,'봄 지도','#fbe9e0'],['fav','fav',ICO.star,'즐겨찾기','#dae6d7']];
  main.innerHTML=
  '<section class="hm"><div class="hm-top"><h1>이번 주말,<br>어디서 칠까요?</h1>'+orgPill()+'</div>'+
  '<label class="search">'+ICO.search+'<input id="q" placeholder="골프장 이름, 지역으로 찾기" autocomplete="off" value="'+esc(H.q)+'"></label>'+
  '<div class="qrow scrollx"><button class="qchip dark" id="fbtn">'+ICO.filter+'필터<b id="fcnt"></b></button>'+
   '<button class="qchip" data-q="full">18홀 이상</button><button class="qchip" data-q="tl">1시간 안</button><button class="qchip" data-q="cap">주말 20만 원 이하</button><button class="qchip" data-q="nc">노캐디</button><button class="qchip" data-q="two">2인 플레이</button><button class="qchip" data-q="ev">이벤트</button></div></section>'+
  bkHomeHTML()+
  '<nav class="hgrid slim scrollx" aria-label="바로가기">'+tiles.map(function(t){return '<button class="htile" data-ht="'+t[0]+'" data-hv="'+t[1]+'"><span style="background:'+t[4]+'">'+t[2]+'</span>'+t[3]+'</button>'}).join('')+'</nav>'+
  '<section class="hsec" id="home-list"><div class="hhead"><h2>골프장</h2><span id="rcount"></span><label class="qchip sortpill" style="margin-left:auto">'+ICO.bars+'<select id="hsort" aria-label="정렬">'+[['rec','추천순'],['near','가까운 순'],['wd','주중 그린피 낮은 순'],['wdh','주중 그린피 높은 순'],['we','주말 그린피 낮은 순'],['weh','주말 그린피 높은 순'],['name','이름순']].map(function(o){return '<option value="'+o[0]+'"'+(H.sort===o[0]?' selected':'')+'>'+o[1]+'</option>'}).join('')+'</select></label></div>'+
  '<div class="pkmini" id="pickSec"><div class="pkmh"><b id="pickTitle"></b><small>주중 18홀 최저가 · 공식 요금</small></div><div class="pkrow scrollx" id="picks"></div></div>'+
  '<div class="list" id="list"></div><button class="more" id="more">목록 더 보기</button>'+
  '</section>'+
  '';
  updateHome();
  bindOrg('org',function(){H.page=1;updateHome()});
  $('#q').addEventListener('input',function(e){H.q=e.target.value;H.page=1;updateHome()});
  $('#more').addEventListener('click',function(){H.page++;updateHome()});
  var hs=$('#hsort');if(hs)hs.addEventListener('change',function(e){H.sort=e.target.value;if(H.sort==='near'&&!orgPt())toast('출발지를 먼저 골라 주세요');H.page=1;updateHome()});
  $('#fbtn').addEventListener('click',openFilter);
  $$('[data-q]',main).forEach(function(b){b.addEventListener('click',function(){var k=b.getAttribute('data-q');
    if(k==='tl')H.tl=H.tl===60?0:60;else if(k==='cap')H.cap=H.cap===200000?0:200000;else H.f[k]=!H.f[k];H.page=1;updateHome()})});
  $$('[data-ht]',main).forEach(function(b){b.addEventListener('click',function(){var t=b.getAttribute('data-ht'),v=b.getAttribute('data-hv');
    if(t==='go'){if(v==='home-list'){var el=$('#home-list');if(el)el.scrollIntoView({behavior:'smooth'})}else location.hash='#'+v}
    else if(t==='soon')toast('봄 잔디·벚꽃 지도는 2월 말에 열려요');
    else{H.f.fav=!H.f.fav;H.page=1;updateHome();var el2=$('#home-list');if(el2)el2.scrollIntoView({behavior:'smooth'})}})});
  bindBk(main);
}
function rgAny(s){if(!s||typeof s!=='object')return !!s;for(var k in s)if(s[k])return true;return false}
function rgOk(s,r){if(!s)return true;if(typeof s==='string')return s===r;return !rgAny(s)||!!s[r]}
function rgList(s){return s&&typeof s==='object'?Object.keys(s).filter(function(k){return s[k]}):(s?[s]:[])}
function rgOne(s){var l=rgList(s);return l.length===1?l[0]:''}
function rgChips(regs,s,attr,cnt){var ks=Object.keys(regs).sort(function(x,y){return cnt?regs[y]-regs[x]:(x<y?-1:1)});return '<div class="frow"><button class="chip'+(rgAny(s)?'':' on')+'" '+attr+'="">전국</button>'+ks.map(function(r){return '<button class="chip'+(s[r]?' on':'')+'" '+attr+'="'+esc(r)+'" aria-pressed="'+(!!s[r])+'">'+esc(r)+(cnt?' <small>'+regs[r]+'</small>':'')+'</button>'}).join('')+'</div>'}
function rgToggle(s,r){if(!r){for(var k in s)delete s[k];return}s[r]=!s[r]}
function homeList(){var l=filterList(H);if(H.f.full)l=l.filter(function(c){return !isShort(c)});if(H.cap)l=l.filter(function(c){var w=weLow(c);return w!=null&&w<=H.cap});return rank(l,H.q)}
function updateHome(){
  var list=homeList();
  $('#rcount').textContent=list.length+'곳';
  var shown=list.slice(0,H.page*PAGE);
  $('#list').innerHTML=shown.length?shown.map(card).join(''):'<div class="empty" style="grid-column:1/-1">조건에 맞는 골프장이 없어요.<br>필터를 조금 줄여 보세요.</div>';
  $('#more').hidden=shown.length>=list.length;
  var n=nFilters();$('#fcnt').textContent=n?' '+n:'';
  $$('[data-q]',main).forEach(function(b){var k=b.getAttribute('data-q');b.classList.toggle('on',k==='tl'?H.tl===60:k==='cap'?H.cap===200000:!!H.f[k])});
  var fv=$('[data-ht="fav"]',main);if(fv)fv.classList.toggle('on',!!H.f.fav);
  var op=orgPt(),lim=H.tl||60;
  var pk=ALL.filter(function(c){if(!(c.holes>=18))return false;var w=wdLow(c);if(w==null)return false;if(op){var t=travel(c);if(!t||t.min>lim)return false}return true})
    .sort(function(a,b){return wdLow(a)-wdLow(b)}).slice(0,8);
  var lim2=lim===60?'1시간':lim===90?'1시간 반':'2시간';
  $('#pickTitle').textContent=(op?lim2+' 안, ':'')+'그린피 낮은 순';
  $('#pickSec').hidden=!pk.length||!!(H.q&&H.q.trim())||nFilters()>0||!!H.cap||!!H.tl;
  var tints=['#7fb08f','#8fb7a0','#9db57a','#8aa89a','#b39a72','#a3b98a','#94b08a','#c9a877'];
  $('#picks').innerHTML=pk.map(function(c,i){var we=weLow(c);return '<button class="pkchip" data-id="'+esc(c.id)+'"><strong>'+esc(c.name)+'</strong><small>'+esc(c.city)+' · 주중 <b>'+man(wdLow(c))+'</b>'+(we!=null?' · 주말 '+man(we):'')+'</small></button>'}).join('');
}
function openFilter(){
  function draw(){
    var regs={},cits={},one=rgOne(H.region);ALL.forEach(function(c){regs[c.region]=(regs[c.region]||0)+1;if(one&&c.region===one)cits[c.city]=1});
    var cnt=homeList().length;
    openOverlay('<div class="shead"><div><h2>어떤 골프장을 찾으세요?</h2></div><button class="x" data-close aria-label="닫기">×</button></div><div class="sbody fsheet">'+
     '<h3>지역</h3>'+rgChips(regs,H.region,'data-freg',true)+
     (one?'<div class="selects" style="margin-top:8px"><label class="sel">'+esc(one)+' 시·군 <select id="fcity"><option value="">전체</option>'+Object.keys(cits).sort().map(function(r){return '<option'+(H.city===r?' selected':'')+'>'+esc(r)+'</option>'}).join('')+'</select></label></div>':'')+
     '<h3>이동 시간 <small>· '+esc(S.origin==='me'?'내 위치':S.origin)+'에서</small></h3><div class="seg">'+TLS.map(function(x){return '<button data-ftl="'+x[0]+'" class="'+(H.tl===x[0]?'on':'')+'">'+x[1]+'</button>'}).join('')+'</div>'+
     '<h3>주말 그린피 <small>· 1인 최저가</small></h3><div class="seg">'+CAPS.map(function(x){return '<button data-fcap="'+x[0]+'" class="'+(H.cap===x[0]?'on':'')+'">'+x[1]+'</button>'}).join('')+'</div>'+
     '<h3>유형</h3><div class="frow">'+chipRow(H.tr,'data-ftr')+'</div>'+
     '<h3>조건</h3><div class="fchk">'+FLT.map(function(x){return '<label><span>'+x[1]+'</span><input type="checkbox" data-ff="'+x[0]+'"'+(H.f[x[0]]?' checked':'')+'></label>'}).join('')+'</div>'+
     '<div class="fbtns"><button class="ghostbtn" id="freset">초기화</button><button class="primbtn" data-close>'+cnt+'곳 보기</button></div></div>');
    var sh=$('#sheet');
    $$('[data-freg]',sh).forEach(function(b){b.addEventListener('click',function(){rgToggle(H.region,b.getAttribute('data-freg'));H.city='';draw()})});
    var fc=$('#fcity',sh);if(fc)fc.addEventListener('change',function(e){H.city=e.target.value;draw()});
    $$('[data-ftl]',sh).forEach(function(b){b.addEventListener('click',function(){H.tl=+b.getAttribute('data-ftl');draw()})});
    $$('[data-fcap]',sh).forEach(function(b){b.addEventListener('click',function(){H.cap=+b.getAttribute('data-fcap');draw()})});
    $$('[data-ftr]',sh).forEach(function(b){b.addEventListener('click',function(){var k=b.getAttribute('data-ftr');H.tr[k]=!H.tr[k];draw()})});
    $$('[data-ff]',sh).forEach(function(b){b.addEventListener('change',function(){var k=b.getAttribute('data-ff');H.f[k]=b.checked;draw()})});
    $('#freset',sh).addEventListener('click',function(){H.tr={};H.f={};H.region={};H.city='';H.tl=0;H.cap=0;draw()});
    H.page=1;updateHome();
  }
  draw();
}
function fillCity(){}
function fillTL(){}

/* ---------- 지도 (인라인 SVG, 외부 타일 없이 동작 · 지도앱식 클러스터/라벨/미리보기) ---------- */
var W=560,HH=640,LON0=124.3,LAT1=38.8,ZMAX=48;
function px(lon){return (lon-LON0)*81+10}
function py(lat){return (LAT1-lat)*100+10}
var OUTLINE=[[126.1,37.75],[126.7,37.78],[127.2,38.0],[127.5,38.3],[128.0,38.3],[128.4,38.6],[128.6,38.2],[128.9,37.8],[129.1,37.4],[129.3,36.8],[129.4,36.0],[129.45,35.5],[129.3,35.2],[129.1,35.05],[128.95,35.0],[128.6,34.9],[128.0,34.9],[127.6,34.7],[127.3,34.4],[126.5,34.3],[126.3,34.5],[126.4,35.0],[126.5,35.4],[126.7,35.7],[126.5,36.0],[126.6,36.5],[126.3,36.7],[126.5,37.0],[126.8,37.2],[126.6,37.5]];
var LABELS=[['강원',128.4,37.75],['경기',127.05,37.5],['충북',127.8,36.85],['충남',126.7,36.5],['경북',128.8,36.4],['전북',127.1,35.75],['경남',128.2,35.45],['전남',126.9,34.95],['제주',126.55,33.85]];
var M={tr:{},V:{k:1,tx:0,ty:0},moved:false,sel:null,rg:''};
var PSHORT={'서울':'서울','부산':'부산','대구':'대구','인천':'인천','광주':'광주','대전':'대전','울산':'울산','세종':'세종','경기':'경기','강원':'강원','충청북':'충북','충북':'충북','충청남':'충남','충남':'충남','전라북':'전북','전북':'전북','전라남':'전남','전남':'전남','경상북':'경북','경북':'경북','경상남':'경남','경남':'경남','제주':'제주'};
function pshort(n){n=String(n||'');var k=n.replace(/(특별자치도|특별자치시|특별시|광역시|도)$/,'');return PSHORT[k]||PSHORT[k.slice(0,2)]||k}
var PLAB=null;
function provLabels(){
  if(PLAB)return PLAB;PLAB=[];
  var cen={};ALL.forEach(function(c){if(c.pt){var o=cen[c.region]||(cen[c.region]={x:0,y:0,n:0});o.x+=c.pt[1];o.y+=c.pt[0];o.n++}});
  Object.keys(cen).forEach(function(r){PLAB.push([r,cen[r].x/cen[r].n,cen[r].y/cen[r].n])});
  return PLAB;
}
var CLAB=null;
function cityLabels(){
  if(CLAB)return CLAB;var g={};
  ALL.forEach(function(c){if(c.pt&&c.city){var key=c.region+'|'+c.city,o=g[key]||(g[key]={x:0,y:0,n:0,name:c.city.replace(/^.*\s/,'')});o.x+=c.pt[1];o.y+=c.pt[0];o.n++}});
  CLAB=Object.keys(g).map(function(k){var o=g[k];return {name:o.name,x:px(o.x/o.n),y:py(o.y/o.n),n:o.n}});
  return CLAB;
}

/* ---------- 공통 필터 도구줄 · 시트 ---------- */
function ftoolbar(id,extra){return '<div class="qrow scrollx ftq"><button class="qchip dark" id="'+id+'">'+ICO.filter+'필터<b class="fcb" id="'+id+'n"></b></button>'+(extra||'')+'</div>'}
function fbadge(id,n){var b=$('#'+id+'n');if(b){b.textContent=n?n:'';b.style.display=n?'':'none'}}
function fsheet(title,body,cnt,onReset){
  openOverlay('<div class="shead"><div><h2>'+title+'</h2></div><button class="x" data-close aria-label="닫기">×</button></div><div class="sbody fsheet">'+body+
   '<div class="fbtns"><button class="ghostbtn" id="freset">초기화</button><button class="primbtn" data-close>'+cnt+'곳 보기</button></div></div>');
  var r=$('#freset',$('#sheet'));if(r)r.addEventListener('click',onReset);
}
function segHTML(list,cur,attr){return '<div class="seg">'+list.map(function(x){return '<button '+attr+'="'+x[0]+'" class="'+(String(cur)===String(x[0])?'on':'')+'">'+x[1]+'</button>'}).join('')+'</div>'}

/* ---------- 카카오 지도 (자체 주소에서만 사용, 실패하면 기존 지도로) ---------- */
var WEB_URL='https://teeup-mate.vercel.app';
function webBox(txt,hash){return '<div class="card webbox" style="display:flex;align-items:center;gap:12px;justify-content:space-between;flex-wrap:wrap;background:#eef6f0;border-color:#cfe5d6"><span class="small" style="margin:0;color:#00652c">'+txt+'</span><a class="btn" href="'+WEB_URL+'/'+(hash||'')+'" target="_blank" rel="noopener" style="white-space:nowrap;background:var(--green);color:#fff;border-radius:12px;padding:9px 14px;font-weight:700;text-decoration:none">웹사이트에서 열기 ↗</a></div>'}
var KMAP_KEY='10f976f739a94e02f32716cf4010ffef';
var K={ok:false,map:null,cl:null};
(function(){
  if(!/(^|\.)teeup-mate\.vercel\.app$|^localhost$|^127\.0\.0\.1$/.test(location.hostname))return;
  var sc=document.createElement('script');
  sc.src='https://dapi.kakao.com/v2/maps/sdk.js?appkey='+KMAP_KEY+'&autoload=false&libraries=clusterer';
  sc.onload=function(){try{kakao.maps.load(function(){K.ok=true;if(/^(map|home|mymap)$/.test(current()))render()})}catch(e){}};
  document.head.appendChild(sc);
})();
function kOn(){return K.ok&&K.map&&document.getElementById('kmap')}
function kCss(v){try{return getComputedStyle(document.documentElement).getPropertyValue(v).trim()||'#6b7d72'}catch(e){return '#6b7d72'}}
/* 마커는 숫자 원으로 묶는 계산에만 쓰고 화면에는 안 보임 (골프장은 이름표로 표시) */
function kBlank(){return K.blank||(K.blank=new kakao.maps.MarkerImage('data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"/>'),new kakao.maps.Size(1,1)))}
function kInit(){
  var el=document.getElementById('kmap');if(!el)return;
  if(window.ResizeObserver){var fb=el.closest('.fd')&&el.closest('.fd').querySelector('.fbot');
    if(fb)new ResizeObserver(function(){var a=el.getBoundingClientRect(),b=fb.getBoundingClientRect();
      el.style.setProperty('--kc',(b.height&&b.left-a.left<160?Math.max(0,a.bottom-b.top+4):0)+'px')}).observe(fb)}
  K.map=new kakao.maps.Map(el,{center:new kakao.maps.LatLng(37.4,127.1),level:9});
  K.map.setMaxLevel(13);
  K.cl=new kakao.maps.MarkerClusterer({map:K.map,averageCenter:true,minLevel:9,disableClickZoom:true,gridSize:60,minClusterSize:2,
    styles:[{width:'38px',height:'38px',background:'#fff',borderRadius:'19px',color:'#00652C',textAlign:'center',fontWeight:'700',lineHeight:'34px',fontSize:'13px',boxSizing:'border-box',border:'2px solid #00652C'},
            {width:'46px',height:'46px',background:'#fff',borderRadius:'23px',color:'#00652C',textAlign:'center',fontWeight:'700',lineHeight:'42px',fontSize:'14px',boxSizing:'border-box',border:'2px solid #00652C'},
            {width:'56px',height:'56px',background:'#fff',borderRadius:'28px',color:'#00652C',textAlign:'center',fontWeight:'800',lineHeight:'52px',fontSize:'15px',boxSizing:'border-box',border:'2px solid #00652C'}],
    calculator:[10,40]});
  /* 숫자 원을 누르면: 12곳 이하는 바로 낱개로, 더 많으면 두 단계 이상 확대 */
  kakao.maps.event.addListener(K.cl,'clusterclick',function(g){
    var n=g.getMarkers().length,c=g.getCenter(),was=K.map.getLevel();K.map.setBounds(g.getBounds(),120,40,60,40);
    var lv=K.map.getLevel(),to=Math.max(1,n<=12?Math.min(lv,8):Math.min(lv,was-2));
    if(to!==lv){K.map.setLevel(to);K.map.setCenter(c)}});
  /* 멀리서 볼 때 숫자 원에 묶이지 않은 곳은 이름표로 표시 */
  kakao.maps.event.addListener(K.cl,'clustered',function(cs){K.groups=cs.filter(function(g){return g.getMarkers().length>=2});kLabels()});
  kakao.maps.event.addListener(K.map,'idle',kLabels);
  kakao.maps.event.addListener(K.map,'click',function(){M.sel=null;kLabels();fcard()});
  var zi=$('#zin'),zo=$('#zout'),zr=$('#zrs'),zf=$('#zfs');
  if(zi)zi.addEventListener('click',function(){K.map.setLevel(Math.max(1,K.map.getLevel()-1),{animate:true})});
  if(zo)zo.addEventListener('click',function(){K.map.setLevel(Math.min(13,K.map.getLevel()+1),{animate:true})});
  kDraw();
}
function kReset(){if(!K.map)return;K.map.setLevel(13);K.map.setCenter(new kakao.maps.LatLng(36.3,127.8))}
function kFit(pts){
  if(!K.map)return;if(!pts.length){toast('표시할 골프장이 없어요');return}
  var b=new kakao.maps.LatLngBounds();pts.forEach(function(p){b.extend(new kakao.maps.LatLng(p[0],p[1]))});K.map.setBounds(b,40,40,40,40);
}
function kSel(id){var c=BY[id];if(!c||!c.pt||!K.map)return;M.sel=id;K.map.setLevel(7);K.map.setCenter(new kakao.maps.LatLng(c.pt[0]-0.015,c.pt[1]));kLabels();fcard()}
function kDraw(){
  if(!K.map)return;K.groups=null;K.cl.clear();(K.labs||[]).forEach(function(o){if(o.ov)o.ov.setMap(null)});K.labs=[];var marks=[];
  mapPoints().forEach(function(r){
    var l=r.grp||[r],c=l[0],m=new kakao.maps.Marker({position:new kakao.maps.LatLng(c.pt[0],c.pt[1]),image:kBlank(),clickable:false});
    marks.push(m);K.labs.push({l:l,mk:m,pos:m.getPosition(),ov:null,key:''});
  });
  K.cl.addMarkers(marks);kLabels();
}
/* 이름·가격표: 겹치지 않는 것만 표시, 선택한 곳은 항상 표시 */
function kLabels(){if(!K.map||!K.labs)return;
  var lv=K.map.getLevel(),b=K.map.getBounds(),pj=K.map.getProjection(),used=[],V=visN(),far=lv>=9,inG=[],on=[],hid=[];
  if(far)(K.groups||[]).forEach(function(g){var ms=g.getMarkers(),q=pj.containerPointFromCoords(g.getCenter()),z=ms.length<10?38:ms.length<40?46:56;inG=inG.concat(ms);used.push([q.x,q.y,z,z])});
  K.labs.slice().sort(function(x,y){function w(o){return (o.l.some(function(c){return c.id===M.sel})?4:0)+(o.l.some(function(c){return V[c.id]})?2:0)+(wdLow(o.l[0])!=null?1:0)}return w(y)-w(x)}).forEach(function(o){
    var p=pillInfo(o.l),d=null;
    if(b.contain(o.pos)&&(p.sel||!far||(K.groups&&inG.indexOf(o.mk)<0))){var q=pj.containerPointFromCoords(o.pos),w=pillW(p);d=p.sel?[0,0]:placePill(q.x,q.y,w,used);
      if(d){used.push([q.x+d[0],q.y+d[1]-(p.sel?16:0),w,p.sel?32:24]);on.push({x:q.x+d[0],y:q.y+d[1],o:o})}else hid.push({x:q.x,y:q.y,ids:[o.l[0].id]})}
    if(!d){if(o.ov)o.ov.setMap(null);return}
    var key=(p.sel?1:0)+'|'+(p.vis?1:0);
    if(!o.ov||o.key!==key){if(o.ov)o.ov.setMap(null);var e=document.createElement('div'),cl=pillCol(o.l,p.vis);e.className='pl'+(p.sel?' pk':'')+(p.vis?' vis':'')+(p.short?' short':'');
      e.style.setProperty('--pc',cl[0]);e.style.setProperty('--pc2',cl[1]||cl[0]);
      e.innerHTML='<span>'+(p.sel?ms('golf_course'):'')+esc(p.name)+(p.tag?'<i class="hn">'+p.tag+'</i>':'')+(p.price?'<em>'+p.price+'</em>':'')+'<b class="bdg" hidden></b></span>';e.addEventListener('click',function(ev){ev.stopPropagation();
        if(ev.target.closest('.bdg')){K.map.setLevel(Math.max(1,K.map.getLevel()-2));K.map.setCenter(o.pos)}else fsel(o.l[0].id)});
      o.el=e;o.ov=new kakao.maps.CustomOverlay({position:o.pos,content:e,yAnchor:p.sel?1:.5,zIndex:p.sel?9:2,clickable:true});o.key=key;o.ov.setMap(K.map)}
    else if(!o.ov.getMap())o.ov.setMap(K.map);
    o.el.style.transform=d[0]||d[1]?'translate('+d[0]+'px,'+d[1]+'px)':''});
  tuckHidden(on,hid);on.forEach(function(l){var g=$('.bdg',l.o.el),n=l.more.length;g.hidden=!n;g.textContent=n?'+'+n:'';g.title=n?'근처 골프장 '+n+'곳 더 보기':''})}
/* ---------- Stitch 디자인: 골프장 찾기 · 라운드 기록 · 나의 골프 지도 ---------- */
function ms(n,cls){return '<span class="ms'+(cls?' '+cls:'')+'" aria-hidden="true">'+n+'</span>'}
function sname(n){n=String(n||'').replace(/\s*\(.*?\)/g,'').trim();var s=n.replace(/\s*(컨트리클럽|컨트리 클럽|골프클럽|골프 클럽|골프리조트|골프장|C\.?C\.?|G\.?C\.?)$/i,'').trim();return s.length>1?s:n}
function man1(n){return (Math.round(n/1000)/10).toFixed(1)+'만'}
function bestOf(id){var b=0;S.rounds.forEach(function(r){if(r.cid===id&&!r.scr&&r.total&&(!b||r.total<b))b=r.total});return b}
function isShort(c){return !!c.holes&&c.holes<18}
function mapOk(c){
  if(M.full&&isShort(c))return false;
  if(!matchTr(c,M.tr))return false;
  if(M.vis&&!visN()[c.id])return false;
  if(!rgOk(M.rg,c.region))return false;
  if(M.fav&&!S.fav[c.id])return false;
  if(M.ev&&!liveEv(c).length)return false;
  if(M.cap){var w=wdLow(c);if(w==null||w>M.cap)return false}
  if(M.tl){var t=travel(c);if(!t||t.min>M.tl)return false}
  return true;
}
/* 요금이 6·9·12홀 것뿐이면 그 홀 수 (18홀 기준과 섞어 보이지 않게 표시) */
function partHoles(c){var p=cmpPick(c.id);if(!p||!p.it)return 0;
  var t=((p.d.basis||'')+' '+(p.it.label||'')).replace(/(6|9|12)홀 (코스|골프장)/g,'');
  if(/18홀|16홀|18H/.test(t))return 0;var m=t.match(/(6|9|12)홀/);return m?+m[1]:0}
function pillInfo(l){
  var c=l[0],w=null,u=0,V=visN();l.forEach(function(x){var v=wdLow(x);if(v!=null&&(w==null||v<w)){w=v;u=partHoles(x)}});
  var short=l.every(isShort);
  return {name:sname(c.name),price:w==null?'':man1(w)+(u?'/'+u+'홀':''),tag:short?c.holes+'홀':'',short:short,vis:l.some(function(x){return V[x.id]}),sel:l.some(function(x){return x.id===M.sel})};
}
function txW(s){var w=0;for(var i=0;i<s.length;i++)w+=/[가-힣]/.test(s[i])?11.6:s[i]===' '?3.5:7.4;return w}
function pillW(p){return txW(p.name)+(p.tag?4+txW(p.tag):0)+(p.price?4+txW(p.price):0)+(p.sel?18:0)+22}
/* 이름표 색: 다녀온 곳은 주황, 회원제·대중제가 함께면 반반, 나머지는 골프장 유형 색 */
function pillCol(l,vis){return vis?['var(--org2)']:l[0].mixed?['var(--c-public)','var(--c-member)']:['var('+fillVar(l[0])+')']}
/* 이름표 자리 찾기(화면 px): 제자리에서 가까운 순서로 빈 곳을 찾고, 없으면 null */
function placePill(x,y,w,placed){
  var c=[];[0,-13,13,-26,26].forEach(function(v){[0,-w/4,w/4,-w/2,w/2].forEach(function(t){c.push([t,v])})});
  c.sort(function(a,b){return Math.hypot(a[0],a[1])-Math.hypot(b[0],b[1])});
  for(var i=0;i<c.length;i++){var X=x+c[i][0],Y=y+c[i][1];
    if(!placed.some(function(q){return Math.abs(q[0]-X)<(q[2]+w)/2+3&&Math.abs(q[1]-Y)<(q[3]||24)/2+14}))return c[i]}
  return null;
}
/* 자리가 없어 못 띄운 곳은 가장 가까운 이름표에 "+숫자"로 붙임. labs·hid: {x,y,ids} */
function tuckHidden(labs,hid){
  labs.forEach(function(l){l.more=[]});if(!labs.length)return;
  hid.forEach(function(h){var b=null,bd=1e9;labs.forEach(function(l){var d=Math.hypot(l.x-h.x,(l.y-h.y)*1.5);if(d<bd){bd=d;b=l}});b.more=b.more.concat(h.ids)});
}
/* 하단 카드 */
/* 4인 1팀일 때 한 사람 몫: 1인 요금으로 적힌 것은 나누지 않음 */
function share(t){if(t==null)return null;var x=String(t).replace(/,/g,'');
  if(/^[^원]*?(1인|인당|개인당)/.test(x)&&!/포함/.test(x)){var m=x.match(/(\d{4,6})\s*원/);return m?+m[1]:null}
  var v=feeNum(t);return v==null?null:v/4}
function fcard(){
  var el=$('#mprev');if(!el)return;var c=M.sel&&BY[M.sel];
  if(!c||(M.layer&&M.layer!=='golf')){el.hidden=true;el.innerHTML='';return}
  var pk=cmpPick(c.id),d=(pk&&pk.d)||{},gf=wdLow(c),cart=feeNum(d.cart),cad=(window.NOCADDIE||{})[c.id]?0:feeNum(d.caddie),t=travel(c),b=bestOf(c.id),ph='';
  S.rounds.some(function(r){if(r.cid===c.id&&r.photos&&r.photos[0]){ph=r.photos[0];return true}});
  var grp=null;mapPoints().some(function(p){if(p.grp&&p.grp.some(function(x){return x.id===c.id})){grp=p.grp;return true}});
  var sub=[];if(cart!=null)sub.push('카트 '+man(cart));if(cad!=null)sub.push(cad?'캐디 '+man(cad):'노캐디');
  var cs=share(d.cart),ds=(window.NOCADDIE||{})[c.id]?0:share(d.caddie),per=gf!=null&&cs!=null&&ds!=null?gf+cs+ds:null;
  var from=S.origin==='me'?'내 위치':S.origin||'서울 시청';
  var how=per!=null?'예상 비용: 주중 · 4인 1팀의 1인분 (그린피 + 카트'+((window.NOCADDIE||{})[c.id]?', 노캐디':' · 캐디')+' 나눈 값)':'예상 비용: 카트·캐디 요금이 확인되지 않아 계산하지 않았어요';
  var mv=!t?'–':t.sea?'항공 이동':hm(t.min)+' ('+t.km+'km)';
  el.innerHTML='<article class="fcard"><button class="fgrab" id="fcx" aria-label="카드 닫기"><i></i></button>'+
   (grp?'<div class="fgrp scrollx">'+grp.map(function(x){return '<button data-fs="'+esc(x.id)+'" class="'+(x.id===c.id?'on':'')+'">'+esc(x.name)+'</button>'}).join('')+'</div>':'')+
   '<div class="ftop" data-open="'+esc(c.id)+'" role="button" tabindex="0" aria-label="'+esc(c.name)+' 상세 보기"><span class="fph">'+(ph?'<img src="'+esc(ph)+'" alt="내가 남긴 사진">':logoHTML(c))+'</span><div class="fcp"><div class="fnm"><h2>'+esc(c.name)+'</h2>'+(b?'<span class="tg">내 최고 '+b+'타</span>':'')+'</div>'+
   '<p>'+esc(c.region+' '+c.city)+(t&&!t.sea?' · 차량 약 '+hm(t.min):'')+'</p>'+
   '<p class="fpr"><b>'+(gf!=null?'그린피 <em>'+man1(gf)+'원</em>'+(partHoles(c)?' <i class="badge nine">'+partHoles(c)+'홀 요금</i>':'')+'':'그린피 확인 중')+'</b>'+(sub.length?'<span>'+sub.join(' · ')+'</span>':'')+'</p></div></div>'+
   '<div class="fst"><div><small>코스 규모</small><b>'+(c.holes?c.holes+'홀 ':'')+esc(c.par3?'파3':c.type||'')+'</b></div><div><small>'+esc(from)+' 출발</small><b class="g">'+mv+'</b></div><div><small>1인 예상(주중)</small><b>'+(per!=null?man1(per)+'원':'–')+'</b></div></div><p class="fhow">'+how+'</p>'+
   '<div class="fbt">'+(c.home?'<a class="b1" href="'+esc(c.home)+'" target="_blank" rel="noopener">'+((window.HOMENOTE||{})[c.id]?'안내 페이지 보기':'공식 홈페이지로 이동')+ms('open_in_new')+'</a>':telOf(c)?'<a class="b1" href="tel:'+telOf(c).replace(/[^0-9]/g,'')+'">전화 예약</a>':'<button class="b1" data-open="'+esc(c.id)+'">상세 보기</button>')+
   '<button class="b2" data-log="'+esc(c.id)+'">'+ms('edit_note')+'기록</button></div></article>';
  el.hidden=false;
}
function fsel(id){M.sel=id;if(kOn())kLabels();else drawMap();fcard()}
function viewFind(){
  if(!S.origin)S.origin='서울 시청';
  if(!M.rg||typeof M.rg!=='object')M.rg={};
  main.innerHTML='<section class="fd" aria-label="전국 골프장 지도"><div class="mapwrap">'+(K.ok?'<div id="kmap" style="width:100%;height:100%"></div>':'<svg id="svg" viewBox="0 0 '+W+' '+HH+'" preserveAspectRatio="xMidYMid meet" role="img" aria-label="대한민국 골프장 지도"><g id="vp"><g id="base"></g><g id="dyn"></g></g></svg>')+'<div class="maptip" id="tip" hidden></div></div>'+
  '<header class="ftb"><div class="fsr">'+ms('search')+'<input id="msq" type="search" placeholder="지역, 골프장 이름 검색 (예: 용인, 여주)" aria-label="골프장 검색" autocomplete="off"><button id="fmenu" aria-label="TeeupMate 전체 메뉴">TeeupMate</button></div><div class="msr" id="msr" hidden></div>'+
  '<div class="fch scrollx" role="group" aria-label="골프장 필터"><button data-fc="mymap">'+ms('map')+'나의 골프 지도</button><button data-fc="rg"></button><button data-fc="full">18홀 이상</button><button data-fc="cap">그린피 20만↓</button><button data-fc="tl">'+ms('directions_car')+'1시간 이내</button><button data-fc="vis">방문한 곳만</button><button data-fc="ev">이벤트</button><button data-fc="fav">즐겨찾기</button><button data-fc="more">'+ms('tune')+'유형</button></div></header>'+
  '<div class="fbot"><div class="frow"><div class="flgw"><div class="flgx" id="flgx" role="group" aria-label="지도 표시 전체 설명" hidden>'+legendHTML()+'</div><button class="flg" id="flgb" aria-label="지도 색 설명 펼치기" aria-expanded="false" aria-controls="flgx"><span><i style="background:var(--c-public)"></i>대중제</span><span><i style="background:var(--c-member)"></i>회원제</span><span><i style="background:var(--org2)"></i>다녀온 곳</span>'+ms('chevron_right')+'</button></div><div class="fctl"><button id="zin" aria-label="확대">'+ms('add')+'</button><button id="zout" aria-label="축소">'+ms('remove')+'</button><button id="floc" aria-label="현재 위치로 이동">'+ms('my_location')+'</button></div></div><div id="mprev" hidden></div></div></section>';
  function chips(){
    var rl=rgList(M.rg),n=0;for(var k in M.tr)if(M.tr[k])n++;
    $$('[data-fc]',main).forEach(function(b){var k=b.getAttribute('data-fc'),on=k==='rg'?rl.length>0:k==='cap'?!!M.cap:k==='tl'?!!M.tl:k==='more'?n>0:k==='mymap'?false:!!M[k];
      if(k==='rg')b.textContent=rl.length?(rl.length>2?rl.slice(0,2).join('·')+' 외 '+(rl.length-2):rl.join('·')):'지역 전체';
      b.className=on?(k==='rg'?'on or':'on'):'';b.setAttribute('aria-pressed',on)});
  }
  function hits(){return ALL.filter(function(c){return c.pt&&mapOk(c)})}
  function redo(fit){
    var l=hits();if(M.sel&&!l.some(function(c){return c.id===M.sel}))M.sel=null;
    chips();drawMap();fcard();
    if(!l.length)toast('조건에 맞는 골프장이 없어요');else if(fit)fitTo(l.map(function(c){return c.pt}));
  }
  function rgSheet(){
    var regs={};ALL.forEach(function(c){if(c.pt)regs[c.region]=(regs[c.region]||0)+1});
    fsheet('지역','<div style="height:6px"></div>'+rgChips(regs,M.rg,'data-mr',true)+'<h3>출발지</h3>'+orgSel('forg'),hits().length,function(){M.rg={};redo();rgSheet()});
    var sh=$('#sheet');$$('[data-mr]',sh).forEach(function(b){b.addEventListener('click',function(){rgToggle(M.rg,b.getAttribute('data-mr'));redo(true);rgSheet()})});
    bindOrg('forg',function(){redo();rgSheet()});
  }
  function trSheet(){
    fsheet('유형','<div class="frow" style="margin-top:8px">'+chipRow(M.tr,'data-mt')+'</div>',hits().length,function(){M.tr={};redo();trSheet()});
    $$('[data-mt]',$('#sheet')).forEach(function(b){b.addEventListener('click',function(){var k=b.getAttribute('data-mt');M.tr[k]=!M.tr[k];redo();trSheet()})});
  }
  $$('[data-fc]',main).forEach(function(b){b.addEventListener('click',function(){var k=b.getAttribute('data-fc');
    if(k==='rg')return rgSheet();if(k==='more')return trSheet();if(k==='mymap'){location.hash='#mymap';return}
    if(k==='cap')M.cap=M.cap?0:200000;else if(k==='tl')M.tl=M.tl?0:60;else M[k]=!M[k];
    redo(k!=='full'&&!!M[k])})});
  $('#fmenu').addEventListener('click',menuSheet);
  $('#flgb').addEventListener('click',function(){legendOpen($('#flgx').hidden)});
  $('#floc').addEventListener('click',function(){askLoc(function(){S.origin='me';closeSheet();fcard();goPt(MYPOS)})});
  $('.fbot',main).addEventListener('click',function(e){
    var x=e.target.closest('[data-fs]');if(x){fsel(x.getAttribute('data-fs'));return}
    if(e.target.closest('#fcx')){M.sel=null;fsel(null);return}
    var o=e.target.closest('[data-open]');if(o)openSheet(o.getAttribute('data-open'))});
  $('.fbot',main).addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.matches('.ftop'))openSheet(e.target.getAttribute('data-open'))});
  var q=$('#msq'),sr=$('#msr');
  function near(s){return ALL.filter(function(c){return c.pt&&(c.region+c.city).replace(/\s+/g,'').indexOf(s)>=0})}
  q.addEventListener('input',function(){
    var t=q.value.replace(/\s+/g,'').toLowerCase();if(t.length<2){sr.hidden=true;return}
    var ar=near(t),hit=ALL.filter(function(c){return c.pt&&c.name.replace(/\s+/g,'').toLowerCase().indexOf(t)>=0}).slice(0,6);
    sr.innerHTML=(ar.length?'<button data-ar="'+esc(t)+'"><strong>'+esc(q.value.trim())+' 지역</strong><small>'+ar.length+'곳 보기</small></button>':'')+hit.map(function(c){return '<button data-go-id="'+esc(c.id)+'"><strong>'+esc(c.name)+(isShort(c)?' <i class="badge nine">'+c.holes+'홀</i>':'')+'</strong><small>'+esc(c.region+' '+(c.city||''))+'</small></button>'}).join('')||'<div class="hint" style="padding:10px 14px;margin:0">일치하는 골프장이 없어요</div>';
    sr.hidden=false});
  q.addEventListener('keydown',function(e){if(e.key==='Enter'){var b=$('button',sr);if(!sr.hidden&&b)b.click()}});
  sr.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;sr.hidden=true;q.blur();
    var a=b.getAttribute('data-ar');if(a){fitTo(near(a).map(function(c){return c.pt}));return}
    var c=BY[b.getAttribute('data-go-id')];q.value=c.name;if(!mapOk(c)){M.tr={};M.rg={};M.cap=M.tl=0;M.vis=M.ev=M.fav=false;chips()}
    M.sel=c.id;fcard();selectPin(c.id,true)});
  chips();
  var o=orgPt()||[37.5665,126.978],pre=M.vis||M.fav||M.ev||rgAny(M.rg);
  if(!M.sel){var cand=hits().filter(function(c){return wdLow(c)!=null&&c.holes>=18}).sort(function(a,b){return hav(o,a.pt)-hav(o,b.pt)})[0];if(cand)M.sel=cand.id}
  if(K.ok)kInit();else{M.V={k:1,tx:0,ty:0};bindMap();drawBase();drawMap()}
  fcard();
  if(pre&&hits().length)fitTo(hits().map(function(c){return c.pt}));else goPt(M.sel?BY[M.sel].pt:o);
}
/* 지도 색 설명: 평소엔 세 가지만, 누르면 전체 뜻을 위로 펼침 */
function legendHTML(){
  function row(k,t,d){return '<li><i class="'+k[0]+'" style="'+k[1]+'">'+(k[2]||'')+'</i><span><b>'+t+'</b>'+(d?'<small>'+d+'</small>':'')+'</span></li>'}
  return '<ul>'+row(['num','','12'],'근처 골프장 수','누르면 하나씩 나뉘어요')+
    row(['','background:var(--c-public)'],'대중제')+
    row(['','background:var(--c-member)'],'회원제')+
    row(['','background:linear-gradient(90deg,var(--c-public) 50%,var(--c-member) 50%)'],'회원제와 대중제가 함께 있는 곳')+
    row(['','background:var(--org2)'],'다녀온 곳')+
    row(['','background:var(--c-mil)'],'군 체력단련장')+
    row(['','background:var(--c-unknown)'],'파3 등 그 밖의 골프장')+
    row(['plus','','+3'],'자리가 좁아 숨은 골프장 수','누르면 확대돼요')+'</ul>'}
function legendOpen(on){var x=$('#flgx'),b=$('#flgb');if(!x||!b)return;
  x.hidden=!on;b.setAttribute('aria-expanded',on?'true':'false');b.setAttribute('aria-label',on?'지도 색 설명 접기':'지도 색 설명 펼치기');
  if(on){var f=$('.fch');x.style.maxHeight=Math.max(120,b.getBoundingClientRect().top-(f?f.getBoundingClientRect().bottom:0)-12)+'px'}}
document.addEventListener('pointerdown',function(e){var x=$('#flgx');if(x&&!x.hidden&&!e.target.closest('.flgw'))legendOpen(false)},true);
/* 하단 카드에 가려지지 않게 조금 위쪽에 맞춤 */
function goPt(p){if(!p)return;
  if(kOn()){K.map.setLevel(9);K.map.setCenter(new kakao.maps.LatLng(p[0]-0.05,p[1]));return}
  var k=9;M.V.k=k;M.V.tx=W/2-k*px(p[1]);M.V.ty=HH/2-k*(py(p[0])+6);clampView();drawMap()}
/* 화면 곳곳의 출처 문구를 한곳에 모음 */
function srcSheet(){openOverlay('<div class="shead"><div><h2>정보 출처</h2></div><button class="x" data-close aria-label="닫기">×</button></div><div class="sbody"><div class="blk"><dl class="kv"><dt>요금·이벤트</dt><dd>각 골프장 공식 홈페이지</dd><dt>날씨</dt><dd>'+((window.WEATHER||{}).source==='kma'?'기상청 단기예보(공공데이터포털)':link('https://open-meteo.com/','Weather data by Open-Meteo.com')+' (CC BY 4.0)')+'</dd><dt>주변 식당</dt><dd>한국관광공사 관광정보(공공데이터포털)</dd><dt>골프연습장</dt><dd>행정안전부 골프연습장업 인허가 정보(공공데이터포털)</dd><dt>군 골프장</dt><dd>국방부 훈령 별표</dd></dl></div></div>')}
function menuSheet(){
  var L=[['list','골프장 목록'],['compare','그린피 비교'],['practice','연습장'],['food','식당'],['log','마이페이지 (라운드 기록 · 내 정보)']];
  openOverlay('<div class="shead"><div><h2>전체 메뉴</h2></div><button class="x" data-close aria-label="닫기">×</button></div><div class="sbody"><div class="mnu">'+L.map(function(x){return '<button data-go="'+x[0]+'">'+x[1]+ms('chevron_right')+'</button>'}).join('')+'</div><p class="legal-links small" style="text-align:center"><a href="#" data-legal="terms">이용 안내·면책</a><span>·</span><a href="#" data-legal="privacy">개인정보 처리방침</a><span>·</span><a href="javascript:void(0)" id="srcs">정보 출처</a></p></div>');
  $('#srcs').addEventListener('click',srcSheet);
}

/* 마이페이지 위쪽 전환 */
function myTabs(v){return '<div class="mytabs" role="tablist">'+[['log','라운드 기록'],['my','내 정보']].map(function(x){return '<button role="tab" data-go="'+x[0]+'" aria-selected="'+(v===x[0])+'">'+x[1]+'</button>'}).join('')+'</div>'}

/* 라운드 기록 */
var LG={tab:'log'},WK=['일','월','화','수','목','금','토'];
function dstr(d){return d.replace(/-/g,'.')+' ('+WK[new Date(d+'T00:00:00').getDay()]+')'}
function isPB(r){if(!r.total||r.scr)return false;var old=S.rounds.filter(function(x){return !x.scr&&x.total&&x.date<r.date});return old.length>0&&old.every(function(x){return x.total>r.total})}
function vlong(r){return vsp(r)+' (PAR '+(r.par||72)+')'}
function matesChips(r){var m=r.mates||[];if(m.length)return m.map(function(x){return '<span>'+esc(x.n)+(x.s?' '+x.s+'타':'')+'</span>'}).join('');return r.partners?'<span>'+esc(r.partners)+'</span>':''}
function rcard(r){
  var c=BY[r.cid],pb=isPB(r),mt=matesChips(r);
  var on=LG.sel&&LG.sel[r.id];
  return '<article class="rc'+(LG.sel?' pick'+(on?' on':''):'')+'" data-round="'+esc(r.id)+'" role="'+(LG.sel?'checkbox" aria-checked="'+!!on:'button')+'" tabindex="0"><header><div><div class="rcn"><h2>'+esc(c.name)+'</h2>'+(pb?'<span class="tg">베스트 갱신</span>':'')+'</div><p>'+dstr(r.date)+' · '+esc(c.region+' '+c.city)+'</p></div><div class="rcs">'+(r.total?'<b class="'+(pb?'g':'')+'">'+r.total+'타</b><small>'+vlong(r)+'</small>':'<b class="nb">방문</b>')+'</div></header>'+
   (r.photos&&r.photos[0]?'<img class="rci" src="'+esc(r.photos[0])+'" alt="'+esc(c.name)+' 라운드 사진">':'')+
   (mt?'<div class="rcm">'+mt+'</div>':'')+
   (r.cost?'<div class="rcc"><span>그린피 + 카트·캐디 1/N</span><b>1인 '+r.cost.toLocaleString('ko-KR')+'원</b></div>':'')+'</article>';
}
function viewLog(){
  var rs=S.rounds.filter(function(r){return BY[r.cid]}),yr=TODAY.slice(0,4),sc=rs.filter(function(r){return r.total&&!r.scr}),
   avg=sc.length?(sc.reduce(function(a,r){return a+r.total},0)/sc.length).toFixed(1)+'타':'–',best=sc.length?Math.min.apply(null,sc.map(function(r){return r.total})):0,g={};
  rs.forEach(function(r){var o=g[r.cid]||(g[r.cid]={n:0,t:[],b:null});o.n++;if(r.total&&!r.scr){o.t.push(r.total);if(!o.b||r.total<o.b.total)o.b=r}});
  var gk=Object.keys(g).filter(function(k){return g[k].b}).sort(function(a,b){return g[a].b.total-g[b].b.total});
  var empty=rs.length?'<div class="emp"><p>스코어를 적은 기록이 생기면 여기에 보여요</p></div>':'<div class="emp"><p><b>첫 라운드를 남겨 보세요</b></p><p class="small">골프장과 날짜만 있으면 저장돼요. 다녀온 곳은 나의 골프 지도에 채워져요.</p><button class="btn" data-log="">첫 라운드 기록하기</button></div>';
  var keep=rs.some(function(r){return (r.photos||[]).length})?'<p class="pnote">사진은 이 기기에만 저장돼요. 기기를 바꾸기 전에 <button type="button" class="lnk" data-bk>백업해 주세요</button></p>':'';
  main.innerHTML='<section class="st"><header class="sth"><div><h1>마이페이지</h1></div><button class="b3" data-log="">'+ms('add')+'기록 추가</button></header><div class="stm">'+myTabs('log')+
   '<section class="ss" aria-label="올해 라운드 요약"><div><small>올해 라운드</small><b>'+rs.filter(function(r){return r.date.slice(0,4)===yr}).length+'회</b></div><div><small>평균 스코어</small><b class="g">'+avg+'</b></div><div><small>베스트</small><b class="o">'+(best?best+'타':'–')+'</b></div></section>'+
   '<div class="tb" role="tablist">'+[['log','라운드 일지'],['best','골프장별 최고']].map(function(x){return '<button role="tab" data-lt="'+x[0]+'" aria-selected="'+(LG.tab===x[0])+'">'+x[1]+'</button>'}).join('')+'</div>'+
   (LG.tab==='log'&&rs.length?'<div class="selbar">'+(LG.sel?'<button type="button" class="lnk" data-sall>'+(rs.every(function(r){return LG.sel[r.id]})?'전체 해제':'전체 선택')+'</button><button type="button" class="lnk" data-soff>취소</button>':'<span>기록 '+rs.length+'개</span><button type="button" class="lnk" data-son>선택해서 지우기</button>')+'</div>':'')+
   keep+(LG.tab==='log'?(rs.length?rs.map(rcard).join(''):empty):
    (gk.length?gk.map(function(k){var o=g[k],a=o.t.reduce(function(x,y){return x+y},0)/o.t.length;return '<article class="rc bs" data-bo="'+esc(k)+'" role="button" tabindex="0"><div><h2>'+esc(BY[k].name)+'</h2><p>총 '+o.n+'회 라운드 · '+o.b.date.replace(/-/g,'.')+' 달성</p></div><div class="rcs"><b class="g">'+o.b.total+'타</b><small class="'+(o.b.total===best?'o':'')+'">'+(o.b.total===best?'개인 베스트':o.n===1?'첫 방문':'평균 '+a.toFixed(1)+'타')+'</small></div></article>'}).join(''):empty))+
   (LG.sel?'<div class="delbar" role="region" aria-label="선택한 기록 지우기"></div>':'')+'</div></section>';
  $$('[data-lt]',main).forEach(function(b){b.addEventListener('click',function(){LG.tab=b.getAttribute('data-lt');LG.sel=null;viewLog()})});
  var q=$('[data-son]',main);if(q)q.addEventListener('click',function(){LG.sel={};viewLog()});
  q=$('[data-soff]',main);if(q)q.addEventListener('click',function(){LG.sel=null;viewLog()});
  q=$('[data-sall]',main);if(q)q.addEventListener('click',function(){var all=rs.every(function(r){return LG.sel[r.id]});LG.sel={};if(!all)rs.forEach(function(r){LG.sel[r.id]=1});viewLog()});
  /* 고른 개수와 한 번 더 확인 */
  function bar(ask){var d=$('.delbar',main);if(!d)return;var ids=rs.filter(function(r){return LG.sel[r.id]}).map(function(r){return r.id}),n=ids.length;
    d.innerHTML=ask?'<p><b>기록 '+n+'개를 지울까요?</b><br>사진과 메모도 함께 지워지고 되돌릴 수 없어요.</p><div><button type="button" class="btn ghost" data-dno>아니요</button><button type="button" class="btn del" data-dyes>지우기</button></div>':
      '<div><button type="button" class="btn del" data-dask'+(n?'':' disabled')+'>'+(n?n+'개 지우기':'지울 기록을 눌러 고르세요')+'</button></div>';
    var b=$('[data-dask]',d);if(b)b.addEventListener('click',function(){bar(true)});
    b=$('[data-dno]',d);if(b)b.addEventListener('click',function(){bar(false)});
    b=$('[data-dyes]',d);if(b)b.addEventListener('click',function(){ids.forEach(function(id){S.del[id]=1});S.rounds=S.rounds.filter(function(r){return ids.indexOf(r.id)<0});LG.sel=null;save();viewLog();toast('기록 '+n+'개를 지웠어요')})}
  if(LG.sel){bar(false);
    $$('[data-round]',main).forEach(function(a){function t(){var id=a.getAttribute('data-round');if(LG.sel[id])delete LG.sel[id];else LG.sel[id]=1;a.classList.toggle('on',!!LG.sel[id]);a.setAttribute('aria-checked',!!LG.sel[id]);bar(false);
        var c=$('[data-sall]',main);if(c)c.textContent=rs.every(function(r){return LG.sel[r.id]})?'전체 해제':'전체 선택'}
      a.addEventListener('click',t);a.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();t()}})});
    return}
  $$('[data-round],[data-bo]',main).forEach(function(a){function go(){var k=a.getAttribute('data-bo');if(k){openSheet(k);return}
    var r=S.rounds.filter(function(x){return x.id===a.getAttribute('data-round')})[0];if(r)openOverlay('<div class="shead"><div><h2>'+esc(BY[r.cid].name)+'</h2><p>'+dstr(r.date)+'</p></div><button class="x" data-close aria-label="닫기">×</button></div><div class="sbody"><div class="blk">'+roundHTML(r,false)+'</div></div>')}
    a.addEventListener('click',go);a.addEventListener('keydown',function(e){if(e.key==='Enter')go()})});
}
/* er: 수정할 기록 (없으면 새 기록) */
function openLog(cid,er){
  var c=BY[cid];
  openOverlay('<div class="shead lgh"><div><h2>'+(er?'라운드 기록 수정':'새 라운드 기록')+'</h2></div><button class="x" data-close aria-label="닫기">×</button></div><div class="sbody lgf"><label class="lgc">골프장<input type="text" id="rcq" autocomplete="off" placeholder="골프장 이름 검색" value="'+(c?esc(c.name):'')+'"></label><div class="msr in" id="rcr" hidden></div>'+formHTML()+'</div>');
  var sh=$('#sheet'),q=$('#rcq',sh),o=$('#rcr',sh);
  q.addEventListener('input',function(){cid='';var t=q.value.replace(/\s+/g,'').toLowerCase();if(t.length<2){o.hidden=true;return}
    o.innerHTML=ALL.filter(function(x){return x.name.replace(/\s+/g,'').toLowerCase().indexOf(t)>=0}).slice(0,6).map(function(x){return '<button data-rc="'+esc(x.id)+'"><strong>'+esc(x.name)+'</strong><small>'+esc(x.region+' '+x.city)+'</small></button>'}).join('')||'<div class="hint" style="padding:10px 14px;margin:0">일치하는 골프장이 없어요</div>';o.hidden=false});
  o.addEventListener('click',function(e){var b=e.target.closest('[data-rc]');if(!b)return;cid=b.getAttribute('data-rc');q.value=BY[cid].name;o.hidden=true});
  sh.setCourse=function(id){cid=id;q.value=BY[id].name;o.hidden=true};
  bindRounds(sh,function(){return cid},function(){closeSheet();if(er&&er.back){openSheet(cid);return}LG.tab='log';if(er||/^(log|mymap)$/.test(current()))render();else location.hash='#log'},er&&er.r);
}

/* 나의 골프 지도 (지도 모양은 기존 시·군 지도 그대로) */
var GG=[['gs','경기 남부'],['gn','경기 북부'],['si','서울·인천'],['gw','강원'],['cc','충청'],['gy','경상'],['jl','전라'],['jj','제주']],
 GLAB={si:[126.05,37.5],gn:[127.12,37.93],gs:[127.22,37.14],gw:[128.4,37.72],cc:[127.25,36.5],gy:[128.62,35.95],jl:[127.0,35.15],jj:[126.55,33.02]},
 GSH={si:'서울·인천',gn:'경기북',gs:'경기남',gw:'강원',cc:'충청',gy:'경상',jl:'전라',jj:'제주'},MG={sel:''};
var NORTH=/고양|파주|의정부|양주|동두천|포천|연천|가평|구리/;
function ggOf(c){var r=c.region;if(r==='경기')return NORTH.test(c.city)?'gn':'gs';return {'서울':'si','인천':'si','강원':'gw','충북':'cc','충남':'cc','대전':'cc','세종':'cc','경북':'gy','경남':'gy','대구':'gy','울산':'gy','부산':'gy','전북':'jl','전남':'jl','광주':'jl','제주':'jj'}[r]||'cc'}
function ggMuni(f){var p=String(f.c).slice(0,2);if(p==='31')return NORTH.test(f.n)?'gn':'gs';return {'11':'si','23':'si','32':'gw','33':'cc','34':'cc','25':'cc','29':'cc','37':'gy','38':'gy','22':'gy','26':'gy','21':'gy','35':'jl','36':'jl','24':'jl','39':'jj'}[p]||'cc'}
function viewMine(){
  var V=visN(),g={};GG.forEach(function(x){g[x[0]]={t:0,l:[]}});
  ALL.forEach(function(c){var o=g[ggOf(c)];o.t++;if(V[c.id])o.l.push(c)});
  var nv=Object.keys(V).length,pc=nv/ALL.length*100,ord=GG.map(function(x){return x[0]}).sort(function(a,b){return g[b].l.length-g[a].l.length}),nm={};GG.forEach(function(x){nm[x[0]]=x[1]});
  if(!MG.sel)MG.sel=nv?ord[0]:'';
  function fill(k){return k===MG.sel?'#15803D':g[k].l.length?'#C5E8CE':'#DAE6D7'}
  var KK=!!(K.ok&&window.kakao&&kakao.maps),kmp=null,P=KK?[]:muniPaths(),mu=window.KRMUNI||[];
  var svg=KK?'':'<svg id="mgs" viewBox="40 8 520 600" role="img" aria-label="지역별 방문 지도"><g id="mgv"><g>'+P.map(function(d,i){var k=ggMuni(mu[i]);return '<path class="gm" data-g="'+k+'" d="'+d+'" fill="'+fill(k)+'"/>'}).join('')+'</g>'+mgFills(P)+'<g>'+
   '<path class="gp" d="'+provLines()+'"/></g><g id="mgo"></g></g></svg>';
  main.innerHTML='<section class="st"><header class="sth"><div><h1>나의 골프 지도</h1></div><span class="tg mo">'+(pc?pc.toFixed(1):0)+'% 정복</span></header><div class="stm">'+
   '<section class="gs" aria-label="전국 방문 집계"><div><span>전국 골프장 방문</span>'+(nv?'<small>최다: '+nm[ord[0]]+'</small>':'')+'</div><p><b>'+nv+'</b><span>/ '+ALL.length+'곳 방문</span></p><i><u style="width:'+(nv?Math.max(1.5,pc):0)+'%"></u></i></section>'+
   '<section class="gc" aria-label="지역별 방문 지도"><div class="gch"><h2>내 라운딩 지도</h2></div>'+(KK?'<div class="gcm gck"><div id="mkmap" role="img" aria-label="지역별 방문 지도"></div>':'<div class="gcm">'+svg)+'<div class="gzb"><button data-mz="in" aria-label="확대">'+ms('add')+'</button><button data-mz="out" aria-label="축소">'+ms('remove')+'</button><button data-mz="all" aria-label="전국 보기">'+ms('zoom_out_map')+'</button></div></div></section>'+
   '<h2 class="gh">지역별 방문 집계</h2>'+ord.map(function(k){var o=g[k],p=o.t?Math.round(o.l.length/o.t*100):0,ns=o.l.slice(0,3).map(function(c){return sname(c.name)}).join(', ');
     return '<button class="gr" data-gr="'+k+'"><span class="grh"><b>'+nm[k]+'</b><em>'+o.t+'곳 중 '+o.l.length+'곳 방문</em></span><i><u style="width:'+(o.l.length?Math.max(2,p):0)+'%"></u></i><small>'+(o.l.length?'방문율 '+p+'% · '+esc(ns)+(o.l.length>3?' 외 '+(o.l.length-3)+'곳':''):'아직 방문 전')+'</small></button>'}).join('')+'</div></section>';
  function mark(k,go){MG.sel=k;$$('.gm',main).forEach(function(p){p.setAttribute('fill',fill(p.getAttribute('data-g')))});$$('.gt',main).forEach(function(t){t.classList.toggle('on',t.getAttribute('data-gt')===k&&k!=='si'&&k!=='jj')});
    $$('.gr',main).forEach(function(b){var on=b.getAttribute('data-gr')===k;b.classList.toggle('on',on);if(on&&go)b.scrollIntoView({behavior:'smooth',block:'center'})});if(kmp)kmp.paint()}
  if(KK)kmp=mgKakao(g,mark);else mgBind(g,mark);mark(MG.sel);
  $$('.gr',main).forEach(function(b){b.addEventListener('click',function(){mark(b.getAttribute('data-gr'))})});
}

/* 나의 골프 지도: 확대·이동과 라운딩 사진. 사진이 겹치면 묶어 보여 주고, 누르면 확대하거나 사진을 연다 */
var MGMAX=24;
/* 사진을 올린 때: 따로 적힌 값이 없으면 기록 번호에 들어 있는 저장 시각, 그것도 없으면 라운드 날짜 */
function photoAt(r){if(r.pt)return r.pt;var t=/^r[0-9a-z]{11}$/.test(r.id)?parseInt(r.id.slice(1,9),36):0;return t>1.6e12&&t<=Date.now()?t:(Date.parse(r.date)||0)}
var MRING=null,MOF={};
/* 골프장이 들어 있는 시·군·구 번호. 경계선이 단순해 좌표만으로는 옆 시·군에 들어갈 수 있어 주소의 이름을 먼저 본다 */
var SIDO={'서울':'11','부산':'21','대구':'22','인천':'23','광주':'24','대전':'25','울산':'26','세종':'29','경기':'31','강원':'32','충북':'33','충남':'34','전북':'35','전남':'36','경북':'37','경남':'38','제주':'39'};
function muniOf(c){
  if(c.id in MOF)return MOF[c.id];
  var cn=String(c.city||'').replace(/\s/g,''),nm=-1;(window.KRMUNI||[]).forEach(function(f,i){if(String(f.c).slice(0,2)===SIDO[c.region]&&f.n.replace(/\s/g,'')===cn)nm=i});
  if(nm>=0||!c.pt)return MOF[c.id]=nm;
  if(!MRING)MRING=(window.KRMUNI||[]).map(function(f){return (f.r||[]).map(function(s){var x=0,y=0;return s.split(';').map(function(t,i){var q=t.split(',');x=i?x+(+q[0]):+q[0];y=i?y+(+q[1]):+q[1];return [x/1000,y/1000]})})});
  var X=c.pt[1],Y=c.pt[0],hit=-1,bd=1e9,bi=-1;
  MRING.forEach(function(rs,i){if(hit>=0)return;var inn=false;rs.forEach(function(p){for(var a=0,b=p.length-1;a<p.length;b=a++){var A=p[a],B=p[b];if((A[1]>Y)!==(B[1]>Y)&&X<(B[0]-A[0])*(Y-A[1])/(B[1]-A[1])+A[0])inn=!inn;var d=Math.hypot(A[0]-X,A[1]-Y);if(d<bd){bd=d;bi=i}}});if(inn)hit=i});
  return MOF[c.id]=hit>=0?hit:bi;
}
/* 시·군·구마다 가장 최근에 올린 사진 한 장 */
function mgPhotos(){
  var o={};S.rounds.forEach(function(r){var c=BY[r.cid];if(!c||r.scr)return;var i=muniOf(c);if(i<0)return;var m=o[i]||(o[i]={i:i,t:-1,p:'',ids:[]}),ph=r.photos||[],t=ph.length?photoAt(r):-1;
    if(m.ids.indexOf(c.id)<0)m.ids.push(c.id);if(ph.length&&t>m.t){m.t=t;m.p=ph[ph.length-1];m.top=c.id}});
  return Object.keys(o).map(function(k){return o[k]}).filter(function(m){return m.p}).map(function(m){m.ids.sort(function(a,b){return (b===m.top)-(a===m.top)});return m});
}
function mgBox(d){var n=d.match(/[\d.-]+/g).map(Number),b=[1e9,1e9,-1e9,-1e9];for(var i=0;i<n.length;i+=2){b[0]=Math.min(b[0],n[i]);b[1]=Math.min(b[1],n[i+1]);b[2]=Math.max(b[2],n[i]);b[3]=Math.max(b[3],n[i+1])}return b}
function mgFills(P){
  return '<g>'+mgPhotos().map(function(m){var d=P[m.i],b=mgBox(d),id='mgc'+m.i;
    return '<clipPath id="'+id+'"><path d="'+d+'"/></clipPath><g class="gpi" data-mu="'+m.i+'" data-mp="'+m.ids.join(',')+'"><g clip-path="url(#'+id+')"><image href="'+esc(m.p)+'" x="'+b[0]+'" y="'+b[1]+'" width="'+(b[2]-b[0])+'" height="'+(b[3]-b[1])+'" preserveAspectRatio="xMidYMid slice"/></g><path d="'+d+'"/></g>'}).join('')+'</g>';
}
function mgRounds(cid){return S.rounds.filter(function(r){return r.cid===cid})}
function mgBind(g,mark){
  var sv=$('#mgs'),gv=$('#mgv'),go=$('#mgo'),X=40,Y=8,VW=520,VH=600,V={k:1,x:0,y:0},pt={},np=0,last=null,moved=false,af=0;
  var PM=mgPhotos(),MP=muniPaths(),has={};PM.forEach(function(m){has[m.i]=1});
  /* 사진이 없는 지역의 다녀온 골프장만 점으로 표시 */
  var seen=visN(),list=ALL.filter(function(c){return c.pt&&seen[c.id]&&!has[muniOf(c)]}).map(function(c){return {c:c,x:px(c.pt[1]),y:py(c.pt[0])}});
  function scr(){var r=sv.getBoundingClientRect();return r.width/VW||1}
  function draw(){
    af=0;V.k=Math.max(1,Math.min(MGMAX,V.k));V.x=Math.min(X-X*V.k,Math.max(X+VW-(X+VW)*V.k,V.x));V.y=Math.min(Y-Y*V.k,Math.max(Y+VH-(Y+VH)*V.k,V.y));
    gv.setAttribute('transform','translate('+V.x+' '+V.y+') scale('+V.k+')');sv.style.touchAction=V.k>1?'none':'pan-y';
    /* 흰 경계선: 전국 화면에서는 가늘게, 확대할수록 원래 굵기로 */
    sv.style.setProperty('--mw',Math.min(1.5,.35+(V.k-1)*.5)+'px');sv.style.setProperty('--pw',Math.min(1.5,.7+(V.k-1)*.4)+'px');
    var u=1/(V.k*scr()),h='';
    /* 지역 이름은 사진을 가리면 뺀다 (방문 수는 아래 목록에 있음) */
    if(V.k<3)GG.forEach(function(x){var k=x[0],p=GLAB[k],lx=px(p[0]),ly=py(p[1]),w=44/V.k,t=14/V.k;if(PM.some(function(m){var b=mgBox(MP[m.i]);return b[0]<lx+w&&b[2]>lx-w&&b[1]<ly+4/V.k&&b[3]>ly-t}))return;h+='<text class="gt'+(k===MG.sel&&k!=='si'&&k!=='jj'?' on':'')+'" data-gt="'+k+'" x="'+px(p[0])+'" y="'+py(p[1])+'" style="font-size:'+16/V.k+'px;stroke-width:'+3/V.k+'px">'+GSH[k]+' '+g[k].l.length+'/'+g[k].t+'</text>'});
    list.forEach(function(o){h+='<circle class="gd" data-mp="'+o.c.id+'" cx="'+o.x+'" cy="'+o.y+'" r="'+6*u+'" style="stroke-width:'+2*u+'px"/><circle class="gdh" data-mp="'+o.c.id+'" cx="'+o.x+'" cy="'+o.y+'" r="'+16*u+'"/>';
      if(V.k>=4)h+='<text class="gn" x="'+o.x+'" y="'+(o.y+20*u)+'" style="font-size:'+12*u+'px;stroke-width:'+3*u+'px">'+esc(sname(o.c.name))+'</text>'});
    go.innerHTML=h;
  }
  function soon(){if(!af)af=requestAnimationFrame(draw)}
  function at(e){var r=sv.getBoundingClientRect(),s=scr();return [X+(e.clientX-r.left)/s,Y+(e.clientY-r.top)/s]}
  function zoom(f,p){var k=Math.max(1,Math.min(MGMAX,V.k*f));f=k/V.k;V.x=p[0]-(p[0]-V.x)*f;V.y=p[1]-(p[1]-V.y)*f;V.k=k;soon()}
  function tap(t,at){
    var m=t.closest&&t.closest('[data-mp]');
    if(!m&&V.k<4){var bd=14/(V.k*scr()),X0=(at[0]-V.x)/V.k,Y0=(at[1]-V.y)/V.k;PM.forEach(function(q){var b=mgBox(MP[q.i]),d=Math.hypot(Math.max(b[0]-X0,0,X0-b[2]),Math.max(b[1]-Y0,0,Y0-b[3]));if(Math.max(b[2]-b[0],b[3]-b[1])*V.k*scr()<28&&d<bd){bd=d;m=$('[data-mu="'+q.i+'"]',sv)}})}
    if(m){var mi=m.getAttribute('data-mu');mgOpen(m.getAttribute('data-mp').split(','),mi?window.KRMUNI[mi].n:'');return}
    var p=t.closest&&t.closest('.gm');if(p)mark(p.getAttribute('data-g'),V.k===1);
  }
  function ends(){var k=Object.keys(pt);return k.map(function(i){return pt[i]})}
  sv.addEventListener('pointerdown',function(e){pt[e.pointerId]=at(e);np=ends().length;if(np===1)moved=false;else moved=true;last=null;if(e.pointerType==='mouse'&&V.k>1)sv.setPointerCapture(e.pointerId);sv._t=e.target});
  sv.addEventListener('pointermove',function(e){if(!pt[e.pointerId])return;var a=ends(),n=at(e),o=pt[e.pointerId];
    if(a.length===1){if(!moved&&Math.hypot(n[0]-o[0],n[1]-o[1])*scr()<6)return;moved=true;if(V.k>1){V.x+=n[0]-o[0];V.y+=n[1]-o[1];soon()}pt[e.pointerId]=n}
    else{pt[e.pointerId]=n;var b=ends(),c=[(b[0][0]+b[1][0])/2,(b[0][1]+b[1][1])/2],d=Math.hypot(b[0][0]-b[1][0],b[0][1]-b[1][1]);if(last&&last.d>0){V.x+=c[0]-last.c[0];V.y+=c[1]-last.c[1];zoom(d/last.d,c)}last={c:c,d:d}}});
  function up(e){if(!pt[e.pointerId])return;delete pt[e.pointerId];last=null;if(e.type==='pointerup'&&!moved&&!ends().length)tap(sv._t,at(e))}
  ['pointerup','pointercancel'].forEach(function(t){sv.addEventListener(t,up)});
  sv.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse')up(e)});
  /* 두 손가락 확대 때 화면이 함께 움직이지 않게 */
  sv.addEventListener('touchmove',function(e){if(e.touches.length>1||V.k>1)e.preventDefault()},{passive:false});
  sv.addEventListener('wheel',function(e){if(!e.ctrlKey&&!e.metaKey&&V.k===1&&e.deltaY>0)return;e.preventDefault();zoom(Math.exp(-e.deltaY*(e.ctrlKey?.01:.002)),at(e))},{passive:false});
  sv.addEventListener('dblclick',function(e){if(e.target.closest('.gm'))zoom(2,at(e))});
  $$('[data-mz]',main).forEach(function(b){b.addEventListener('click',function(){var z=b.getAttribute('data-mz');if(z==='all'){V={k:1,x:0,y:0};draw()}else zoom(z==='in'?1.8:1/1.8,[X+VW/2,Y+VH/2])})});
  draw();
}
/* 나의 골프 지도 (카카오맵): 다녀온 시·군은 초록색, 다녀온 골프장은 점이나 사진 핀. 겹치면 묶음 */
function mgKakao(g,mark){
  var km=kakao.maps,el=$('#mkmap');
  function ll(a,b){return new km.LatLng(a,b)}
  var map=new km.Map(el,{center:ll(36.0,127.8),level:13});map.setMaxLevel(13);
  /* 전국 화면: 제주까지 들어오게 가운데와 배율을 고정 */
  function all(){map.setLevel(13);map.setCenter(ll(35.85,127.75))}
  var at={si:[126.55,37.5],jj:[126.55,33.5]};
  var seen=visN(),done={};ALL.forEach(function(c){if(seen[c.id]){var i=muniOf(c);if(i>=0)done[i]=1}});
  var polys=(window.KRMUNI||[]).map(function(f,i){
    var path=(f.r||[]).map(function(s){var x=0,y=0;return s.split(';').map(function(t,ix){var q=t.split(',');x=ix?x+(+q[0]):+q[0];y=ix?y+(+q[1]):+q[1];return ll(y/1000,x/1000)})});
    var k=ggMuni(f),p=new km.Polygon({map:map,path:path,strokeWeight:1,strokeColor:'#00652c',strokeOpacity:0,fillColor:'#15803D',fillOpacity:0});
    km.event.addListener(p,'click',function(){mark(k,true)});return {p:p,k:k,i:i}});
  function paint(){polys.forEach(function(o){var v=done[o.i],s=o.k===MG.sel;o.p.setOptions({fillOpacity:v?.5:s?.14:0,strokeOpacity:v?.9:s?.35:0})})}
  var photo={};S.rounds.forEach(function(r){var ph=r.photos||[];if(!ph.length||!BY[r.cid])return;var t=photoAt(r),o=photo[r.cid];if(!o||t>o.t)photo[r.cid]={t:t,p:ph[ph.length-1]}});
  var pts=ALL.filter(function(c){return c.pt&&seen[c.id]}),ovs=[];
  function over(pos,node,z){var o=new km.CustomOverlay({position:pos,content:node,xAnchor:.5,yAnchor:.5,zIndex:z,clickable:true});o.setMap(map);ovs.push(o)}
  function draw(){
    ovs.forEach(function(o){o.setMap(null)});ovs=[];
    var lv=map.getLevel(),pj=map.getProjection(),groups=[];
    if(lv>=12)GG.forEach(function(x){var k=x[0],p=at[k]||GLAB[k],d=document.createElement('button');d.type='button';d.className='klab';d.textContent=GSH[k]+' '+g[k].l.length+'/'+g[k].t;d.addEventListener('click',function(){mark(k,true)});over(ll(p[1],p[0]),d,1)});
    pts.forEach(function(c){var q=pj.containerPointFromCoords(ll(c.pt[0],c.pt[1])),h=null;groups.forEach(function(o){if(!h&&Math.hypot(o.x-q.x,o.y-q.y)<44)h=o});if(h)h.l.push(c);else groups.push({x:q.x,y:q.y,l:[c]})});
    groups.forEach(function(o){
      var top=null;o.l.forEach(function(c){if(photo[c.id]&&(!top||photo[c.id].t>photo[top.id].t))top=c});
      var c=top||o.l[0],n=o.l.length,d=document.createElement('button');d.type='button';d.className=top?'kpin':'kdot'+(n>1?' many':'');
      d.setAttribute('aria-label',c.name+(n>1?' 외 '+(n-1)+'곳':'')+' 라운드 보기');
      d.innerHTML=top?'<img src="'+esc(photo[c.id].p)+'" alt="">'+(n>1?'<b>'+n+'</b>':''):(n>1?String(n):'');
      if(!top&&n===1&&lv<=9)d.innerHTML='<span>'+esc(sname(c.name))+'</span>';
      d.addEventListener('click',function(){
        if(n>1&&lv>5){var b=new km.LatLngBounds();o.l.forEach(function(x){b.extend(ll(x.pt[0],x.pt[1]))});map.setBounds(b,60,60,60,60);if(map.getLevel()>=lv)map.setLevel(lv-2,{anchor:ll(c.pt[0],c.pt[1])});return}
        mgOpen([c.id].concat(o.l.filter(function(x){return x!==c}).map(function(x){return x.id})),'')});
      over(ll(c.pt[0],c.pt[1]),d,5)});
  }
  $$('[data-mz]',main).forEach(function(b){b.addEventListener('click',function(){var z=b.getAttribute('data-mz');if(z==='all')all();else map.setLevel(Math.max(1,Math.min(13,map.getLevel()+(z==='in'?-1:1))))})});
  all();km.event.addListener(map,'idle',draw);draw();
  return {paint:paint};
}
/* 사진 보기: 그 골프장의 라운드별 사진 (추가는 라운드 기록에서) */
function mgOpen(ids,title){
  ids=ids.filter(function(i){return BY[i]});if(!ids.length)return;
  openOverlay('<div class="shead"><div><h2>'+(ids.length===1?esc(BY[ids[0]].name):esc(title||'라운딩 사진'))+'</h2></div><button class="x" data-close aria-label="닫기">×</button></div><div class="sbody">'+ids.map(function(id){
    return '<div class="blk">'+(ids.length>1?'<h4 class="mgh">'+esc(BY[id].name)+'</h4>':'')+mgRounds(id).map(function(r){var ph=r.photos||[];
      return '<section class="mgr"><div class="mgt"><b>'+dstr(r.date)+'</b>'+(r.total?'<em>'+r.total+'타</em>':'')+'</div>'+ph.map(function(p){return '<img src="'+esc(p)+'" alt="'+esc(BY[id].name)+' 라운딩 사진">'}).join('')+'</section>'}).join('')+
     '<a class="cta ghost" href="javascript:void(0)" data-info="'+esc(id)+'">골프장 정보 바로가기 <span>→</span></a></div>'}).join('')+'</div>');
}

function matchTr(c,tr){var any=false;for(var k in tr){if(tr[k]){any=true;if(c.tr[k])return true}}return !any}
function mapPoints(){
  var g={},order=[];
  ALL.forEach(function(c){if(!c.pt||!mapOk(c))return;var k=(c.region||'')+'|'+(c.city||'')+'|'+String(c.addr||c.id).replace(/\s+/g,'');(g[k]||(g[k]=(order.push(k),[]))).push(c)});
  return order.map(function(k){var l=g[k],r=l[0];r.grp=l.length>1?l:null;
    r.mixed=!!(r.grp&&r.grp.some(function(x){return x.type==='회원제'})&&r.grp.some(function(x){return x.type!=='회원제'}));
    for(var i=1;i<l.length;i++){l[i].grp=null;l[i].mixed=false}return r});
}
function mapAll(pts){var o=[];pts.forEach(function(c){(c.grp||[c]).forEach(function(x){o.push(x)})});return o}
function selectPin(id,zoom){if(kOn()){kSel(id);return}
  var c=BY[id];if(!c||!c.pt)return;M.sel=id;fcard();
  if(zoom){var k=Math.max(M.V.k,11);animTo(k,W/2-k*px(c.pt[1]),HH/2-k*(py(c.pt[0])+5))}else drawMap();
}
var MUNI=null;
function muniPaths(){
  if(MUNI)return MUNI;MUNI=[];
  (window.KRMUNI||[]).forEach(function(f){var d='';
    (f.r||[]).forEach(function(s){var p=s.split(';'),x=0,y=0,pts=[];
      p.forEach(function(t,ix){var q=t.split(',');x=ix?x+(+q[0]):+q[0];y=ix?y+(+q[1]):+q[1];pts.push(px(x/1000).toFixed(1)+' '+py(y/1000).toFixed(1))});
      d+='M'+pts.join('L')+'Z'});
    MUNI.push(d)});
  return MUNI;
}
/* 시·도 경계선: 시·군·구 선 가운데 양쪽 시·도가 다른 변만 골라 같은 자리에 그림 (따로 그리면 선이 두 겹으로 보임) */
var PLN=null;
function provLines(){
  if(PLN!==null)return PLN;var E={},out='';
  muniPaths().forEach(function(d,i){var pv=String(window.KRMUNI[i].c).slice(0,2);
    d.split('M').slice(1).forEach(function(r){var p=r.replace('Z','').split('L');p.forEach(function(A,k){var B=p[(k+1)%p.length];if(A===B)return;var q=A<B?A+'L'+B:B+'L'+A;if(!(q in E))E[q]=pv;else if(E[q]!==pv&&E[q]!=='x'){E[q]='x';out+='M'+q}})})});
  return PLN=out;
}
function provD(f){var d='';(f.r||[]).forEach(function(r){d+='M'+r.map(function(p){return px(p[0]).toFixed(1)+' '+py(p[1]).toFixed(1)}).join('L')+'Z'});return d}
var MLAB=null;
function muniLabels(){
  if(MLAB)return MLAB;MLAB=[];
  var cs={};ALL.forEach(function(c){if(c.city)cs[String(c.city).replace(/\s+/g,'')]=1});
  (window.KRMUNI||[]).forEach(function(f){var best=null;
    (f.r||[]).forEach(function(s){var p=s.split(';'),x=0,y=0,x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
      p.forEach(function(t,ix){var q=t.split(',');x=ix?x+(+q[0]):+q[0];y=ix?y+(+q[1]):+q[1];if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y});
      var ar=(x1-x0)*(y1-y0);if(!best||ar>best.ar)best={ar:ar,x:(x0+x1)/2/1000,y:(y0+y1)/2/1000}});
    if(best)MLAB.push({name:f.n,x:px(best.x),y:py(best.y),ar:best.ar,has:!!cs[f.n.replace(/\s+/g,'')]})});
  MLAB.sort(function(a,b){return (b.has-a.has)||(b.ar-a.ar)});
  return MLAB;
}
function drawBase(){
  var h='',P=window.KRPROV,mu=muniPaths();
  if(mu.length){h+='<g>'+mu.map(function(d){return '<path class="land muni" d="'+d+'"/>'}).join('')+'</g>'}
  else if(P&&P.length){P.forEach(function(f){h+='<path class="land prov" d="'+provD(f)+'"/>'})}
  else{
    h+='<path class="land" d="M'+OUTLINE.map(function(p){return px(p[0]).toFixed(1)+' '+py(p[1]).toFixed(1)}).join('L')+'Z"/>'+
      '<ellipse class="land" cx="'+px(126.55)+'" cy="'+py(33.38)+'" rx="32" ry="17"/><ellipse class="land" cx="'+px(130.87)+'" cy="'+py(37.5)+'" rx="4" ry="3"/>';
  }
  if(mu.length)h+='<path class="pline" d="'+provLines()+'"/>'
  $('#base').innerHTML=h;
}
/* 지도: 연습장·식당 레이어 — 좌표가 있는 곳은 정확한 위치, 없는 곳은 시·군 단위로 묶어 표시 */
var CITYPT=null;
function cityPt(region,city){
  if(!CITYPT){CITYPT={};ALL.forEach(function(c){if(c.pt&&c.city){var k=c.region+'|'+c.city,o=CITYPT[k]||(CITYPT[k]={x:0,y:0,n:0});o.x+=c.pt[1];o.y+=c.pt[0];o.n++}})}
  var o=CITYPT[region+'|'+city];if(!o){var k2=Object.keys(CITYPT).filter(function(k){return k.indexOf(region+'|'+String(city).split(' ')[0])===0})[0];o=k2&&CITYPT[k2]}
  return o?[o.y/o.n,o.x/o.n]:null;
}
function drawPlaceLayer(h,k,X0,Y0,X1,Y1,vp,V){
  var kind=M.layer,isP=kind==='practice',col=isP?'#fd651e':'#fd651e',HIT=[];
  var L=PLACES.filter(function(p){return p.kind===kind&&!p.cvs}),CV=kind==='food'&&k>=6?PLACES.filter(function(p){return p.cvs&&p.pt}):[];
  var exact=[],grp={};
  L.forEach(function(p){if(p.pt&&p.pt[0])exact.push(p);else{var key=p.region+'|'+p.city,g=grp[key]||(grp[key]={key:key,region:p.region,city:p.city,l:[]});g.l.push(p)}});
  var shown=[];
  Object.keys(grp).forEach(function(key){var g=grp[key],pt=cityPt(g.region,g.city);if(!pt)return;var x=px(pt[1]),y=py(pt[0]);
    if(x<X0-20/k||x>X1+20/k||y<Y0-20/k||y>Y1+20/k)return;shown.push(g);
    var n=g.l.length,r=(11+Math.min(12,Math.sqrt(n)*2.4))/k,sel=M.psel===key;HIT.push({x:x,y:y,t:'pc',key:key,r:r});
    h+='<g class="pcg"><circle cx="'+x+'" cy="'+y+'" r="'+r+'" style="fill:'+col+';fill-opacity:'+(sel?1:.85)+';stroke:#fff;stroke-width:'+((sel?3.5:2)/k)+'px"/><text class="cln" x="'+x+'" y="'+(y+4/k)+'" style="font-size:'+(11.5/k)+'px">'+n+'</text></g>';
    if(k>=2.6)h+='<text class="plabel" x="'+x+'" y="'+(y+r+11/k)+'" style="font-size:'+(10/k)+'px;stroke-width:'+(3/k)+'px">'+esc(String(g.city).replace(/^.*\s/,''))+'</text>';
  });
  exact.forEach(function(p){var x=px(p.pt[1]),y=py(p.pt[0]);if(x<X0||x>X1||y<Y0||y>Y1)return;var r=4.5/k;HIT.push({x:x,y:y,t:'pp',id:p.id,r:r});
    h+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" style="fill:'+col+';stroke:#fff;stroke-width:'+(1.4/k)+'px"/>'});
  CV.forEach(function(p){var x=px(p.pt[1]),y=py(p.pt[0]);if(x<X0||x>X1||y<Y0||y>Y1)return;var r=3/k;HIT.push({x:x,y:y,t:'pp',id:p.id,r:r});h+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" style="fill:'+cvsCol(p)+';stroke:#fff;stroke-width:'+(1/k)+'px"/>'});
  M.hit=HIT;$('#dyn').innerHTML=h;vp.setAttribute('transform','translate('+V.tx+' '+V.ty+') scale('+k+')');
  var pv=$('#mprev'),g=M.psel&&grp[M.psel];
  if(g){pv.innerHTML='<div class="mpv mpg"><span class="mpt"><strong>'+esc(g.region+' '+g.city)+'</strong><span class="badge" style="background:'+(isP?'#fbe9e0':'#fbe9e0')+'">'+(isP?'연습장 ':'식당 ')+g.l.length+'곳</span></span><span class="mps">시·군 단위 위치예요. 정확한 위치는 각 항목의 지도 링크로 확인하세요.</span>'+
    g.l.slice(0,30).map(function(p){return '<button class="mpr" data-pid="'+esc(p.id)+'"><span>'+esc(p.name)+'</span><small style="color:var(--muted);margin-left:6px">'+esc(p.type||'')+'</small><b>›</b></button>'}).join('')+'</div><button class="mpx" id="mpx" aria-label="닫기">×</button>';pv.hidden=false}
  else pv.hidden=true;
  var all=L.length,cnt=shown.reduce(function(a,g){return a+g.l.length},0)+exact.filter(function(p){var x=px(p.pt[1]),y=py(p.pt[0]);return x>=X0&&x<=X1&&y>=Y0&&y<=Y1}).length;
  $('#mcnt').textContent=(k<1.05?'전국 ':'이 화면 ')+(k<1.05?all:cnt)+'곳';
  $('#mst').textContent=(isP?'연습장':'식당')+' '+all+'곳 · 숫자 원은 시·군 안의 '+(isP?'연습장':'식당')+' 수예요. 눌러서 목록을 보고, 항목을 누르면 상세와 지도 링크가 열려요.';
  var list=[];shown.forEach(function(g){list=list.concat(g.l)});
  $('#mlt').innerHTML=(k<1.05?'전체 ':'이 화면의 ')+(isP?'연습장':'식당')+' <b style="color:var(--green2)">'+(k<1.05?all:list.length)+'</b>곳';
  $('#mlist').innerHTML=(k<1.05?L:list).slice(0,40).map(pcard).join('')+((k<1.05?all:list.length)>40?'<div class="hint" style="grid-column:1/-1">상위 40곳만 표시해요. 지도를 확대하거나 숫자 원을 눌러 지역별로 보세요.</div>':'');
  (function(){var sc=$('#svg').getScreenCTM(),s1=sc?sc.a:1,km=[0.1,0.2,0.5,1,2,5,10,20,50,100,200],t=60/(s1*k)*1.11,u=km[0];km.forEach(function(v){if(v<=t)u=v});var bar=$('#mscale');bar.querySelector('i').style.width=(u/1.11*k*s1)+'px';bar.querySelector('span').textContent=u>=1?u+'km':(u*1000)+'m'})();
}
function drawMap(){
  if(kOn()){kDraw();return}
  var VISM=visN();var HIT=[];var vp=$('#vp'),V=M.V,pts=mapPoints(),k=V.k,h='';
  var sg=$('#svg');if(!sg)return;var bb=sg.getBoundingClientRect(),s1=Math.min(bb.width/W,bb.height/HH)||1,ex=(bb.width/s1-W)/2,ey=(bb.height/s1-HH)/2;
  var X0=(-ex-V.tx)/k,Y0=(-ey-V.ty)/k,X1=(W+ex-V.tx)/k,Y1=(HH+ey-V.ty)/k;
  /* 시도 이름(축소 시) / 시군구 이름(확대 시) */
  if(k<2.4){provLabels().forEach(function(l){h+='<text class="rlabel" x="'+px(l[1])+'" y="'+py(l[2])+'" style="font-size:'+(12/k)+'px">'+l[0]+'</text>'})}
  else if(k>=2.2){
    var used=[],ml=muniLabels().length?muniLabels():cityLabels().map(function(l){return {name:l.name,x:l.x,y:l.y,has:true}});
    var fs=11/(k*s1);
    ml.forEach(function(l){
      if(l.x<X0||l.x>X1||l.y<Y0||l.y>Y1)return;var w=l.name.length*fs*1.05,hh=fs*1.2,hit=false;
      for(var i=0;i<used.length;i++){var u=used[i];if(Math.abs(u[0]-l.x)<(u[2]+w)/2&&Math.abs(u[1]-l.y)<(u[3]+hh)/2){hit=true;break}}
      if(hit)return;used.push([l.x,l.y,w,hh]);
      h+='<text class="clabel'+(l.has?' has':'')+'" x="'+l.x+'" y="'+l.y+'" style="font-size:'+fs+'px;stroke-width:'+(3/k)+'px">'+esc(l.name)+'</text>';
    });
  }
  if(k<3.2){h+='<text class="sea" x="'+px(130.3)+'" y="'+py(37.3)+'" style="font-size:'+(15/k)+'px">동 해</text><text class="sea" x="'+px(124.75)+'" y="'+py(36.2)+'" style="font-size:'+(15/k)+'px">서 해</text><text class="sea" x="'+px(127.6)+'" y="'+py(33.1)+'" style="font-size:'+(15/k)+'px">남 해</text>'}
  if(M.layer&&M.layer!=='golf'){drawPlaceLayer(h,k,X0,Y0,X1,Y1,vp,V);return}
  /* 클러스터링: 화면 기준 약 30px 격자 */
  var cell=34/(k*s1),grid={},vis=[];
  pts.forEach(function(c){
    var x=px(c.pt[1]),y=py(c.pt[0]);if(x<X0-20/k||x>X1+20/k||y<Y0-20/k||y>Y1+20/k)return;
    vis.push(c);var key=(c.id===M.sel||(c.grp&&c.grp.some(function(z){return z.id===M.sel})))?'sel':Math.floor(x/cell)+','+Math.floor(y/cell),g=grid[key]||(grid[key]={x:0,y:0,l:[],n:0});g.x+=x;g.y+=y;g.l.push(c);g.n+=(c.grp?c.grp.length:1);
  });
  var singles=[],labs=[],open=k>=11||vis.length<=25; /* 화면 안에 25곳 이하면 묶지 않고 낱개로 */
  Object.keys(grid).forEach(function(key){
    var g=grid[key],m=g.l.length,n=g.n,x=g.x/m,y=g.y/m;
    if(m===1||open){g.l.forEach(function(c){singles.push(c)});return}
    var r=(12+Math.min(14,Math.sqrt(n)*2.6))/k;HIT.push({x:x,y:y,t:'cl',ids:g.l.map(function(c){return c.id}),r:r});
    var sel=g.l.some(function(c){return c.id===M.sel});
    h+='<g class="clg" data-cl="'+g.l.map(function(c){return c.id}).join(',')+'"><circle class="cl'+(sel?' sel':'')+'" cx="'+x+'" cy="'+y+'" r="'+r+'" style="stroke-width:'+(2.5/k)+'px"/><text class="cln" x="'+x+'" y="'+(y+4.2/k)+'" style="font-size:'+(12/k)+'px">'+n+'</text></g>';
  });
  var u=1/(k*s1),placed=HIT.filter(function(q){return q.t==='cl'}).map(function(q){return [q.x/u,q.y/u,2*q.r/u,2*q.r/u]}),top='',on=[],hid=[];
  h+='<defs><linearGradient id="gmix"><stop offset=".5" style="stop-color:var(--c-public)"/><stop offset=".5" style="stop-color:var(--c-member)"/></linearGradient></defs>'; /* 이름표가 숫자 원을 가리지 않게 */
  function wt(c){return (c.id===M.sel||(c.grp&&c.grp.some(function(x){return x.id===M.sel}))?4:0)+(VISM[c.id]?2:0)+(wdLow(c)!=null?1:0)}
  singles.sort(function(a,b){return wt(b)-wt(a)});
  singles.forEach(function(c){
    var x=px(c.pt[1]),y=py(c.pt[0]),p=pillInfo(c.grp||[c]),w=pillW(p),hh=24;
    var cl=pillCol(c.grp||[c],p.vis),col=cl[1]?'url(#gmix)':cl[0],d=p.sel?[0,0]:placePill(x/u,y/u,w,placed);
    if(!d){hid.push({x:x/u,y:y/u,ids:[c.id]});return}
    x+=d[0]*u;y+=d[1]*u;
    var cy=p.sel?y-hh/2*u-4*u:y,x0=x-w/2*u,tx=x0+11*u,g='<g class="pg'+(p.sel?' sel':'')+(p.vis?' vis':'')+'" data-id="'+c.id+'" style="--pc:'+(p.sel?cl[0]:col)+'">';
    placed.push([x/u,cy/u,w,hh]);HIT.push({x:x,y:cy,t:'pin',id:c.id,r:0,hw:w/2*u,hh:14*u});
    if(p.sel)g+='<path d="M'+(x-5*u)+' '+(cy+11.5*u)+'L'+x+' '+(cy+17*u)+'L'+(x+5*u)+' '+(cy+11.5*u)+'Z"/>';
    g+='<rect x="'+x0+'" y="'+(cy-12*u)+'" width="'+w*u+'" height="'+24*u+'" rx="'+12*u+'" style="stroke-width:'+1.8*u+'px"/>';
    if(p.sel){g+='<text class="i" x="'+tx+'" y="'+(cy+6.5*u)+'" style="font-size:'+13*u+'px">golf_course</text>';tx+=17*u}
    g+='<text class="n" x="'+tx+'" y="'+(cy+4.3*u)+'" style="font-size:'+12*u+'px">'+esc(p.name)+'</text>'+(p.price?'<text class="p" text-anchor="end" x="'+(x+(w/2-10)*u)+'" y="'+(cy+4.3*u)+'" style="font-size:'+12*u+'px">'+p.price+'</text>':'')+'</g>';
    if(p.sel)top=g;else labs.push(g);on.push({x:x/u,y:cy/u,w:w,id:c.id});
  });
  tuckHidden(on,hid);on.forEach(function(l){if(!l.more.length)return;var bx=(l.x+l.w/2-5)*u,by=(l.y-11)*u;HIT.push({x:bx,y:by,t:'cl',ids:l.more.concat(l.id),r:10*u});
    top+='<g class="bdg"><circle cx="'+bx+'" cy="'+by+'" r="'+9*u+'"/><text x="'+bx+'" y="'+(by+3.4*u)+'" style="font-size:'+9.5*u+'px">+'+l.more.length+'</text></g>'});
  h+=labs.join('')+top;
  M.hit=HIT;$('#dyn').innerHTML=h;
  vp.setAttribute('transform','translate('+V.tx+' '+V.ty+') scale('+k+')');
}
function clampView(){var V=M.V;V.k=Math.max(1,Math.min(ZMAX,V.k));V.tx=Math.min(0,Math.max(W-W*V.k,V.tx));V.ty=Math.min(0,Math.max(HH-HH*V.k,V.ty))}
var _an=0;
function animTo(k,tx,ty){
  var V=M.V,k0=V.k,x0=V.tx,y0=V.ty,t0=performance.now(),D=260;
  if(_an)cancelAnimationFrame(_an);
  (function st(t){var u=Math.min(1,Math.max(0,(t-t0)/D)),e=1-Math.pow(1-u,3);
    V.k=Math.exp(Math.log(k0)+(Math.log(k)-Math.log(k0))*e);V.tx=x0+(tx-x0)*e;V.ty=y0+(ty-y0)*e;clampView();drawMap();
    if(u<1)_an=requestAnimationFrame(st);else _an=0})(t0);
}
var _af=0;
function applyView(){if(kOn()){kReset();return}clampView();if(_af)return;_af=requestAnimationFrame(function(){_af=0;drawMap()})}
/* 숫자 원을 누르면 그 안의 골프장이 낱개로 보일 만큼 확대 */
function openCl(ids){
  var pts=ids.map(function(i){return BY[i].pt}),xs=pts.map(function(p){return px(p[1])}),ys=pts.map(function(p){return py(p[0])});
  var x0=Math.min.apply(0,xs),x1=Math.max.apply(0,xs),y0=Math.min.apply(0,ys),y1=Math.max.apply(0,ys);
  var k=Math.min(W*.6/Math.max(x1-x0,1),HH*.5/Math.max(y1-y0,1));k=Math.max(11,M.V.k*1.6,Math.min(24,k));k=Math.min(ZMAX,k);
  animTo(k,W/2-k*(x0+x1)/2,HH/2-k*(y0+y1)/2);
}
function fitTo(pts){if(kOn()){kFit(pts);return}
  if(!pts.length){toast('표시할 골프장이 없어요');return}
  var xs=pts.map(function(p){return px(p[1])}),ys=pts.map(function(p){return py(p[0])});
  var x0=Math.min.apply(0,xs),x1=Math.max.apply(0,xs),y0=Math.min.apply(0,ys),y1=Math.max.apply(0,ys);
  var k=Math.min(W/(x1-x0+70),HH/(y1-y0+70));k=Math.max(1,Math.min(24,k));
  animTo(k,W/2-k*(x0+x1)/2,HH/2-k*(y0+y1)/2);
}
function bindMap(){
  var svg=$('#svg'),ptrs={},last=null,startPt=null;
  function sp(e){var p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(svg.getScreenCTM().inverse())}
  function zoomAt(x,y,f,anim){var V=M.V,nk=Math.max(1,Math.min(ZMAX,V.k*f)),r=nk/V.k,tx=x-(x-V.tx)*r,ty=y-(y-V.ty)*r;
    if(anim){tx=Math.min(0,Math.max(W-W*nk,tx));ty=Math.min(0,Math.max(HH-HH*nk,ty));animTo(nk,tx,ty);return}
    V.tx=tx;V.ty=ty;V.k=nk;applyView()}
  svg.addEventListener('wheel',function(e){e.preventDefault();var p=sp(e);zoomAt(p.x,p.y,e.deltaY<0?1.35:1/1.35)},{passive:false});
  svg.addEventListener('dblclick',function(e){var p=sp(e);zoomAt(p.x,p.y,2.2,true)});
  svg.addEventListener('pointerdown',function(e){
    ptrs[e.pointerId]={x:e.clientX,y:e.clientY};M.moved=false;startPt={x:e.clientX,y:e.clientY};
    last=Object.keys(ptrs).length===2?dist():null;svg.classList.add('drag');
  });
  function dist(){var a=Object.keys(ptrs).map(function(i){return ptrs[i]});return Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)}
  svg.addEventListener('pointermove',function(e){
    if(!ptrs[e.pointerId])return;
    var n=Object.keys(ptrs).length,o=ptrs[e.pointerId];
    if(n===1){
      var s=svg.getScreenCTM().a,dx=(e.clientX-o.x)/s,dy=(e.clientY-o.y)/s;
      if(Math.hypot(e.clientX-startPt.x,e.clientY-startPt.y)>6)M.moved=true;
      if(M.moved){M.V.tx+=dx;M.V.ty+=dy;ptrs[e.pointerId]={x:e.clientX,y:e.clientY};applyView()}
    }else if(n===2){
      ptrs[e.pointerId]={x:e.clientX,y:e.clientY};M.moved=true;
      var d=dist();if(last){var a=Object.keys(ptrs).map(function(i){return ptrs[i]});
        var c=sp({clientX:(a[0].x+a[1].x)/2,clientY:(a[0].y+a[1].y)/2});zoomAt(c.x,c.y,d/last)}
      last=d;
    }
  });
  function tap(e){
    var p=sp(e),V=M.V,s1=svg.getScreenCTM().a,best=null,bd=1e9;
    (M.hit||[]).forEach(function(h){var dx=V.tx+V.k*h.x-p.x,dy=V.ty+V.k*h.y-p.y,d=Math.hypot(dx,dy),tol=Math.max(h.r*V.k,20/s1);if(h.hw){d=Math.abs(dx)<=h.hw*V.k&&Math.abs(dy)<=h.hh*V.k?0:1e9}if(d<=tol&&d<bd){bd=d;best=h}});
    (M.hit||[]).forEach(function(h){if(h.t==='cl'&&Math.hypot(V.tx+V.k*h.x-p.x,V.ty+V.k*h.y-p.y)<=h.r*V.k)best=h});
    if(best){if(best.t==='pc'){M.psel=M.psel===best.key?null:best.key;drawMap()}else if(best.t==='pp'){openPlace(best.id)}else if(best.t==='cl'){openCl(best.ids)}else selectPin(best.id,false);return}
    if(M.psel){M.psel=null;drawMap();return}
    if(M.sel){fsel(null)}
  }
  function up(e){
    var was=ptrs[e.pointerId],single=Object.keys(ptrs).length===1;
    delete ptrs[e.pointerId];last=null;if(!Object.keys(ptrs).length)svg.classList.remove('drag');
    if(was&&single&&!M.moved&&e.type==='pointerup')tap(e);
  }
  svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);svg.addEventListener('pointerleave',up);
  var tip=$('#tip'),wrap=$('.mapwrap');
  svg.addEventListener('mouseover',function(e){
    var g=e.target.closest('[data-id]');if(!g){tip.hidden=true;return}
    var c=BY[g.getAttribute('data-id')],r=wrap.getBoundingClientRect(),b=g.getBoundingClientRect();
    tip.textContent=c.name;tip.style.left=(b.left+b.width/2-r.left)+'px';tip.style.top=(b.top-r.top)+'px';tip.hidden=false;
  });
  svg.addEventListener('mouseout',function(){tip.hidden=true});
  wrap.addEventListener('click',function(e){
    var o=e.target.closest('[data-open]');if(o){openSheet(o.getAttribute('data-open'));return}
    if(e.target.closest('#mpx')){M.sel=null;M.psel=null;drawMap()}
  });
  $('#zin').addEventListener('click',function(){zoomAt(W/2,HH/2,2,true)});
  $('#zout').addEventListener('click',function(){zoomAt(W/2,HH/2,1/2,true)});
}

/* ---------- 연습장 · 식당 · 이벤트 ---------- */
var PF={region:{},q:'',cat:{},open:false};
var FCATS={'편의점':/^편의점$/,'한식':/한식|기사식당|한정식|백반|죽|쌈밥|비빔|찌개|전골|보쌈|족발|두부|산채|향토|토속/,'고기·구이':/육류|고기|식육|두루치기|타조|갈비|삼겹|곱창|막창|닭|오리|양꼬치|구이|숯불|바베큐|바비큐|훈제|흑돼지|한우/,'해산물·회':/해물|생선|회(?!관)|횟집|장어|매운탕|대게|꽃게|게장|^게|,게|조개|복어|복집|아구|아귀|굴|전복|낙지|오징어|추어|민물|송어|해산/,'국밥·탕':/샤브|국밥|설렁탕|곰탕|순대|감자탕|해장국|탕|수육/,'면·분식':/국수|칼국수|냉면|막국수|우동|분식|라면|수제비|만두|국시|메밀/,'일식':/일식(?!당)|초밥|스시|돈까스|돈가스|라멘|이자카야|덮밥/,'양식':/양식|이탈리|파스타|피자|스테이크|햄버거|브런치|레스토랑|샐러드/,'중식':/중국|중식|짜장|짬뽕|탕수/,'아시아':/베트남|인도음식|동남아|태국|쌀국수|커리|케밥|튀르키예/,'치킨·호프':/치킨|호프|요리주점/,'카페·디저트':/카페|커피|제과|베이커리|디저트|빵|아이스크림/};
var CVSB={'GS25':['GS','#1f6fd1'],'CU':['CU','#7b3fb3'],'세븐일레븐':['7','#1a8f4c'],'이마트24':['24','#e0b100','#181d17'],'씨스페이스24':['C','#fd651e','#181d17']};function cvsMark(p,z){var b=CVSB[p&&p.brand];return b?'<span class="cvsm" aria-hidden="true" style="width:'+z+'px;height:'+z+'px;font-size:'+Math.round(z*.42)+'px;background:'+b[1]+';color:'+(b[2]||'#fff')+'">'+b[0]+'</span>':foodIco('편의점',z)}function cvsCol(p){var b=CVSB[p&&p.brand];return b?b[1]:'#8a8f8c'}
var FICO={'편의점':'<path d="M4 10v10h16V10"/><path d="M3 10l2-6h14l2 6z"/><path d="M10 20v-5h4v5"/>','한식':'<path d="M3 12h18a9 8 0 0 1-6 7.5H9A9 8 0 0 1 3 12z"/><path d="M6 12a6 5 0 0 1 12 0"/>','고기·구이':'<path d="M5 8c3-5 12-5 15 0 2 4-1 6-4 7s-4 5-8 4-5-7-3-11z"/><circle cx="10" cy="10.5" r="2"/>','해산물·회':'<path d="M3 12c4-6 11-6 14 0-3 6-10 6-14 0z"/><path d="M17 12l4-4v8z"/><path d="M7.5 11h.01"/>','국밥·탕':'<path d="M4 11h16v5a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/><path d="M2 13h2M20 13h2M9 7V4M12 7V3M15 7V4"/>','면·분식':'<path d="M3 13h18a9 8 0 0 1-6 7H9a9 8 0 0 1-6-7z"/><path d="M8 13V6M11 13V5M14 13V4M5 7l15-4"/>','일식':'<rect x="4" y="12" width="16" height="7" rx="3.5"/><path d="M3 12c1-4 5-6 9-6s8 2 9 6z"/><path d="M9 6.5l-1 5M14 6.2l-1 5.6"/>','양식':'<path d="M12 21L3.5 6.5c5-3.3 12-3.3 17 0z"/><path d="M5 9c4.5-2.5 9.5-2.5 14 0"/><path d="M10.5 12h.01M13.5 13.5h.01M12 16.5h.01"/>','중식':'<path d="M3 16c0-6 4-10 9-10s9 4 9 10c0 2-18 2-18 0z"/><path d="M8 7.5l1 4M12 6v5M16 7.5l-1 4"/>','아시아':'<path d="M7 7c0 7 4 12 12 12-3-2-5-6-5-12a3.5 3.5 0 0 0-7 0z"/><path d="M10.5 3.5C11 2.5 12 2 13 2"/>','치킨·호프':'<path d="M5 8h10v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z"/><path d="M15 11h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2M8.5 12v5M11.5 12v5"/><path d="M5 8a2.5 2.5 0 0 1 2-4 3.5 3.5 0 0 1 6 0 2.5 2.5 0 0 1 2 4"/>','카페·디저트':'<path d="M4 9h12v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/><path d="M16 10h2a2.5 2.5 0 0 1 0 5h-2M8 6V3M12 6V3"/>','기타':'<path d="M7 3v7a2 2 0 0 0 4 0V3M9 12v9M16 3c-2 1-3 4-3 7h3v11"/>'};
function foodIco(k,z){return FICO[k]?svIco(FICO[k],z):''}
var FORDER=['편의점','일식','양식','중식','아시아','치킨·호프','카페·디저트','해산물·회','국밥·탕','면·분식','고기·구이','한식'];
function foodCat(p){
  if(p._cat)return p._cat;if(p.cvs)return p._cat='편의점';var ty=p.type||'',gen=/^(한식|음식점|기타)?$/.test(ty),cat='기타';
  function hit(t){for(var k=0;k<FORDER.length;k++){if(FCATS[FORDER[k]].test(t))return FORDER[k]}return ''}
  cat=(gen?hit(p.name||'')||hit(ty):hit(ty)||hit(p.name||''))||'기타';
  return p._cat=cat;
}
function kstNow(){var d=new Date(Date.now()+9*3600*1000);return {dow:d.getUTCDay(),min:d.getUTCHours()*60+d.getUTCMinutes()}}
function dayHit(h,dow){
  var names='일월화수목금토',pre=h.split(/\d/)[0]||'';
  if(/매일/.test(pre)||!/[월화수목금토일]/.test(pre))return true;
  var m=pre.match(/([월화수목금토일])\s*~\s*([월화수목금토일])/);
  if(m){var s=names.indexOf(m[1]),e=names.indexOf(m[2]);for(var d=s,n=0;n<7;n++,d=(d+1)%7){if(d===dow)return true;if(d===e)break}return false}
  return pre.indexOf(names.charAt(dow))>=0;
}
function isOpenNow(p){
  if(!p.hours||(p.rest&&!/연중무휴/.test(p.rest)))return null;var n=kstNow(),h=p.hours;
  var m=h.match(/(\d{1,2}):(\d{2})\s*~\s*(\d{1,2}):(\d{2})/);if(!m)return null;
  var s=+m[1]*60+ +m[2],e=+m[3]*60+ +m[4],prev=(n.dow+6)%7;
  if(e<=s)return (dayHit(h,n.dow)&&n.min>=s)||(dayHit(h,prev)&&n.min<e);
  return dayHit(h,n.dow)&&n.min>=s&&n.min<e;
}
function fx(p){return (window.FOODX||{})[p.id]||{}}
function earlyOpen(p){var x=fx(p),t=x.open;if(!t&&p.hours){var m=p.hours.match(/(\d{1,2}):(\d{2})\s*~/);if(m)t=(m[1].length<2?'0':'')+m[1]+':'+m[2]}if(!t)return null;return t<='06:00'}
var GF_DEF=[['early','새벽 6시 전 오픈',function(p){return earlyOpen(p)===true}],['park','주차 가능',function(p){var v=fx(p).parking;return v==='넓음'||v==='가능'}]];
function gfOk(p,gf){if(!gf)return true;for(var i=0;i<GF_DEF.length;i++){if(gf[GF_DEF[i][0]]&&!GF_DEF[i][2](p))return false}return true}
function viewPlaces(kind){
  var isP=kind==='practice',all=PLACES.filter(function(p){return p.kind===kind});
  var regs={};all.forEach(function(p){regs[p.region]=(regs[p.region]||0)+1});
  var cats={};if(!isP)all.forEach(function(p){var c=foodCat(p);cats[c]=(cats[c]||0)+1});
  main.innerHTML='<section class="page"><div class="eyebrow">'+(isP?'연습장':'식당')+'</div><h1>'+(isP?'연습장':'주변 식당')+'</h1>'+
  '<div class="msearch"><input id="pq" type="search" placeholder="'+(isP?'이름·지역으로 찾기 (예: 여주)':'식당명·메뉴·지역으로 찾기 (예: 여주, 막국수)')+'" autocomplete="off"></div>'+
  ftoolbar('pfb',isP?'<button class="qchip on" data-pq="">전체</button>'+Object.keys(regs).sort(function(x,y){return regs[y]-regs[x]}).map(function(r){return '<button class="qchip" data-pq="'+esc(r)+'">'+esc(r)+'</button>'}).join(''):'<button class="qchip on" data-pc="">모든 음식</button>'+['한식','고기·구이','해산물·회','국밥·탕','면·분식','일식','양식','중식','아시아','치킨·호프','카페·디저트','편의점','기타'].filter(function(c){return cats[c]}).map(function(c){return '<button class="qchip" data-pc="'+c+'">'+foodIco(c,16)+' '+c+'</button>'}).join(''))+

  (isP?'':'<div class="qrow scrollx" style="margin-top:6px"><span class="small" style="align-self:center;white-space:nowrap;font-weight:700;color:#00652c">골퍼 필터</span>'+GF_DEF.map(function(g){var n=all.filter(g[2]).length;return '<button class="qchip" data-gf="'+g[0]+'"'+(n?'':' disabled title="정보를 모으는 중이에요"')+'>'+g[1]+' <small>'+n+'</small></button>'}).join('')+'</div>')+
  '<div class="rhead" style="display:flex;align-items:center;gap:8px"><h2 id="pcnt"></h2><label class="qchip sortpill" style="margin-left:auto">'+ICO.bars+'<select id="psort" aria-label="정렬"><option value="rec">기본순</option><option value="near">가까운 순</option><option value="name">이름순</option></select></label></div><div class="list" id="plist"></div>'+
  '</section>';
  PF={region:{},q:'',cat:{},open:false,sort:'rec',gf:{}};
  function draw(){
    var t=PF.q.replace(/\s+/g,'').toLowerCase(),unk=0;
    var l=all.filter(function(p){
      if(!rgOk(PF.region,p.region))return false;
      var anyc=false;for(var ck in PF.cat)if(PF.cat[ck])anyc=true;if(anyc&&!PF.cat[foodCat(p)])return false;if(!anyc&&p.cvs)return false;
      if(t&&(p.name+p.city+p.region+p.type+p.address).replace(/\s+/g,'').toLowerCase().indexOf(t)<0)return false;
      if(PF.open){var o=isOpenNow(p);if(o===null){unk++;return false}return o}
      return gfOk(p,PF.gf)});
    if(PF.sort==='name')l.sort(function(a,b){return a.name.localeCompare(b.name,'ko')});
    else if(PF.sort==='near'){var op=orgPt();if(op)l.sort(function(a,b){var x=a.pt&&a.pt[0]?hav(op,a.pt):1e9,y=b.pt&&b.pt[0]?hav(op,b.pt):1e9;return x-y})}
    $('#pcnt').setAttribute('data-n',l.length);$('#pcnt').innerHTML='검색 결과 <b style="color:var(--green2)">'+l.length+'</b>곳'+(PF.open&&unk?' <small style="color:var(--muted);font-weight:400">· 영업시간 미확인 '+unk+'곳 제외</small>':'');
    $('#plist').innerHTML=l.slice(0,60).map(function(p){return pcard(p)}).join('')+(l.length>60?'<div class="hint" style="grid-column:1/-1">상위 60곳만 표시해요. 조건으로 좁혀 보세요.</div>':'');
  }
  $('#pq').addEventListener('input',function(){PF.q=this.value;draw()});
  $$('[data-gf]',main).forEach(function(b){b.addEventListener('click',function(){if(b.disabled)return;var k=b.getAttribute('data-gf');PF.gf[k]=!PF.gf[k];b.classList.toggle('on',!!PF.gf[k]);draw()})});
  $('#psort').addEventListener('change',function(){PF.sort=this.value;if(PF.sort==='near'&&!orgPt())toast('홈 화면에서 출발지를 먼저 골라 주세요');draw()});
  function pcount(){return rgList(PF.region).length+(PF.open?1:0)}
  function psheet(){
    fsheet(isP?'연습장 필터':'식당 필터','<h3>지역</h3>'+rgChips(regs,PF.region,'data-pr',true)+
      '<h3>조건</h3><div class="fchk"><label><span>지금 영업중인 곳만 <small>(영업시간이 등록된 곳 기준)</small></span><input type="checkbox" id="popen"'+(PF.open?' checked':'')+'></label></div>',
      $('#pcnt').getAttribute('data-n'),function(){PF.region={};PF.open=false;pupd()});
    var sh=$('#sheet');
    $$('[data-pr]',sh).forEach(function(b){b.addEventListener('click',function(){rgToggle(PF.region,b.getAttribute('data-pr'));pupd()})});
    $('#popen',sh).addEventListener('change',function(){PF.open=this.checked;pupd()});
  }
  function syncq(){var any=rgAny(PF.region);$$('[data-pq]',main).forEach(function(x){var v=x.getAttribute('data-pq');x.classList.toggle('on',v?!!PF.region[v]:!any)})}
  function pupd(){draw();fbadge('pfb',pcount());syncq();psheet()}
  $$('[data-pq]',main).forEach(function(b){b.addEventListener('click',function(){rgToggle(PF.region,b.getAttribute('data-pq'));syncq();draw();fbadge('pfb',pcount())})});
  $('#pfb').addEventListener('click',psheet);fbadge('pfb',0);
  $$('[data-pc]',main).forEach(function(b){b.addEventListener('click',function(){var k=b.getAttribute('data-pc');
    if(!k)PF.cat={};else PF.cat[k]=!PF.cat[k];
    var any=false;for(var ck in PF.cat)if(PF.cat[ck])any=true;
    $$('[data-pc]',main).forEach(function(x){var v=x.getAttribute('data-pc');var on=v?!!PF.cat[v]:!any;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});draw()})});
  draw();
}
function viewEvents(){H.f.ev=true;H.page=1;try{history.replaceState(null,'','#list')}catch(e){}viewHome()}


/* ---------- 라운딩 기록 · 스코어카드 · 추억지도 ---------- */
(function(){var st=document.createElement('style');st.textContent='.rf label{display:block;margin:8px 0;font-size:13px;color:#4c5f53}.rf input[type=text],.rf input[type=date],.rf input[type=number],.rf textarea{display:block;width:100%;box-sizing:border-box;margin-top:4px;padding:9px 10px;border:1px solid var(--line);border-radius:10px;font-size:14px;font-family:inherit}.hsg{display:grid;grid-template-columns:repeat(9,1fr);gap:4px;margin:6px 0}.hsl{grid-column:1/-1;font-size:12px;color:var(--muted);margin-top:4px}.hs{width:100%;box-sizing:border-box;padding:8px 0;text-align:center;border:1px solid var(--line);border-radius:8px;font-size:14px}.rph{display:flex;flex-wrap:wrap}.rph img{width:76px;height:76px;object-fit:cover;border-radius:8px;margin:6px 6px 0 0}.stg{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:8px 0}.stg div{background:#f3f8f4;border-radius:12px;padding:10px 4px;text-align:center}.stg b{display:block;font-size:20px;color:var(--green)}.stg small{color:var(--muted);font-size:11px}.rdel{border:1px solid var(--line);background:#fff;border-radius:8px;padding:5px 10px;font-size:12px;color:#8a3b33}';document.head.appendChild(st)})();
var CL={db:null,uid:null},syncT=null,PH=[];
function slim(){return {fav:S.fav,rate:S.rate,memo:S.memo,del:S.del,rounds:S.rounds.map(function(r){var o=Object.assign({},r);delete o.photos;o.np=(r.photos||[]).length;return o}),u:Date.now()}}
function syncSoon(){clearTimeout(syncT);syncT=setTimeout(function(){if(CL.db){try{CL.db.doc('data/users/'+CL.uid+'/golfmap').set(slim()).catch(function(){})}catch(e){}}auPush()},1500)}
function nn(v,a,b){v=+v;return v>=a&&v<=b?Math.round(v):0}
function cleanRound(r,photos){
  if(!r||typeof r.id!=='string'||!BY[r.cid])return null;
  if(SAMEID[r.cid])r.cid=SAMEID[r.cid];
  var h=null;if(Array.isArray(r.holes)&&r.holes.length===18){h=r.holes.map(function(v){return nn(v,1,20)});if(!h.some(function(v){return v}))h=null}
  var pr=null;if(Array.isArray(r.pars)&&r.pars.length===18){pr=r.pars.map(function(v){return nn(v,3,6)||4})}
  var cn=(Array.isArray(r.cn)?r.cn:[]).slice(0,2).map(function(t){return String(t||'').trim().slice(0,20)});if(!cn.some(Boolean))cn=null;
  return {id:r.id.slice(0,32),cid:r.cid,cn:cn,scr:r.scr?1:0,pt:nn(r.pt,1,9e12),u:nn(r.u,1,9e12),pars:pr,date:/^\d{4}-\d\d-\d\d$/.test(r.date||'')?r.date:TODAY,par:nn(r.par,27,80)||72,total:nn(r.total,1,300),holes:h,putts:nn(r.putts,1,150),
    partners:String(r.partners||'').slice(0,60),mates:(Array.isArray(r.mates)?r.mates:[]).map(function(m){return m&&typeof m==='object'?{n:String(m.n||'').trim().slice(0,12),s:nn(m.s,1,300)}:null}).filter(function(m){return m&&m.n}).slice(0,3),cost:nn(r.cost,1,3000000),memo:String(r.memo||'').slice(0,400),
    photos:photos?(Array.isArray(r.photos)?r.photos:[]).filter(function(x){return typeof x==='string'&&/^data:image\/(jpeg|png|webp);base64,/.test(x)}).slice(0,3):[]};
}
function mergeIn(d,withPhotos){
  if(!d||typeof d!=='object')return 0;var n=0,have={};
  Object.keys(d.del||{}).forEach(function(k){S.del[k]=1});
  S.rounds.forEach(function(r){have[r.id]=r});
  (Array.isArray(d.rounds)?d.rounds:[]).forEach(function(x){var r=cleanRound(x,withPhotos);if(!r||S.del[r.id])return;var o=have[r.id];if(o){if((r.u||0)>(o.u||0)){if(!withPhotos||!r.photos.length){r.photos=o.photos||[];r.pt=o.pt||r.pt}S.rounds[S.rounds.indexOf(o)]=r;have[r.id]=r;n++}return}S.rounds.push(r);have[r.id]=r;n++});
  S.rounds=S.rounds.filter(function(r){return !S.del[r.id]});
  ['fav','rate','memo'].forEach(function(k){var rm=d[k];if(!rm||typeof rm!=='object')return;Object.keys(rm).forEach(function(i){if(BY[i]&&!(i in S[k])){S[k][i]=rm[i];n++}})});
  S.rounds.sort(function(a,b){return (b.date||'').localeCompare(a.date||'')});
  return n;
}
(function(){try{if(!window.claude||!window.claude.use)return;
  Promise.all([window.claude.use('user'),window.claude.use('db')]).then(function(a){var u=a[0],d=a[1];if(!u||!d)return;
    return u.id().then(function(id){if(!id)return;CL.db=d;CL.uid=id;
      return d.doc('data/users/'+id+'/golfmap').get().then(function(sn){var n=sn.exists?mergeIn(sn.data(),false):0;
        if(n){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}if(/^(my|map|home|log|mymap)$/.test(current()))render()}
        syncSoon()})})}).catch(function(){})}catch(e){}})();
function visN(){var o={};S.rounds.forEach(function(r){if(BY[r.cid]&&!r.scr)o[r.cid]=(o[r.cid]||0)+1});return o}
function vsp(r){if(!r.total)return '';var d=r.total-(r.par||72);return d>0?'+'+d:d===0?'E':String(d)}
function s9(h,o){var t=0;for(var i=o;i<o+9;i++)t+=h[i]||0;return t}
function holeCls(d){return d<=-2?['#fd651e','#fff']:d===-1?['#d9f0e0','#1d6b3a']:d===0?['#fff','#181d17']:d===1?['#fdecea','#b3261e']:['#f6c9c4','#8a1f17']}
/* 코스 이름이 있으면 그 이름, 없으면 전반·후반 */
function cnOf(r,k){return (r.cn&&r.cn[k])||(k?'후반':'전반')}
function cardTbl(r){
  var P=r.pars||[];
  return [0,9].map(function(o){
    var no='',pr='',st='';for(var i=o;i<o+9;i++){var v=r.holes[i],d=v-(P[i]||4);
      no+='<i>'+(i+1)+'</i>';pr+='<em>'+(P[i]||4)+'</em>';st+='<em'+(v&&r.pars?(d<0?' class="bd"':d===1?' class="bg"':d>1?' class="db"':''):'')+'>'+(v||'-')+'</em>'}
    var nm=r.cn&&r.cn[o/9];
    return '<div class="nine ro"><div class="nh"><span>'+(o?'후반':'전반')+(nm?' · '+esc(nm):'')+'</span><b>'+s9(r.holes,o)+'타</b></div><div class="nr no"><u>홀</u>'+no+'</div>'+(r.pars?'<div class="nr pr"><u>파</u>'+pr+'</div>':'')+'<div class="nr st"><u>타수</u>'+st+'</div></div>'}).join('');
}
function matesHTML(r){
  var ms=r.mates||[];if(!ms.length)return r.partners?'<div class="small">동반자 '+esc(r.partners)+'</div>':'';
  var all=(r.total?[{n:'나',s:r.total}]:[]).concat(ms),sc=all.filter(function(m){return m.s}),lo=sc.length>1?Math.min.apply(null,sc.map(function(m){return m.s})):0;
  return '<div class="rmates">'+all.map(function(m){return '<span'+(m.s&&m.s===lo?' class="top"':'')+'>'+esc(m.n)+(m.s?' <b>'+m.s+'</b>':'')+'</span>'}).join('')+'</div>';
}
/* 저장한 기록에 사진 추가 (라운드당 3장) */
document.addEventListener('change',function(e){
  var f=e.target.closest&&e.target.closest('[data-addph]');if(!f)return;
  var r=S.rounds.filter(function(x){return x.id===f.getAttribute('data-addph')})[0];if(!r)return;
  var old=(r.photos||[]).slice(),fs=Array.prototype.slice.call(f.files,0,3-old.length),left=fs.length,add=[];if(!left)return;f.disabled=true;
  fs.forEach(function(x,i){shrink(x,function(u){add[i]=u;if(--left)return;add=add.filter(Boolean);
    if(!add.length){f.disabled=false;f.value='';toast('사진을 읽지 못했어요');return}
    var opt=r.pt;r.photos=old.concat(add);r.pt=Date.now();
    if(save())toast('사진을 추가했어요');else{r.photos=old;r.pt=opt;save();toast('저장 공간이 부족해 사진을 추가하지 못했어요')}
    var box=f.closest('.rv');if(box&&box.isConnected){var t=document.createElement('div');t.innerHTML=roundHTML(r,!!box.querySelector('b + a[data-id]'));box.replaceWith(t.firstChild)}
    if(/^(log|mymap)$/.test(current()))render()})})});
function roundHTML(r,withName){
  var c=BY[r.cid]||{name:'(목록에 없는 골프장)'};
  return '<div class="rv" data-rid="'+esc(r.id)+'"><b>'+esc(r.date)+'</b>'+(r.scr?' <span class="tag ext">스크린</span>':'')+(withName?' · <a href="javascript:void(0)" data-id="'+esc(r.cid)+'">'+esc(c.name)+'</a>':'')+
   '<div>'+(r.total?'<strong style="font-size:18px">'+r.total+'타</strong> <span class="tag ext">'+vsp(r)+' (기준 파'+(r.par||72)+')</span>':'<span class="small">타수 없이 방문만 기록</span>')+(r.putts?' · 퍼팅 '+r.putts:'')+'</div>'+
   (r.holes?'<div class="small">'+esc(cnOf(r,0))+' '+s9(r.holes,0)+' · '+esc(cnOf(r,1))+' '+s9(r.holes,9)+'</div>'+cardTbl(r):r.cn?'<div class="small">코스 '+esc(r.cn.filter(Boolean).join(' · '))+'</div>':'')+
   matesHTML(r)+(r.cost?'<div class="small">1인 비용 '+r.cost.toLocaleString('ko-KR')+'원</div>':'')+(r.memo?'<div class="small">'+esc(r.memo)+'</div>':'')+
   ((r.photos&&r.photos.length)?'<div class="rph">'+r.photos.map(function(p){return '<img src="'+esc(p)+'" alt="라운딩 사진">'}).join('')+'</div>':'')+
   ((r.photos||[]).length<3?'<label class="b2 mga">'+ms('add_a_photo')+'사진 추가<input type="file" accept="image/*" multiple data-addph="'+esc(r.id)+'"></label>':'')+
   '<div class="ract"><button class="rdel red" data-redit="'+esc(r.id)+'">수정</button><button class="rdel" data-rdel="'+esc(r.id)+'">삭제</button></div></div>';
}
/* 스코어카드 한 면(9홀): 홀 번호 · 파 · 타수를 세로로 맞춰 보여줌 */
function nineHTML(a){
  var no='',pr='',st='';for(var i=a;i<a+9;i++){
    no+='<i>'+(i+1)+'</i>';
    pr+='<input class="hs hp" type="number" inputmode="numeric" min="3" max="6" value="4" data-p="'+i+'" aria-label="'+(i+1)+'번 홀 파">';
    st+='<input class="hs" type="number" inputmode="numeric" min="1" max="20" data-h="'+i+'" aria-label="'+(i+1)+'번 홀 타수">'}
  return '<div class="nine"><div class="nh"><span>'+(a?'후반':'전반')+'</span><input type="text" class="ncn" data-cn="'+(a/9)+'" maxlength="20" placeholder="코스 이름" aria-label="'+(a?'후반':'전반')+' 코스 이름"><b data-sum="'+(a/9)+'">–</b></div><div class="nr no"><u>홀</u>'+no+'</div><div class="nr pr"><u>파</u>'+pr+'</div><div class="nr st"><u>타수</u>'+st+'</div></div>';
}
function formHTML(){
  var web=/(^|\.)teeup-mate\.vercel\.app$|^localhost$|^127\.0\.0\.1$/.test(location.hostname);
  return '<div class="rf"><div class="scan">'+(web?'<label class="scanbtn">스코어카드 사진 불러오기<input type="file" id="scf" accept="image/*" hidden></label>':'')+
   '<details class="scp"><summary>글 붙여넣기 · 사진에서 읽은 글 보기</summary><textarea id="sct" rows="4" aria-label="스코어 글"></textarea><button type="button" class="lnk" id="scgo">글에서 읽기</button></details>'+
   '<p class="pnote" id="scmsg" aria-live="polite">'+(web?'스마트스코어·골프존 등의 스코어카드 캡처를 읽어 칸을 채워요. 카드 사진은 이 기기 안에서만 읽고, 라운드 사진 3장에는 들어가지 않아요. 처음에는 읽기 도구를 내려받느라 시간이 걸려요.':'스코어 글을 붙여넣으면 칸을 채워요. 사진 불러오기는 웹사이트에서 쓸 수 있어요.')+'</p></div><div class="r2"><label>날짜<input type="date" id="rdate" value="'+TODAY+'" max="'+TODAY+'"></label><label>내 스코어 (선택)<input type="number" id="rtot" inputmode="numeric" min="1" max="300"></label></div>'+
   '<details class="rcard rd2"><summary>홀별 타수<span class="rsm" id="rsum"></span></summary>'+nineHTML(0)+nineHTML(9)+'<p class="pnote">초록은 파보다 적게 친 홀, 주황은 보기 이상이에요.</p>'+
   '<div class="r2"><label>기준 파<input type="number" id="rpar" value="72" min="27" max="80" inputmode="numeric"></label><label>총 퍼팅 수<input type="number" id="rput" inputmode="numeric" min="1" max="150"></label></div></details>'+
   '<details class="rcard rd1"><summary>비용 · 동반자</summary><label>1인 총 비용 (원)<input type="number" id="rcost" inputmode="numeric" min="1" max="3000000" step="1000"></label>'+
   '<div class="sub">동반자와 스코어</div>'+[1,2,3].map(function(i){return '<div class="rmt"><input type="text" class="rmn" maxlength="12" placeholder="동반자 '+i+'" aria-label="동반자 '+i+' 이름"><input type="number" class="rms" inputmode="numeric" min="1" max="300" placeholder="타수" aria-label="동반자 '+i+' 타수"></div>'}).join('')+'</details>'+
   '<details class="rcard rd3"><summary>사진 · 메모</summary><label class="phbtn">사진 고르기 (최대 3장)<input type="file" id="rph" accept="image/*" multiple hidden></label><div id="rphv" class="rph"></div>'+
   '<p class="pnote">사진은 이 기기에만 저장돼요. 기기를 바꾸기 전에 백업해 주세요. <button type="button" class="lnk" data-bk>백업 메뉴로 가기</button></p>'+
   '<label>메모<textarea id="rmemo" maxlength="400" rows="2"></textarea></label></details>'+
   '<label class="rscr"><input type="checkbox" id="rscr"> 스크린골프 기록 (가 본 골프장·평균 타수에서 제외)</label>'+
   '<button class="btn" id="rsave">기록 저장하기</button></div>';
}
function roundsBlock(c){
  var l=S.rounds.filter(function(r){return r.cid===c.id}),b=l.filter(function(r){return r.total&&!r.scr}).sort(function(x,y){return x.total-y.total})[0];
  return '<div class="blk"><h3><span class="n">+</span>내 라운딩 기록</h3>'+
   (l.length?'<p class="small">이 골프장 '+l.length+'회 방문'+(b?' · 베스트 '+b.total+'타':'')+'</p>':'')+
   '<button class="btn" id="rnew">+ 라운딩 기록하기</button><div id="rform" hidden style="margin-top:8px">'+formHTML()+'</div>'+l.map(function(r){return roundHTML(r,false)}).join('')+'</div>';
}
function shrink(f,cb){try{var fr=new FileReader();fr.onload=function(){var im=new Image();im.onload=function(){var k=Math.min(1,720/Math.max(im.width,im.height)),cv=document.createElement('canvas');cv.width=Math.max(1,Math.round(im.width*k));cv.height=Math.max(1,Math.round(im.height*k));cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);cb(cv.toDataURL('image/jpeg',0.65))};im.onerror=function(){cb(null)};im.src=fr.result};fr.onerror=function(){cb(null)};fr.readAsDataURL(f)}catch(e){cb(null)}}
function bindRounds(root,cid,after,ed){
  if(typeof cid!=='function')root.setCourse=null;
  var nb=$('#rnew',root);if(!$('#rsave',root))return;PH=[];
  if(nb)nb.addEventListener('click',function(){var f=$('#rform',root);f.hidden=!f.hidden});
  function card(){
    var hs=$$('.hs[data-h]',root),hp=$$('.hp',root),sum=[0,0],cnt=[0,0],over=0;
    hs.forEach(function(x,i){var v=+x.value,p=+hp[i].value||4,d=v-p;x.classList.remove('bd','bg','db');
      if(v>0){sum[i<9?0:1]+=v;cnt[i<9?0:1]++;over+=d;if(d<0)x.classList.add('bd');else if(d===1)x.classList.add('bg');else if(d>1)x.classList.add('db')}});
    [0,1].forEach(function(k){var b=$('[data-sum="'+k+'"]',root);if(b)b.textContent=cnt[k]?sum[k]+'타':'–'});
    var m=$('#rsum',root);if(m)m.textContent=cnt[0]+cnt[1]?(sum[0]+sum[1])+'타 ('+(over>0?'+':'')+(over||'±0')+') · '+(cnt[0]+cnt[1])+'홀':'';
  }
  $$('.hp',root).forEach(function(i){i.addEventListener('input',card)});
  $$('.hs[data-h]',root).forEach(function(i){i.addEventListener('input',card)});
  $$('.hs[data-h]',root).forEach(function(i){i.addEventListener('input',function(){var s=0,n=0;$$('.hs[data-h]',root).forEach(function(x){var v=+x.value;if(v>0){s+=v;n++}});if(n)$('#rtot',root).value=s})});
  $$('.hp',root).forEach(function(i){i.addEventListener('input',function(){var s=0;$$('.hp',root).forEach(function(x){s+=(+x.value>=3&&+x.value<=6)?+x.value:4});$('#rpar',root).value=s})});
  /* 고른 사진: 이어서 더 고를 수 있고 한 장씩 뺄 수 있음 */
  var pf=$('#rph',root),pv=$('#rphv',root),newPh=false;
  function thumbs(){pv.innerHTML=PH.map(function(u,i){return '<span class="pht"><img src="'+esc(u)+'" alt="고른 사진 '+(i+1)+'"><button type="button" data-phx="'+i+'" aria-label="사진 '+(i+1)+' 빼기">×</button></span>'}).join('');pf.disabled=PH.length>=3;pf.parentNode.classList.toggle('full',PH.length>=3);if(PH.length)$('.rf .rd3',root).open=true}
  pv.addEventListener('click',function(e){var b=e.target.closest('[data-phx]');if(!b)return;e.stopPropagation();PH.splice(+b.getAttribute('data-phx'),1);thumbs()});
  pf.addEventListener('change',function(){var fs=Array.prototype.slice.call(pf.files,0,3-PH.length),left=fs.length,add=[];if(!left)return;
    fs.forEach(function(f,i){shrink(f,function(u){add[i]=u;if(--left)return;add=add.filter(Boolean);if(add.length)newPh=true;else toast('사진을 읽지 못했어요');PH=PH.concat(add).slice(0,3);pf.value='';thumbs()})})});
  if(ed){
    var set=function(q,v){$(q,root).value=v||''},ms0=(ed.mates||[]).length?ed.mates:String(ed.partners||'').split(',').map(function(n){return {n:n.trim(),s:0}}).filter(function(m){return m.n});
    $('#rscr',root).checked=!!ed.scr;set('#rdate',ed.date);set('#rtot',ed.total);set('#rcost',ed.cost);set('#rpar',ed.par||72);set('#rput',ed.putts);set('#rmemo',ed.memo);
    $$('.rmt',root).forEach(function(x,i){var m=ms0[i];if(m){$('.rmn',x).value=m.n;$('.rms',x).value=m.s||''}});
    if(ed.holes)$$('.hs[data-h]',root).forEach(function(x,i){x.value=ed.holes[i]||''});
    if(ed.pars)$$('.hp',root).forEach(function(x,i){x.value=ed.pars[i]||4});
    if(ed.cost||ms0.length)$('.rf .rd1',root).open=true;
    $$('.ncn',root).forEach(function(x,i){x.value=(ed.cn||[])[i]||''});
    if(ed.holes||ed.putts||ed.cn)$('.rf .rd2',root).open=true;
    if(ed.memo)$('.rf .rd3',root).open=true;
    card();
    PH=(ed.photos||[]).slice();thumbs();$('#rsave',root).textContent='수정한 내용 저장하기';
  }
  /* 스코어카드 불러오기: 읽은 값으로 칸만 채우고 저장은 직접 */
  var msg=$('#scmsg',root);
  function fill(text){
    var r=TMScan.parse(text,ALL,TODAY),got=[],pick=$('#scpick',root);if(pick)pick.remove();
    var old=$('#screl',root);if(old)old.remove();
    $$('.ncn',root).forEach(function(x,i){x.value=(r.cn||[])[i]||''});if((r.cn||[]).some(Boolean))got.push('코스 이름');
    $('#rscr',root).checked=!!r.screen;if(r.screen)got.push('스크린골프 표시');
    if(r.date){$('#rdate',root).value=r.date;got.push('날짜')}
    if(r.cid&&root.setCourse){root.setCourse(r.cid);got.push('골프장')}
    if(r.pars.length){$$('.hp',root).forEach(function(x,i){x.value=r.pars[i]||4});if(r.pars.length===18){$('#rpar',root).value=r.parPlayed||r.pars.reduce(function(a,b){return a+b},0);got.push('홀별 파')}}
    function scores(me){
      var mine=r.players[me],holes=mine?mine.holes:[],others=r.players.length?r.players.filter(function(x,i){return i!==me}):r.mates;
      $$('.hs[data-h]',root).forEach(function(x,i){x.value=holes[i]||''});
      var tot=holes.length===18?mine.total:(r.total||(mine?mine.total:0));if(tot)$('#rtot',root).value=tot;
      $$('.rmt',root).forEach(function(x,i){var m=others[i];if(!m&&!others.length)return;$('.rmn',x).value=m?m.n||'동반자 '+(i+1):'';$('.rms',x).value=m&&m.total&&(m.holes.length!==9)?m.total:''});
      card();return {tot:tot,n:holes.length,mates:others.length}}
    var x=scores(0);
    if(x.n)got.push((x.n-(r.skip||0))+'홀 타수');if(x.tot)got.push('스코어 '+x.tot+'타');
    if(x.mates)got.push('동반자 '+Math.min(x.mates,3)+'명');
    if(r.putts){$('#rput',root).value=r.putts;got.push('퍼팅 '+r.putts)}
    if(r.cost){$('#rcost',root).value=r.cost;got.push('총 비용')}
    if(x.mates||r.cost)$('.rf .rd1',root).open=true;
    if(x.n||r.putts)$('.rf .rd2',root).open=true;
    if(r.rel){$$('.hs[data-h]',root).forEach(function(i){i.value=''});card();got.push('파 대비 18홀')}
    msg.textContent=(got.length?'채운 항목: '+got.join(', ')+'. 저장하기 전에 꼭 맞는지 확인해 주세요.':'읽을 수 있는 내용을 찾지 못했어요. 직접 입력해 주세요.')+(got.length&&!r.cid&&r.cands&&r.cands.length?' 이름이 비슷한 골프장이 여럿이라 아래에서 골라 주세요.':'')+(got.length&&(!r.date||!r.cid&&!(r.cands&&r.cands.length))?' '+[r.date?'':'날짜',r.cid||r.cands&&r.cands.length?'':'골프장'].filter(Boolean).join('·')+(r.cid?'는':'은')+' 읽지 못했으니 직접 확인해 주세요.':'')+(r.needPar?' 파 줄을 읽지 못해 홀별 타수는 비워 뒀어요.':'')+(r.check&&r.check.length?' 합계와 맞지 않거나 못 읽은 부분이 있어요: '+r.check.join(', ')+'.':'');
    if(r.skip)msg.textContent+=' 카드에 치지 않은 것으로 나온 홀 '+r.skip+'개는 비워 뒀어요.';
    /* 이름이 같은 골프장이 여럿이면 고르게 함 */
    var oc=$('#sccand',root);if(oc)oc.remove();
    if(!r.cid&&r.cands&&r.cands.length&&root.setCourse){var cb=document.createElement('div');cb.id='sccand';cb.className='scpick';cb.innerHTML='<span>골프장 고르기</span>'+r.cands.map(function(c){return '<button type="button" data-cc="'+esc(c.id)+'">'+esc(c.name)+' <small>'+esc([BY[c.id].city,BY[c.id].type,BY[c.id].holes?BY[c.id].holes+'홀':''].filter(Boolean).join(' · '))+'</small></button>'}).join('');
      cb.addEventListener('click',function(e){var b=e.target.closest('[data-cc]');if(!b)return;root.setCourse(b.getAttribute('data-cc'));$$('button',cb).forEach(function(y){y.className=''});b.className='on'});msg.after(cb)}
    if(r.rel)relPanel(r);
    var url=/https:\/\/[^\s<>"']+/.exec(text);
    if(url&&!r.holes.length&&!r.total){msg.innerHTML='공유한 글에 링크만 있고 점수가 없어요. <a href="'+esc(url[0])+'" target="_blank" rel="noopener">링크 열기</a> → 스코어카드 화면을 캡처 → 위의 \'스코어카드 사진 불러오기\'를 눌러 주세요.'}
    /* 여러 명이면 내 기록을 고를 수 있게 */
    if(r.players.length>1){var box=document.createElement('div');box.id='scpick';box.className='scpick';box.innerHTML='<span>내 기록 고르기</span>';
      r.players.forEach(function(p,i){var b=document.createElement('button');b.type='button';b.textContent=(p.n||(i+1)+'번째 줄')+' '+p.total+'타';b.className=i?'':'on';
        b.addEventListener('click',function(){scores(i);$$('button',box).forEach(function(y){y.className=''});b.className='on'});box.appendChild(b)});
      msg.after(box)}
  }
  /* 파 대비 숫자만 있는 카드(홀별 파가 없음): 파 3·5 홀을 눌러 주면 타수로 바꿈 */
  function relPanel(r){
    var par=r.rel.map(function(v,i){return (r.marks&&r.marks[i])||4}),box=document.createElement('div');box.id='screl';box.className='screl';
    var sign=function(v){return v>0?'+'+v:String(v)};
    box.innerHTML='<p><b>홀별 파를 확실히 읽지 못했어요.</b> 파 3·파 5인 홀을 눌러 바꾼 뒤 \'타수 적용\'을 눌러 주세요. 전반 '+r.halfTotal[0]+'타, 후반 '+r.halfTotal[1]+'타예요.</p>'+
      [0,9].map(function(a){return '<small>'+(a?'후반':'전반')+' (파 합계 '+r.parSum[a/9]+')</small><div class="rg">'+r.rel.slice(a,a+9).map(function(v,i){return '<button type="button" data-rh="'+(a+i)+'"'+(par[a+i]===4?'':' class="on"')+'><i>'+(a+i+1)+'</i><b>'+sign(v)+'</b><u>파'+par[a+i]+'</u></button>'}).join('')+'</div>'}).join('')+
      '<button type="button" class="ap">타수 적용</button><p class="wn" aria-live="polite"></p>';
    msg.after(box);
    box.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
      if(b.hasAttribute('data-rh')){var i=+b.getAttribute('data-rh');par[i]=par[i]===4?5:par[i]===5?3:4;b.querySelector('u').textContent='파'+par[i];b.className=par[i]===4?'':'on';return}
      var bad=[0,9].filter(function(a){return par.slice(a,a+9).reduce(function(x,y){return x+y},0)!==r.parSum[a/9]});
      var w=box.querySelector('.wn');
      /* 전부 파4로 두고 누른 경우는 한 번 더 확인 */
      if(!bad.length&&par.every(function(x){return x===4})&&!box.dataset.ok){box.dataset.ok='1';w.textContent='파 3·5 홀을 아직 바꾸지 않았어요. 정말 모두 파4라면 한 번 더 눌러 주세요.';return}
      if(bad.length){w.textContent=(bad.length>1?'전반·후반':bad[0]?'후반':'전반')+'의 파 합계가 카드와 달라요. 파 3·5 홀을 다시 확인해 주세요.';return}
      $$('.hs[data-h]',root).forEach(function(x,i){x.value=par[i]+r.rel[i]});
      $$('.hp',root).forEach(function(x,i){x.value=par[i]});$('#rpar',root).value=r.parSum[0]+r.parSum[1];$('.rf .rd2',root).open=true;card();
      w.textContent='홀별 타수를 채웠어요.';});
  }
  function scanFile(f){
    msg.textContent='읽는 중이에요…';
    TMScan.read(f,function(p){msg.textContent='읽는 중이에요… '+p+'%'}).then(function(t){if(!msg.isConnected)return;$('#sct',root).value=t;fill(t)},function(){msg.textContent='사진을 읽지 못했어요. 인터넷 연결을 확인하거나 직접 입력해 주세요.'});
  }
  var sf=$('#scf',root);if(sf)sf.addEventListener('change',function(){var f=sf.files[0];sf.value='';if(f)scanFile(f)});
  $('#scgo',root).addEventListener('click',function(){fill($('#sct',root).value)});
  root.scanFile=scanFile;root.scanText=function(t){$('#sct',root).value=t;fill(t)};
  $('#rsave',root).addEventListener('click',function(){
    var d=$('#rdate',root).value;if(!/^\d{4}-\d\d-\d\d$/.test(d)){toast('날짜를 입력하세요');return}
    if(d>TODAY){toast('오늘 이후 날짜는 기록할 수 없어요');return}
    var rcid=typeof cid==='function'?cid():cid;if(!BY[rcid]){toast('골프장을 목록에서 골라 주세요');return}
    var mates=$$('.rmt',root).map(function(x){return {n:$('.rmn',x).value,s:$('.rms',x).value}});
    var holes=$$('.hs[data-h]',root).map(function(x){return nn(x.value,1,20)}),pars=$$('.hp',root).map(function(x){return nn(x.value,3,6)||4});
    var r=cleanRound({id:ed?ed.id:'r'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),pt:ed?(newPh?Date.now():ed.pt||((ed.photos||[]).length?photoAt(ed):0)):0,u:ed?Date.now():0,cid:rcid,date:d,par:$('#rpar',root).value,total:$('#rtot',root).value,holes:holes,pars:pars,putts:$('#rput',root).value,partners:mates.map(function(m){return m.n.trim()}).filter(Boolean).join(', '),mates:mates,cost:$('#rcost',root).value,scr:$('#rscr',root).checked,cn:$$('.ncn',root).map(function(x){return x.value}),memo:$('#rmemo',root).value,photos:PH.slice()},true);
    if(!r){toast('기록을 만들지 못했어요');return}
    if(ed){
      var at=S.rounds.map(function(x){return x.id}).indexOf(ed.id);if(at<0){toast('이미 삭제한 기록이에요');return}
      var was=S.rounds.slice();S.rounds[at]=r;S.rounds.sort(function(a,b){return (b.date||'').localeCompare(a.date||'')});
      if(!save()){S.rounds=was;save();toast('저장 공간이 부족해 수정하지 못했어요. 사진을 줄여 주세요');return}
      toast('기록을 수정했어요');PH=[];after();return}
    S.rounds.unshift(r);S.rounds.sort(function(a,b){return (b.date||'').localeCompare(a.date||'')});
    if(save())toast('라운딩 기록을 저장했어요');
    else{r.photos=[];if(save())toast('저장 공간이 부족해 사진 없이 저장했어요');else toast('저장 공간이 부족해요. 마이페이지에서 백업 파일을 받아 두세요')}
    PH=[];after();
  });
}
function exportData(){return JSON.stringify({app:'golfmap',v:1,exported:TODAY,rounds:S.rounds,fav:S.fav,rate:S.rate,memo:S.memo,del:S.del})}
function statHTML(rs){
  var res={e:0,b:0,p:0,g:0,d:0,n:0},put=[],byC={};
  rs.forEach(function(r){
    if(r.holes&&r.pars)r.holes.forEach(function(v,i){if(!v)return;var d=v-(r.pars[i]||4);res.n++;if(d<=-2)res.e++;else if(d===-1)res.b++;else if(d===0)res.p++;else if(d===1)res.g++;else res.d++});
    if(r.putts)put.push(r.putts);
    if(r.total){var o=byC[r.cid]||(byC[r.cid]={n:0,best:999});o.n++;if(r.total<o.best)o.best=r.total}
  });
  var tl=rs.filter(function(r){return r.total}).slice(0,10).reverse(),h='';
  if(tl.length>=2){
    var mn=Math.min.apply(null,tl.map(function(r){return r.total}))-2,mx=Math.max.apply(null,tl.map(function(r){return r.total}))+2,W2=300,H2=100,pts=tl.map(function(r,i){return [10+i*(W2-20)/(tl.length-1),H2-10-(r.total-mn)/(mx-mn)*(H2-20),r.total]});
    h+='<h3 style="margin-top:14px;font-size:14px">최근 '+tl.length+'회 타수 추이</h3><svg viewBox="0 0 '+W2+' '+(H2+14)+'" style="width:100%;max-width:420px" role="img" aria-label="최근 타수 추이"><polyline fill="none" stroke="#15803d" stroke-width="2" points="'+pts.map(function(q){return q[0]+','+q[1]}).join(' ')+'"/>'+pts.map(function(q){return '<circle cx="'+q[0]+'" cy="'+q[1]+'" r="3.5" fill="#15803d"/><text x="'+q[0]+'" y="'+(q[1]-7)+'" font-size="9" text-anchor="middle" fill="#181d17">'+q[2]+'</text>'}).join('')+'<text x="10" y="'+(H2+11)+'" font-size="9" fill="#6b7d70">'+esc(tl[0].date)+'</text><text x="'+(W2-10)+'" y="'+(H2+11)+'" font-size="9" text-anchor="end" fill="#6b7d70">'+esc(tl[tl.length-1].date)+'</text></svg>';
  }
  if(res.n){var pc=function(x){return Math.round(x/res.n*100)+'%'};
    h+='<h3 style="margin-top:14px;font-size:14px">홀별 결과 ('+res.n+'홀 · 파를 입력한 라운딩만)</h3><div class="stg"><div><b>'+pc(res.e+res.b)+'</b><small>버디 이상 '+(res.e+res.b)+'</small></div><div><b>'+pc(res.p)+'</b><small>파 '+res.p+'</small></div><div><b>'+pc(res.g)+'</b><small>보기 '+res.g+'</small></div><div><b>'+pc(res.d)+'</b><small>더블 이상 '+res.d+'</small></div></div>'}
  if(put.length)h+='<p class="small">평균 퍼팅 <b>'+(Math.round(put.reduce(function(a,b){return a+b},0)/put.length*10)/10)+'</b>개 (퍼팅을 입력한 '+put.length+'회 기준)</p>';
  var cs=Object.keys(byC).sort(function(a,b){return byC[b].n-byC[a].n}).slice(0,5);
  if(cs.length)h+='<h3 style="margin-top:14px;font-size:14px">골프장별 기록</h3>'+cs.map(function(k){return '<div class="near"><a href="javascript:void(0)" data-id="'+esc(k)+'"><span>'+esc(BY[k].name)+'</span><small>'+byC[k].n+'회 · 베스트 '+byC[k].best+'타</small></a></div>'}).join('');
  return h;
}
function myGolfHTML(){
  var rs=S.rounds.filter(function(r){return BY[r.cid]}),v=visN(),nv=Object.keys(v).length,sc=rs.filter(function(r){return r.total&&!r.scr}),
    avg=sc.length?Math.round(sc.reduce(function(a,r){return a+r.total},0)/sc.length*10)/10:0,best=sc.length?Math.min.apply(null,sc.map(function(r){return r.total})):0,reg={};
  ALL.forEach(function(c){var g=reg[c.region]||(reg[c.region]={t:0,v:0});g.t++;if(v[c.id])g.v++});
  var rl=Object.keys(reg).filter(function(k){return reg[k].v}).sort(function(a,b){return reg[b].v-reg[a].v});
  return '<div class="card"><h3>나의 골프 기록</h3><div class="stg"><div><b>'+nv+'</b><small>가 본 골프장</small></div><div><b>'+rs.length+'</b><small>라운딩</small></div><div><b>'+(avg||'–')+'</b><small>평균 타수</small></div><div><b>'+(best||'–')+'</b><small>베스트</small></div></div>'+
   statHTML(rs.filter(function(r){return !r.scr}))+'<button class="btn" id="memmap" style="margin-top:12px">나의 골프 지도 보기</button>'+
   (rl.length?'<div class="quick" style="margin-top:10px">'+rl.map(function(k){return '<span class="chip">'+esc(k)+' '+reg[k].v+'/'+reg[k].t+'</span>'}).join('')+'</div>':'')+
   '<div class="msearch" style="margin-top:10px"><input id="rsq" type="search" placeholder="기록할 골프장 이름 검색" autocomplete="off"></div><div class="list" id="rsr"></div></div>'+
   '<div class="card" id="bkcard"><h3>백업 · 복원</h3>'+
   '<button class="btn" id="bkx">백업 파일 저장</button> <button class="btn" id="bkc">백업 복사</button><label class="small" style="display:block;margin-top:10px">복원할 백업 파일 선택<input type="file" id="bki" accept=".json,application/json"></label></div>';
}
function bindMy(){
  var mm=$('#memmap');if(mm)mm.addEventListener('click',function(){location.hash='#mymap'});
  var q=$('#rsq');if(q)q.addEventListener('input',function(){var t=q.value.replace(/\s+/g,'').toLowerCase(),o=$('#rsr');if(t.length<2){o.innerHTML='';return}
    o.innerHTML=ALL.filter(function(c){return c.name.replace(/\s+/g,'').toLowerCase().indexOf(t)>=0}).slice(0,8).map(card).join('')||'<div class="hint">일치하는 골프장이 없어요.</div>'});
  var bx=$('#bkx');if(bx)bx.addEventListener('click',function(){try{var b=new Blob([exportData()],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='golfmap-backup-'+TODAY+'.json';document.body.appendChild(a);a.click();a.remove();toast('백업 파일을 저장했어요')}catch(e){toast('파일 저장이 막혀 있어요. 백업 복사를 이용하세요')}});
  var bc=$('#bkc');if(bc)bc.addEventListener('click',function(){try{navigator.clipboard.writeText(exportData()).then(function(){toast('백업을 복사했어요. 메모 앱 등에 붙여 넣어 보관하세요')},function(){toast('복사하지 못했어요')})}catch(e){toast('복사하지 못했어요')}});
  var bi=$('#bki');if(bi)bi.addEventListener('change',function(){var f=bi.files&&bi.files[0];if(!f)return;var fr=new FileReader();fr.onload=function(){var d;try{d=JSON.parse(fr.result)}catch(e){toast('백업 파일을 읽지 못했어요');return}
    if(!d||d.app!=='golfmap'){toast('TeeupMate 백업 파일이 아니에요');return}var n=mergeIn(d,true);save();toast(n?n+'건을 복원했어요':'새로 추가할 기록이 없어요');render()};fr.readAsText(f)});
}

/* ---------- 회원 로그인 (Supabase · 새 사이트 전용) ---------- */
var SB_URL='https://sgbggfzhnwvypfuacijr.supabase.co',SB_KEY='sb_publishable_mHrE9dGkJA49aBuaxs90Tw_zdLsZ_Kz';
var AU={sb:null,user:null,prof:null,ext:null,on:/(^|\.)teeup-mate\.vercel\.app$|^localhost$|^127\.0\.0\.1$/.test(location.hostname)};
var AU_REG=['서울','경기','인천','강원','충북','충남','대전','세종','전북','전남','광주','경북','경남','대구','울산','부산','제주'];
(function(){if(!AU.on)return;
  var st=document.createElement('style');st.textContent='.aubtns{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 4px}.aub{border:1px solid var(--line);background:#fff;border-radius:12px;padding:11px 16px;font-weight:700;font-size:14px;cursor:pointer;color:#181d17}.aub.k{background:#fee500;border-color:#fee500;color:#191600}.aub.s{background:var(--green);border-color:var(--green);color:#fff}.aub[disabled]{opacity:.45;cursor:not-allowed}.auform{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-top:10px}.auform label{display:flex;flex-direction:column;gap:4px;font-size:12px;color:var(--muted);font-weight:600}.auform input,.auform select{border:1px solid var(--line);border-radius:10px;padding:9px 10px;font-size:15px;color:#181d17;background:#fff}';document.head.appendChild(st);
  fetch(SB_URL+'/auth/v1/settings',{headers:{apikey:SB_KEY}}).then(function(r){return r.json()}).then(function(j){AU.ext=(j&&j.external)||{};if(current()==='my')render()}).catch(function(){AU.ext={}});
  var sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';
  sc.onload=function(){try{AU.sb=window.supabase.createClient(SB_URL,SB_KEY,{auth:{flowType:'pkce',detectSessionInUrl:true,persistSession:true,autoRefreshToken:true}});
    AU.sb.auth.onAuthStateChange(function(ev,ses){var u=(ses&&ses.user)||null,was=AU.user&&AU.user.id;AU.user=u;
      setTimeout(function(){
        if(/[?&](code|login)=/.test(location.search)){try{history.replaceState(null,'',location.pathname+'#my')}catch(e){}}
        if(u&&was!==u.id)auLoad();if(!u)AU.prof=null;
        if(current()==='my')render()},0)})}catch(e){}};
  document.head.appendChild(sc)})();
function auLoad(){var sb=AU.sb,id=AU.user.id;
  sb.from('user_data').select('data').eq('user_id',id).maybeSingle().then(function(r){if(r.error)return;
    var n=r.data?mergeIn(r.data.data,false):0;
    if(n){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}toast('계정에 저장된 기록 '+n+'건을 불러왔어요')}
    auPush();if(/^(my|map|home|log|mymap)$/.test(current()))render()});
  sb.from('profiles').select('nickname,handicap,home_region').eq('id',id).maybeSingle().then(function(r){if(r.error)return;AU.prof=r.data||{};if(current()==='my')render()})}
function auPush(){if(!AU||!AU.sb||!AU.user)return;try{AU.sb.from('user_data').upsert({user_id:AU.user.id,data:slim(),updated_at:new Date().toISOString()}).then(function(r){if(r&&r.error)console.warn('sync',r.error.message)})}catch(e){}}
function auProvName(u){var p=(u.app_metadata&&u.app_metadata.provider)||'';return p==='google'?'Google':p==='kakao'?'카카오':p==='naver'?'네이버':'간편'}
function auHTML(){if(!AU.on)return webBox('구글·카카오 로그인과 기기 간 기록 동기화는 웹사이트에서 쓸 수 있어요.','#my');
  if(!AU.user){var ex=AU.ext||{},g=!!ex.google,k=!!ex.kakao,wait=!AU.sb||!AU.ext;
    return '<div class="card" id="auc"><h3>로그인</h3>'+
      '<div class="aubtns"><button class="aub g" data-au="google"'+(g?'':' disabled')+'>Google로 계속하기</button><button class="aub k" data-au="kakao"'+(k?'':' disabled')+'>카카오로 계속하기</button></div>'+
      (wait?'<p class="small">로그인 기능을 불러오는 중이에요.</p>':(!g||!k?'<p class="small">'+(!g&&!k?'간편로그인은 곧 열려요.':(!g?'Google':'카카오')+' 로그인은 곧 열려요.')+'</p>':''))+
      '<p class="small">계속하면 <a href="javascript:void(0)" data-legal="terms">이용 안내</a>와 <a href="javascript:void(0)" data-legal="privacy">개인정보 처리방침</a>을 확인한 것으로 봐요.</p></div>'}
  var p=AU.prof||{},m=AU.user.user_metadata||{},nm=p.nickname||m.name||m.full_name||m.nickname||'골퍼';
  return '<div class="card" id="auc"><h3>'+esc(nm)+'님</h3><p class="small">'+auProvName(AU.user)+' 계정으로 로그인 중</p>'+
    '<div class="auform"><label>닉네임<input id="aun" maxlength="20" value="'+esc(p.nickname||'')+'" placeholder="'+esc(nm)+'"></label>'+
    '<label>핸디캡<input id="auh" type="number" inputmode="decimal" step="0.1" min="-10" max="54" value="'+(p.handicap==null?'':esc(String(p.handicap)))+'" placeholder="예: 18"></label>'+
    '<label>주로 치는 지역<select id="aur"><option value="">선택 안 함</option>'+AU_REG.map(function(r){return '<option'+(p.home_region===r?' selected':'')+'>'+r+'</option>'}).join('')+'</select></label></div>'+
    '<div class="aubtns"><button class="aub s" id="aus">프로필 저장</button><button class="aub" id="auo">로그아웃</button></div><p class="small" style="margin-top:10px"><a href="javascript:void(0)" id="aud" style="color:var(--muted)">회원 탈퇴</a></p></div>'}
function bindAu(){var c=$('#auc');if(!c||!AU.sb)return;
  c.querySelectorAll('[data-au]').forEach(function(b){b.addEventListener('click',function(){if(b.disabled)return;
    AU.sb.auth.signInWithOAuth({provider:b.getAttribute('data-au'),options:{redirectTo:location.origin+'/?login=1'}}).then(function(r){if(r&&r.error)toast('로그인을 시작하지 못했어요. 잠시 뒤 다시 시도해 주세요')})})});
  var sv=$('#aus');if(sv)sv.addEventListener('click',function(){var n=$('#aun').value.trim().slice(0,20),h=$('#auh').value.trim(),hv=h===''?null:Math.round(parseFloat(h)*10)/10;
    if(hv!=null&&(isNaN(hv)||hv<-10||hv>54)){toast('핸디캡은 -10에서 54 사이로 적어 주세요');return}
    var row={id:AU.user.id,nickname:n||null,handicap:hv,home_region:$('#aur').value||null,updated_at:new Date().toISOString()};
    AU.sb.from('profiles').upsert(row).then(function(r){if(r.error){toast('저장하지 못했어요');return}AU.prof=row;toast('프로필을 저장했어요');render()})});
  var dl=$('#aud');if(dl)dl.addEventListener('click',function(){if(!confirm('탈퇴하면 계정과 계정에 저장된 기록이 모두 지워지고 되돌릴 수 없어요. 이 기기에 저장된 기록은 남아요. 탈퇴할까요?'))return;
    AU.sb.rpc('delete_my_account').then(function(r){if(r.error){toast('탈퇴하지 못했어요. 잠시 뒤 다시 시도해 주세요');return}AU.sb.auth.signOut().finally(function(){AU.user=null;AU.prof=null;toast('탈퇴했어요');render()})})});
  var lo=$('#auo');if(lo)lo.addEventListener('click',function(){AU.sb.auth.signOut().then(function(){toast('로그아웃했어요. 이 기기에 저장된 기록은 그대로 남아요');render()})})}

/* ---------- 마이페이지 ---------- */
function viewMy(){
  var favs=Object.keys(S.fav).filter(function(k){return S.fav[k]&&BY[k]}).map(function(k){return BY[k]});
  var rated=Object.keys(S.rate).filter(function(k){return BY[k]});
  var memos=Object.keys(S.memo).filter(function(k){return BY[k]&&S.memo[k].length});
  var rec=(S.recent||[]).filter(function(k){return BY[k]});
  main.innerHTML='<section class="page"><h1>마이페이지</h1>'+myTabs('my')+auHTML()+dpCard()+planCard()+bkMyHTML()+myGolfHTML()+
  (favs.length?'<div class="card"><h3>즐겨찾기 ('+favs.length+')</h3><div class="list">'+favs.map(card).join('')+'</div></div>':'')+
  (rated.length||memos.length?'<div class="card"><h3>내 평점·메모 ('+Math.max(rated.length,memos.length)+')</h3><div class="list">'+Array.from(new Set(rated.concat(memos))).map(function(k){var c=BY[k];return card(c).replace('</small>','</small><small style="color:#b8860b">'+(S.rate[k]?'내 평점 '+'★'.repeat(S.rate[k]):'')+(S.memo[k]&&S.memo[k].length?' · 메모 '+S.memo[k].length+'건':'')+'</small>')}).join('')+'</div></div>':'')+
  (rec.length?'<div class="card"><h3>최근 본 골프장</h3><div class="list">'+rec.slice(0,8).map(function(k){return card(BY[k])}).join('')+'</div></div>':'')+
  '</section>';
  bindMy();bindBk(main);bindAu();
  if(S.plan&&S.plan.cid)planFill(S.plan);planRender();dpRender();
  if(S.bkJump){delete S.bkJump;var be=$('#bkcard');if(be)setTimeout(function(){be.scrollIntoView({behavior:'smooth',block:'center'})},60)}
  if(S.planJump){delete S.planJump;var pe=$('#planner');if(pe)setTimeout(function(){pe.scrollIntoView({behavior:'smooth',block:'start'})},60)}
}

/* ---------- 상세 시트 ---------- */
/* 요금 메모에서 캐디피·카트비 금액만 뽑기 (비교용으로 정리된 값이 있으면 그것을 먼저 씀) */
var FEEX=/참고|표기|확인|문의/;
/* 메모 문장이 특이해 자동으로 뽑으면 틀리는 곳은 원문을 보고 직접 적음 */
var FEEFIX={c2:{cart:'리무진 250,000원'},c347:{cart:'리무진 65,000원'},c471:{cad:'80,000원(9홀)',cart:'50,000원(9홀)'},c459:{cart:'50,000원(9홀)'},c461:{cad:'80,000원(9홀)',cart:'50,000원(9홀)'},c511:{cart:''},c324:{cart:'1인 9,000원(9홀)'},c373:{cart:'그린피에 포함'},c506:{cad:'',cart:''},c421:{cad:'경력 150,000원 · 드라이빙 90,000원'},c350:{cad:'일반 160,000원'},c351:{cart:'18홀 100,000원 · 9홀 50,000원'},c418:{cart:'1인 20,000원(4인 기준)'},c231:{cart:'팀당 100,000원'},c420:{cart:'팀당 90,000원(18홀)'},c147:{cad:'',cart:''},c8:{cart:'18홀 10만원 · 9홀 5만원'},c28:{cad:'팀당 75,000원',cart:'팀당 32,000원'},c51:{cad:'팀당 75,000원(9홀)',cart:'1인 8,000원(9홀)'}};
function feePick(note,key){
  var amt='(?:\\d{1,3}(?:,\\d{3})+|\\d+(?:\\.\\d+)?\\s*만|\\d+(?=\\s+9홀))\\s*원?',g='[^\\d.\\/캐카]',m=new RegExp('(?:'+key+')'+g+'{0,8}(?:\\([^)캐카]{0,14}\\))?'+g+'{0,10}(?:\\d+(?:[~·,]\\d+)*\\s*(?:홀|인승?|백|팀|대|bag|부|H|Bag|캐디)'+g+'{0,10}){0,3}('+amt+')','i').exec(String(note||''));
  if(!m)return '';var v=m[1].replace(/\s/g,'');return /원$/.test(v)?v:v+'원';
}
function extraFees(c,ps){
  var d=CMP[c.id]||{},o={cad:d.caddie||'',cart:d.cart||''};
  if(FEEX.test(o.cad))o.cad='';if(FEEX.test(o.cart))o.cart='';
  ps.forEach(function(p){
    if(!o.cad)o.cad=feePick(p.note,'캐디[피비]|캐디 봉사료|(?:하우스|1)\\s?캐디');
    if(!o.cart)o.cart=feePick(p.note,'카트')||(/카트비가? 포함(?:된)? 요금/.test(p.note||'')?'그린피에 포함':'')});
  o.cad=o.cad.replace(/^캐디피?\s+/,'');o.cart=o.cart.replace(/^카트[비료]?\s+/,'');
  return Object.assign(o,FEEFIX[c.id]||{});
}
function feeTable(p){
  var now=(!p.from||p.from<=TODAY)&&(!p.to||p.to>=TODAY),src=/^https?:/.test(p.source||'');
  var tag='tag '+(p.official===false?'ref':'off'),tt=p.official===false?'참고 · 외부 정보':'공식 홈페이지',unit=/단위\s*:?\s*(만|천)\s*원/.exec(p.note||'');
  var per=String(p.period||'').replace(/\s*\([^()]*기간 표시 없음\)/,'').replace(/(^|\s*·\s*)기간 표시 없음/,'').replace(/^\s*[·(]\s*|\s*\)$/g,function(x){return /\)/.test(x)?x:''}).trim();
  if(!/[(]/.test(per))per=per.replace(/\)$/,'');
  return '<div style="margin-bottom:14px">'+(src?'<a class="'+tag+'" href="'+esc(p.source)+'" target="_blank" rel="noopener">'+tt+' ›</a>':'<span class="'+tag+'">'+tt+'</span>')+' '+
   '<span class="tag '+(now?'off':'ext')+'">'+(now?'적용 중':'적용 예정')+'</span>'+(p.recheck?' <span class="tag ref">재확인 예정</span>':'')+
   (per||unit?'<div class="period">'+esc(per)+(unit?(per?' · ':'')+'단위 '+unit[1]+'원':'')+'</div>':'')+
   '<div class="tscroll"><table class="fee"><thead><tr>'+p.head.map(function(x){return '<th>'+esc(x)+'</th>'}).join('')+'</tr></thead><tbody>'+
   p.rows.map(function(r){return '<tr>'+r.map(function(x,i){return i?'<td>'+esc(x)+'</td>':'<th>'+esc(x)+'</th>'}).join('')+'</tr>'}).join('')+'</tbody></table></div></div>';
}
function feeBlock(c){
  var r=R[c.id]||{},ap=activePrices(c),h='',x=extraFees(c,ap.live);
  ap.live.forEach(function(p){if(RECHECK[c.id])p.recheck=true;h+=feeTable(p)});
  if(r.realtime)h+='<div><span class="tag ref">실시간 요금제</span></div>'+
     (r.realtime.link?'<a class="cta ghost" href="'+esc(r.realtime.link)+'" rel="noopener">실시간 요금 바로가기 <span>→</span></a>':'');
  if(x.cad||x.cart)h+='<div class="tscroll"><table class="fee fee2"><thead><tr><th>캐디피</th><th>카트비</th></tr></thead><tbody><tr><td>'+esc(x.cad||'-')+'</td><td>'+esc(x.cart||'-')+'</td></tr></tbody></table></div>';
  if(!ap.live.length&&!r.realtime)h+='<div class="period">요금 확인 중</div>'+
     (c.home?'<a class="cta ghost" href="'+esc(c.home)+'" rel="noopener">'+homeTxt(c)+' <span>→</span></a>':(telHTML(c,'cta ghost')||''));
  if(CMP[c.id]&&c.pt)h+='<a class="cta ghost" href="javascript:void(0)" data-cmp="'+c.id+'">주변 골프장과 그린피 비교하기 <span>→</span></a>';
  return h;
}
function evHTML(e){
  var per=(e.from?e.from:'')+(e.to?' ~ '+e.to:'');
  return '<span class="tag off">'+esc(e.cat||'공식 공지')+'</span>'+(per?' <span class="tag ext">'+esc(per)+'</span>':'')+
   '<strong>'+esc(e.title)+'</strong><p>'+esc(String(e.desc||'').replace(/(^|\.)\s*[^.]*공식 (?:공지|게시글)[^.]*확인(?:해 주세요|하세요)\.?\s*$/,'$1'))+'</p>'+(e.source?'<p>'+link(e.source,esc(e.sourceName||'출처 확인'))+'</p>':'');
}
var BOOK=[['카카오골프예약','App Store에서 보기','https://apps.apple.com/KR/app/id1423489983'],['티스캐너','App Store에서 보기','https://apps.apple.com/KR/app/id1217776952'],['스마트스코어','App Store에서 보기','https://apps.apple.com/KR/app/id969887573'],['XGOLF','공식 사이트','https://www.xgolf.com']];
var AG=[['kakao','카카오골프예약'],['tscanner','티스캐너'],['smartscore','스마트스코어'],['xgolf','XGOLF']];
function agencyLinks(r,c){
  var a=Object.assign({},(r&&r.agency)||{},(c&&(window.AGENCYFIX||{})[c.id])||{}),h='';
  AG.forEach(function(x){var v=a[x[0]];if(!v)return;var L=Array.isArray(v)?v:[{url:v}];L.forEach(function(o){if(!o||!/^https?:\/\//.test(o.url))return;h+='<a href="'+esc(o.url)+'" rel="noopener"><b>'+x[1]+(o.label?' · '+esc(o.label):'')+' <span class="tag ext" style="margin-left:4px">외부</span></b><span class="go">바로가기 →</span></a>'})});
  return h;
}
function homeTxt(c){return c.mil?'운영기관 복지 누리집 바로가기':(window.HOMENOTE||{})[c.id]?'안내 페이지 바로가기':'공식 홈페이지 바로가기'}
function telOf(c){return (window.PHONE||{})[c.id]||(window.KPHONE||{})[c.id]||(window.KPHONE_EXTRA||{})[c.id]||''}
function smallC(c){return !c.home||c.par3||(c.holes&&c.holes<18)}
function telHTML(c,cls){var t=telOf(c);if(!t||!smallC(c))return '';return '<a class="'+(cls||'cta')+'" href="tel:'+t.replace(/[^0-9]/g,'')+'">전화 예약 '+esc(t)+' <span>→</span></a>'}
function sunTimes(pt,d){var r=Math.PI/180,day=Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(d.getFullYear(),0,0))/864e5),g=2*Math.PI/365*(day-1),
 eq=229.18*(0.000075+0.001868*Math.cos(g)-0.032077*Math.sin(g)-0.014615*Math.cos(2*g)-0.040849*Math.sin(2*g)),
 dec=0.006918-0.399912*Math.cos(g)+0.070257*Math.sin(g)-0.006758*Math.cos(2*g)+0.000907*Math.sin(2*g)-0.002697*Math.cos(3*g)+0.00148*Math.sin(3*g),
 c=(Math.cos(90.833*r)/(Math.cos(pt[0]*r)*Math.cos(dec)))-Math.tan(pt[0]*r)*Math.tan(dec);if(c<-1||c>1)return null;var ha=Math.acos(c)/r,
 rise=720-4*(pt[1]+ha)-eq+540,set=720-4*(pt[1]-ha)-eq+540;function f(m){m=Math.round(m);return pad(Math.floor(m/60))+':'+pad(m%60)}return {rise:f(rise),set:f(set)}}
function sunRow(c){if(!c.pt)return '';var d=new Date(Date.now()+9*3600*1000),k=new Date(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate()),t=sunTimes(c.pt,k);if(!t)return '';
 return '<dt>일출·일몰</dt><dd>오늘 일출 '+t.rise+' · 일몰 '+t.set+'</dd>'}
var VCX={ios:'https://apps.apple.com/kr/app/id1618687510',and:'https://play.google.com/store/apps/details?id=com.vcinc.aplgolf'};
function teeColor(n){n=String(n||'');if(/레드|레이디|red|여성/i.test(n))return '#d64545';if(/화이트|레귤러|white/i.test(n))return '#f4f4f4';if(/블루|blue/i.test(n))return '#2f6fd6';if(/블랙|챔피언|black|프로/i.test(n))return '#222';if(/골드|gold|옐로|yellow|시니어/i.test(n))return '#d9a520';if(/그린|green/i.test(n))return '#2e8b57';if(/실버|silver|그레이/i.test(n))return '#a7adb3';return '#cfd6d0'}
/* 2026-12-22에 공식 홈페이지를 확인하고도 싣지 못한 곳과 그 이유 (teelen.js 머리말 기준) */
var TEEWHY=[['119 128 157 166 275 292 243 474 521','공식 표의 합계가 맞지 않아 싣지 않았어요'],['65 103 116 106 75 136 6 286','공식 홈페이지에 단위나 티 구분이 없어 싣지 않았어요'],['66 67 68 70 71 73 74 77 81 86 91 92 93 94 101 109 110 346 349','공식 홈페이지에 접속하지 못해 확인하지 못했어요']];
function teeWhy(id){var r='아직 확인하지 않았어요';TEEWHY.forEach(function(x){if((' '+x[0]+' ').indexOf(' '+id.slice(1)+' ')>=0)r=x[1]});return r}
function teeLenHTML(c){var t=(window.TEELEN||{})[c.id];
 if(!t||!t.tees||!t.tees.length)return '<dt>티별 전장</dt><dd>'+teeWhy(c.id)+'</dd>';
 var u=t.unit==='yd'?'야드':'m';
 return '<dt>티별 전장</dt><dd><div class="teelen">'+t.tees.map(function(x){return '<span class="tl"><i style="background:'+teeColor(x.name)+'"></i>'+esc(x.name)+' <b>'+Number(x.len).toLocaleString()+'</b>'+u+'</span>'}).join('')+'</div>'+
  '<small>'+(t.basis?esc(t.basis)+' · ':'')+'공식 표기 그대로'+(t.par?' · 파 '+esc(t.par):'')+(t.src?' · '+link(t.src,esc(t.srcName||'공식 홈페이지')):'')+(t.checked?' (확인일 '+esc(t.checked)+')':'')+'</small></dd>'}
function vcxHTML(c){var ua=navigator.userAgent||'',ios=/iPhone|iPad|iPod/i.test(ua)||(/Macintosh/.test(ua)&&'ontouchend' in document),and=/Android/i.test(ua);
 var links=ios?'<a class="cta ghost vcx" data-vcx href="'+VCX.ios+'" rel="noopener">보이스캐디 X에서 야디지북 보기 <span>→</span></a>':and?'<a class="cta ghost vcx" data-vcx href="'+VCX.and+'" rel="noopener">보이스캐디 X에서 야디지북 보기 <span>→</span></a>':
  '<div class="vcx2"><a class="cta ghost vcx" data-vcx href="'+VCX.ios+'" rel="noopener">아이폰 · 앱스토어 <span>→</span></a><a class="cta ghost vcx" data-vcx href="'+VCX.and+'" rel="noopener">안드로이드 · 구글 플레이 <span>→</span></a></div>';
 return '<div class="yard"><div class="yt">야디지북</div>'+links+'</div>'}
function sheetHTML(c){
  var r=R[c.id]||{},q=c.name.replace(/\s*\(.*\)\s*$/,''),qa=enc(q);
  var h='<div class="shead"><div><div class="eyebrow">'+esc(c.region)+' · '+esc(c.city)+'</div><h2>'+esc(c.name)+'</h2><p>'+esc(c.addr||'')+'</p>'+
   '<div class="pname" style="margin-top:6px">'+badges(c)+'</div><button class="fav'+(S.fav[c.id]?' on':'')+'" id="favbtn">'+(S.fav[c.id]?'★ 즐겨찾기 해제':'☆ 즐겨찾기')+'</button></div><button class="x" data-close aria-label="닫기">×</button></div><div class="sbody">';
  /* 1 기본 정보 */
  h+='<div class="blk"><h3><span class="n">1</span>기본 정보</h3><dl class="kv"><dt>유형</dt><dd>'+esc(c.type)+'</dd><dt>규모</dt><dd>'+(c.holes?c.holes+'홀':'확인 중')+'</dd>'+teeLenHTML(c)+(function(){var l=ladyInfo(c);return l?'<dt>레이디 우대</dt><dd>'+esc(l.text)+'<br><small>'+(l.src?link(l.src,esc(l.srcName||'출처')):esc(l.srcName||''))+(l.checked?' (확인일 '+esc(l.checked)+')':'')+'</small></dd>':''})()+(c.mil?'<dt>운영</dt><dd>'+esc(c.mil)+'<br><small class="sun">군 골프장(체력단련장)이에요. 현역·예비역 등 군 관계자가 우선이며, 민간인 이용 가능 여부와 예약 방법은 곳마다 다르니 운영기관에 먼저 확인하세요. 목록·홀 수: '+link(c.src,'국방부 훈령 별표')+' · 위치·전화: 카카오맵 (2026-12-09 확인)</small></dd>':'')+'<dt>주소</dt><dd>'+esc(c.addr||'-')+'</dd>'+(telOf(c)?'<dt>전화</dt><dd><a href="tel:'+telOf(c).replace(/[^0-9]/g,'')+'">'+esc(telOf(c))+'</a></dd>':'')+(tlabel(c)?'<dt>이동</dt><dd>'+esc(S.origin==='me'?'내 위치':S.origin)+'에서 '+tlabel(c)+'</dd>':'')+sunRow(c)+
   (c.opening?'<dt>개장</dt><dd>'+esc(c.opening)+'</dd>':'')+(function(){var n=(window.NOCADDIE||{})[c.id];return n?'<dt>캐디</dt><dd>'+(n.mode==='full'?'노캐디':'노캐디 가능')+'<br><small>'+esc(n.note)+(n.src?' '+link(n.src,esc(n.srcName||'출처')):'')+' (확인일 '+esc(n.checked)+')</small></dd>':''})()+(function(){var t=TI(c),o='';function src(x){return '<br><small>'+esc(x.text)+' · '+esc(KINDL[x.kind]||'')+(x.src?' '+link(x.src,esc(x.srcName||'출처')):'')+(x.checked?' (확인일 '+esc(x.checked)+')':'')+(x.kind!=='official'?' · 공식 확인 전':'')+'</small>'}if(t.gap)o+='<dt>티간격</dt><dd>'+esc(t.gap.label||t.gap.min+'분')+src(t.gap)+'</dd>';if(t.mat)o+='<dt>티잉구역</dt><dd>'+MATL[t.mat.mode]+src(t.mat)+'</dd>';return o})()+(function(){var q=PL[c.id];if(!q)return '';var t=[];if(q.two)t.push(q.two==='ok'?'2인 플레이 가능':'2인 플레이 불가');if(q.three)t.push(q.three==='ok'?'3인 플레이 가능':'3인 플레이 불가');return '<dt>인원</dt><dd>'+t.join(' · ')+'<br><small>'+q.notes.map(esc).join(' / ')+(q.src?' '+link(q.src,'출처'):'')+' · 요금·조건은 공식 안내를 확인하세요</small></dd>'})()+(function(){var x=(window.SPRINGSPOT||{})[c.id];if(!x)return '';return '<dt>봄</dt><dd>'+(x.blossom?'<b>벚꽃</b> '+esc(x.blossom):'')+(x.turf?(x.blossom?'<br>':'')+''+'<b>잔디</b> '+(x.turf==='cool'?'양잔디':'한국잔디')+' · '+esc(x.turfText):'')+'<br><small>'+esc(KINDL[x.kind]||'')+' '+link(x.src,esc(x.srcName))+' (보도일 '+esc(x.checked)+')'+(x.kind!=='official'?' · 공식 확인 전':'')+(x.tsrc?'<br>잔디: '+esc(KINDL[x.tkind]||'')+' '+link(x.tsrc,esc(x.tsrcName))+' ('+esc(x.tchecked)+')'+(x.tkind!=='official'?' · 공식 확인 전':''):'')+'</small></dd>'})()+(r.stay?'<dt>숙박</dt><dd>'+esc(r.stay)+'</dd>':'')+'</dl>'+
   (r.news?'<p class="small">'+esc(r.news.text)+' '+link(r.news.source,esc(r.news.sourceName||'출처'))+'</p>':'')+
   (c.home?'<a class="cta" href="'+esc(c.home)+'" rel="noopener">'+homeTxt(c)+' <span>→</span></a>'+telHTML(c,'cta ghost'):(telHTML(c)||''))+vcxHTML(c)+'</div>';
  if(SHOW_COST)h+='<button class="plan-cta" id="plancta"><span>'+svIco(LN.calc,20)+'</span><span><b>이 골프장으로 1인 비용 나누기</b></span><span>→</span></button>';
  /* 2 지도·길찾기 */
  h+='<div class="blk"><h3><span class="n">2</span>지도 · 길찾기</h3><div class="mapapps">'+
   '<a href="https://map.kakao.com/link/search/'+qa+'" rel="noopener"><span class="logo k">K</span>카카오맵</a>'+
   '<a href="https://map.naver.com/p/search/'+qa+'" rel="noopener"><span class="logo nv">N</span>네이버맵</a>'+
   '<a href="javascript:void(0)" id="tmap"><span class="logo tm">T</span>티맵</a></div>'+'</div>';
  /* 3 날씨 */
  h+=window.wxHTML(c,'https://www.accuweather.com/ko/search-locations?query='+enc(c.city));
  /* 4 그린피 */
  h+='<div class="blk"><h3><span class="n">4</span>그린피 · 이용요금</h3>'+feeBlock(c)+'</div>';
  /* 5 예약 */
  h+='<div class="blk"><h3><span class="n">5</span>예약하기</h3><div class="book">'+
   (c.home?'<a class="primary" href="'+esc(c.home)+'" rel="noopener"><b>'+((window.HOMENOTE||{})[c.id]?'관광공사 안내':'공식 홈페이지')+'</b><span class="go">바로가기 →</span></a>':(telOf(c)?'<a class="primary" href="tel:'+telOf(c).replace(/[^0-9]/g,'')+'"><b>전화 예약</b><small>'+esc(telOf(c))+'</small><span class="go">전화 걸기 →</span></a>':''))+
   agencyLinks(r,c)+'</div></div>';
  /* 6 공지·이벤트 */
  var ev=activeNotices(c);
  if(ev.length||r.eventsLink)h+='<div class="blk"><h3><span class="n">6</span>공지 · 이벤트</h3>'+ev.map(function(e){return '<div class="ev">'+evHTML(e)+'</div>'}).join('')+
   (r.eventsLink?'<a class="cta ghost" href="'+esc(r.eventsLink)+'" rel="noopener">공식 공지·이벤트 바로가기 <span>→</span></a>':'')+'</div>';
  /* 7 후기 */
  var memos=S.memo[c.id]||[],rt=S.rate[c.id]||0;
  h+='<div class="blk"><h3><span class="n">7</span>후기</h3>'+
   (r.review?'<div class="rv"><a class="tag ext" href="'+esc(r.review.source)+'" target="_blank" rel="noopener">외부 후기 요약 ›</a><br>'+esc(r.review.text)+'</div>':'')+
   '<div class="rv"><span class="tag me">내 메모</span><div class="stars" id="stars">'+[1,2,3,4,5].map(function(i){return '<button data-s="'+i+'" aria-label="'+i+'점">'+(i<=rt?'★':'☆')+'</button>'}).join('')+'</div>'+
   '<textarea id="memo" placeholder="나만 보는 메모"></textarea><div style="margin-top:8px"><button class="btn" id="memosave">메모 저장</button></div>'+
   memos.map(function(m){return '<div class="meta" style="margin-top:8px;color:#4c5f53">'+esc(m.d)+' · '+esc(m.t)+'</div>'}).join('')+'</div></div>';
  h+=roundsBlock(c);
  /* 8 식음료 */
  if(r.food)h+='<div class="blk"><h3><span class="n">8</span>식음료 메뉴</h3><a class="tag off" href="'+esc(r.food.source)+'" target="_blank" rel="noopener">공식 홈페이지 ›</a><div class="menu">'+r.food.items.map(function(i){return '<div><span>'+esc(i[0])+'</span><strong>'+esc(i[1])+'</strong></div>'}).join('')+'</div></div>';
  /* 9 주변 */
  var fn=((window.FOODNEAR||{})[c.id]||[]).map(function(x){var p=PBY[x[0]];return p?{p:p,d:x[1]}:null}).filter(Boolean);
  if(fn.length)h+='<div class="blk"><h3>골프장 주변 식당 <small style="font-weight:500;color:var(--muted)">· '+fn.length+'곳</small></h3><div class="near">'+fn.slice(0,10).map(function(o){var p=o.p;return '<a href="javascript:void(0)" data-pid="'+p.id+'"><span><span class="femo" aria-hidden="true">'+(p.cvs?cvsMark(p,18):foodIco(foodCat(p),18))+'</span> '+esc(p.name)+'</span><small>'+esc(p.type||'')+(o.d!=null?' · 직선 '+o.d+'km':'')+'</small></a>'}).join('')+'</div></div>';
  var pn=((window.PRACNEAR||{})[c.id]||[]).map(function(x){var p=PBY[x[0]];return p?{p:p,d:x[1]}:null}).filter(Boolean);
  if(pn.length)h+='<div class="blk"><h3>골프장 주변 연습장 <small style="font-weight:500;color:var(--muted)">· 10km 안</small></h3><div class="near">'+pn.slice(0,8).map(function(o){return '<a href="javascript:void(0)" data-pid="'+o.p.id+'"><span>'+esc(o.p.name)+'</span><small>직선 '+o.d+'km</small></a>'}).join('')+'</div></div>';
  else pn=null;
  var near=PLACES.filter(function(p){return !p.cvs&&p.city===c.city&&p.region===c.region&&!(fn.length&&p.kind==='food')&&!(pn&&p.kind==='practice')}).sort(function(x,y){return (x.kind==='practice'?0:1)-(y.kind==='practice'?0:1)}).slice(0,10);
  if(near.length)h+='<div class="blk"><h3><span class="n">9</span>주변 연습장 · 식당</h3>'+(near.length?'<div class="near">'+near.map(function(p){return '<a href="javascript:void(0)" data-pid="'+p.id+'"><span>'+(p.kind==='practice'?'':'')+esc(p.name)+'</span><small>'+esc(p.type)+'</small></a>'}).join('')+'</div>':'')+'</div>';
  /* 편의점·연습장은 카카오맵 정보를 저장하지 않고, 카카오맵 검색 화면으로 연결 */
  var kq=function(w){return 'https://map.kakao.com/link/search/'+encodeURIComponent(c.name.replace(/\s*\(.*?\)/g,'')+' '+w)};
  h+='<div class="blk"><h3>주변 편의점 · 연습장</h3><div class="mapapps two"><a href="'+kq('편의점')+'" target="_blank" rel="noopener"><span class="logo k">K</span>카카오맵에서 편의점 보기</a><a href="'+kq('골프연습장')+'" target="_blank" rel="noopener"><span class="logo k">K</span>카카오맵에서 연습장 보기</a></div></div>';
  return h+'</div>';
}
function placeHTML(p){
  var q=enc(p.name);
  return '<div class="shead"><div><div class="eyebrow">'+esc(p.region)+' · '+esc(p.city)+'</div><h2>'+esc(p.name)+'</h2><p>'+esc(p.address)+'</p></div><button class="x" data-close aria-label="닫기">×</button></div><div class="sbody">'+
   (function(){var t=(window.PPHONE||{})[p.id];return t?'<div class="blk"><a class="cta" href="tel:'+t.replace(/[^0-9]/g,'')+'">전화 '+esc(t)+' <span>→</span></a></div>':''})()+'<div class="blk"><h3>정보</h3><dl class="kv"><dt>분류</dt><dd>'+esc(p.type)+'</dd>'+(p.hours?'<dt>영업</dt><dd>'+esc(p.hours)+'</dd>':'')+(p.rest?'<dt>휴무</dt><dd>'+esc(p.rest)+'</dd>':'')+(p.dishes?'<dt>대표 메뉴</dt><dd>'+esc(p.dishes)+'</dd>':'')+(function(){var x=fx(p),o='';if(x.open)o+='<dt>영업 시작</dt><dd>'+esc(x.open)+(earlyOpen(p)?' · 라운딩 전 식사 가능':'')+'</dd>';if(x.parking)o+='<dt>주차</dt><dd>'+esc(x.parking)+'</dd>';if(x.room!=null)o+='<dt>단체석·룸</dt><dd>'+(x.room?'있음':'없음')+'</dd>';if(x.ic&&x.ic.name)o+='<dt>가까운 IC</dt><dd>'+esc(x.ic.name)+(x.ic.km!=null?' · 직선 '+x.ic.km+'km':'')+'</dd>';return o})()+((window.PPHONE||{})[p.id]?'<dt>전화</dt><dd>'+esc(window.PPHONE[p.id])+'</dd>':'')+'</dl>'+
   (p.menu?'<div class="menu">'+p.menu.map(function(i){return '<div><span>'+esc(i[0])+'</span><strong>'+esc(i[1])+'</strong></div>'}).join('')+'</div>':'')+
   '</div>'+
   '<div class="blk"><h3>지도</h3><div class="mapapps"><a href="https://map.kakao.com/link/search/'+q+'" rel="noopener"><span class="logo k">K</span>카카오맵</a><a href="https://map.naver.com/p/search/'+q+'" rel="noopener"><span class="logo nv">N</span>네이버맵</a><a href="javascript:void(0)" id="ptmap"><span class="logo tm">T</span>티맵</a></div></div></div>';
}
function openOverlay(html){
  var sh=$('#sheet');sh.innerHTML=html;$('#overlay').hidden=false;document.body.style.overflow='hidden';sh.scrollTop=0;
  var hs=$$('.blk > h3',sh);if(hs.length>=3){var nav=document.createElement('nav');nav.className='stabs';nav.setAttribute('aria-label','바로가기');
    hs.forEach(function(h,i){var b=h.parentNode;b.id='blk'+i;var t=Array.prototype.filter.call(h.childNodes,function(n){return !(n.classList&&n.classList.contains('n'))}).map(function(n){return n.textContent}).join('').trim().replace(/^골프장 /,'');var a=document.createElement('button');a.textContent=/^주변 /.test(t)?t.split(/[·\s(]+/).slice(0,2).join(' '):t.length>9?t.split(/[·\s]/)[0]:t;a.addEventListener('click',function(){var hd=$('.shead',sh);sh.scrollTo({top:b.offsetTop-(hd?hd.offsetHeight:0)-48,behavior:'smooth'})});nav.appendChild(a)});
    var hd=$('.shead',sh);if(hd){hd.appendChild(nav);
      var bs=$$('button',nav),cur=-1;
      var edge=function(){nav.classList.toggle('more',nav.scrollLeft+nav.clientWidth<nav.scrollWidth-4)};
      sh.onscroll=function(){if(!nav.isConnected)return;var y=sh.scrollTop+hd.offsetHeight+60,i=0;hs.forEach(function(h,k){if(h.parentNode.offsetTop<=y)i=k});
        if(sh.scrollTop+sh.clientHeight>=sh.scrollHeight-4)i=hs.length-1;if(i===cur)return;cur=i;
        bs.forEach(function(b,k){b.classList.toggle('on',k===i)});nav.scrollTo({left:bs[i].offsetLeft-nav.clientWidth/2+bs[i].offsetWidth/2,behavior:'smooth'})};
      nav.addEventListener('scroll',edge);sh.onscroll();edge()}}
}
function closeSheet(){$('#overlay').hidden=true;document.body.style.overflow=''}
function openSheet(id){
  var c=BY[id];if(!c)return;
  S.recent=[id].concat((S.recent||[]).filter(function(x){return x!==id})).slice(0,12);save();
  openOverlay(sheetHTML(c));if(window.wxLive)window.wxLive(c);
  var sh=$('#sheet');
  $('#favbtn',sh).addEventListener('click',function(){S.fav[id]=!S.fav[id];save();this.classList.toggle('on',!!S.fav[id]);this.textContent=S.fav[id]?'★ 즐겨찾기 해제':'☆ 즐겨찾기'});
  $$('[data-vcx]',sh).forEach(function(a){a.addEventListener('click',function(){var t=c.name.replace(/\s*\(.*\)\s*$/,'');try{navigator.clipboard.writeText(t).then(function(){toast('골프장 이름을 복사했어요. 보이스캐디 X 검색창에 붙여 넣으세요')},function(){})}catch(e){}})});
  $('#tmap',sh).addEventListener('click',function(){
    var t=c.addr||c.name;
    try{navigator.clipboard.writeText(t).then(function(){toast('주소를 복사했어요. 티맵 앱에서 붙여 넣어 검색하세요')},function(){toast('복사하지 못했어요: '+t)})}catch(e){toast('주소: '+t)}
  });
  $$('#stars button',sh).forEach(function(b){b.addEventListener('click',function(){
    var s=+b.getAttribute('data-s');S.rate[id]=S.rate[id]===s?0:s;if(!S.rate[id])delete S.rate[id];save();
    $$('#stars button',sh).forEach(function(x,i){x.textContent=i<(S.rate[id]||0)?'★':'☆'});
  })});
  bindRounds(sh,id,function(){openSheet(id)});
  var pcb=$('#plancta',sh);if(pcb)pcb.addEventListener('click',function(){planSet(c.id);closeSheet();S.planJump=1;if(location.hash==='#my')render();else location.hash='#my'});
  $('#memosave',sh).addEventListener('click',function(){
    var t=$('#memo',sh).value.trim();if(!t){toast('메모를 입력하세요');return}
    (S.memo[id]=S.memo[id]||[]).unshift({d:TODAY,t:t});save();toast('내 메모로 저장했어요');openSheet(id);
  });
}
function openPlace(id){var p=PBY[id];if(!p)return;openOverlay(placeHTML(p));
  var b=$('#ptmap',$('#sheet'));if(b)b.addEventListener('click',function(){var t=p.address||p.name;
    try{navigator.clipboard.writeText(t).then(function(){toast('주소를 복사했어요. 티맵 앱에서 붙여 넣어 검색하세요')},function(){toast('복사하지 못했어요: '+t)})}catch(e){toast('주소: '+t)}})}



/* ---------- 총무용 라운딩 플랜 ---------- */
function feeNum(t){if(t==null)return null;t=String(t);if(/포함/.test(t))return 0;var m=t.replace(/,/g,'').match(/(\d{4,7})\s*원?/);if(!m)return null;var v=+m[1];return v>=10000&&v<=1000000?v:null}
function won(n){return Math.round(n).toLocaleString('ko-KR')+'원'}
function planSet(cid){var p=S.plan||{};if(p.cid!==cid){p={cid:cid,n:p.n||4,date:p.date||'',food:{mode:'none'},ed:{}}}S.plan=p;planFill(p);save()}
function planDay(p){if(p.dayFix)return p.dayFix;if(!p.date)return 'we';var d=new Date(p.date+'T00:00:00').getDay();return (d===0||d===6)?'we':'wd'}
function planFill(p){var c=BY[p.cid];if(!c)return;var pk=cmpPick(c.id),d=(pk&&pk.d)||{},it=pk&&pk.it,nc=!!(window.NOCADDIE||{})[c.id];p.ed=p.ed||{};
  var r=it&&it[planDay(p)];if(!p.ed.gf)p.gf=r?r[0]:null;if(!p.ed.cart)p.cart=feeNum(d.cart);if(!p.ed.cad)p.cad=nc?0:feeNum(d.caddie)}
function planFoods(c){return ((window.FOODNEAR||{})[c.id]||[]).map(function(x){var q=PBY[x[0]];return q?{p:q,d:x[1]}:null}).filter(Boolean).slice(0,10)}
function planCalc(p){var N=+p.n||4,gf=+p.gf||0,cart=+p.cart||0,cad=+p.cad||0,etc=+p.etc||0;return {N:N,gf:gf,cart:cart,cad:cad,etc:etc,ok:p.gf!=null&&p.gf!=='',per:gf+(cart+cad)/N+etc}}
function planFoodTxt(p){var f=p.food||{};if(f.mode==='pick'){var q=PBY[f.id];return q?q.name+(q.address?' · '+q.address:''):''}if(f.mode==='own')return (f.name||'')+(f.memo?' · '+f.memo:'');if(f.mode==='tbd')return '미정 (현장에서 정해요)';return ''}
function planText(p){var c=BY[p.cid],r=planCalc(p),wk=['일','월','화','수','목','금','토'],L=['라운딩 안내 — '+c.name];
  if(p.date)L.push('일시: '+p.date.replace(/-/g,'.')+'('+wk[new Date(p.date+'T00:00:00').getDay()]+')'+(p.time?' '+p.time+' 티오프':''));
  L.push('장소: '+(c.addr||(c.region+' '+c.city)));
  if(r.ok)L.push('비용: 1인 약 '+won(r.per)+' ('+r.N+'명 기준)\n   그린피 '+won(r.gf)+' + 카트비 '+won(r.cart/r.N)+' + 캐디피 '+won(r.cad/r.N)+(r.etc?' + 식사·기타 '+won(r.etc):''));
  var ft=planFoodTxt(p);if(ft)L.push('뒤풀이: '+ft);
  L.push('길찾기: https://map.kakao.com/link/search/'+encodeURIComponent(c.name.replace(/\s*\(.*?\)/g,'')));
  if(r.ok)L.push('※ 공식 홈페이지 요금 기준이라 실제 예약가와 다를 수 있어요.');
  L.push('티업메이트 '+location.origin+location.pathname);return L.join('\n')}
/* 비용 나누기: 화면에서만 숨김. 다시 쓰려면 true */
var SHOW_COST=false;
function planCard(){return !SHOW_COST?'':'<div class="card planner" id="planner"></div>'}
function planRender(){
  var el=$('#planner');if(!el)return;var p=S.plan||{},c=p.cid&&BY[p.cid];
  var h='<h3>'+svIco(LN.calc,18)+' 라운딩 비용 나누기</h3>';
  h+='<div class="pl-step"><span>1</span>어디서 치나요?</div>';
  if(c){h+='<div class="pl-pick"><div><b>'+esc(c.name)+'</b><small>'+esc(c.region+' '+c.city)+'</small></div><button class="pl-lnk" id="pl_chg">바꾸기</button></div>'}
  else{var qs=[].concat(Object.keys(S.fav||{}).filter(function(k){return S.fav[k]&&BY[k]}),(S.recent||[]).filter(function(k){return BY[k]})).filter(function(k,i,a){return a.indexOf(k)===i}).slice(0,6);
    h+='<label class="search pl-search">'+ICO.search+'<input id="pl_q" placeholder="골프장 이름으로 찾기" autocomplete="off"></label><div class="pl-sug" id="pl_sug"></div>'+
      (qs.length?'<div class="pl-quick"><small>즐겨찾기·최근 본 곳</small>'+qs.map(function(k){return '<button class="qchip" data-plc="'+esc(k)+'">'+esc(BY[k].name)+'</button>'}).join('')+'</div>':'')}
  if(c){var r=planCalc(p),day=planDay(p),fs=planFoods(c),f=p.food||{mode:'none'};
    h+='<div class="pl-step"><span>2</span>언제, 몇 명이서?</div><div class="pl-row"><input type="date" id="pl_date" min="'+TODAY+'" value="'+esc(p.date||'')+'"><div class="seg pl-seg">'+[2,3,4].map(function(n){return '<button data-pln="'+n+'" class="'+((+p.n||4)===n?'on':'')+'">'+n+'명</button>'}).join('')+'</div></div>'+
     '<div class="pl-day">'+[['wd','주중 요금'],['we','주말·공휴일 요금']].map(function(x){return '<button data-pld="'+x[0]+'" class="'+(day===x[0]?'on':'')+'">'+x[1]+'</button>'}).join('')+'<small>'+(p.dayFix?'직접 고름':(p.date?'날짜에 맞춰 자동':'날짜를 고르면 자동으로 바뀌어요'))+'</small></div>'+
     '<div class="pl-res" id="pl_res"></div>'+
     '<div class="pl-step"><span>3</span>뒤풀이 식당 <small>(선택)</small></div><div class="pl-food">'+
      [['none','안 넣기'],['tbd','미정'],['pick','주변 식당에서 고르기'],['own','직접 입력']].filter(function(x){return x[0]!=='pick'||fs.length}).map(function(x){return '<button data-plf="'+x[0]+'" class="'+(f.mode===x[0]?'on':'')+'">'+x[1]+'</button>'}).join('')+'</div>'+
     (f.mode==='pick'?'<select id="pl_fsel" class="pl-in"><option value="">식당을 골라 주세요</option>'+fs.map(function(o){return '<option value="'+esc(o.p.id)+'"'+(f.id===o.p.id?' selected':'')+'>'+esc(o.p.name)+' · '+esc(o.p.type||'')+(o.d!=null?' · '+o.d+'km':'')+'</option>'}).join('')+'</select>':'')+
     (f.mode==='own'?'<input id="pl_fname" class="pl-in" placeholder="식당 이름" value="'+esc(f.name||'')+'"><input id="pl_fmemo" class="pl-in" placeholder="주소나 메모 (선택)" value="'+esc(f.memo||'')+'">':'')+
     '<details class="pl-more"'+(p.open?' open':'')+'><summary>금액 직접 고치기 · 티타임 · 식사비</summary><div class="pl-grid">'+
      '<label>그린피 (1인)<input type="number" inputmode="numeric" step="1000" min="0" data-plv="gf" value="'+(p.gf!=null?p.gf:'')+'"></label>'+
      '<label>카트비 (팀)<input type="number" inputmode="numeric" step="1000" min="0" data-plv="cart" value="'+(p.cart!=null?p.cart:'')+'"></label>'+
      '<label>캐디피 (팀)<input type="number" inputmode="numeric" step="1000" min="0" data-plv="cad" value="'+(p.cad!=null?p.cad:'')+'"></label>'+
      '<label>식사·기타 (1인)<input type="number" inputmode="numeric" step="1000" min="0" data-plv="etc" value="'+(p.etc||'')+'" placeholder="0"></label>'+
      '<label>티타임<input type="time" step="600" data-plv="time" value="'+esc(p.time||'')+'"></label></div>'+'</details>'+
     '<div class="pl-btns"><button class="aub s" id="pl_share">단톡방에 보내기</button><button class="aub" id="pl_copy">글 복사</button><button class="aub" id="pl_reset">새로 짜기</button></div>'}
  el.innerHTML=h;planBind();planRes()}
function planRes(){var el=$('#pl_res');if(!el)return;var p=S.plan,r=planCalc(p);
  el.innerHTML=r.ok?'<small>1인당 예상 비용</small><div class="pl-big">'+won(r.per)+'</div><small>그린피 '+won(r.gf)+' + 카트·캐디 나눠서 '+won((r.cart+r.cad)/r.N)+(r.etc?' + 식사·기타 '+won(r.etc):'')+' · '+r.N+'명 합계 '+won(r.per*r.N)+'</small>'
   :'<small>이 골프장은 공식 그린피를 아직 못 모았어요.</small><div class="pl-big" style="font-size:16px">아래 「금액 직접 고치기」에 그린피를 넣으면 계산돼요</div>'}
function planBind(){
  var el=$('#planner'),p=S.plan||{};function on(sel,ev,fn){$$(sel,el).forEach(function(b){b.addEventListener(ev,function(e){fn(b,e)})})}
  function rer(){save();planRender()}
  var q=$('#pl_q',el);if(q)q.addEventListener('input',function(){var v=q.value.trim(),l=v?rank(ALL.filter(function(c){return (c.name+c.region+c.city).replace(/\s+/g,'').indexOf(v.replace(/\s+/g,''))>=0}),v).slice(0,6):[];
    $('#pl_sug',el).innerHTML=l.map(function(c){return '<button data-plc="'+esc(c.id)+'"><b>'+esc(c.name)+'</b><small>'+esc(c.region+' '+c.city)+'</small></button>'}).join('')||(v?'<div class="small">찾는 골프장이 없어요</div>':'');
    on('#pl_sug [data-plc]','click',function(b){planSet(b.getAttribute('data-plc'));planRender()})});
  on('.pl-quick [data-plc]','click',function(b){planSet(b.getAttribute('data-plc'));planRender()});
  on('#pl_chg','click',function(){S.plan={n:p.n,date:p.date};rer()});
  on('#pl_date','change',function(b){p.date=b.value;p.dayFix='';planFill(p);rer()});
  on('[data-pln]','click',function(b){p.n=+b.getAttribute('data-pln');rer()});
  on('[data-pld]','click',function(b){p.dayFix=b.getAttribute('data-pld');p.ed.gf=false;planFill(p);rer()});
  on('[data-plf]','click',function(b){p.food=p.food||{};p.food.mode=b.getAttribute('data-plf');rer()});
  on('#pl_fsel','change',function(b){p.food.id=b.value;save()});
  on('#pl_fname','input',function(b){p.food.name=b.value;save()});
  on('#pl_fmemo','input',function(b){p.food.memo=b.value;save()});
  on('[data-plv]','input',function(b){var k=b.getAttribute('data-plv');if(k==='time')p.time=b.value;else{p[k]=b.value===''?null:+b.value;p.ed=p.ed||{};p.ed[k]=true}save();planRes()});
  on('.pl-more','toggle',function(b){p.open=b.open;save()});
  function copy(t){try{navigator.clipboard.writeText(t).then(function(){toast('복사했어요. 단톡방에 붙여 넣으세요')},function(){toast('복사하지 못했어요')})}catch(e){toast('복사하지 못했어요')}}
  on('#pl_copy','click',function(){copy(planText(p))});
  on('#pl_share','click',function(){var t=planText(p);if(navigator.share)navigator.share({title:BY[p.cid].name+' 라운딩',text:t}).catch(function(){});else copy(t)});
  on('#pl_reset','click',function(){S.plan={};rer()});
}

/* ---------- 하루 골프 플랜 ---------- */
var DP_SLOT=[['auto','알아서'],['dawn','새벽'],['am','오전'],['pm','오후'],['night','야간']];
var DP_TEE={dawn:'06:30',am:'09:00',pm:'12:30',night:'18:00'};
var DP_BUD=[['0-100000','10만 이하'],['100000-150000','10~15만'],['150000-200000','15~20만'],['200000-250000','20~25만'],['250000-300000','25~30만'],['300000-400000','30~40만'],['400000-9999999','40만 이상'],['any','상관없음']];
var DP_TL=[[60,'1시간 안'],[90,'1시간 반'],[120,'2시간']];
var DP_MENU=[['any','상관없음'],['한식','한식'],['고기·구이','고기'],['국밥·탕','국밥·해장'],['해산물·회','회·해산물'],['면·분식','면·분식'],['중식','중식'],['일식','일식'],['양식','양식']];
function dpState(){var d=S.dplan||{};d.slot=d.slot||'auto';d.basis=d.basis||'gf';d.bud=d.bud||'any';d.tl=d.tl||90;d.prac=d.prac||'auto';d.bf=d.bf||'auto';d.meal=d.meal||'rec';d.menu=d.menu||'any';d.n=d.n||4;S.dplan=d;return d}
function tmin(t){var a=t.split(':');return +a[0]*60+ +a[1]}
function tstr(m){m=((m%1440)+1440)%1440;var h=Math.floor(m/60),r=m%60;return (h<10?'0':'')+h+':'+(r<10?'0':'')+r}
function legMin(a,b){if(!a||!b)return 15;var km=hav(a,b)*1.4;return Math.max(5,Math.round(km/35*60/5)*5)}
function closedOn(c,date){if((window.CLOSED||{})[c.id])return true;try{return activeNotices(c).some(function(e){return e.closure==='closed'&&(!e.from||e.from<=date)&&(!e.to||e.to>=date)})}catch(x){return false}}
function openAt(p){var x=fx(p);if(x.open)return tmin(x.open);if(p.hours){var m=p.hours.match(/(\d{1,2}):(\d{2})\s*~/);if(m)return +m[1]*60+ +m[2]}return null}
function dpWe(date){var d=new Date(date+'T00:00:00').getDay();return d===0||d===6}
function dpCands(d){
  var we=dpWe(d.date),k=we?'we':'wd',lo=0,hi=1e9;if(d.bud!=='any'){var b=d.bud.split('-');lo=+b[0];hi=+b[1]}
  var out=[];ALL.forEach(function(c){
    if(!(c.holes>=18)||!c.pt)return;var pk=cmpPick(c.id),it=pk&&pk.it;if(!it||!it[k])return;
    var t=travel(c);if(!t||t.sea||t.min>d.tl)return;if(closedOn(c,d.date))return;
    if(d.nc&&!(window.NOCADDIE||{})[c.id])return;
    var dd=pk.d||{},gf=it[k][0],cart=feeNum(dd.cart),cad=(window.NOCADDIE||{})[c.id]?0:feeNum(dd.caddie),N=d.n;
    var tot=gf+((cart||0)+(cad||0))/N,v=d.basis==='tot'?tot:gf;if(v<lo||v>hi)return;
    var pr=((window.PRACNEAR||{})[c.id]||[]).filter(function(x){return PBY[x[0]]&&x[1]<=6});
    var fd=((window.FOODNEAR||{})[c.id]||[]).map(function(x){return PBY[x[0]]?{p:PBY[x[0]],d:x[1]}:null}).filter(Boolean);
    var two=d.n===2?(PL[c.id]&&PL[c.id].two==='ok'):true;
    out.push({c:c,t:t,gf:gf,cart:cart,cad:cad,tot:tot,unk:cart==null||cad==null,pr:pr,fd:fd,two:two});
  });
  out.sort(function(a,b){
    var pa=(d.prac==='yes'&&!a.pr.length?1:0)-(d.prac==='yes'&&!b.pr.length?1:0);if(pa)return pa;
    var ta=(a.two?0:1)-(b.two?0:1);if(ta)return ta;
    var ma=(d.meal==='rec'&&!a.fd.length?1:0)-(d.meal==='rec'&&!b.fd.length?1:0);if(ma)return ma;
    return (a.tot+a.t.min*1000)-(b.tot+b.t.min*1000)});
  return out.slice(0,3);
}
function dpBuild(d,x){
  var c=x.c,slot=d.slot==='auto'?'am':d.slot,tee=tmin(DP_TEE[slot]),steps=[],warn=[];
  var org=orgPt(),orgName=S.origin==='me'?'현재 위치':S.origin;
  var checkin=tee-40,cur=checkin,first=c;
  var usePr=d.prac==='yes'||(d.prac==='auto'&&x.pr.length&&slot!=='dawn');
  var pr=usePr&&x.pr.length?PBY[x.pr[0][0]]:null;
  if(pr){var l=legMin(pr.pt||c.pt,c.pt);cur=checkin-l-40;steps.unshift({t:cur,k:'prac',title:pr.name+' · 40분',sub:'골프장에서 '+x.pr[0][1]+'km · 인허가 영업 중 확인',id:pr.id});first=pr}
  else if(d.prac==='yes')warn.push({t:null,k:'warn',title:'근처에 확인된 연습장이 없어요',sub:'인허가가 확인된 연습장이 모이면 자동으로 채워져요'});
  var useBf=d.bf==='yes'||(d.bf==='auto'&&(slot==='dawn'||slot==='am'));
  if(useBf){var need=cur-45-10,bf=x.fd.filter(function(o){var oa=openAt(o.p);return oa!=null&&oa<=need&&foodCat(o.p)!=='편의점'&&foodCat(o.p)!=='카페·디저트'})[0];
    if(bf){steps.unshift({t:cur-10-40,k:'bf',title:'아침 · '+bf.p.name,sub:foodCat(bf.p)+' · 골프장에서 '+bf.d+'km · '+(fx(bf.p).open?'영업 '+fx(bf.p).open+'부터':(bf.p.hours||'')),id:bf.p.id});cur=cur-10-40;first=bf.p}
    else if(d.bf==='yes')steps.unshift({t:null,k:'warn',title:'아침: 영업시간이 확인된 근처 식당이 없어요',sub:'정보가 모이면 자동으로 채워져요 · 지금은 건너뛰기'})}
  var go=x.t.min;steps.unshift({t:cur-go,k:'start',title:orgName+' 출발',sub:'차로 약 '+hm(go)+(org?'':' (출발지를 정하면 더 정확해요)')});
  steps.push({t:checkin,k:'in',title:'골프장 도착 · 체크인',sub:'티오프 40분 전'});
  steps.push({t:tee,k:'tee',title:'티오프 (예시 시간)',sub:'18홀 약 4시간 30분 · 실제 티타임은 예약 화면에서'+(slot==='night'?' · 야간 운영 여부는 골프장에 확인':'')});
  var end=tee+270,after=end+20,home;
  if(d.meal==='rec'){var L=x.fd.filter(function(o){var fc=foodCat(o.p);if(/편의점|카페|치킨/.test(fc))return false;return d.menu==='any'||fc===d.menu});
    var f=L[0];if(f){steps.push({t:after,k:'meal',title:'뒤풀이 식당',sub:'추천: '+foodCat(f.p)+' · 골프장에서 '+f.d+'km · 아래에서 바꿀 수 있어요',id:f.p.id,alts:L.slice(1,6).map(function(o){return o.p.id})});home=after+70+go;x.food={mode:'pick',id:f.p.id}}
    else{steps.push({t:after,k:'warn',title:'뒤풀이: '+(d.menu==='any'?'근처 식당 정보 수집 중':'근처에 '+d.menu+' 식당이 아직 없어요'),sub:'결과에서 직접 입력하거나 미정으로 둘 수 있어요'});home=after+go;x.food={mode:'tbd'}}}
  else if(d.meal==='mine'){steps.push({t:after,k:'mealpick',title:'뒤풀이 식당 고르기',sub:''});home=after+70+go;x.food=x.food||{mode:'tbd'}}
  else home=end+20+go;
  steps.push({t:home,k:'end',title:orgName+' 도착 예상',sub:''});
  return {steps:steps.concat(warn),tee:tee}
}
function dpHTML(){
  var d=dpState(),orgTxt=S.origin==='me'?'현재 위치':(S.origin||'');
  function ch(attr,list,cur,cols){return '<div class="dpg" style="--n:'+(cols||3)+'">'+list.map(function(o){return '<button class="dpc'+(String(cur)===String(o[0])?' on':'')+'" data-'+attr+'="'+o[0]+'">'+o[1]+'</button>'}).join('')+'</div>'}
  var h='<h3>'+svIco(LN.cal,18)+' 하루 골프 플랜</h3>'+
   '<div class="dpl">라운딩 날짜 <b style="color:#c0392b">*</b></div><input type="date" id="dp_date" class="pl-in" style="margin:0" min="'+TODAY+'" value="'+esc(d.date||'')+'">'+
   '<div class="dpl">출발 위치</div><div class="dpo"><button class="dpc'+(S.origin==='me'&&MYPOS?' on':'')+'" id="dp_me">'+ICO.pin+' '+(S.origin==='me'&&MYPOS?'현재 위치':'현재 위치 쓰기')+'</button><select id="dp_city" class="dpsel'+(d.city&&S.origin!=='me'?' on':'')+'"><option value="">또는 도시로 고르기</option>'+ORG.map(function(o){return '<option'+(d.city&&S.origin===o[0]?' selected':'')+'>'+o[0]+'</option>'}).join('')+'</select></div>'+
   '<div class="dpl">이동 시간</div>'+ch('dptl',DP_TL,d.tl)+
   '<div class="dpl">티 시간대</div>'+ch('dpslot',DP_SLOT,d.slot,5)+
   '<div class="dpl">1인 예산</div>'+ch('dpbasis',[['gf','그린피만'],['tot','카트·캐디 포함 총액']],d.basis,2)+ch('dpbud',DP_BUD,d.bud,4)+
   '<div class="dpl">라운딩 전 연습장</div>'+ch('dpprac',[['auto','알아서'],['yes','들를래'],['no','안 들러']],d.prac)+
   '<div class="dpl">아침</div>'+ch('dpbf',[['auto','알아서'],['yes','먹고 갈래'],['no','안 먹어']],d.bf)+
   '<div class="dpl">뒤풀이 식당</div>'+ch('dpmeal',[['rec','추천해줘'],['mine','내가 고를게'],['no','안 먹어']],d.meal)+
   (d.meal==='rec'?'<div class="dpsub"><small>메뉴 (안 골라도 돼요)</small><br>'+ch('dpmenu',DP_MENU,d.menu)+'</div>':'')+
   '<div class="dpl">함께 치는 사람</div>'+ch('dpn',[[2,'2명'],[3,'3명'],[4,'4명']],d.n)+'<div class="dpg" style="--n:1"><button class="dpc'+(d.nc?' on':'')+'" data-dpnc="1">노캐디만</button></div>'+
   '<button class="dpgo" id="dp_go">이 조건으로 하루 짜기</button><div id="dp_err" class="small" style="color:#c0392b" aria-live="polite"></div><div id="dp_out"></div>';
  return h;
}
function dpCard(){return '<div class="card planner" id="dplan"></div>'}
function dpRender(){var el=$('#dplan');if(!el)return;el.innerHTML=dpHTML();dpBind();if(S.dplan&&S.dplan.shown&&S.dplan.date)dpRun(true)}
function dpBind(){
  var el=$('#dplan'),d=dpState();function on(sel,fn){$$(sel,el).forEach(function(b){b.addEventListener('click',function(){fn(b)})})}
  function set(k,v){d[k]=v;d.shown=false;save();dpRender()}
  $('#dp_date',el).addEventListener('change',function(e){d.date=e.target.value;d.shown=false;save();$('#dp_err',el).textContent=''});
  on('[data-dptl]',function(b){set('tl',+b.getAttribute('data-dptl'))});
  on('[data-dpslot]',function(b){set('slot',b.getAttribute('data-dpslot'))});
  on('[data-dpbasis]',function(b){set('basis',b.getAttribute('data-dpbasis'))});
  on('[data-dpbud]',function(b){set('bud',b.getAttribute('data-dpbud'))});
  on('[data-dpprac]',function(b){set('prac',b.getAttribute('data-dpprac'))});
  on('[data-dpbf]',function(b){set('bf',b.getAttribute('data-dpbf'))});
  on('[data-dpmeal]',function(b){set('meal',b.getAttribute('data-dpmeal'))});
  on('[data-dpmenu]',function(b){set('menu',b.getAttribute('data-dpmenu'))});
  on('[data-dpn]',function(b){set('n',+b.getAttribute('data-dpn'))});
  on('[data-dpnc]',function(){set('nc',!d.nc)});
  on('#dp_me',function(){askLoc(function(){d.city=false;save();dpRender()})});
  $('#dp_city',el).addEventListener('change',function(e){if(e.target.value){S.origin=e.target.value;d.city=true;save();dpRender()}});
  on('#dp_go',function(){if(!d.date){$('#dp_err',el).textContent='라운딩 날짜를 먼저 골라 주세요';return}d.pick=0;if(!(S.origin==='me'&&MYPOS)&&!d.city){askLoc(function(){d.city=false;d.shown=true;save();dpRender()});return}if(!orgPt()){$('#dp_err',el).textContent='출발 위치를 정해 주세요 (현재 위치 또는 도시)';return}d.shown=true;save();dpRun()});
}
function dpRun(quiet){
  var el=$('#dplan'),d=dpState(),out=$('#dp_out',el),L=dpCands(d);
  if(!L.length){out.innerHTML='<div class="dpres"><b>조건에 맞는 골프장을 못 찾았어요.</b><p class="small">예산이나 이동 시간을 넓혀 보세요.</p></div>';return}
  var i=Math.min(d.pick||0,L.length-1),x=L[i],c=x.c,pl=dpBuild(d,x),wk=['일','월','화','수','목','금','토'],dt=d.date;
  var col={start:'#8a8a8a',bf:'#d39b2a',prac:'#fd651e',in:'#1D9E75',tee:'#0F6E56',meal:'#D85A30',mealpick:'#D85A30',end:'#8a8a8a',warn:'#c58a1b'};
  var rows=pl.steps.map(function(s){return '<div class="dpt"><span class="dpt-t">'+(s.t==null?'':tstr(s.t))+'</span><span class="dpt-d" style="background:'+(s.k==='warn'?'transparent':col[s.k])+';border-color:'+col[s.k]+'"></span><span class="dpt-b'+(s.k==='warn'?' w':'')+(s.k==='tee'?' b':'')+'">'+esc(s.title)+(s.sub?'<small>'+esc(s.sub)+'</small>':'')+
    (s.k==='mealpick'||s.k==='meal'?dpFoodPick(x):'')+'</span></div>'}).join('');
  var we=dpWe(dt),cost=x.gf+((x.cart||0)+(x.cad||0))/d.n;
  out.innerHTML='<div class="dpres"><div class="dph"><div><span class="dptag">추천 '+(i+1)+' / '+L.length+'</span><b>'+esc(c.name)+'</b><small>'+esc(c.region+' '+c.city)+' · '+c.holes+'홀 · 차로 약 '+hm(x.t.min)+'</small></div><div class="dpcost"><small>1인 예상</small><b>'+won(cost)+'</b>'+(x.unk?'<small class="w">+ '+(x.cart==null?'카트비':'')+(x.cart==null&&x.cad==null?'·':'')+(x.cad==null?'캐디피':'')+' (공식 표 확인)</small>':'')+'</div></div>'+
   '<p class="small" style="margin:6px 0 10px">'+(we?'주말':'주중')+' 그린피 '+won(x.gf)+(x.cart!=null?' + 카트 '+won(x.cart)+' ÷ '+d.n:'')+(x.cad?' + 캐디 '+won(x.cad)+' ÷ '+d.n:'')+' · 공식 홈페이지 요금 기준'+(d.n===2&&!x.two?' · 2인 플레이 가능 여부는 골프장에 확인':'')+'</p>'+
   '<div class="dptl">'+rows+'</div>'+
   '<div class="pl-btns"><button class="aub s" id="dp_share">단톡방에 공유</button>'+(SHOW_COST?'<button class="aub" id="dp_cost">비용 나누기로 보내기</button>':'')+'<button class="aub" id="dp_info">골프장 정보·예약</button></div>'+
   (L.length>1?'<div class="dpalt"><small>다른 후보</small>'+L.map(function(y,j){return j===i?'':'<button data-dppick="'+j+'"><span><b>'+esc(y.c.name)+'</b><small>'+esc(y.c.city)+' · 차로 약 '+hm(y.t.min)+(y.pr.length?' · 연습장 있음':'')+'</small></span><span>'+won(y.gf)+'~</span></button>'}).join('')+'</div>':'')+
   '<p class="small" style="margin-top:8px">티오프 시간은 예시예요.</p></div>';
  $$('[data-dppick]',out).forEach(function(b){b.addEventListener('click',function(){d.pick=+b.getAttribute('data-dppick');save();dpRun()})});
  var fsel=$('#dp_fsel',out);if(fsel)fsel.addEventListener('change',function(){var v=fsel.value;d.food=v==='tbd'?{mode:'tbd'}:v==='own'?{mode:'own'}:{mode:'pick',id:v};d.foodFor=c.id;save();var o=$('#dp_fname',out);if(o)o.hidden=v!=='own'});
  var fo=$('#dp_fname',out);if(fo)fo.addEventListener('input',function(){d.food={mode:'own',name:fo.value};d.foodFor=c.id;save()});
  function text(){var L2=[dt.replace(/-/g,'.')+'('+wk[new Date(dt+'T00:00:00').getDay()]+') 라운딩 플랜 — '+c.name];
    pl.steps.forEach(function(s){if(s.k==='mealpick'||s.k==='meal'){var f=dpSel(x);L2.push((s.t!=null?tstr(s.t)+' ':'')+'뒤풀이 · '+(f.mode==='pick'&&PBY[f.id]?PBY[f.id].name:f.mode==='own'&&f.name?f.name:'미정'));return}if(s.k==='warn')return;L2.push((s.t!=null?tstr(s.t)+' ':'')+s.title)});
    L2.push('비용: 1인 약 '+won(cost)+' ('+d.n+'명, 공식 요금 기준'+(x.unk?', 일부 비용 별도':'')+')');
    L2.push('지도: https://map.kakao.com/link/search/'+encodeURIComponent(c.name.replace(/\s*\(.*?\)/g,'')));
    L2.push('※ 티오프는 예시 시간이고, 실제 예약가와 다를 수 있어요.');L2.push('티업메이트 '+location.origin+location.pathname);return L2.join('\n')}
  function copy(t){try{navigator.clipboard.writeText(t).then(function(){toast('복사했어요. 단톡방에 붙여 넣으세요')},function(){toast('복사하지 못했어요')})}catch(e){toast('복사하지 못했어요')}}
  $('#dp_share',out).addEventListener('click',function(){var t=text();if(navigator.share)navigator.share({title:c.name+' 라운딩',text:t}).catch(function(){});else copy(t)});
  if(SHOW_COST)$('#dp_cost',out).addEventListener('click',function(){planSet(c.id);var p=S.plan;p.date=dt;p.n=d.n;p.dayFix='';p.ed={};planFill(p);p.food=d.meal==='no'?{mode:'none'}:dpSel(x);save();planRender();var pe=$('#planner');if(pe)pe.scrollIntoView({behavior:'smooth',block:'start'})});
  $('#dp_info',out).addEventListener('click',function(){openSheet(c.id)});
  if(!quiet)out.scrollIntoView({behavior:'smooth',block:'nearest'});
}
function dpSel(x){var d=S.dplan;return (d.foodFor===x.c.id&&d.food)||x.food||{mode:'tbd'}}
function dpFoodPick(x){var f=dpSel(x);return '<select id="dp_fsel" class="pl-in"><option value="tbd"'+(f.mode==='tbd'?' selected':'')+'>미정</option>'+x.fd.filter(function(o){return !/편의점|카페/.test(foodCat(o.p))}).slice(0,10).map(function(o){return '<option value="'+esc(o.p.id)+'"'+(f.mode==='pick'&&f.id===o.p.id?' selected':'')+'>'+esc(o.p.name)+' · '+esc(foodCat(o.p))+' · '+o.d+'km</option>'}).join('')+'<option value="own"'+(f.mode==='own'?' selected':'')+'>직접 입력</option></select><input id="dp_fname" class="pl-in" placeholder="식당 이름" value="'+esc(f.name||'')+'"'+(f.mode==='own'?'':' hidden')+'>'}
/* ---------- 가격 비교 ---------- */
var CMP=window.CMP||{};
Object.keys(CMP).forEach(function(k){((CMP[k]&&CMP[k].items)||[]).forEach(function(i){['wd','we'].forEach(function(f){var v=i[f];if(v&&v.length===1)i[f]=[v[0],v[0]];if(!v||!v.length)i[f]=null})})});
var C={near:'',region:{},city:'',sort:'wd',tr:{},cap:0,fav:false,tl:0};
function man(n){var v=n/10000;return (Math.round(v*10)/10).toString().replace(/\.0$/,'')+'만'}
function rng(a){if(!a)return '–';return a[0]===a[1]?man(a[0]):man(a[0])+'~'+man(a[1])}
/* 비교 화면의 1인 총비용: 주중 최저 그린피 + 카트·캐디 1인 몫(4인 1팀). 하나라도 모르면 계산하지 않음 */
function totalPer(c,p){if(!p.it||!p.it.wd)return null;var a=share(p.d.cart),b=(window.NOCADDIE||{})[c.id]?0:share(p.d.caddie);return a==null||b==null?null:p.it.wd[0]+a+b}
function cmpPick(id){
  var d=CMP[id];if(!d)return null;
  var its=(d.items||[]).filter(function(i){return !i.to||i.to>=TODAY}).sort(function(a,b){return (a.from||'').localeCompare(b.from||'')});
  var it=its[0]||null;
  return {d:d,it:it,now:it?(!it.from||it.from<=TODAY):false};
}
function bar(a){
  if(!a)return '';
  var MAX=300000,l=Math.max(0,a[0]/MAX*100),w=Math.max(2,(a[1]-a[0])/MAX*100);
  return '<span class="rb"><i style="left:'+l+'%;width:'+w+'%"></i></span>';
}
function viewCompare(){
  var rows=ALL.filter(function(c){return CMP[c.id]});
  var regs={};rows.forEach(function(c){regs[c.region]=(regs[c.region]||0)+1});
  main.innerHTML='<section class="page"><div class="eyebrow">그린피 비교</div><h1>그린피 비교</h1>'+
  ftoolbar('cfb','<label class="qchip sortpill">'+ICO.bars+'<select id="csort" aria-label="정렬">'+[['wd','주중 그린피 낮은 순'],['wdh','주중 그린피 높은 순'],['we','주말 그린피 낮은 순'],['weh','주말 그린피 높은 순'],['tot','1인 총비용 낮은 순 (주중)'],['name','이름순 (가나다)']].concat(orgPt()?[['t','가까운 순']]:[]).map(function(x){return '<option value="'+x[0]+'"'+(C.sort===x[0]?' selected':'')+'>'+x[1]+'</option>'}).join('')+'</select></label>')+
  (C.near&&BY[C.near]?'<div class="nearbar"><b>'+esc(BY[C.near].name)+' 주변</b><button class="qchip" id="cnear">전국 보기</button></div>':'')+'<div id="cmpbody"></div></section>';
  if($('#cnear'))$('#cnear').addEventListener('click',function(){C.near='';viewCompare()});
  function ccount(){var n=rgList(C.region).length;if(C.city)n++;if(C.cap)n++;if(C.tl)n++;if(C.fav)n++;for(var k in C.tr)if(C.tr[k])n++;return n}
  function csheet(){
    var one=rgOne(C.region),cits={};rows.forEach(function(c){if(one&&c.region===one)cits[c.city]=1});
    fsheet('그린피 비교 필터',
      '<h3>지역</h3>'+rgChips(regs,C.region,'data-cr',true)+
      (one?'<div class="selects" style="margin-top:8px"><label class="sel">'+esc(one)+' 시·군 <select id="cc"><option value="">전체</option>'+Object.keys(cits).sort().map(function(r){return '<option'+(C.city===r?' selected':'')+'>'+esc(r)+'</option>'}).join('')+'</select></label></div>':'')+
      '<h3>최저가 상한 <small>· 정렬 기준 요일</small></h3>'+segHTML([[0,'상관없음'],[100000,'10만 원↓'],[150000,'15만 원↓'],[200000,'20만 원↓']],C.cap,'data-ccap')+
      '<h3>이동 시간</h3><div class="selects">'+orgSel('corg')+'</div>'+(orgPt()?segHTML([[0,'상관없음']].concat(TLIM.slice(0,3).map(function(x){return [x[0],x[1].replace(' 이내','')]})),C.tl,'data-ctl'):'')+
      '<h3>유형</h3><div class="frow">'+chipRow(C.tr,'data-ct')+'</div>'+
      '<h3>조건</h3><div class="fchk"><label><span>즐겨찾기한 곳만</span><input type="checkbox" id="cfav"'+(C.fav?' checked':'')+'></label></div>',
      $('#cmpbody')?($('#cmpbody').getAttribute('data-n')||''):'',
      function(){C.region={};C.city='';C.cap=0;C.tl=0;C.fav=false;C.tr={};upd()});
    var sh=$('#sheet');
    $$('[data-cr]',sh).forEach(function(b){b.addEventListener('click',function(){rgToggle(C.region,b.getAttribute('data-cr'));C.city='';upd()})});
    var ccs=$('#cc',sh);if(ccs)ccs.addEventListener('change',function(e){C.city=e.target.value;upd()});
    $$('[data-ccap]',sh).forEach(function(b){b.addEventListener('click',function(){C.cap=+b.getAttribute('data-ccap');upd()})});
    $$('[data-ctl]',sh).forEach(function(b){b.addEventListener('click',function(){C.tl=+b.getAttribute('data-ctl');upd()})});
    $$('[data-ct]',sh).forEach(function(b){b.addEventListener('click',function(){var k=b.getAttribute('data-ct');C.tr[k]=!C.tr[k];upd()})});
    $('#cfav',sh).addEventListener('change',function(){C.fav=this.checked;upd()});
    bindOrg('corg',function(){if(!orgPt()&&C.sort==='t')C.sort='wd';viewCompare();csheet()});
  }
  function upd(){updateCompare();fbadge('cfb',ccount());csheet()}
  $('#cfb').addEventListener('click',csheet);
  $('#csort').addEventListener('change',function(e){C.sort=e.target.value;updateCompare()});
  fbadge('cfb',ccount());
  updateCompare();
}
function crng(v){if(!v)return '<span class="na">-</span>';var f=function(n){var m=n/10000;return (Math.round(m*10)/10).toString()};return v[0]===v[1]?f(v[0]):f(v[0])+'<span class="tl">~</span><wbr>'+f(v[1])}
/* 기준 골프장과 가까운 순으로 12곳 (직선 60km 안) */
function nearSet(id){var b=BY[id],o={};if(!b||!b.pt)return null;ALL.filter(function(c){return c.pt&&CMP[c.id]}).map(function(c){return [hav(b.pt,c.pt),c.id]}).filter(function(x){return x[0]<=60}).sort(function(x,y){return x[0]-y[0]}).slice(0,12).forEach(function(x){o[x[1]]=x[0]});return o}
function updateCompare(){
  var NS=C.near?nearSet(C.near):null;
  var op=orgPt(),list=ALL.filter(function(c){if(C.fav&&!S.fav[c.id])return false;if(op&&C.tl){var t=travel(c);if(!t||t.min>C.tl)return false}return CMP[c.id]&&(!NS||c.id in NS)&&rgOk(C.region,c.region)&&(!C.city||c.city===C.city)&&matchTr(c,C.tr)}).map(function(c){return {c:c,p:cmpPick(c.id)}});
  var num=list.filter(function(x){return x.p.it}),live=list.filter(function(x){return !x.p.it});
  var k=/^we/.test(C.sort)?'we':'wd',desc=/h$/.test(C.sort);
  if(C.cap){num=num.filter(function(x){var a=x.p.it[k];return a&&a[0]<=C.cap})}
  if(C.sort==='tot')num.sort(function(a,b){var x=totalPer(a.c,a.p),y=totalPer(b.c,b.p);var p=partHoles(a.c)||isShort(a.c)?1:0,q=partHoles(b.c)||isShort(b.c)?1:0;return p-q||(x==null?2e9:x)-(y==null?2e9:y)||a.c.name.localeCompare(b.c.name,'ko')});
  else if(C.sort==='name')num.sort(function(a,b){return a.c.name.localeCompare(b.c.name,'ko')});
  else if(C.sort==='t')num.sort(function(a,b){var x=travel(a.c),y=travel(b.c);return (x?x.min:2e9)-(y?y.min:2e9)});
  else num.sort(function(a,b){var x=a.p.it[k]?a.p.it[k][desc?1:0]:null,y=b.p.it[k]?b.p.it[k][desc?1:0]:null;if(x==null&&y==null)return a.c.name.localeCompare(b.c.name,'ko');if(x==null)return 1;if(y==null)return -1;return (desc?y-x:x-y)||a.c.name.localeCompare(b.c.name,'ko')});
  var h='',cb=$('#cmpbody');if(cb)cb.setAttribute('data-n',num.length);
  if(num.length)h+='<p class="cnote">각 골프장 <b>공식 홈페이지</b> 요금이에요. 출처 링크는 골프장을 누르면 볼 수 있어요. 총비용은 주중 최저 그린피에 4인 1팀의 카트·캐디 1인 몫을 더한 값이에요. 총비용순에서는 18홀 골프장을 먼저 보여 줘요.</p>';
  if(num.length&&window.innerWidth<820){
    h+='<div class="clist"><div class="clh"><span>골프장 (단위 만 원)</span><span>주중</span><span>주말</span></div>'+num.map(function(x){var it=x.p.it;return '<button class="ccard crow" data-id="'+x.c.id+'"><span class="crn"><strong>'+esc(x.c.name)+'</strong><small>'+esc(x.c.city)+(NS?(x.c.id===C.near?' · 지금 본 곳':' · '+Math.round(NS[x.c.id])+'km'):'')+' · '+esc(x.c.type)+(x.c.holes&&x.c.holes!==18?' '+x.c.holes+'홀':'')+(partHoles(x.c)?' <i class="badge nine">'+partHoles(x.c)+'홀 요금</i>':'')+'</small><small class="crb">기준 '+esc(it.label)+(x.p.now?'':' <i>적용 예정</i>')+(totalPer(x.c,x.p)!=null?'<em>1인 총 '+man1(totalPer(x.c,x.p))+'원</em>':'')+'</small></span><b>'+crng(it.wd)+'</b><b>'+crng(it.we)+'</b></button>'}).join('')+'</div>';
  }else if(num.length){
    h+='<div class="tscroll"><table class="fee cmp"><thead><tr><th>골프장</th><th>주중 그린피</th><th>주말·공휴일 그린피</th><th>카트 · 캐디</th><th>기준</th></tr></thead><tbody>'+
    num.map(function(x){
      var d=x.p.d,it=x.p.it;
      return '<tr><th><a href="javascript:void(0)" data-id="'+x.c.id+'">'+esc(x.c.name)+'</a><br><small>'+esc(x.c.city)+(NS?(x.c.id===C.near?' · 지금 본 곳':' · '+Math.round(NS[x.c.id])+'km'):'')+' · '+esc(x.c.type)+(x.c.holes?' · '+x.c.holes+'홀':'')+'</small></th>'+
      '<td><b>'+rng(it.wd)+'</b>'+bar(it.wd)+'</td><td><b>'+rng(it.we)+'</b>'+bar(it.we)+'</td>'+
      '<td class="l">카트 '+esc(d.cart||'공식 표 참고')+'<br>캐디 '+esc(d.caddie||'공식 표 참고')+'</td>'+
      '<td class="l"><span class="tag '+(x.p.now?'off':'ext')+'">'+(x.p.now?'적용 중':'적용 예정')+'</span>'+(d.recheck?' <span class="tag ref">재확인 예정</span>':'')+'<br>'+esc(it.label)+'<br><small>'+esc(d.basis)+'</small><br><a class="src" href="'+esc(d.src)+'" rel="noopener">공식 출처</a></td></tr>';
    }).join('')+'</tbody></table></div>';
  }
  if(live.length){
    h+='<details class="cfold"><summary>실시간 요금제 골프장 '+live.length+'곳 <small>숫자 요금표 없음</small></summary>'+
    live.map(function(x){return '<div class="near"><a href="javascript:void(0)" data-id="'+x.c.id+'"><span>'+esc(x.c.name)+'</span><small>'+esc(x.c.city)+'</small></a></div>'}).join('')+'</details>';
  }
  if(!list.length)h='<div class="empty">조건에 맞는 비교 대상이 없어요.</div>';
  $('#cmpbody').innerHTML=h;
}

/* ---------- 라우팅 ---------- */
var VIEWS={home:viewFind,map:viewFind,log:viewLog,mymap:viewMine,list:viewHome,compare:viewCompare,practice:function(){viewPlaces('practice')},food:function(){viewPlaces('food')},events:viewEvents,my:viewMy};
function current(){var h=(location.hash||'').replace('#','');return VIEWS[h]?h:'home'}
function render(){
  var v=current();document.body.setAttribute('data-v',v==='map'?'home':v);VIEWS[v]();if(v==='events')v='list';if(v==='map')v='home';
  $$('.topnav [data-go]').forEach(function(b){var g=b.getAttribute('data-go');b.classList.toggle('on',g===v)});
  $$('.bnav [data-go]').forEach(function(b){var g=b.getAttribute('data-go');b.classList.toggle('on',g===v||(g==='home'&&v==='mymap')||(g==='list'&&/^(compare|practice|food)$/.test(v))||(g==='log'&&v==='my'))});
  window.scrollTo(0,0);
}
document.addEventListener('click',function(e){
  if(e.target.closest('a[href^="javascript"]'))e.preventDefault();
  var go=e.target.closest('[data-go]');
  if(go){e.preventDefault();closeSheet();var g=go.getAttribute('data-go');if(g==='compare')C.near='';if(location.hash==='#'+g)render();else location.hash='#'+g;return}
  if(e.target.closest('[data-close]')){closeSheet();return}
  var lg=e.target.closest('[data-log]');if(lg){openLog(lg.getAttribute('data-log'));return}
  var cm=e.target.closest('[data-cmp]');if(cm){var cc=BY[cm.getAttribute('data-cmp')];C.region={};C.city='';C.tr={};C.cap=0;C.tl=0;C.fav=false;C.near=cc.id;closeSheet();if(location.hash==='#compare')render();else location.hash='#compare';return}
  var re=e.target.closest('[data-redit]');if(re){var er=S.rounds.filter(function(r){return r.id===re.getAttribute('data-redit')})[0];if(er)openLog(er.cid,{r:er,back:!!$('#rnew',$('#sheet'))&&!$('#overlay').hidden});return}
  var dl=e.target.closest('[data-rdel]');
  if(dl){if(dl.getAttribute('data-arm')!=='1'){dl.setAttribute('data-arm','1');dl.textContent='한 번 더 누르면 삭제';setTimeout(function(){if(dl.isConnected){dl.removeAttribute('data-arm');dl.textContent='삭제'}},3000);return}
    var rid=dl.getAttribute('data-rdel'),rr=S.rounds.filter(function(r){return r.id===rid})[0];S.rounds=S.rounds.filter(function(r){return r.id!==rid});S.del[rid]=1;save();toast('삭제했어요');
    if(rr&&$('#rnew',$('#sheet'))&&!$('#overlay').hidden)openSheet(rr.cid);else{closeSheet();render()}return}
  var bk=e.target.closest('[data-bk]');
  if(bk){var f=bk.closest('.rf'),dirty=f&&($('#rtot',f).value||$('#rcost',f).value||$('#rphv',f).children.length||$('#rmemo',f).value);
    if(dirty&&!bk.getAttribute('data-arm')){bk.setAttribute('data-arm','1');bk.textContent='입력한 내용은 사라져요. 한 번 더 누르면 이동';return}
    closeSheet();S.bkJump=1;if(location.hash==='#my')render();else location.hash='#my';return}
  var pid=e.target.closest('[data-pid]');if(pid){openPlace(pid.getAttribute('data-pid'));return}
  var inf=e.target.closest('[data-info]');if(inf){closeSheet();openSheet(inf.getAttribute('data-info'));return}
  var id=e.target.closest('.place[data-id],.pkcard[data-id],.ccard[data-id],.ev [data-id],.cmp [data-id],.near [data-id]');
  if(id&&!e.target.closest('svg')){if(id.closest('#sheet'))return;closeSheet();openSheet(id.getAttribute('data-id'))}
});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){legendOpen(false);closeSheet()}});
window.addEventListener('hashchange',function(){closeSheet();render()});
render();
function openShared(t,img,kind){
  var sc=TMScan.parse(t,ALL,TODAY);
  kind=kind||(sc.holes.length||sc.pars.length||sc.rel||/스\s*코\s*어|타\s*수|\bPAR\b/i.test(t)?'score':'book');
  if(kind==='score')openLog('');else bkForm();
  var sh=$('#sheet');
  if(kind==='score')sh.scanText(t);else sh.fillShared(t,img);
  var sw=document.createElement('button');sw.type='button';sw.className='lnk';sw.textContent=kind==='score'?'스코어가 아니라 예약이에요':'예약이 아니라 스코어 기록이에요';
  sw.addEventListener('click',function(){openShared(t,img,kind==='score'?'book':'score')});
  $(kind==='score'?'#scmsg':'#bkmsg',sh).after(sw);
}
/* 안드로이드 홈 화면 앱에서 '공유'로 받은 사진·글 (sw.js가 잠시 담아 둠) */
if(/[?&]shared=1/.test(location.search)&&window.caches){
  try{history.replaceState(null,'',location.pathname+'#log')}catch(e){}
  caches.open('tm-share').then(function(c){
    return Promise.all([c.match('/shared-image'),c.match('/shared-text')]).then(function(r){
      return Promise.all([r[0]&&r[0].blob(),r[1]&&r[1].text()]).then(function(v){
        c.delete('/shared-image');c.delete('/shared-text');if(!v[0]&&!v[1])return;
        render();
        if(!v[0])return openShared(v[1],false);
        toast('공유한 사진을 읽는 중이에요. 잠시만 기다려 주세요');
        return TMScan.read(v[0]).then(function(t){openShared(t,true)})})})}).catch(function(){toast('공유한 내용을 읽지 못했어요')});
}
})();

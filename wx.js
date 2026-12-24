(function(){
function esc(s){return String(s).replace(/[&<>"']/g,function(m){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]})}
function kstToday(){try{return new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul'}).format(new Date())}catch(e){var d=new Date(Date.now()+9*3600*1000);return d.toISOString().slice(0,10)}}
var WI={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',part:'<circle cx="8" cy="8" r="3"/><path d="M8 1.5v1.5M1.5 8H3M3.4 3.4l1 1M12.6 3.4l-1 1"/><path d="M9 20h8a3.5 3.5 0 0 0 .5-7 5 5 0 0 0-9.5 1A3 3 0 0 0 9 20z"/>',cloud:'<path d="M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9.5 3.8 3.8 0 0 0 7 18z"/>',fog:'<path d="M4 7h12M8 11h12M4 15h13M8 19h9"/>',driz:'<path d="M7 14h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 5.5 3.8 3.8 0 0 0 7 14z"/><path d="M9 18v2M15 18v2"/>',rain:'<path d="M7 14h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 5.5 3.8 3.8 0 0 0 7 14z"/><path d="M8 17l-1.5 4M12.5 17L11 21M17 17l-1.5 4"/>',snow:'<path d="M7 14h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 5.5 3.8 3.8 0 0 0 7 14z"/><path d="M8 18h.01M12 18h.01M16 18h.01M10 21h.01M14 21h.01"/>',storm:'<path d="M7 14h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 5.5 3.8 3.8 0 0 0 7 14z"/><path d="M13 15l-3 4h4l-3 4"/>'};
function ic(k){return '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="'+(k==='sun'||k==='part'?'#c97a14':'#21573d')+'" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+WI[k]+'</svg>'}
function desc(c){
  if(c===0)return [ic('sun'),'맑음'];if(c===1||c===2)return [ic('part'),'대체로 맑음'];if(c===3)return [ic('cloud'),'흐림'];
  if(c===45||c===48)return [ic('fog'),'안개'];if(c>=51&&c<=57)return [ic('driz'),'이슬비'];if(c>=61&&c<=67)return [ic('rain'),'비'];
  if(c>=71&&c<=77)return [ic('snow'),'눈'];if(c>=80&&c<=82)return [ic('driz'),'소나기'];if(c===85||c===86)return [ic('snow'),'눈 소나기'];
  if(c>=95)return [ic('storm'),'뇌우'];return['·','–']}
function nearest(W,pt){
  var best=null,bd=1e9;
  for(var k in W.cells){var p=k.split(',');var dy=pt[0]-parseFloat(p[0]),dx=(pt[1]-parseFloat(p[1]))*0.8,d=dy*dy+dx*dx;if(d<bd){bd=d;best=k}}
  return bd<0.25?W.cells[best]:null}
var DOW='일월화수목금토',LIVE={};
function box(c,cell,note){
  var today=kstToday(),days=[],out='';
  if(cell)for(var i=0;i<cell.t.length;i++){if(cell.t[i]>=today&&days.length<7)days.push(i)}
  if(!days.length)return '<p class="hint">'+(note||(c.pt?'예보를 불러오지 못했어요.':'위치 좌표가 없어 예보를 표시하지 못해요.'))+'</p>';
  out='<div class="wx">';
  days.forEach(function(i){
    var d=desc(cell.c[i]),t=cell.t[i],md=parseInt(t.slice(5,7),10)+'/'+parseInt(t.slice(8,10),10);
    var ofs=Math.round((new Date(t+'T00:00:00Z')-new Date(today+'T00:00:00Z'))/86400000);
    var lab=ofs===0?'오늘':ofs===1?'내일':DOW.charAt(new Date(t+'T00:00:00Z').getUTCDay())+'요일';
    out+='<div><strong>'+lab+' <em>'+md+'</em></strong><span class="wi" title="'+esc(d[1])+'">'+d[0]+'</span><b>'+Math.round(cell.hi[i])+'° <i>/ '+Math.round(cell.lo[i])+'°</i></b><small>'+esc(d[1])+'<br>강수 '+(cell.p[i]==null?'–':cell.p[i]+'%')+'<br>바람 '+(cell.w[i]==null?'–':(cell.w[i]/3.6).toFixed(1)+'m/s')+'</small></div>'});
  return out+'</div>'+(note?'<p class="hint">'+note+'</p>':'')+'<p class="hint">출처: Open-Meteo</p>'}
function saved(c){var W=window.WEATHER;return (W&&W.cells&&c.pt)?nearest(W,c.pt):null}
window.wxHTML=function(c,fallbackHref){
  return '<div class="blk"><h3><span class="n">3</span>일주일 날씨</h3><div id="wxbox">'+(LIVE[c.id]?box(c,LIVE[c.id].cell):box(c,saved(c),c.pt?'일주일 예보를 불러오는 중이에요.':''))+'</div>'+
   '<a class="cta ghost" href="'+fallbackHref+'" rel="noopener">'+esc(c.city)+' 날씨 더 보기 <span>→</span></a></div>'};
/* 상세를 열 때 골프장 좌표로 7일 예보를 받아 온다. 30분 동안 다시 쓰고, 실패하면 저장된 예보를 보여 준다. */
window.wxLive=function(c){
  if(!c.pt)return;
  var el=document.getElementById('wxbox'),L=LIVE[c.id];
  if(L&&Date.now()-L.at<18e5)return;
  function show(cell,note){if(el&&el.isConnected)el.innerHTML=box(c,cell,note)}
  var ac=window.AbortController?new AbortController():null,tm=setTimeout(function(){if(ac)ac.abort()},8000);
  fetch('https://api.open-meteo.com/v1/forecast?latitude='+c.pt[0].toFixed(2)+'&longitude='+c.pt[1].toFixed(2)+'&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max&timezone=Asia%2FSeoul&forecast_days=7',{signal:ac?ac.signal:undefined,referrerPolicy:'no-referrer'})
   .then(function(r){if(!r.ok)throw 0;return r.json()})
   .then(function(j){var d=j.daily,cell={t:d.time,c:d.weather_code,hi:d.temperature_2m_max,lo:d.temperature_2m_min,p:d.precipitation_probability_max,w:d.wind_speed_10m_max};LIVE[c.id]={at:Date.now(),cell:cell};show(cell)})
   .catch(function(){if(L)show(L.cell);else show(saved(c),'일주일 예보를 불러오지 못했어요.')})
   .then(function(){clearTimeout(tm)})};
})();

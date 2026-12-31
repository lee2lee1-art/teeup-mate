(function(){
function esc(s){return String(s).replace(/[&<>"']/g,function(m){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]})}
function kstToday(){try{return new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul'}).format(new Date())}catch(e){var d=new Date(Date.now()+9*3600*1000);return d.toISOString().slice(0,10)}}
function desc(c){
  if(c===0)return['☀️','맑음'];if(c===1||c===2)return['🌤️','대체로 맑음'];if(c===3)return['☁️','흐림'];
  if(c===45||c===48)return['🌫️','안개'];if(c>=51&&c<=57)return['🌦️','이슬비'];if(c>=61&&c<=67)return['🌧️','비'];
  if(c>=71&&c<=77)return['🌨️','눈'];if(c>=80&&c<=82)return['🌦️','소나기'];if(c===85||c===86)return['🌨️','눈 소나기'];
  if(c>=95)return['⛈️','뇌우'];return['·','–']}
function nearest(W,pt){
  var best=null,bd=1e9;
  for(var k in W.cells){var p=k.split(',');var dy=pt[0]-parseFloat(p[0]),dx=(pt[1]-parseFloat(p[1]))*0.8,d=dy*dy+dx*dx;if(d<bd){bd=d;best=k}}
  return bd<0.25?W.cells[best]:null}
var LB=['오늘','내일','모레'];
window.wxHTML=function(c,fallbackHref){
  var W=window.WEATHER,out='<div class="blk"><h3><span class="n">3</span>3일 날씨</h3>';
  var cell=(W&&W.cells&&c.pt)?nearest(W,c.pt):null,today=kstToday(),days=[];
  if(cell){for(var i=0;i<cell.t.length;i++){if(cell.t[i]>=today&&days.length<3)days.push(i)}}
  if(!days.length){
    out+='<p class="hint">'+(c.pt?'예보 데이터를 갱신하는 중입니다. 아래 링크에서 확인해 주세요.':'이 골프장은 위치 좌표가 아직 없어 예보를 표시하지 못합니다.')+'</p>';
  }else{
    out+='<div class="wx">';
    days.forEach(function(i,n){
      var d=desc(cell.c[i]),t=cell.t[i],md=parseInt(t.slice(5,7),10)+'/'+parseInt(t.slice(8,10),10);
      var lab=(t===today?'오늘':(n===0?'오늘':LB[n]));
      var ofs=Math.round((new Date(t+'T00:00:00Z')-new Date(today+'T00:00:00Z'))/86400000);
      lab=ofs===0?'오늘':ofs===1?'내일':ofs===2?'모레':md;
      out+='<div><strong>'+esc(lab)+' <em>'+md+'</em></strong><span class="wi" title="'+esc(d[1])+'">'+d[0]+'</span><b>'+Math.round(cell.hi[i])+'° <i>/ '+Math.round(cell.lo[i])+'°</i></b><small>'+esc(d[1])+'<br>강수 '+(cell.p[i]==null?'–':cell.p[i]+'%')+' · 바람 '+(cell.w[i]==null?'–':(cell.w[i]/3.6).toFixed(1)+'m/s')+'</small></div>';
    });
    out+='</div>';
    var up=W.updated?String(W.updated):'';
    out+='<p class="hint">출처: '+(W.source==='kma'?'기상청 단기예보':'Open-Meteo 예보')+'(약 25km 간격 기준, 골프장 현지와 차이가 있을 수 있음)'+(up?' · 갱신 '+esc(up)+' (KST)':'')+'</p>';
  }
  out+='<a class="cta ghost" href="'+fallbackHref+'" rel="noopener">'+esc(c.city)+' 날씨 더 보기 <span>→</span></a></div>';
  return out;
};
})();

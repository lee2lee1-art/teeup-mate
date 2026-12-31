/* 스코어카드 불러오기: 사진은 이 기기 안에서 글자를 읽고(Tesseract.js), 글에서 날짜·골프장·홀별 타수를 찾아요.
   읽은 값은 입력칸에 채우기만 하고, 저장은 사용자가 확인한 뒤 직접 눌러요. */
(function(root){
var LIB='https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';

function norm(s){return String(s||'').toLowerCase().replace(/[\s·•\-_.&()]/g,'').replace(/컨트리클럽|골프클럽|골프장|골프앤리조트|골프리조트|컨트리|클럽|countryclub|golfclub|c\.?c|g\.?c/g,'')}
/* 이름이 같은 골프장은 코스 이름으로 구분 (출처: 각 골프장 공식 코스·요금 안내) */
var SUBC=[[/몽베르/,/망무|무봉|오똔|이베르/,/비회원제/],[/몽베르/,/명성산?|쁘렝|에떼/,/\(회원제/],[/클럽72/,/하늘/,/하늘/],[/클럽72/,/레이크|클래식|오션|바다/,/바다/]];
function bySub(list,sub){
  if(list.length<2||!sub)return list;var o=list;
  SUBC.forEach(function(r){if(r[1].test(sub)&&list.every(function(c){return r[0].test(c.name)}))o=list.filter(function(c){return r[2].test(c.name)})});
  return o.length?o:list;
}
/* 카드 제목 → 골프장. 같은 이름이 여럿이면 후보를 돌려줘 고르게 함 */
function matchCourse(title,courses){
  var raw=String(title||'').replace(/\((구|노캐디)[^)]*\)?/g,' '),t=norm(raw.replace(/[가-힣]\s?[프므]\s?클럽/,'골프클럽')).replace(/[^0-9a-z가-힣]/g,''),L=(courses||[]).map(function(c){return {id:c.id,name:c.name,k:norm(String(c.name).replace(/\([^)]*\)/g,''))}});
  if(t.length<2)return [];
  var ex=L.filter(function(c){return c.k===t});if(ex.length)return ex;
  var inn=L.filter(function(c){return c.k.length>1&&t.indexOf(c.k)>=0}).sort(function(a,b){return b.k.length-a.k.length});
  if(inn.length&&inn[0].k.length>=3)return inn.filter(function(c){return c.k===inn[0].k});
  var out=t.length>=3?L.filter(function(c){return c.k.indexOf(t)>=0}):[];if(out.length)return out.slice(0,4);
  function ed(a,b){var p=[],i,j;for(j=0;j<=b.length;j++)p[j]=j;for(i=1;i<=a.length;i++){var q=[i];for(j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=q}return p[b.length]}
  var best=9,near=[];L.forEach(function(c){if(Math.min(c.k.length,t.length)<4)return;var e=ed(c.k,t);if(e>Math.max(1,Math.floor(t.length/5)))return;if(e<best){best=e;near=[]}if(e===best)near.push(c)});
  return near.slice(0,4);
}
function findCourse(text,courses){
  var t=norm(text),best=null,len=1;
  (courses||[]).forEach(function(c){var k=norm(c.name);if(k.length>len&&t.indexOf(k)>=0){best=c.id;len=k.length}});
  return best;
}
function findDate(text,today){
  var re=/(20\d{2}|\b\d{2})\s*[.\-\/년]\s*(\d{1,2})\s*[.\-\/월]\s*(\d{1,2})/g,m;
  while((m=re.exec(text))){var y=+m[1];if(y<100)y+=2000;var mo=+m[2],d=+m[3];
    if(y<2000||mo<1||mo>12||d<1||d>31)continue;
    var s=y+'-'+(mo<10?'0':'')+mo+'-'+(d<10?'0':'')+d;if(!today||s<=today)return s}
  /* 연도 없이 '12월 20일'만 있으면 가장 가까운 지난 날짜 */
  if(today&&(m=/(?<![\d.])(\d{1,2})\s*월\s*(\d{1,2})\s*일/.exec(text))&&+m[1]>=1&&+m[1]<=12&&+m[2]>=1&&+m[2]<=31){var md=('0'+m[1]).slice(-2)+'-'+('0'+m[2]).slice(-2),y0=+today.slice(0,4);return (y0+'-'+md<=today?y0:y0-1)+'-'+md}
  /* 점이 빠져 '2612271758'처럼 읽힌 날짜·시각 */
  if(today&&(m=/(?<!\d)(2\d)(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])(?:[01]\d|2[0-3])[0-5]\d(?!\d)/.exec(text))){var s2='20'+m[1]+'-'+m[2]+'-'+m[3];if(s2<=today)return s2}
  return '';
}
function sum(a){return a.reduce(function(x,y){return x+y},0)}
/* 표 선을 '|'로 읽거나 0·1을 글자로 읽은 것을 바로잡음 */
function clean(line){
  var l=String(line).replace(/[−–—]/g,'-').replace(/[|\[\]{}()○●◎□■△▲_=:;,'"`~]/g,' ');
  if((l.match(/\d/g)||[]).length>=5)l=l.replace(/(^|\s)[Oo](?=\s|$)/g,'$10').replace(/(^|\s)[Il!](?=\s|$)/g,'$11');
  return l;
}
/* 한 줄에서 아홉 홀 묶음을 꺼냄 (소계가 있으면 맞춰 보고, 전·후반이 한 줄이면 두 묶음) */
function nines(line){
  var tk=line.match(/[+\-]?\d+/g);if(!tk||tk.length<9)return [];
  var all=tk.map(Number),signed=tk.some(function(x){return /^[+\-]/.test(x)}),out=[],i=0;
  while(i+9<=all.length){var v=all.slice(i,i+9),s=all[i+9];
    if(s!==undefined&&sum(v)===s&&v.every(function(x){return x>=1&&x<=15})){out.push({v:v,sum:s});i+=10}else i++}
  if(out.length)return out.slice(0,2).map(function(o){o.signed=signed;return o});
  if(all.length>=18){var t=all.slice();if(t[9]>=20)t.splice(9,1);return [{v:t.slice(0,9),signed:signed},{v:t.slice(9,18),signed:signed}]}
  var vals=all.length>=10&&all[all.length-1]>=20?all.slice(-10,-1):all.slice(-9);
  return [{v:vals,signed:signed}];
}
var LABEL=/^(out|in|par|hole|total|tot|putt?s?|파|홀|합계|전반|후반|퍼트|퍼팅|스코어|타수|거리|hdcp|hcp|핸디캡?)$/i;
function nameOf(line){var m=/^\s*([가-힣]{2,4}|[가-힣]|[A-Za-z]{2,10})(?=[\s*+\-\d])/.exec(line);return m&&!LABEL.test(m[1])?m[1]:''}
function isHoleNo(v){return v.every(function(x,i){return x===i+1})||v.every(function(x,i){return x===i+10})}
function parse(text,courses,today){
  if(last&&last.grid&&last.text===text){var o=parseText(text,courses,today),g=last.grid;applyGrid(o,g);
    if(g.type==='card'){var m=bySub(matchCourse(g.title,courses),g.sub);o.date=g.date||'';o.cost=0;o.cn=g.cn||[];o.cid=m.length===1?m[0].id:null;o.cands=m.length>1?m:[]}
    return o}
  return parseText(text,courses,today);
}
function parseText(text,courses,today){
  var src=String(text||''),out={date:findDate(src,today),cid:findCourse(src,courses),total:0,holes:[],pars:[],putts:0,cost:0,players:[],mates:[]};
  var pars=[],puttRows=[],players=[],seen={},vert=[],m;
  src.split(/\n+/).forEach(function(raw){
    var line=clean(raw);
    /* 홀마다 한 줄인 형식: '1번홀 파4 5타 퍼팅2' */
    if((m=/^\s*(\d{1,2})\s*(?:번\s*홀|번|홀|H\b)\s*(?:파|PAR|P)?\s*([3-6])\s+(\d{1,2})\s*타?(?:\s*(?:퍼트|퍼팅|P)?\s*([0-6])\s*(?:퍼트|퍼팅)?)?\s*$/i.exec(line))&&+m[1]>=1&&+m[1]<=18){vert[m[1]-1]={p:+m[2],s:+m[3],u:m[4]===undefined?null:+m[4]};return}
    var list=nines(line);if(!list.length)return;
    var isPutt=/퍼\s*트|퍼\s*팅|putt/i.test(line),name=nameOf(line),used=0;
    list.forEach(function(n,k){
      var v=n.v;if(isHoleNo(v))return;
      if(isPutt){if(v.every(function(x){return x>=0&&x<=6}))puttRows.push(v);return}
      var block=list.length===2?k:Math.max(0,pars.length-1);
      var looksPar=v.every(function(x){return x>=3&&x<=6})&&sum(v)>=34&&sum(v)<=38;
      if(looksPar&&(/par|파/i.test(line)||(!name&&(list.length===2||!pars[block]||(seen[block]||0)>0)&&pars.length<2))){if(pars.length<2)pars.push(v);return}
      if(list.length===1)block=Math.max(0,pars.length-1);
      /* 파 기준 표기(0, +1, -1)는 파를 더해 타수로 바꿈 */
      var rel=v.every(function(x){return x>=-3&&x<=9})&&(n.signed||v.indexOf(0)>=0||sum(v)<27);
      if(rel){var p=pars[block];if(!p){out.needPar=true;return}v=v.map(function(x,i){return p[i]+x})}
      else if(!v.every(function(x){return x>=1&&x<=15}))return;
      var row=seen[block]||0;
      /* 파 줄이 없으면 나온 순서대로 전반·후반 */
      if(!pars.length&&!name&&list.length===1){block=players[0]&&players[0].b[0]?1:0;row=0}
      var key=name||('#'+row),pl=players.filter(function(x){return x.n===key})[0];
      if(!pl){pl=name&&players[row]&&players[row].n.charAt(0)==='#'?players[row]:null;if(pl)pl.n=key;else{pl={n:key,b:[]};players.push(pl)}}
      if(!pl.b[block]){pl.b[block]=v;used=1}
      if(list.length===2)seen[k]=row+1;
    });
    if(used&&list.length===1){var bl=Math.max(0,pars.length-1);seen[bl]=(seen[bl]||0)+1}
  });
  out.players=players.slice(0,4).map(function(p){var h=[].concat(p.b[0]||[],p.b[1]||[]);return {n:p.n.charAt(0)==='#'?'':p.n,holes:h,total:sum(h)}});
  out.pars=[].concat.apply([],pars.slice(0,2));
  if(vert.filter(Boolean).length>=9){
    var vs=[];for(var i=0;i<18;i++)if(vert[i])vs.push(vert[i]);
    out.pars=vs.map(function(x){return x.p});out.players=[{n:'',holes:vs.map(function(x){return x.s}),total:sum(vs.map(function(x){return x.s}))}];
    if(vs.every(function(x){return x.u!==null}))out.putts=sum(vs.map(function(x){return x.u}));
  }
  if(out.players.length){out.holes=out.players[0].holes;out.mates=out.players.slice(1)}
  if(puttRows.length)out.putts=sum([].concat.apply([],puttRows.slice(0,2)));
  if((m=/(?:퍼[ \t]*트|퍼[ \t]*팅|putts?)[ \t]*(?:수|합계|total)?[ \t]*[:：]?[ \t]*(\d{2})(?![ \t]*[\d번홀])/i.exec(src)))out.putts=+m[1];
  /* 글로 적은 동반자: '동반자: 김철수 92, 이영희 101' */
  if(!out.mates.length&&(m=/동반자?\s*[:：]?\s*([^\n]+)/.exec(src))){var r=/([가-힣]{2,4}|[A-Za-z]{2,10})\s*(\d{2,3})?/g,x;
    while((x=r.exec(m[1]))&&out.mates.length<3&&!/^(비용|스코어|퍼팅|퍼트|메모|금액|결제|총)/.test(x[1]))out.mates.push({n:x[1],holes:[],total:x[2]?+x[2]:0})}
  if((m=/(?:총\s*(?:비용|금액|결제\s*금액)|결제\s*금액|1\s*인\s*(?:총\s*)?(?:비용|금액|요금)|비용)\s*[:：]?\s*(?:약\s*)?(\d{1,3}(?:,\d{3})+|\d{4,7}|\d{1,3}(?:\.\d)?\s*만)\s*원?/.exec(src))){
    var c=/만/.test(m[1])?Math.round(parseFloat(m[1])*10000):+m[1].replace(/,/g,'');if(c>=1000&&c<=3000000)out.cost=c}
  if((m=/(?:total|tot|합계|총타수?|총\s*스코어|타수|스코어)\D{0,8}?(\d{2,3})(?![\d,])/i.exec(src))&&+m[1]>=50&&+m[1]<=200)out.total=+m[1];
  if(out.holes.length===18)out.total=sum(out.holes);
  return out;
}

/* ---------- 칸 단위 읽기: 실제 앱 화면(스마트스코어 카드, 골프존 스코어표) ---------- */
function pixels(cv){var d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data,W=cv.width,H=cv.height;
  return {W:W,H:H,lum:function(x,y){var i=(y*W+x)*4;return (d[i]*3+d[i+1]*6+d[i+2])/10},
    lo:function(x,y){var i=(y*W+x)*4;return Math.min(d[i],d[i+1],d[i+2])},rgb:function(x,y){var i=(y*W+x)*4;return [d[i],d[i+1],d[i+2]]},
    sat:function(x,y){var i=(y*W+x)*4;return Math.max(d[i],d[i+1],d[i+2])-Math.min(d[i],d[i+1],d[i+2])}}}
/* 켜진 위치들을 구간 [시작,끝]으로 묶음 */
function runs(n,on,gap){var out=[],a=-1,last=-1;for(var i=0;i<n;i++)if(on(i)){if(a<0)a=i;else if(i-last>gap){out.push([a,last]);a=i}last=i}if(a>=0)out.push([a,last]);return out}
/* 골프존 형: 어두운 머리줄(HOLE 1~9 T) 아래 Par·Score·Putt 줄 */
function zonGrid(px){
  var W=px.W,H=px.H,bands=runs(H,function(y){var n=0;for(var x=0;x<W;x+=4)if(px.lum(x,y)<125)n++;return n>W/4*0.6},1).filter(function(b){var h=b[1]-b[0];return h>W*0.035&&h<W*0.11});
  var out=[];
  bands.slice(0,2).forEach(function(b){
    var mid=(b[0]+b[1])>>1,ys=b[0]+4,dx=runs(W,function(x){return px.lum(x,ys)<125},W*0.01).sort(function(a,c){return (c[1]-c[0])-(a[1]-a[0])})[0];if(!dx)return;
    var blobs=runs(dx[1]-dx[0]-6,function(i){var x=dx[0]+3+i,n=0,t=0;for(var y=b[0]+6;y<b[1]-6;y++,t++)if(px.lum(x,y)>185)n++;return n>0&&n<t*0.85},W*0.014).map(function(r){return [r[0]+dx[0]+3,r[1]+dx[0]+3]});
    if(blobs.length!==11)return;
    var cx=blobs.map(function(r){return (r[0]+r[1])/2}),step=(cx[9]-cx[1])/8;
    var end=Math.min(H-1,b[1]+Math.round(W*0.4));
    var rows=runs(end-b[1]-4,function(i){var y=b[1]+4+i;for(var x=Math.round(cx[0]-W*0.05);x<cx[0]+W*0.05;x++)if(x>=0&&px.lum(x,y)<170&&px.sat(x,y)<50)return true;return false},3)
      .filter(function(r){return r[1]-r[0]>W*0.012&&r[1]-r[0]<W*0.045}).map(function(r){return b[1]+4+(r[0]+r[1])/2});
    if(rows.length<2)return;
    function cell(c,y,wide){var hw=step*(wide?0.42:0.3),hh=W*0.02;return {x:c-hw,y:y-hh,w:hw*2,h:hh*2,dark:true}}
    out.push({par:cx.slice(1,10).map(function(c){return cell(c,rows[0])}),parT:cell(cx[10],rows[0],1),
      score:cx.slice(1,10).map(function(c){return cell(c,rows[1])}),scoreT:cell(cx[10],rows[1],1),
      putt:rows[2]?cx.slice(1,10).map(function(c){return cell(c,rows[2])}):null});
  });
  return out.length?{type:'zon',halves:out}:null;
}
/* 스마트스코어 카드 형: 사진 위 흰 테두리 칸 아홉 개 + 합계 칸 */
/* 스마트스코어: 숫자 위의 점은 파3, 가로선은 파5, 표시가 없으면 파4 */
function parMark(px,x,y,cw,h){
  var x0=Math.round(x+cw*0.2),x1=Math.round(x+cw*0.8),y0=Math.round(y+h*0.04),n=Math.round(h*0.22),
    on=function(i,j){return px.lum(i,j)>175&&px.sat(i,j)<70};
  var rows=runs(n,function(i){for(var a=x0;a<x1;a++)if(on(a,y0+i))return true;return false},1);
  /* 배경이 밝아 표시와 구분되지 않으면 짐작하지 않음 */
  if(!rows.length)return 4;if(rows.length>1||rows[0][1]>=n-1||rows[0][1]-rows[0][0]>=h*0.14)return 0;
  var j=y0+((rows[0][0]+rows[0][1])>>1),w=runs(x1-x0,function(i){return on(x0+i,j)},1);
  if(w.length!==1)return 0;var f=(w[0][1]-w[0][0]+1)/cw;
  return f<0.16?3:f<0.45?5:0;
}
/* G 라운지: 흰 바탕 표. 왼쪽 이름 칸과 오른쪽 합계 칸이 더 진한 회청색 */
function loungeGrid(px){
  var W=px.W,H=px.H,tint=function(x,y){var l=px.lum(x,y),s=px.sat(x,y);return l>210&&l<232&&s>7&&s<30};
  /* 사진 부분에 비슷한 색이 있을 수 있어, 줄 구성이 맞는 위치를 찾을 때까지 내려감 */
  var L,R,rows=null,skip=0;
  for(var y=0;y<H&&!rows;y+=3){if(y<skip)continue;
    var r=runs(W,function(x){return tint(x,y)},2).filter(function(a){return a[1]-a[0]>W*0.05});
    if(r.length!==2||r[0][1]-r[0][0]>W*0.16||r[1][1]-r[1][0]>W*0.16||r[1][0]-r[0][1]<W*0.6)continue;
    L=r[0];R=r[1];var xl=L[0]+Math.round(W*0.008),xr=R[1]-Math.round(W*0.008),
      q=runs(H,function(j){return j>=y&&tint(xl,j)&&tint(xr,j)},1).filter(function(a){return a[1]-a[0]>W*0.045&&a[1]-a[0]<W*0.12});
    if((q.length===2||q.length===4)&&q[0][0]-y<W*0.02)rows=q;else skip=y+6;
  }
  if(!rows)return null;
  var x0=L[1]+1,cw=(R[0]-x0)/9,out=[];
  function cell(c,a,w){var h=a[1]-a[0],m=(a[0]+a[1])/2;return {x:c-w/2,y:m-h*0.27,w:w,h:h*0.54,dark:true}}
  for(var n=0;n<rows.length;n+=2){
    if(rows[n+1][0]-rows[n][1]>W*0.02)return null;
    var o={par:[],score:[]};for(var i=0;i<9;i++){var c=x0+cw*(i+0.5);o.par.push(cell(c,rows[n],cw*0.7));o.score.push(cell(c,rows[n+1],cw*0.7))}
    var t=(R[0]+R[1])/2,w=(R[1]-R[0])*0.8;o.parT=cell(t,rows[n],w);o.scoreT=cell(t,rows[n+1],w);out.push(o)}
  return {type:'lounge',at:{s:(R[1]-L[0]+1)/1443,ox:L[0]-36*(R[1]-L[0]+1)/1443,oy:rows[0][0]-1264*(R[1]-L[0]+1)/1443},halves:out,photo:{x:L[0],y:0,w:R[1]-L[0],h:rows[0][0]}};
}
function smartGrid(px){
  var W=px.W,H=px.H,white=function(x,y){return px.lum(x,y)>150&&px.sat(x,y)<70};
  var lines=runs(H,function(y){var best=0,n=0,miss=0;for(var x=0;x<W;x++){if(white(x,y)){n+=1+miss;miss=0}else if(n&&miss<3)miss++;else{n=0;miss=0}if(n>best)best=n}return best>W*0.7},1)
    .filter(function(r){return r[1]-r[0]<W*0.012}).map(function(r){return [r[0],r[1]]});
  var rows=[];for(var i=0;i+1<lines.length;i++){var h=lines[i+1][0]-lines[i][1];if(h>W*0.05&&h<W*0.11){rows.push([lines[i][1]+1,lines[i+1][0]-1]);i++}}
  if(rows.length<2)return null;
  var out=rows.slice(-2).map(function(r){
    var y0=r[0],y1=r[1],h=y1-y0,v=runs(W,function(x){var n=0,t=0;for(var y=y0+4;y<y1-4;y++,t++)if(white(x,y))n++;return n>t*0.85},0);
    var thin=v.filter(function(a){return a[1]-a[0]<W*0.012}).map(function(a){return (a[0]+a[1])/2});
    var d=[];for(var i=1;i<thin.length;i++){var g=thin[i]-thin[i-1];if(g>W*0.06&&g<W*0.12)d.push(g)}
    if(d.length<4)return null;d.sort(function(a,b){return a-b});var cw=d[d.length>>1];
    var x0=thin.filter(function(t){return thin.some(function(u){return Math.abs(u-t-cw)<cw*0.08})})[0],cells=[];
    if(x0===undefined)return null;if(x0-cw>0&&x0>W*0.1)x0-=cw*Math.round((x0-W*0.05)/cw);
    for(var k=0;k<9;k++)cells.push({x:x0+cw*k+cw*0.14,y:y0+h*0.3,w:cw*0.72,h:h*0.66,dark:false});
    return {x0:x0,y0:y0,cw:cw,score:cells,marks:cells.map(function(c,k){return parMark(px,x0+cw*k,y0,cw,h)}),scoreT:{x:x0+cw*9+cw*0.12,y:y0+h*0.18,w:cw*0.72,h:h*0.64,dark:true}};
  });
  return out[0]&&out[1]?{type:'smart',halves:out,at:{s:out[0].cw/82,ox:out[0].x0-44.5*out[0].cw/82,oy:out[0].y0-712*out[0].cw/82}}:null;
}
/* 한 칸을 검은 글자·흰 바탕으로 크게 오려냄 */
function crop(cv,c){
  var H=96,k=H/c.h,W=Math.round(c.w*k),o=document.createElement('canvas');o.width=W+40;o.height=H+40;
  var x=o.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,o.width,o.height);x.drawImage(cv,c.x,c.y,c.w,c.h,20,20,W,H);
  var d=x.getImageData(20,20,W,H),p=d.data,ink=0;
  for(var i=0;i<p.length;i+=4){var l=(p[i]*3+p[i+1]*6+p[i+2])/10,sa=Math.max(p[i],p[i+1],p[i+2])-Math.min(p[i],p[i+1],p[i+2]),on=c.dark?(l<190&&sa<(c.anyColor?256:75)):(l>165&&sa<80);if(on)ink++;p[i]=p[i+1]=p[i+2]=on?0:255}
  x.putImageData(d,20,20);o.ink=ink;return o;
}
/* 숫자 왼쪽의 짧은 가로줄(빼기 기호)을 찾아 지우고 true */
function takeMinus(o){
  var x=o.getContext('2d'),W=o.width,H=o.height,d=x.getImageData(0,0,W,H),p=d.data,seen=new Uint8Array(W*H),comps=[];
  for(var s0=0;s0<W*H;s0++){if(seen[s0]||p[s0*4]>127)continue;
    var st=[s0],c={px:[],x0:W,x1:0,y0:H,y1:0};seen[s0]=1;
    while(st.length){var i=st.pop(),ix=i%W,iy=(i/W)|0;c.px.push(i);if(ix<c.x0)c.x0=ix;if(ix>c.x1)c.x1=ix;if(iy<c.y0)c.y0=iy;if(iy>c.y1)c.y1=iy;
      [i-1,i+1,i-W,i+W].forEach(function(j){if(j>=0&&j<W*H&&!seen[j]&&p[j*4]<=127){seen[j]=1;st.push(j)}})}
    comps.push(c)}
  var main=comps.filter(function(c){return c.y1-c.y0>96*0.3}).sort(function(a,b){return b.px.length-a.px.length})[0];if(!main)return false;
  var mh=main.y1-main.y0,m=comps.filter(function(c){var w=c.x1-c.x0+1,h=c.y1-c.y0+1,cy=(c.y0+c.y1)/2;
    return c!==main&&c.x1<main.x0+2&&w>=7&&w>h*1.4&&h<mh*0.3&&cy>main.y0+mh*0.2&&cy<main.y1-mh*0.2&&main.x0-c.x1<mh*0.7})[0];
  if(!m)return false;m.px.forEach(function(i){p[i*4]=p[i*4+1]=p[i*4+2]=255});x.putImageData(d,0,0);return true;
}
/* ── 정해진 양식 전용 인식기 ──
   스마트스코어 공유 카드(share)·사진 카드(photo)·종이 카드(paper), G 라운지(lounge)는 늘 자리가 같아서
   정해진 자리의 숫자를 미리 저장해 둔 숫자 모양(GL)과 비교해 읽음. 파+파 대비 타수가 카드의 합계와 맞아야 통과 */
var GL=['1000004ffc0000001bfaf8000000ae40fa0000003200fc0000000000fc0000000000fc0000000000fc0000000000fc0000000000fc0000000000fc0000000000f80000000000fc0000000000fc0000000000f8000',
'20006affa2000009fb44df40000fb1001ba0006e200004f00000000008f0000000002e8000000000bf4000000008f500000000af6000000008fc000000006fa000000004fb000000002ee5444442008ffffffff80',
'00000affc4000002ee64af700009f2000ad1002ea00002f4004f000000cc006f0000008c00cf0000008c00af0000008c004f0000008c004f000000cc003f800002f8000be2000af30006fc448f9000004cfff8000',
'4000002effa0000001bfffc0000005ffffc000000efeefc00000cfe2cfc00004ff80cfc0001cfc10cfc0006ff600cfc003ffa000cfc00cffc888efe86cffffffffffc3444444dfd430000000cfc000000000cfc00',
'500ffffffff0002ffffffff0008ff7444440008fe2000000008fc0000000008fd5fffa3000efffceffe200fff602bffa004430001dff000000000cff00c860001dfe00effa44bff8002effffffe20002afffe6000',
'1000004cfe2000003bfffe200003fffffc000004fa4ffd100002600ffc000000000ffc000000000ffc000000000ffc000000000ffc000000000ffc000000000ffd100000000ffe200000000fff300000000ffe200',
'30004cffc400000bfa44af70003f80000ad10028000008f40000000008e2000000036f80000003cff800000003ccec700000000028f30000000000fc0066000000cc00af200004f6003fe8448fc100008ffff8000',
'00002affa2000005fd44ff40000ed1005fe0006f600006f6008e200004f800ac000000c800fc000000ce00fc000000cf00cc000000ca008c000004f8006f600006f6000ed1001de00007fd44df7000006effe6000',
'60002affe6000009ffffffe2002fff84dffa00cfe4001dff00ffc000000008ff44cffa5008ff9ffefff608fffb426ffe08ffd10008ff44ffc00004ff80efd1001dff406ffb44bffe000effffffe200006efffa200',
'70cffffffffc00cffffffffc00344444affc00000000aff600000002efc000000008ff600000003ffa00000000aff200000003ffa000000008ff400000002ffa00000000aff300000002ffa00000000afe2000000',
'00008cffc400001cffffffc1006ffc46eff602eff2004ffc04ff80000cff4cff800008ff4cff200008ff6cff000008ff6cff400008ff44ff800008ff43ffc2002ffc00affc44cff6001cffffffc100008ffff8000',
'40000004ff000000002eef00000000ad5f00000005f64f0000000db14f0000006e204f000004f4004f00000cc0004f0000ae40004f0003fe44447f8413ffffffffff304444447f44000000004f00000000004f000',
'20006effe600000effffffe2006ffb44bff800cfe2002efe004860000cfc000000006ff800000002ffe20000002eff40000002efe40000002eff20000003efe40000002effa44444008fffffffff008fffffffff0',
'30004cffc800001cffffffd1006ffc44affa00cff2000ffc000000000ffc00000144bff7000004fffe30000004fffea1000001446ffc2000000008ff41bcc0000aff40affa448fff303ffffffffa00008ffffc400',
'500ffffffff0000ffa888880000ff4000000000ff4000000000ff3000000000ffccc6100000ccccdfd60000000017ff2000000001df8000000000cf8000000000cf8004000008ff0008fa88afe200008affe82000',
'40000008fc000000002efc00000000ceec00000004f4cc0000002e80cc0000008e20cc000004f800cc00002ec000cc00008f4000cc0000ce8888ee8600cffffffffc00000000cc0000000000cc0000000000cc000',
'30028effa600000fe88affa0000820004ff0000000004ff0000000004ff000000001bf60000003cde400000003ccfd60000000005ff2000000000cf8000000000cf8008600002ef4008fe888efa000028effa2000',
'6000048ffe8000005fc446c00004fe0000000008f4000000000fc0241000006f76efda00008ffe008fc0008fe2000cf1008fc0000cf4008fa0000cf4000fc0000cf2000af5005fe00002ff46ff2000002afe82000',
'20008cffc400000cf888ff80000800004fc0000000000fc0000000002fc000000000afb000000002ff600000002ef800000002efe00000000efe20000000afc20000000afc000000004ff8888882004ffffffff40',
'40000004ff000000000fff00000000ccff00000006f4ff0000002f80ff000000ee00ff000007f200ff00001da000ff0000ae2000ff0000ceccccffc900688888ff8600000000ff0000000000ff0000000000ff000',
'6000048ffc6000004ff888c00004fc000000000ae0000000001d828c8400004faeccef70004ff8002fd1004fe0000af4004f800008f4004f800008f4002ec00008f4000af4004fc00004ff88ff40000048ff84000',
'00002affa6000002efa8ef600008f8004fc0000fe2000cf2000fc00006f8000fc00004f8006fc00004f8006fc00004f8000fc00004f8000fc00006f8000fe2000cf20008f8002ec00002efa8ef6000002affa2000',
'708ffffffff8004888888ef8000000002ef0000000008f8000000001df5000000006fd100000000cfa000000003ff300000000afa000000001df4000000008fd100000002ef4000000004fc000000000cf8000000',
'90004cff84000008fc88ff40002ef0004fa0004f80000cd1004f800008f4004f80000af4003fa0002ff4000bf844eef40002cefe88f3000002420ac0000000004f9000000000cf00000c888ff4000006fff840000',
'40000008ff400000002fff40000000aeff40000009f2ff4000002ec0ff400000cf00ff400006f700ff40002fb100ff4000cf4000ff4000fe8888ffa800ffffffffff00444444ff7400000000ff4000000000ff400',
'600006cffa400002cfeccce00008fd200040000fe200000000cf9144300000cf6dfffc2000cffa88efc000cfc0002ef000cf90000cf300cf00000cfc00cf60002ef0000fd3006fe00008ffccfd2000008effa2000',
'3004afffe800009efcceff6000ca3002dfe0000000004ff0000000006fe000000348fd6000000cffe2000000068cff40000000027fe0000000004ff9006000004ff600ca30027ff0009ffcceff800008afffe8000',
'1000004ff400000016eff40000004faff4000000260ff4000000000ff4000000000ff4000000000ff4000000000ff4000000000ff4000000000ff4000000000ff4000000000ff4000000000ff4000000000ff4000',
'00006fffc4000005ffcdfe50006ffa01afc0008ff0000ff400ff40000ff400ff40000efd00ff400008ff00ff400008ff00ff40000efd00ff40000ff4008ff0000ff4006ffa01afc00005ffcdfe5000006fffc4000',
'500cffffffc0000cfccccc90000cf0000000000cf0000000002df0000000008ffcccc410004c888aff80000000004ff4000000000ef70000000008ff000000000ff400f71001aff300efdccdfe500048efffc4000',
'400000004ff400000003eff40000000afff40000004fcff4000002fc0ff400000af50ff400006fc00ff40002ec000ff4000af6000ff4006ffccccff4008ffffffff4000000000ff4000000000ff4000000000ff40',
'5000cfffffff0000cfcccccc0000cf0000000000cf0000000001df0000000004ffcccc610002e8888ffa0000000004ef8000000000afacc30000004ffff4000000cf800c72000aff600afecccff600028cfffc600',
'400000008ff000000006fff00000000efff00000008fcff0000006f84ff000001de24ff00000af804ff00004f8004ff0000ef3004ff00ccffcccdffccffffffffffff00000004ff0000000004ff0000000004ff00',
'6000008afffa400008ffccdf80000ff600142000cf6000000004ff0344100004fccfffd60008fffa8cff400cff6000cf800cfe00006fecc9f800004ffff8ff00008fc003ffd104df60003efdcffd000004afffa20',
'500cfffffff4004ff8888882004ff0000000004f80000000004f8044200000afacffe83000cffc48eff3009c80002efa0000000006fc0000000002fc009c600008fc00cfc0000cf8002efc88ffe200008ffff4000',
'30006afe82000008ffaeff40004fe2004fc0006820000cf4000000000cf4000000008fc0000004fff800000002affe60000000002ef40000000004fc0068200004fc00cf80002ef4002efe88efe20002afffe6000',
'30018effe610000bffffffb0008ffa88eff400ffe0003ff8000000004ff800000346fff000000cfffc30000009cdffe2000000016ffe000000000fff03ffe0001fff10fffe88effc002ffffffff200038effe8300',
'4000002efff00000009ffff0000004fffff000001cfefff000008ff4fff00002ffb0fff0000cff20fff0006ff600fff001dfd100fff008ffffffffff88ffffffffff84888888fff840000000fff000000000fff00',
'500ffffffff0000ffffffff0000ffa888880008ff4000000008ff0488000008ffdffffa0008fffaafff4000882007ffc000000000fff000000000cff00fff1001fff008ffe88eff8000bffffffb000018effe6100',
'80018effe810000bffffffb0008ffa24eff800fff1001ffe008ff2002ff8002ffd66dff20003cffffc30002effddffe200eff6116ffe04ffc0000cff44ffe0000eff40fffa22afff002ffffffff200038effe8300',
'90018effa600002dffffff9000cffa88eff403ffe0001ffe04ff80000fff03ffa0001fff40fff702cfff404ffffffcff4005effe58ff100000000fff00ffe1005ff800cffe8afff0000dffffff5000018effa4000',
'00006effa6000005ffeeff50000ff2008fe000afa0000af800ff000004fc00ff000000ff00ff000000ff00ff000000ff00ff000000ff00ff000004fc00afa0000af8000ff2008ff00005ffeeff5000006effa6000',
'20006affe6100005ffeeffa0000ff2002ff0006fa0000af80000000008f8000000001ff000000002cf800000000afe000000007ff200000008fe200000008fe200000008fe200000006fffccccc6008ffffffff80',
'500afffffff0000ffdccccc0000ff4000000000ff4000000002fc0000000004fdafffa00004ffc88ffa0000460005ff4000000000afa0000000004fc007c90000afa004fe4006ff20008ffefff8000007cffc5000',
'600048ffe7200002ffffffe0000cfa002ef4004fd10005c900cf4000000000cf58effd2000cfef88ffe200cff5002cf800cfa00004fc00cf400004fc006fa00006fc002ff6004ef40006ffeeff8000005cffc7000',
'80007cffc7000008ffeeff80002ff6006ff2004fc0000cf4004fc0000cf4000ef9009fe00002afccfa200006ffccff60005ff6006ff500cf400004fc00cf400004fc00cfe2002efc001effccffe100027effe7200',
'90007cffc4000008ffefff60004fe4006ff200cf60000af600cf400004fc00cf40000afc008fc2005ffc002eff8cfefc0002dffe85fc0000000004fc009c50001df4004fe200afc0000effffff2000027eff73000',
'80007cffc4000008feccff20002fe2002ef0004f40000cf0004f80000cf00008f8449f600000dffffb00001cfb88df60006f71001bf300cf000004f800cf000004fc008f80000cf4001efdccef8000027effc7000',
'00006affe6100005ffffffb0004ffa22aff400aff1000efe00ff800008ff03ff600000ff44ff000000ff44ff000000ff43ff600000ff40ff800008ff20aff1000efe004ffa22aff40005ffffffb000006affe6100',
'00001affa1000000cfcafc000006f9009fa0000ff0000ff0000ff0000df3004fe0000cf4004fc0000cf4004fc0000cf4004fe0000cf4000ff0000ff3000ff4000ff00006f9009f800000cfccfc0000001affa1000',
'100046cf80000006ffff8000000488ff8000000000ff8000000000ff8000000000ff8000000000ff8000000000ff8000000000ff8000000000ff8000000000ff8000000000ff8000000cccffecc0000ffffffff00',
'20017cffa200004dfecffd20004d9002ef60000100009f80000000008f8000000000af8000000002ef3000000007fa000000005fe400000003ff600000002cf800000002df800000004cfe8cfff8008ffffffff80',
'30027cffa300000efe8fff0000066000bf80000000008fc0000000009f800000044afc0000000fffe1000000088cfe20000000005fe0000000000ff3000000000ff4001f60009ff0002effefff4000028fffa4000',
'4000000cff400000006fff40000002eeef4000000bf7cf4000004fc0cf400001ef40cf400008f800cf40002fe000cf4000efa446ff7400ffffffffff00444444df7400000000cf4000000000cf4000000000cf400',
'5000ffffffc00000ffffffc00002f80000000008f80000000008f82430000008feeffa000006da8aefb1000010003ef4000000000cf8000000000cf8000100001df6002c8000bfe2005effefff6000028effc5000',
'600005cffa2000007ffccfe00002ff4005200008f8000000000ff0000000000ff1688300002ffbffff40003ffd206ff1000ff2000df4000ff0000cf4000cf4000cf40006fc102ff10000afc8ef60000016efc5000',
'708ffffffff8006ffffffff6000000004fc000000001df1000000008f8000000000ff0000000006fc000000000cf4000000001df4000000004fc0000000004fc000000000cfc000000000cfb000000000cf800000',
'80003affc4000000ffa8ef400008f9002fe00008f0000ff00008f9000fe00000ef829f4000004ffef6000002edaefe20000cf202bfe0003fc0000df4004fc0000cf4001ff2000ff30006fe88efa000005cffc5000',
'90004cfe61000004ffacfc00001ff2009f60004fc0000ff0004fc0000ff1004fd0002ef4001ff802dff40004ffffbef4000038861ef2000000000ff0000000008f8000025002df20000efecff70000028ffc60000',
'000017ffa3000000bf76ee000003f6003f60000ce2000cc0000cc00008f0000fa00008f0000f800008f0000f800008f0000fb00008f0000cc00008f0000ce2000cc00003f6003f600000bf77ee00000017ffa3000',
'100047ff00000000ffff00000000008f00000000008f00000000008f00000000008f00000000008f00000000008f00000000008f00000000008f00000000008f00000000008f00000008ccefcc80000ffffffff00',
'40000005ff000000001dff000000008f8f00000006f78f0000002ec08f000000bf208f000004f8008f00001cc2008f00006f7444af4300cffffffffc00000000af00000000008f00000000008f00000000008f000',
'5000cfffff800000ce8888400001da0000000004f80000000004f83420000004feffeb200002ba22afc0000000000af40000000006f80000000004f80000000006f6000940004ef0004df888ef5000017cffa5000',
'600015cfe8100000bfc88e600003f6000200000cc0000000000f90000000000f83887200000fdf88fe20000fd6007f80000f80000cc0000f80000cf0000ea0000cc00006f3003fa00000ee76ee20000027ffa3000',
'800027ffa5000000ee64ef300004f6001dc00004f4000ac00003f6000ca00000bf616f2000001dfdf8000001cc8bfc100008d1007ea0000f800009f0000f800008f0000db00009f00007fe64af7000005affe6000',
'90005aff71000002fe47fb00000cd1005f60000f80000cc0000f800009f0000f900009f0000ce2007ff00002ef8cddf00000278618f0000000000cc0000000002e8000012000bf300006e88cf5000001affc40000',
'60004cfff8000000fe906ed10009e20002fa003f80000043004f0000000000cf08effc0000cf8ea6cea100cfe20006fa00cf400000fc008f0000004c004f200000fc003fe20008fa0003fe93cfd100004cfff8000',
'500afffffff0000ffccccc30000fa0000000000f40000000000f40000000008faeffe600008ffc4cdf60002430001bf20000000004f80000000004f80023000004f8008f50001bf2002ffc06df700002afffe6000',
'60006efff8000004fd60cf70002db10006f6008f40000142008c0000000000fc28fff80000fdbd88cec000ffb10006f600ff400002e800fc000000cc008f400004f8006fb1001bf60007fd66df7000006efff8000',
'70cffffffffc003ccccccefa000000000af3000000000fc0000000008f0000000004f8000000000af2000000003fa0000000008e4000000004e8000000000af3000000006fa000000000ef4000000006f80000000',
'80004ffff8000003fc33cfd1003fa0000af4004f800002f4004f800008f40006f8204fc00000afdcea30001aec66cea1004fc00008f800cf000000fc00cf0000007c00af800002fa001dfc33cef400008ffffc600',
'9002afffe600002ffc6cdf7000af60001bf200fd100004f800fc000004f800fc000004fc00af50001bff002dfc8cdbda0002afff82c80000000002e80023000006f6008f50001dd0002ffc06dd100002afffe2000',
'000037ff73000003fd44df30000ff0009f70000ff0000ff000cf40000df000cf400004f900cf400004fc00cf400004fc00cf400004f900cf40000df0000ff0000ff0000ff0009f700003fd44df30000037ff73000'];
function many(a,d,n){var o=[];for(var i=0;i<n;i++)o.push(a+d*i);return o}
var LAY={
  share:{w:909,h:919,dh:31,mode:'w',half:39,cols:[many(85,82,9)],rows:[[746.5],[831.5]],sum:823,sumMode:'k',date:[380,34,790,76,25,'w'],title:[36,505,740,628],sub:[[95,640,560,686]]},
  photo:{w:1800,h:2400,dh:28,mode:'w',half:36,cols:[many(226.8,73.97,9),many(1042.7,73.97,9)],par:1418,rows:[[1517,1617,1717,1817]],sums:[918,1733],date:[780,108,1020,142,20,'w'],title:[450,52,1350,110],sub:[[300,1222,820,1282],[1100,1222,1640,1282]],names:[36,150]},
  paper:{w:1800,h:1200,dh:25,mode:'k',half:29,cols:[many(210,60,9)],par:362,rows:[[432,500,568,636]],block:434,sum:762,date:[645,28,860,70,28,'k'],title:[90,165,350,225],sub:[[40,274,175,324],[40,708,175,758]],names:[45,155]},
  lounge:{w:1515,h:1894,dh:27.5,mode:'k',half:62,cols:[many(256,128.4,9)],par:1324.5,rows:[[1447.5]],block:351,sum:1413,date:[90,100,550,165,34,'v'],title:[90,945,1000,1030],sub:[[28,1188,700,1246],[28,1539,700,1597]],subMode:'k'}
};
function inkOf(px,mode){
  return mode==='k'?function(x,y){return px.lum(x,y)<135}:mode==='v'?function(x,y){return px.lo(x,y)>241}:function(x,y){return px.lo(x,y)>188}}
/* 상자 안에서 이어진 덩어리 찾기 */
function blobs(px,b,mode){
  var x0=Math.max(0,Math.round(b[0])),y0=Math.max(0,Math.round(b[1])),x1=Math.min(px.W,Math.round(b[2])),y1=Math.min(px.H,Math.round(b[3])),w=x1-x0,h=y1-y0,out=[];
  if(w<2||h<2)return out;var ink=inkOf(px,mode),m=new Uint8Array(w*h),x,y;
  for(y=0;y<h;y++)for(x=0;x<w;x++)if(ink(x0+x,y0+y))m[y*w+x]=1;
  for(var i=0;i<w*h;i++)if(m[i]===1){var st=[i],pt=[],l=w,r=0,t=h,d=0;m[i]=2;
    while(st.length){var c=st.pop(),cx=c%w,cy=(c-cx)/w;pt.push(c);if(cx<l)l=cx;if(cx>r)r=cx;if(cy<t)t=cy;if(cy>d)d=cy;
      for(var dy=-1;dy<2;dy++)for(var dx=-1;dx<2;dx++){var nx=cx+dx,ny=cy+dy;if(nx>=0&&ny>=0&&nx<w&&ny<h&&m[ny*w+nx]===1){m[ny*w+nx]=2;st.push(ny*w+nx)}}}
    var g=new Uint8Array((r-l+1)*(d-t+1));pt.forEach(function(c){var cx=c%w;g[((c-cx)/w-t)*(r-l+1)+cx-l]=1});
    out.push({x:x0+l,y:y0+t,w:r-l+1,h:d-t+1,n:pt.length,g:g})}
  return out.sort(function(a,b){return a.x-b.x});
}
/* 붙어 있는 두 숫자는 가장 얇은 세로줄에서 나눔 */
function split(b){
  if(b.w<b.h*1.05)return [b];
  var best=1e9,at=0;for(var x=Math.round(b.w*0.35);x<b.w*0.65;x++){var n=0;for(var y=0;y<b.h;y++)n+=b.g[y*b.w+x];if(n<best){best=n;at=x}}
  function part(a,z){var w=z-a,g=new Uint8Array(w*b.h);for(var y=0;y<b.h;y++)for(var x=0;x<w;x++)g[y*w+x]=b.g[y*b.w+a+x];return {x:b.x+a,y:b.y,w:w,h:b.h,g:g}}
  return [part(0,at),part(at,b.w)];
}
/* 숫자 모양을 높이 14 × 너비 12 칸으로 맞춤 */
function glyph(b){
  var o=[],k=b.h/14,ox=(b.w-12*k)/2;
  for(var y=0;y<14;y++)for(var x=0;x<12;x++){var s=0;
    for(var j=0;j<4;j++)for(var i=0;i<4;i++){var gx=Math.floor(ox+(x+(i+0.5)/4)*k),gy=Math.floor((y+(j+0.5)/4)*k);if(gx>=0&&gx<b.w&&gy<b.h&&b.g[gy*b.w+gx])s++}
    o.push(Math.min(15,s))}
  return o;
}
function digit(b){
  var g=glyph(b),best=99,d=null,by={};
  GL.forEach(function(t){var s=0;for(var i=0;i<168;i++)s+=Math.abs(g[i]-parseInt(t.charAt(i+1),16));s/=168;var n=+t.charAt(0);if(by[n]===undefined||s<by[n])by[n]=s;if(s<best){best=s;d=n}});
  var sec=99;for(var k in by)if(+k!==d&&by[k]<sec)sec=by[k];
  return best<3.2?{d:d,e:best,gap:sec-best}:null;
}
/* 한 칸 읽기: 숫자 / 'x'(치지 않은 홀) / null(못 읽음) */
function cellNum(px,cx,cy,half,dh,mode){
  var bs=blobs(px,[cx-half,cy-dh*0.75,cx+half,cy+dh*0.75],mode),mid=function(b){return Math.abs(b.y+b.h/2-cy)<dh*0.3};
  var ds=[];bs.forEach(function(b){if(b.h>dh*0.75&&b.h<dh*1.25&&mid(b))split(b).forEach(function(q){var r=digit(q);if(r)ds.push({x:q.x,w:q.w,d:r.d})})});
  var neg=bs.filter(function(b){return b.h<dh*0.24&&b.w>dh*0.2&&b.w<dh*0.75&&b.w>b.h*1.5&&mid(b)&&(!ds.length||b.x+b.w<=ds[0].x+2&&ds[0].x-b.x-b.w<dh*0.6)})[0];
  if(!ds.length)return {v:neg?'x':null};
  var v=+ds.map(function(q){return q.d}).join(''),l=ds[ds.length-1];
  return {v:neg?-v:v,off:((ds[0].x+l.x+l.w)/2-cx)/dh};
}
/* 숫자만 이어 읽기 (날짜) */
function digitsIn(px,b,dh,mode){
  var s='';blobs(px,b,mode).forEach(function(q){if(q.h>dh*0.8&&q.h<dh*1.12)split(q).forEach(function(r){if(r.w/r.h<0.95){var d=digit(r);s+=d&&d.gap>0.5?d.d:'?'}})});
  return s;
}
/* 왼쪽 끝 색이 같은 파란 머리줄의 위치로 종이 카드의 둘째 표를 찾음 */
function paperBlock(px,f){
  var x=Math.round(f.x(25)),r=runs(px.H,function(y){var i=px.rgb(x,y);return i[0]<50&&i[2]>140&&i[1]>70&&i[1]<130},1).filter(function(a){return a[1]-a[0]>f.s*50});
  return r.length>1?(r[1][0]-r[0][0])/f.s:0;
}
/* 양식 하나를 정해진 자리대로 읽음. at={s:배율,ox,oy} */
function readCard(px,kind,at){
  var L=LAY[kind],s=at.s,f={s:s,x:function(v){return at.ox+v*s},y:function(v){return at.oy+v*s}},dh=L.dh*s,out={type:'card',kind:kind,halves:[],at:at};
  function num(x,y,half,mode){return cellNum(px,f.x(x),f.y(y),half*s,dh,mode)}
  var halves=[];
  if(kind==='share')halves=[0,1].map(function(i){return {cols:L.cols[0],rows:L.rows[i],par:0,sum:L.sum}});
  else if(kind==='photo')halves=[0,1].map(function(i){return {cols:L.cols[i],rows:L.rows[0],par:L.par,sum:L.sums[i]}});
  else{var gap=kind==='paper'?paperBlock(px,f):L.block;halves=[0].concat(gap?[gap]:[]).map(function(d){return {cols:L.cols[0],rows:L.rows[0].map(function(y){return y+d}),par:L.par+d,sum:L.sum}})}
  halves.forEach(function(h){
    var par,parT=0;
    if(h.par){var pm=kind==='paper'?'w':L.mode;par=h.cols.map(function(c){return num(c,h.par,L.half,pm).v});parT=num(h.sum,h.par,L.half*(kind==='lounge'?0.9:1),pm).v}
    else par=h.cols.map(function(c){return parMark(px,f.x(c-41),f.y(h.rows[0]-34.5),82*s,66*s)});
    var parOk=par.every(function(p){return p>=3&&p<=6})&&(h.par?sum(par)===parT:par.indexOf(3)>=0&&par.indexOf(5)>=0);
    var rows=[];
    h.rows.forEach(function(y,n){
      var c=h.cols.map(function(x){return num(x,y,L.half,L.mode)});
      if(n&&c.every(function(q){return q.v===null}))return;
      var t=num(h.sum,y,L.half,L.sumMode||L.mode).v,v=c.map(function(q){return q.v}),got=v.every(function(q){return q!==null});
      function total(){return v.reduce(function(a,q,i){return q==='x'?a:a+par[i]+q},0)}
      var ok=parOk&&got&&total()===t;
      /* 빼기 표시가 장식에 가려진 경우: 숫자가 칸 가운데보다 오른쪽으로 밀려 있는 칸을 음수로 바꿔 합계가 맞으면 채택 */
      if(parOk&&got&&!ok&&t>0){var df=total()-t,w=[];v.forEach(function(q,i){if(q>0&&q*2===df&&c[i].off>0.12)w.push(i)});if(w.length===1){v[w[0]]=-v[w[0]];ok=true}}
      /* 한 칸만 못 읽었으면 합계에서 거꾸로 구함 */
      if(parOk&&!got&&t>0){var z=v.indexOf(null);if(v.lastIndexOf(null)===z){v[z]=0;var r=t-total();if(r>=1-par[z]&&r<=par[z]*2){v[z]=r;ok=true}else v[z]=null}}
      rows[n]={rel:v,t:t,ok:ok};
    });
    out.halves.push({par:par,parOk:parOk,rows:rows});
  });
  var D=L.date,ds=digitsIn(px,[f.x(D[0]),f.y(D[1]),f.x(D[2]),f.y(D[3])],D[4]*s,D[5]),m=/20\d{6}/.exec(ds);
  if(m)out.date=m[0].slice(0,4)+'-'+m[0].slice(4,6)+'-'+m[0].slice(6,8);
  out.good=out.halves.filter(function(h){return h.rows[0]&&h.rows[0].ok}).length;
  return out;
}
/* 어떤 양식인지: 가로세로 비율로 고르고, 화면 캡처처럼 여백이 있으면 표 위치로 배율을 계산 */
function cardGrid(px){
  var tries=[],W=px.W,H=px.H;
  function byRatio(x,y,w,h){Object.keys(LAY).forEach(function(k){var L=LAY[k];if(Math.abs(w/h/(L.w/L.h)-1)<0.012)tries.push([k,{s:w/L.w,ox:x,oy:y}])})}
  byRatio(0,0,W,H);
  /* 화면 캡처: 바탕색만 있는 줄로 나뉜 덩어리마다 여백을 빼고 비율을 봄 */
  var c0=px.rgb(0,0),same=function(x,y){var c=px.rgb(x,y);return Math.abs(c[0]-c0[0])+Math.abs(c[1]-c0[1])+Math.abs(c[2]-c0[2])<24};
  runs(H,function(y){for(var x=0;x<W;x+=3)if(!same(x,y))return true;return false},2).forEach(function(q){
    if(q[1]-q[0]<W*0.4)return;
    function side(x){for(var y=q[0];y<=q[1];y+=3)if(!same(x,y))return false;return true}
    var l=0,r=W-1;while(l<W&&side(l))l++;while(r>l&&side(r))r--;
    if(l||q[0]||r<W-1||q[1]<H-1)byRatio(l,q[0],r-l+1,q[1]-q[0]+1)});
  var g=smartGrid(px);if(g&&g.at)tries.push(['share',g.at]);
  g=loungeGrid(px);if(g&&g.at)tries.push(['lounge',g.at]);
  var best=null;
  for(var i=0;i<tries.length;i++){var q=readCard(px,tries[i][0],tries[i][1]);if(!best||q.good>best.good)best=q;if(best.good===best.halves.length)break}
  return best&&best.good?best:null;
}
function readGrid(w,cv){
  var px=pixels(cv),g=zonGrid(px)||loungeGrid(px)||smartGrid(px);if(!g)return Promise.resolve(null);
  var chain=w.setParameters({tessedit_pageseg_mode:'7',tessedit_char_whitelist:'0123456789-'});
  function num(im){return w.recognize(im).then(function(r){var m=/-?\d+/.exec(r.data.text.replace(/\s/g,''));return m?+m[0]:null})}
  function mode(m){return w.setParameters({tessedit_pageseg_mode:m})}
  function one(c){return chain=chain.then(function(){var im=crop(cv,c);if(im.ink<30)return null;var neg=takeMinus(im);
    return num(im).then(function(v){if(v!==null)return v;
      return mode('10').then(function(){return num(im)}).then(function(v2){return mode('13').then(function(){return v2!==null?v2:num(im)}).then(function(v3){return mode('7').then(function(){return v3})})})}).then(function(v){return neg&&v!==null?-Math.abs(v):v})})}
  var res=[];
  g.halves.forEach(function(h){var o={};if(h.marks)o.marks=h.marks;res.push(o);
    ['par','score','putt'].forEach(function(k){if(!h[k])return;o[k]=[];h[k].forEach(function(c,i){one(c).then(function(v){o[k][i]=v})})});
    ['parT','scoreT'].forEach(function(k){if(!h[k])return;if(g.type==='smart')h[k].anyColor=true;one(h[k]).then(function(v){o[k]=v})});
  });
  return chain.then(function(){return w.setParameters({tessedit_char_whitelist:''})}).then(function(){return {type:g.type,halves:res,photo:g.photo,W:cv.width}});
}
/* 읽은 칸을 홀 정보로: 합계와 맞는지 확인 */
function applyGrid(out,g){
  var sumOk=function(a){return a&&a.length===9&&a.every(function(v){return v!==null&&v!==undefined})};
  out.needPar=false;out.check=[];out.players=[];out.holes=[];out.pars=[];out.mates=[];out.putts=0;out.total=0;
  if(g.type==='card'){
    var hv=g.halves,n=0,nm=g.names||[],me=0,skip=0;
    hv.forEach(function(h,i){n=Math.max(n,h.rows.length);if(!h.rows[0]||!h.rows[0].ok)out.check.push(i?'후반':'전반')});
    var use=hv.filter(function(h){return h.parOk});
    if(use.length===hv.length)hv.forEach(function(h){out.pars=out.pars.concat(h.par)});
    for(var j=0;j<n;j++){var hs=[],tt=0,all=true;
      hv.forEach(function(h){var r=h.rows[j];if(!r||!r.ok){all=false;return}tt+=r.t;hs=hs.concat(r.rel.map(function(v,i){return v==='x'?0:h.par[i]+v}))});
      if(!all&&(j||!hs.length))continue;
      out.players.push({n:nm[j]||'',holes:hs,total:all?tt:sum(hs)})}
    /* 스마트스코어는 남의 이름만 '우**'처럼 가리므로, 다 보이는 이름이 내 기록 */
    if(out.players.length===n){for(j=0;j<n;j++)if((nm[j]||'').length>1&&nm[j].indexOf('*')<0){me=j;break}
      if(me)out.players.unshift(out.players.splice(me,1)[0])}
    /* 이름이 가려졌거나 못 읽은 동반자는 넣지 않음 */
    out.players=out.players.filter(function(p,i){return !i||p.n.length>1&&p.n.indexOf('*')<0});
    if(out.players[0]&&out.players[0].n.indexOf('*')>=0)out.players[0].n='';
    if(out.players[0]){out.holes=out.players[0].holes;if(out.holes.length===18||hv.length===1)out.total=out.players[0].total;
      if(out.pars.length===out.holes.length){out.holes.forEach(function(v,i){if(!v)skip+=out.pars[i]});out.skip=out.holes.filter(function(v){return !v}).length;out.parPlayed=sum(out.pars)-skip}}
    return out;
  }
  if(g.type==='zon'||g.type==='lounge'){
    var stroke=g.type==='lounge';
    var holes=[],pars=[],putts=[];
    g.halves.forEach(function(h,n){var nm=n?'후반':'전반';
      if(!sumOk(h.par)||!sumOk(h.score)){out.check.push(nm);return}
      if(h.parT&&sum(h.par)!==h.parT)out.check.push(nm+' 파');
      if(h.scoreT!==null&&h.scoreT!==undefined&&(stroke?sum(h.par)+sum(h.score)!==h.scoreT:Math.abs(sum(h.score))!==Math.abs(h.scoreT)))out.check.push(nm+' 타수');
      pars=pars.concat(h.par);holes=holes.concat(h.par.map(function(p,i){return p+h.score[i]}));
      if(sumOk(h.putt))putts=putts.concat(h.putt)});
    out.pars=pars;out.holes=holes;if(holes.length)out.players=[{n:'',holes:holes,total:sum(holes)}];
    if(putts.length===holes.length&&holes.length)out.putts=sum(putts);
    if(holes.length===18)out.total=sum(holes);
    if(g.type==='zon')out.screen=true;
  }else{
    var rel=[],tot=[],parSum=[];
    g.halves.forEach(function(h,n){var ok=sumOk(h.score),t=h.scoreT>=27&&h.scoreT<=90?h.scoreT:0;tot.push(t);
      var ps=ok&&t?t-sum(h.score):0;if(ok&&ps>=33&&ps<=39){rel=rel.concat(h.score);parSum.push(ps)}else out.check.push(n?'후반':'전반')});
    if(tot[0]&&tot[1])out.total=tot[0]+tot[1];
    if(rel.length===18){
      /* 파 표시가 전후반 모두 파 합계와 맞을 때만 홀별 타수로 바꾸고, 아니면 직접 고르게 함 */
      var ok=g.halves.every(function(h,n){var m=h.marks||[];return m.length===9&&m.indexOf(0)<0&&m.indexOf(3)>=0&&m.indexOf(5)>=0&&sum(m)===parSum[n]});
      if(ok){out.pars=g.halves[0].marks.concat(g.halves[1].marks);out.holes=out.pars.map(function(p,i){return p+rel[i]});out.players=[{n:'',holes:out.holes,total:out.total}]}
      else{out.rel=rel;out.parSum=parSum;out.halfTotal=tot;out.marks=[].concat.apply([],g.halves.map(function(h){return h.marks||[]}))}
    }
  }
  return out;
}

var last=null;
var loading=null;
function lib(){
  if(root.Tesseract)return Promise.resolve();
  return loading||(loading=new Promise(function(ok,no){var s=document.createElement('script');s.src=LIB;s.onload=ok;s.onerror=function(){loading=null;s.remove();no(new Error('load'))};document.head.appendChild(s)}));
}
/* 표 선은 글자 읽기를 방해해서 길게 이어진 어두운 줄을 지움 */
function lines(p,W,H){
  var mark=new Uint8Array(W*H),min=110,x,y,n;
  function dark(i){return p[i*4]<190}
  for(y=0;y<H;y++)for(x=0,n=0;x<=W;x++){if(x<W&&dark(y*W+x))n++;else{if(n>min)for(var k=x-n;k<x;k++)mark[y*W+k]=1;n=0}}
  for(x=0;x<W;x++)for(y=0,n=0;y<=H;y++){if(y<H&&dark(y*W+x))n++;else{if(n>min)for(var j=y-n;j<y;j++)mark[j*W+x]=1;n=0}}
  for(var i=0;i<W*H;i++)if(mark[i])p[i*4]=p[i*4+1]=p[i*4+2]=255;
}
/* 글자가 잘 읽히게 크게 키우고 흑백으로, 어두운 화면은 뒤집음 */
function prep(file){
  return new Promise(function(ok,no){
    var url=URL.createObjectURL(file),im=new Image();
    im.onload=function(){
      var k=Math.min(3,2000/Math.max(im.width,1));if(im.height*k>5000)k=5000/im.height;
      var cv=document.createElement('canvas');cv.width=Math.round(im.width*k);cv.height=Math.round(im.height*k);
      var x=cv.getContext('2d');x.drawImage(im,0,0,cv.width,cv.height);URL.revokeObjectURL(url);
      var d=x.getImageData(0,0,cv.width,cv.height),p=d.data,i,g,tot=0;
      for(i=0;i<p.length;i+=4){g=(p[i]*3+p[i+1]*6+p[i+2])/10;p[i]=p[i+1]=p[i+2]=g;tot+=g}
      if(tot/(p.length/4)<110)for(i=0;i<p.length;i+=4)p[i]=p[i+1]=p[i+2]=255-p[i];
      lines(p,cv.width,cv.height);
      x.putImageData(d,0,0);ok(cv)};
    im.onerror=function(){URL.revokeObjectURL(url);no(new Error('image'))};im.src=url;
  });
}
/* 사진 원본 크기의 캔버스 (너무 크면 줄임) */
function load(file,maxW){
  return new Promise(function(ok,no){var url=URL.createObjectURL(file),im=new Image();
    im.onload=function(){var k=Math.min(1,(maxW||1600)/Math.max(im.width,1),4000/Math.max(im.height,1)),cv=document.createElement('canvas');cv.width=Math.round(im.width*k);cv.height=Math.round(im.height*k);cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);URL.revokeObjectURL(url);ok(cv)};
    im.onerror=function(){URL.revokeObjectURL(url);no(new Error('image'))};im.src=url});
}
/* 사진 배경 위의 흰 글씨(카드형 화면의 날짜·골프장)를 읽기 위한 반전본 */
/* G 라운지 사진 위의 흰 글자: 밝은 하늘과 구분되게 거의 흰색만 남김 */
function photoText(cv,b){
  var g=cv.getContext('2d'),t=0,mid=Math.round(b.x+b.w/2);while(t<b.h){var q=g.getImageData(mid,t,1,1).data;if(q[0]+q[1]+q[2]<740)break;t++}
  var m=b.w*0.03,sx=b.x+m,sy=t+m,sw=b.w-m*2,sh=b.h-sy-m;if(sh<b.w*0.2)return null;
  var k=2000/sw,o=document.createElement('canvas');o.width=2000;o.height=Math.round(sh*k);var x=o.getContext('2d');x.drawImage(cv,sx,sy,sw,sh,0,0,o.width,o.height);
  var d=x.getImageData(0,0,o.width,o.height),p=d.data;for(var i=0;i<p.length;i+=4)p[i]=p[i+1]=p[i+2]=Math.min(p[i],p[i+1],p[i+2])>232?0:255;
  x.putImageData(d,0,0);return o;
}
function brightMask(cv){
  var k=Math.min(3,2000/cv.width),o=document.createElement('canvas');o.width=Math.round(cv.width*k);o.height=Math.round(cv.height*k);
  var x=o.getContext('2d');x.drawImage(cv,0,0,o.width,o.height);var d=x.getImageData(0,0,o.width,o.height),p=d.data;
  for(var i=0;i<p.length;i+=4){var on=(p[i]*3+p[i+1]*6+p[i+2])/10>190;p[i]=p[i+1]=p[i+2]=on?0:255}
  x.putImageData(d,0,0);return o;
}
/* 이름·제목 글자만 잘라 검은 글씨로 바꿈 */
function nameCrop(cv,b,mode){
  var k=Math.max(1,Math.min(4,70/(b.lh||30))),pad=24,o=document.createElement('canvas');o.width=Math.round(b.w*k)+pad*2;o.height=Math.round(b.h*k)+pad*2;
  var x=o.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,o.width,o.height);x.imageSmoothingQuality='high';x.drawImage(cv,b.x,b.y,b.w,b.h,pad,pad,o.width-pad*2,o.height-pad*2);
  if(mode==='raw')return o;
  var d=x.getImageData(pad,pad,o.width-pad*2,o.height-pad*2),p=d.data;
  for(var i=0;i<p.length;i+=4){var v=mode==='k'?Math.max(p[i],p[i+1],p[i+2]):255-Math.min(p[i],p[i+1],p[i+2])*1.0;
    /* 흰 글씨는 순백에 가까운 부분만, 가장자리는 부드럽게 */
    v=mode==='k'?v:Math.max(0,Math.min(255,(v-(mode==='v'?10:35))*6));p[i]=p[i+1]=p[i+2]=v}
  x.putImageData(d,pad,pad);return o;
}
/* 자주 쓰는 영어 코스 이름: 한 글자만 다르게 읽힌 것을 바로잡음 */
var CNAMES='lake,hill,valley,mountain,sky,west,east,south,north,silk,ocean,pine,forest,creek,river,garden,green,classic,rock,wood,stone,cherry,birch,dream,challenge,victory,star,moon,bear,eagle,palm,links,dunes,park,view,cliff,island,rose,lotus,maple,asia,america,australia,africa,europe,crystal,emerald,ruby,diamond,royal,king,queen,central,out,in'.split(',');
function fixName(t){
  var k=t.toLowerCase();if(k.length<4||CNAMES.indexOf(k)>=0)return t;
  var m=CNAMES.filter(function(c){if(c.length!==k.length||c.length<4)return false;var d=0;for(var i=0;i<c.length;i++)if(c[i]!==k[i])d++;return d===1});
  if(m.length!==1)return t;return t===t.toUpperCase()?m[0].toUpperCase():m[0].charAt(0).toUpperCase()+m[0].slice(1);
}
function mergeWords(a,b){
  function list(d,re,ko){return (d.words||[]).map(function(w){var t=w.text.replace(/[^0-9A-Za-z가-힣]/g,'');return {t:ko?t:fixName(t),c:w.confidence,x0:w.bbox.x0,x1:w.bbox.x1,ok:re.test(t),comma:/[,.;]$/.test(w.text)}})}
  /* 한글은 글자마다 끊겨 나올 때가 있어 붙어 있는 것끼리 먼저 이음 */
  var w0=[];(a.words||[]).slice().sort(function(p,q){return p.bbox.x0-q.bbox.x0}).forEach(function(w){var l=w0[w0.length-1],h=Math.max(w.bbox.y1-w.bbox.y0,l?l.bbox.y1-l.bbox.y0:0);
    if(l&&/[가-힣]$/.test(l.text)&&/^[가-힣]/.test(w.text)&&w.bbox.x0-l.bbox.x1<h*0.7){l.text+=w.text;l.confidence=Math.max(l.confidence,w.confidence);l.bbox={x0:l.bbox.x0,x1:w.bbox.x1,y0:Math.min(l.bbox.y0,w.bbox.y0),y1:Math.max(l.bbox.y1,w.bbox.y1)}}
    else w0.push({text:w.text,confidence:w.confidence,bbox:w.bbox})});
  a={words:w0};
  var K=list(a,/^[가-힣]+\d?$/,true),E=list(b,/^[A-Za-z][A-Za-z0-9]*$/),all=K.concat(E),out=[];
  all.filter(function(q){return q.ok&&(q.c>=45||q.t.length===1&&/[A-Z]/.test(q.t))}).sort(function(p,q){return q.c-p.c}).forEach(function(q){
    if(out.some(function(o){return Math.min(o.x1,q.x1)-Math.max(o.x0,q.x0)>Math.min(o.x1-o.x0,q.x1-q.x0)*0.3}))return;
    q.comma=all.some(function(o){return o.comma&&Math.abs(o.x1-q.x1)<Math.max(14,(q.x1-q.x0)*0.25)});out.push(q)});
  return out.sort(function(p,q){return p.x0-q.x0});
}
/* 'Lake, Hill'처럼 한 줄에 적힌 두 코스를 나눔 */
function halve(p){
  var i=-1;(p||[]).forEach(function(q,n){if(i<0&&q.comma&&n<p.length-1)i=n+1});
  if(i<0)i=p.length%2?0:p.length/2;if(!i)return ['',''];
  return [p.slice(0,i),p.slice(i)].map(function(z){return z.map(function(q){return q.t}).join(' ')});
}
/* 정해진 양식: 숫자는 바로 읽고, 골프장·동반자 이름만 글자 인식을 씀 */
function readNames(cv,g,progress){
  var px=pixels(cv),we;
  /* 가린 이름의 별표 두 개: 크기가 같은 작은 덩어리 둘이 이름 끝에 나란히 있음 */
  function masked(b){var q=blobs(px,[b.x,b.y,b.x+b.w,b.y+b.h],LAY[g.kind].mode).filter(function(o){return o.n>b.lh}),m=q[q.length-1],n=q[q.length-2];
    return !!(m&&n&&m.h<b.lh*0.62&&n.h<b.lh*0.62&&m.w<b.lh*0.62&&m.w>b.lh*0.25&&Math.abs(m.w-n.w)<b.lh*0.12&&Math.abs(m.h-n.h)<b.lh*0.12&&Math.abs(m.y-n.y)<b.lh*0.12&&m.x-n.x-n.w<b.lh*0.3)}
  var L=LAY[g.kind],a=g.at,w,box=function(x0,y0,x1,y1,lh){return {x:a.ox+x0*a.s,y:a.oy+y0*a.s,w:(x1-x0)*a.s,h:(y1-y0)*a.s,lh:lh*a.s}},ko=function(t){return t.replace(/\s+/g,' ').trim()};
  g.title='';g.names=[];
  return lib().then(function(){return root.Tesseract.createWorker('kor',1,{logger:function(m){if(progress)progress(m.status==='recognizing text'?90:60)}})}).then(function(x){w=x;
    return w.setParameters({tessedit_pageseg_mode:'6'})}).then(function(){var T=L.title;return w.recognize(nameCrop(cv,box(T[0],T[1],T[2],T[3],45),g.kind==='paper'?'raw':g.kind==='lounge'?'v':'w'))}).then(function(r){g.title=ko(r.data.text);
    /* 코스 이름: 한글 모델과 영어 모델로 각각 읽어 단어마다 더 확실한 쪽을 씀 */
    var parts=[],c2=w.setParameters({tessedit_pageseg_mode:'7'}).then(function(){return root.Tesseract.createWorker('eng',1)}).then(function(x){we=x;return we.setParameters({tessedit_pageseg_mode:'7'})});
    L.sub.forEach(function(b){c2=c2.then(function(){var im=nameCrop(cv,box(b[0],b[1],b[2],b[3],38),L.subMode||'w');
      return w.recognize(im).then(function(r1){return we.recognize(im).then(function(r2){var m=mergeWords(r1.data,r2.data);if(m.length||L.sub.length<2)return parts.push(m);
        /* 'P'처럼 한 글자뿐인 이름 */
        return we.setParameters({tessedit_pageseg_mode:'10'}).then(function(){return we.recognize(im)}).then(function(r3){parts.push(mergeWords({},r3.data));return we.setParameters({tessedit_pageseg_mode:'7'})})})})})});
    c2=c2.then(function(){var nm=parts.length>1?parts.map(function(p){return p.map(function(q){return q.t}).join(' ')}):halve(parts[0]);
      g.cn=nm.map(function(t){return t.slice(0,20)});g.sub=g.cn.filter(Boolean).join(', ')},function(){});
    return c2}).then(function(){
    if(!L.names)return;
    var ch=w.setParameters({tessedit_pageseg_mode:'7'});
    g.halves[0].rows.forEach(function(q,j){var y=L.rows[0][j],nb=box(L.names[0],y-26,L.names[1],y+26,34);ch=ch.then(function(){return w.recognize(nameCrop(cv,nb,L.mode))}).then(function(r){
      var t=r.data.text.replace(/\s/g,''),m=/[가-힣]+/.exec(t),v=m?m[0].slice(0,5):'';g.names[j]=v&&(v.length===1||masked(nb))?v.charAt(0)+'**':v})});
    return ch}).then(function(){w.terminate();if(we)we.terminate()},function(){if(w)w.terminate();if(we)we.terminate()});
}
function read(file,progress){
  return load(file,2400).then(function(cv){var g=cardGrid(pixels(cv));if(!g)return readAny(file,progress);
    /* 줄어든 사진은 원래 크기로 키워 다시 읽음 */
    if(g.at.s<0.97){var up=document.createElement('canvas'),k=1/g.at.s;up.width=Math.round(cv.width*k);up.height=Math.round(cv.height*k);
      if(up.width*up.height<2e7){var ux=up.getContext('2d');ux.imageSmoothingQuality='high';ux.drawImage(cv,0,0,up.width,up.height);var g2=readCard(pixels(up),g.kind,{s:1,ox:g.at.ox*k,oy:g.at.oy*k});if(g2.good>=g.good){g=g2;cv=up}}}
    if(progress)progress(50);
    /* 한쪽만 읽혔으면 일반 방식으로도 읽어 보고, 그쪽이 다 맞으면 그것을 씀 */
    var pre=g.good<g.halves.length?readAny(file,progress).then(function(t){return last&&last.grid&&last.grid.halves.length>1&&!applyGrid({},last.grid).check.length?t:null},function(){return null}):Promise.resolve(null);
    return pre.then(function(t){if(t!==null)return t;return readNames(cv,g,progress).then(function(){
      var text=[g.title,g.sub||'',g.date].concat(g.halves[0].rows.map(function(r,j){return ((g.names[j]||'').indexOf('*')<0&&g.names[j]||(j?'동반자 '+j:'내 기록'))+' '+g.halves.map(function(h){return h.rows[j]?h.rows[j].rel.map(function(v){return v==='x'?'-':v===null?'?':v}).join(' ')+' ('+(h.rows[j].t||'?')+')':''}).join(' / ')})).filter(Boolean).join('\n');
      last={text:text,grid:g};return text})})});
}
/* 그 밖의 양식: 사진 전체를 글자 인식으로 읽음 */
function readAny(file,progress){
  var w,cv,text,grid,step=0,sizes=[900,1600,700,1200];
  /* 크기에 따라 못 읽는 칸이 생겨, 합계까지 맞는 결과가 나올 때까지 다른 크기로 다시 읽음 */
  function gridAt(i,best){return load(file,sizes[i]).then(function(c){step=1;return readGrid(w,c).then(function(g){
    var bad=g?applyGrid({},g).check.length+(g.halves.length<2?1:0):9;if(!best||bad<best.bad)best={g:g,bad:bad,cv:c};
    if(bad&&i+1<(best.g?sizes.length:2))return gridAt(i+1,best);cv=best.cv;return best.g})})}
  last=null;
  return lib().then(function(){return root.Tesseract.createWorker(['kor','eng'],1,{logger:function(m){if(progress&&m.status==='recognizing text'&&step<2)progress(Math.round(m.progress*(step?30:60))+(step?60:0))}})})
   .then(function(x){w=x;return w.setParameters({preserve_interword_spaces:'1',tessedit_pageseg_mode:'6'})})
   .then(function(){return prep(file)}).then(function(c){return w.recognize(c)})
   .then(function(r){text=r.data.text;return gridAt(0)})
   .then(function(g){grid=g;step=2;if(!g)return;
      if(g.type==='zon')return;
      return (g.type==='smart'?Promise.resolve(brightMask(cv)):load(file).then(function(c){var k=c.width/g.W,b=g.photo;return photoText(c,{x:b.x*k,y:0,w:b.w*k,h:b.h*k})})).then(function(im){if(!im)return;
      return w.setParameters({tessedit_pageseg_mode:'11'}).then(function(){return w.recognize(im)}).then(function(r){text=r.data.text+'\n'+text})})})
   .then(function(){w.terminate();last={text:text,grid:grid};return text},function(e){if(w)w.terminate();throw e});
}
var api={parse:parse,read:read};
if(typeof module!=='undefined')module.exports=api;else root.TMScan=api;
})(typeof window!=='undefined'?window:this);

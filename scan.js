/* 스코어카드 불러오기: 사진은 이 기기 안에서 글자를 읽고(Tesseract.js), 글에서 날짜·골프장·홀별 타수를 찾아요.
   읽은 값은 입력칸에 채우기만 하고, 저장은 사용자가 확인한 뒤 직접 눌러요. */
(function(root){
var LIB='https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';

function norm(s){return String(s||'').toLowerCase().replace(/[\s·•\-_.&()]/g,'').replace(/컨트리클럽|골프클럽|골프장|골프앤리조트|골프리조트|컨트리|클럽|countryclub|golfclub|c\.?c|g\.?c/g,'')}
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
  if(last&&last.grid&&last.text===text){var o=parseText(text,courses,today);return applyGrid(o,last.grid)}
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
  var rows=runs(n,function(i){for(var a=x0;a<x1;a++)if(on(a,y0+i))return true;return false},1).filter(function(r){return r[1]<n-1&&r[1]-r[0]<h*0.14});
  if(rows.length!==1)return rows.length?0:4;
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
  return {type:'lounge',halves:out,photo:{x:L[0],y:0,w:R[1]-L[0],h:rows[0][0]}};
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
    return {score:cells,marks:cells.map(function(c,k){return parMark(px,x0+cw*k,y0,cw,h)}),scoreT:{x:x0+cw*9+cw*0.12,y:y0+h*0.18,w:cw*0.72,h:h*0.64,dark:true}};
  });
  return out[0]&&out[1]?{type:'smart',halves:out}:null;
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
function read(file,progress){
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

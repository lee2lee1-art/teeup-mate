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
function read(file,progress){
  var w;
  return lib().then(function(){return root.Tesseract.createWorker(['kor','eng'],1,{logger:function(m){if(progress&&m.status==='recognizing text')progress(Math.round(m.progress*100))}})})
   .then(function(x){w=x;return w.setParameters({preserve_interword_spaces:'1',tessedit_pageseg_mode:'6'})})
   .then(function(){return prep(file)}).then(function(cv){return w.recognize(cv)})
   .then(function(r){w.terminate();return r.data.text},function(e){if(w)w.terminate();throw e});
}
var api={parse:parse,read:read};
if(typeof module!=='undefined')module.exports=api;else root.TMScan=api;
})(typeof window!=='undefined'?window:this);

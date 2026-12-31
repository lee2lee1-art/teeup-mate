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
  return '';
}
function sum(a){return a.reduce(function(x,y){return x+y},0)}
/* 한 줄에서 숫자 아홉 개(뒤에 소계가 있으면 확인)를 꺼냄 */
function nine(line){
  var tk=String(line).replace(/[−–—]/g,'-').match(/[+\-]?\d+/g);if(!tk||tk.length<9)return null;
  var all=tk.map(Number),i;
  for(i=0;i+9<all.length;i++){var v=all.slice(i,i+9),s=all[i+9];if(sum(v)===s&&v.every(function(x){return x>=1&&x<=15}))return {v:v,signed:false,sum:s}}
  var vals=all.length>=10&&all[all.length-1]>=20?all.slice(-10,-1):all.slice(-9);
  return {v:vals,signed:tk.some(function(x){return /^[+\-]/.test(x)}),sum:null};
}
function parse(text,courses,today){
  var out={date:findDate(text,today),cid:findCourse(text,courses),total:0,holes:[],pars:[]},pars=[],scores=[];
  String(text||'').split(/\n+/).forEach(function(line){
    var n=nine(line);if(!n)return;var v=n.v;
    if(v.every(function(x,i){return x===i+1})||v.every(function(x,i){return x===i+10}))return;
    var isPar=v.every(function(x){return x>=3&&x<=6})&&sum(v)>=34&&sum(v)<=38;
    if(isPar&&pars.length===scores.length){pars.push(v);return}
    /* 파 기준 표기(0, +1, -1)는 파를 더해 타수로 바꿈 */
    var rel=v.every(function(x){return x>=-3&&x<=9})&&(n.signed||v.indexOf(0)>=0||sum(v)<27);
    if(rel){var p=pars[scores.length];if(!p)return;v=v.map(function(x,i){return p[i]+x})}
    else if(!v.every(function(x){return x>=1&&x<=15}))return;
    /* 동반자 줄은 건너뜀: 파 한 줄마다 첫 번째 타수 줄만 */
    if(pars.length&&scores.length>=pars.length)return;
    if(scores.length<2)scores.push(v);
  });
  out.holes=[].concat.apply([],scores);out.pars=[].concat.apply([],pars.slice(0,2));
  var m=/(?:total|tot|합계|총타수?|총\s*스코어|타수)\D{0,8}(\d{2,3})/i.exec(text);
  if(m&&+m[1]>=50&&+m[1]<=200)out.total=+m[1];
  if(out.holes.length===18)out.total=sum(out.holes);
  return out;
}

var loading=null;
function lib(){
  if(root.Tesseract)return Promise.resolve();
  return loading||(loading=new Promise(function(ok,no){var s=document.createElement('script');s.src=LIB;s.onload=ok;s.onerror=function(){loading=null;s.remove();no(new Error('load'))};document.head.appendChild(s)}));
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

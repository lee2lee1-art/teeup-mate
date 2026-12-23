// 동계 휴장 정보 (동계 휴장 수집 작업이 이 파일만 편집)
// CLOSURE_DATA.events[cN] = [{cat:'운영 공지',title:'동계 휴장',from,to,closure:'closed',desc,source,sourceName}]
// CLOSURE_DATA.checked[cN] = 'YYYY-MM-DD' (확인일)
window.CLOSURE_DATA = {
 events: {},
 checked: {}
};
(function(){var D=window.CLOSURE_DATA,M=window.MONTHLY=window.MONTHLY||{};M.events=M.events||{};M.closureChecked=M.closureChecked||{};
 Object.keys(D.checked||{}).forEach(function(k){if(!M.closureChecked[k]||M.closureChecked[k]<D.checked[k])M.closureChecked[k]=D.checked[k]});
 Object.keys(D.events||{}).forEach(function(k){var L=M.events[k]=M.events[k]||[];(D.events[k]||[]).forEach(function(e){var i=-1;L.forEach(function(x,j){if(x.title===e.title&&x.from===e.from)i=j});if(i>=0)L[i]=e;else L.push(e)});
  if((D.events[k]||[]).some(function(e){return e.closure==='closed'}))M.events[k]=L.filter(function(e){return e.closure!=='noresv'})});
})();

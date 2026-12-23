// 티간격·매트·잔디·티별 전장 보강 정보 (매트·티간격·잔디 수집 작업이 이 파일만 편집)
// TEE_DATA.teeinfo[cN] = {gap:{...}, mat:{...}}, TEE_DATA.spring[cN] = {turf,...}, TEE_DATA.teelen[cN] = {unit,tees,...}
window.TEE_DATA = {
 teeinfo: {},
 spring: {},
 teelen: {}
};
(function(){var D=window.TEE_DATA,M=window.MONTHLY=window.MONTHLY||{};['teeinfo','spring','teelen'].forEach(function(n){M[n]=M[n]||{};Object.keys(D[n]||{}).forEach(function(k){M[n][k]=Object.assign({},M[n][k]||{},D[n][k])})})})();

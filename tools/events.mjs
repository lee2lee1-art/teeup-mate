#!/usr/bin/env node
// 골프장 공식 이벤트 자동 수집
//   node tools/events.mjs collect        공지 목록을 확인해 처음 보는 이벤트 글만 .sync/events-queue.json 에 담음
//   node tools/events.mjs apply <파일>   간추린 내용을 검사해 events.js 에 반영
//   node tools/events.mjs prune          기간이 끝난 이벤트 정리
// 원칙: 이미지는 요청하지 않음 / robots.txt 가 막은 주소는 건너뜀 / 한 번 본 글은 다시 읽지 않음
import fs from 'fs';
import path from 'path';
import vm from 'vm';
import { fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const F = n => path.join(ROOT, n);
const STATE = F('.sync/events-state.json'), QUEUE = F('.sync/events-queue.json'), OUT = F('events.js');
const TODAY = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
const UA = 'Mozilla/5.0 (compatible; EventReader/1.0)';
const FRESH = 45, MAX_PER_PAGE = 5, HOSTS = 16, TIMEOUT = 12000;

const YES = /이벤트|할인|특가|프로모션|쿠폰|증정|무료|면제|패키지|혜택|경품|적립|캐시백|세일|사은|감사제|제공|홀인원/;
const NO = /당첨|발표|종료|마감|조인|양도|개인정보|채용|휴장|점검|약관|입찰|분실|사칭|주의|예약 ?방법|위약|취소 ?안내|바로가기|더보기|이메일|전체 ?메뉴|진행 ?중인 이벤트$|지난 ?이벤트|copyright|^이벤트 ?기간|선택됨|우천|^홈 ?>|^home ?>/i;

const readJSON = (f, d) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { if (e.code === 'ENOENT') return d; throw e; } };
const writeSafe = (f, s) => { fs.writeFileSync(f + '.tmp', s); fs.renameSync(f + '.tmp', f); };
const addDays = (d, n) => new Date(Date.parse(d) + n * 864e5).toISOString().slice(0, 10);
const norm = s => s.replace(/[\s\[\]()【】<>「」·.,!~\-_:|'"]/g, '').toLowerCase();

async function get(url) {
  const c = new AbortController(), t = setTimeout(() => c.abort(), TIMEOUT);
  try {
    const r = await fetch(url, { signal: c.signal, headers: { 'user-agent': UA, accept: 'text/html,text/plain', 'accept-language': 'ko' } });
    const ct = r.headers.get('content-type') || '';
    if (/image|pdf|octet|video/.test(ct)) { c.abort(); return { s: 415 }; }
    const b = Buffer.from(await r.arrayBuffer());
    const cs = /charset=["']?([\w-]+)/i.exec(ct + ' ' + b.toString('latin1', 0, 3000));
    let e = ((cs && cs[1]) || 'utf-8').toLowerCase(); if (/euc|ks_c|949/.test(e)) e = 'euc-kr';
    let text; try { text = new TextDecoder(e).decode(b); } catch { text = b.toString(); }
    return { s: r.status, text, url: r.url };
  } catch (e) { return { s: 0, err: (e.cause && e.cause.code) || e.name }; } finally { clearTimeout(t); }
}

/* robots.txt: 모든 로봇(*) 규칙에서 가장 길게 맞는 줄을 따름 */
export function allowed(txt, p) {
  let on = false, last = '', best = ['', true];
  for (const raw of txt.split(/\r?\n/)) {
    const m = /^\s*(user-agent|allow|disallow)\s*:\s*([^#]*)/i.exec(raw); if (!m) continue;
    const k = m[1].toLowerCase(), v = m[2].trim();
    if (k === 'user-agent') { on = last === 'user-agent' ? on || v === '*' : v === '*'; last = k; continue; }
    last = k; if (!on || !v) continue;
    const re = new RegExp('^' + v.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\\\$$/, '$'));
    if (re.test(p) && (v.length > best[0].length || (v.length === best[0].length && k === 'allow'))) best = [v, k === 'allow'];
  }
  return best[1];
}

const ent = s => s.replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&#(\d+);/g, (_, n) => { try { return String.fromCodePoint(+n); } catch { return ' '; } }).replace(/&amp;/g, '&');
/* 화면에 보이는 글을 줄 단위로. 링크 안의 글은 주소를 함께 기억 */
export function lines(html) {
  const h = html.replace(/<!--[\s\S]*?-->|<(script|style|noscript|select)\b[\s\S]*?<\/\1>/gi, ' ');
  const out = []; let cur = '', href = '', lineHref = '';
  const flush = () => { const t = ent(cur).replace(/\s+/g, ' ').trim(); if (t) out.push({ t, href: lineHref }); cur = ''; lineHref = href; };
  for (const m of h.matchAll(/<(\/?)([a-z][a-z0-9]*)([^>]*)>|([^<]+)|</gi)) {
    if (m[4] !== undefined) { cur += m[4]; if (href) lineHref = href; continue; }
    if (!m[2]) continue;
    const tag = m[2].toLowerCase(), close = m[1] === '/';
    if (tag === 'a') { flush(); href = close ? '' : ent((/href\s*=\s*["']([^"']*)/i.exec(m[3]) || [])[1] || ''); lineHref = href; }
    else if (/^(p|div|li|ul|ol|tr|td|th|dl|dt|dd|h[1-6]|br|table|section|article|strong|span|em)$/.test(tag) && !/^(strong|span|em)$/.test(tag)) flush();
    else cur += ' ';
  }
  flush(); return out;
}
export function dates(s) {
  const o = [];
  for (const m of s.matchAll(/(?<!\d)(20\d\d|\d\d)\s*[-.\/년]\s*(\d{1,2})\s*[-.\/월]\s*(\d{1,2})(?!\d)/g)) {
    const y = m[1].length === 2 ? '20' + m[1] : m[1], d = `${y}-${m[2].padStart(2, '0')}-${m[3].padStart(2, '0')}`;
    if (+m[2] >= 1 && +m[2] <= 12 && +m[3] >= 1 && +m[3] <= 31 && y >= '2015' && y <= '2035') o.push(d);
  }
  return o;
}
/* 목록에서 이벤트로 보이는 줄 + 주변 날짜 */
export function posts(html) {
  const L = lines(html), seen = new Set(), o = [];
  L.forEach((x, i) => {
    const t = x.t.replace(/^(NEW|공지|N|·|\d+)\s+/i, '').replace(/\s*(NEW|N)$/i, '');
    if (t.length < 7 || t.length > 90 || !YES.test(t) || NO.test(t) || !/[가-힣]{2}/.test(t)) return;
    const k = norm(t); if (seen.has(k)) return; seen.add(k);
    let near = t; for (let j = i + 1; j <= i + 5 && j < L.length; j++) { if (YES.test(L[j].t) && L[j].t.length > 6) break; near += ' ' + L[j].t.slice(0, 80); }
    if (!dates(near).length && i) near = L[i - 1].t.slice(0, 40) + ' ' + near;
    o.push({ t, k, href: x.href, d: dates(near) });
  });
  return o;
}
const isFresh = d => d.length > 0 && d.some(x => x >= addDays(TODAY, -FRESH));

const META = /^(작성자|작성일|등록일|조회|첨부|글쓴이|관리자|운영자|이름|날짜|hit|상태|번호|제목|파일|print|인쇄|sns|공유|▲|▼|\||[\d\s.:\-\/,|]+$)/i;
const END = /^(이전 ?글|다음 ?글|윗 ?글|아랫 ?글|목록|리스트|이전$|다음$|prev|next|개인정보|이용약관|copyright|사업자|대표이사|주소|tel)/i;
/* 제목이 나온 자리들 가운데 뒤에 내용이 가장 많은 곳을 본문으로 봄 */
export function body(html, title, menu = new Set()) { // menu: 목록 화면에도 있는 글(메뉴·바닥글)
  const t = lines(html).map(x => x.t).filter(x => !menu.has(x) || norm(x).includes(norm(title).slice(0, 14))), k = norm(title).slice(0, 14); let best = '';
  t.forEach((x, j) => {
    if (!norm(x).includes(k)) return;
    const out = []; let n = 0;
    for (const y of t.slice(j + 1)) { if (END.test(y) || n > 1400) break; if (META.test(y) || /\.(jpe?g|png|gif|pdf|hwp)$/i.test(y)) continue; out.push(y); n += y.length; }
    const b = out.join('\n'); if (b.length > best.length && !/^(HOME|LOGIN|로그인|골프장 ?소개)/i.test(b)) best = b;
  });
  return best.slice(0, 1400);
}

/* 제목이 조금 달라도 같은 이벤트인지: 군더더기를 뺀 제목이 서로 포함되거나, 기간과 혜택 종류가 모두 같음 */
const core = s => norm(s).replace(/이벤트|안내|공지|진행|특별|20\d\d년?|2[67]년/g, '');
const KIND = [/그린피|요금|할인|특가/, /카트/, /패키지|pkg|1박|2박/i, /떡국|식사|조식|어묵|식당/, /홀인원/, /레이디/, /2인|3인/];
const kind = s => KIND.map(r => +r.test(s)).join('');
export function same(a, b) {
  const x = core(a.title), y = core(b.title); if (x.length >= 4 && y.length >= 4 && (x.includes(y) || y.includes(x)) && (!a.to || !b.to || a.to === b.to)) return true;
  return !!(a.from && a.to && a.from === b.from && a.to === b.to && kind(a.title) === kind(b.title) && /1/.test(kind(a.title)));
}
/* 같은 글이면 주소의 글 번호가 같음 (page 같은 값은 무시) */
const srcKey = u => { try { const x = new URL(u), id = [...x.searchParams].filter(([k, v]) => /post|idx|seq|no$|id$|num/i.test(k) && !/page/i.test(k) && /^\d+$/.test(v)).map(a => a[1]).join(); return id ? x.host.replace(/^www\./, '') + '#' + id : ''; } catch { return ''; } };
function known() { // 이미 사이트에 있는 이벤트
  const w = {}, c = vm.createContext({ window: w });
  for (const f of ['extra.js', 'monthly.js', 'closure.js', 'events.js']) if (fs.existsSync(F(f))) vm.runInContext(fs.readFileSync(F(f), 'utf8'), c);
  const o = {}, add = (id, l) => [].concat(l || []).forEach(e => (o[id] = o[id] || []).push(norm(e.title || ''), srcKey(e.source || e.link || '')));
  for (const id in w.RESEARCH || {}) { add(id, w.RESEARCH[id].events); add(id, w.RESEARCH[id].notices); }
  for (const id in (w.MONTHLY || {}).events || {}) add(id, w.MONTHLY.events[id]);
  return o;
}
function siteEvents() { // 자동 수집분을 뺀 기존 이벤트
  const w = {}, c = vm.createContext({ window: w }), o = {};
  for (const f of ['extra.js', 'monthly.js', 'closure.js']) if (fs.existsSync(F(f))) vm.runInContext(fs.readFileSync(F(f), 'utf8'), c);
  for (const id in w.RESEARCH || {}) (o[id] = o[id] || []).push(...[].concat(w.RESEARCH[id].events || [], w.RESEARCH[id].notices || []));
  for (const id in (w.MONTHLY || {}).events || {}) (o[id] = o[id] || []).push(...[].concat(w.MONTHLY.events[id] || []));
  return o;
}

async function collect() {
  const state = readJSON(STATE, { pages: {} }), queue = readJSON(QUEUE, { items: [] }), have = known();
  const pages = {};
  for (const c of readJSON(F('watchlist.json'), { courses: [] }).courses) if (c.eventsLink) (pages[c.eventsLink] = pages[c.eventsLink] || []).push({ id: c.id, name: c.name });
  const byHost = {}; for (const u in pages) (byHost[new URL(u).host] = byHost[new URL(u).host] || []).push(u);
  const hosts = Object.keys(byHost), st = { pages: Object.keys(pages).length, read: 0, blocked: 0, failed: 0, noPosts: 0, first: 0, added: 0 }, fails = [];
  const queued = new Set(queue.items.map(x => x.key));
  async function host() {
    while (hosts.length) {
      const h = hosts.shift(), org = new URL(byHost[h][0]).origin;
      const rb = await get(org + '/robots.txt'), robots = rb.s === 200 && /user-agent/i.test(rb.text) ? rb.text : '';
      const ok = u => { const x = new URL(u); return allowed(robots, x.pathname + x.search); };
      for (const u of byHost[h]) { // 같은 사이트는 한 번에 하나씩
        if (!ok(u)) { st.blocked++; continue; }
        const r = await get(u); if (r.s !== 200) { st.failed++; fails.push(u + ' ' + (r.err || r.s)); continue; }
        st.read++;
        const P = posts(r.text), first = !state.pages[u], old = new Set(first ? [] : state.pages[u].seen); if (first) st.first++; if (!P.length) st.noPosts++;
        const menu = new Set(lines(r.text).map(x => x.t)); let n = 0;
        for (const p of P) {
          if (old.has(p.k)) continue;
          const dup = pages[u].every(c => (have[c.id] || []).some(k => k === p.k));
          const take = !dup && (isFresh(p.d) || (!first && !p.d.length));
          if (take && n >= MAX_PER_PAGE) continue; // 다음 실행 때 다시 봄
          old.add(p.k); if (!take) continue;
          let link = u, text = '';
          try { const x = new URL(p.href, r.url); if (/^https?:$/.test(x.protocol) && x.host === new URL(r.url).host && !/^(#|javascript)/i.test(p.href) && p.href) link = x.href; } catch { }
          const sk = srcKey(link); if (sk && pages[u].some(c => (have[c.id] || []).includes(sk))) continue;
          if (link !== u && ok(link)) { const d = await get(link); if (d.s === 200) text = body(d.text, p.t, menu); }
          const key = u + '|' + p.k; if (queued.has(key)) continue; queued.add(key);
          queue.items.push({ key, courses: pages[u], title: p.t, dates: p.d, link, text, posterOnly: text.replace(/\s/g, '').length < 30, found: TODAY }); st.added++; n++;
        }
        state.pages[u] = { seen: [...old].slice(-400), at: TODAY };
      }
    }
  }
  await Promise.all(Array.from({ length: HOSTS }, host));
  writeSafe(QUEUE, JSON.stringify(queue, null, 1)); writeSafe(STATE, JSON.stringify(state)); // 대기열을 먼저 저장해야 글을 잃지 않음
  console.log(JSON.stringify({ ...st, waiting: queue.items.length }));
  if (process.argv.includes('-v')) console.log(fails.join('\n'));
}

function loadOut() { const w = {}; if (fs.existsSync(OUT)) vm.runInContext(fs.readFileSync(OUT, 'utf8'), vm.createContext({ window: w })); return w.AUTO_EVENTS || {}; }
function saveOut(ev) {
  const site = siteEvents(), dup = [];
  for (const id in ev) ev[id] = ev[id].filter(e => { const s = (site[id] || []).find(x => x.title && (!x.to || x.to >= TODAY) && same(e, x)); if (s) dup.push(`${id} ${e.title} = ${s.title}`); return !s; });
  if (dup.length) console.log('이미 있어서 뺌:\n ' + dup.join('\n '));
  for (const id in ev) { ev[id] = ev[id].filter(e => e.to ? e.to >= TODAY : addDays(e.checked, 30) >= TODAY); if (!ev[id].length) delete ev[id]; }
  const ids = Object.keys(ev).sort((a, b) => +a.slice(1) - +b.slice(1));
  writeSafe(OUT, `// 자동 수집한 공식 이벤트 (tools/events.mjs 가 이 파일만 편집)\nwindow.AUTO_EVENTS = {\n${ids.map(i => ` ${i}:${JSON.stringify(ev[i]).replace(/</g, '\\u003c')}`).join(',\n')}\n};\n` +
    `(function(){var A=window.AUTO_EVENTS,M=window.MONTHLY=window.MONTHLY||{};M.events=M.events||{};\n Object.keys(A).forEach(function(k){var L=M.events[k]=[].concat(M.events[k]||[]);A[k].forEach(function(e){if(!L.some(function(x){return x.title===e.title}))L.push(e)})});\n})();\n`);
  return ids.reduce((n, i) => n + ev[i].length, 0);
}
/* 간추린 결과 형식: [{n:대기열 번호, skip:true} | {n, ids:['c1'], title, cat, desc, from, to}] */
const CATS = ['그린피 할인', '이벤트', '쿠폰', '패키지', '식음료 혜택'];
function apply(file) {
  const queue = readJSON(QUEUE, { items: [] }), draft = readJSON(file, null), ev = loadOut(), bad = [], done = new Set();
  if (!Array.isArray(draft)) throw new Error('간추린 결과가 목록 형식이 아니에요');
  const isD = d => d === undefined || d === '' || (/^\d{4}-\d\d-\d\d$/.test(d) && !isNaN(Date.parse(d)));
  let n = 0, skip = 0;
  for (const x of draft) {
    const q = queue.items[x.n]; if (!q || done.has(x.n)) { bad.push(`${x.n}: 대기열에 없음`); continue; }
    if (x.skip) { done.add(x.n); skip++; continue; }
    const src = q.title + ' ' + q.text, nums = s => (String(s).match(/\d[\d,]*/g) || []).map(v => v.replace(/,/g, '')), srcN = nums(src).concat(q.dates.flatMap(nums)).map(Number);
    const odd = nums(x.title + ' ' + x.desc).map(Number).filter(v => !srcN.includes(v) && !(v % 10000 === 0) && !srcN.some(s => s === v * 10000 || s === v * 1000));
    const why = !Array.isArray(x.ids) || !x.ids.length || x.ids.some(i => !q.courses.some(c => c.id === i)) ? '골프장 번호' : !x.title || x.title.length > 30 ? '제목 30자' : !x.desc || x.desc.length > 60 ? '내용 60자' : !CATS.includes(x.cat) ? '종류' : !isD(x.from) || !isD(x.to) ? '날짜' : x.from && x.to && x.from > x.to ? '기간 순서' : /[<>]|https?:/.test(x.title + x.desc) ? '금지 문자' : odd.length ? '원문에 없는 숫자 ' + odd : '';
    if (why) { bad.push(`${x.n}: ${why}`); continue; }
    done.add(x.n); if (x.to && x.to < TODAY) { skip++; continue; }
    for (const id of x.ids) {
      const l = ev[id] = ev[id] || [], e = { cat: x.cat, title: x.title, ...(x.from && { from: x.from }), ...(x.to && { to: x.to }), desc: x.desc, source: q.link, sourceName: '공식 공지 보기', checked: TODAY };
      const i = l.findIndex(o => o.title === e.title || (srcKey(e.source) && srcKey(o.source) === srcKey(e.source) && o.from === e.from && o.to === e.to)); if (i >= 0) l[i] = e; else l.push(e); n++;
    }
  }
  const total = saveOut(ev); queue.items = queue.items.filter((_, i) => !done.has(i)); writeSafe(QUEUE, JSON.stringify(queue, null, 1));
  console.log(JSON.stringify({ applied: n, skipped: skip, rejected: bad, total, waiting: queue.items.length }));
}

const cmd = process.argv[2];
if (cmd === 'collect') await collect();
else if (cmd === 'apply') apply(process.argv[3]);
else if (cmd === 'prune') console.log(JSON.stringify({ total: saveOut(loadOut()) }));
else if (cmd) { console.error('collect | apply <파일> | prune'); process.exit(1); }

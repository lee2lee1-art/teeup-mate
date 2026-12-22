// 행정안전부 '생활_골프연습장업' 인허가 정보 조회 (연습장 검증용)
// 인증키는 Vercel 환경변수 DATA_GO_KR_KEY 에만 두고, 응답에는 절대 넣지 않음.
const BASE = 'https://apis.data.go.kr/1741000/golf_practice_ranges/info';

function core(name) {
  return String(name || '')
    .replace(/\s+/g, '')
    .replace(/(인도어|실내|실외)?골프(연습장|클럽|센터|레인지|아카데미)?$/g, '')
    .replace(/(드라이빙레인지|연습장)$/g, '')
    .slice(0, 20);
}

async function query(key, name) {
  const p = new URLSearchParams({ serviceKey: key, pageNo: '1', numOfRows: '100', returnType: 'json' });
  p.append('cond[BPLC_NM::LIKE]', name);
  const r = await fetch(BASE + '?' + p.toString(), { headers: { accept: 'application/json' } });
  const t = await r.text();
  let j;
  try { j = JSON.parse(t); } catch (e) { return { error: 'bad_response', status: r.status }; }
  const body = (j.response || {}).body || {};
  let items = ((body.items || {}).item) || [];
  if (!Array.isArray(items)) items = [items];
  return { total: body.totalCount || items.length, items };
}

module.exports = async (req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 's-maxage=86400, stale-while-revalidate=604800');
  const key = process.env.DATA_GO_KR_KEY;
  const name = String((req.query || {}).name || '').trim();
  const addr = String((req.query || {}).addr || '').replace(/\s+/g, '');
  if (!key) { res.setHeader('Cache-Control', 'no-store'); return res.status(200).send(JSON.stringify({ not_ready: true, why: '인증키 미설정' })); }
  if (!name) return res.status(400).send(JSON.stringify({ error: 'name 이 필요해요' }));
  try {
    let q = core(name) || name;
    let out = await query(key, q);
    if (out.error) { res.setHeader('Cache-Control', 'no-store'); return res.status(502).send(JSON.stringify(out)); }
    let items = out.items.map(x => ({
      name: x.BPLC_NM, road: x.ROAD_NM_ADDR || '', lot: x.LOTNO_ADDR || '',
      status: x.SALS_STTS_NM || '', detail: x.DTL_SALS_STTS_NM || '',
      permit: x.LCPMT_YMD || '', tel: x.TELNO || '', updated: x.DAT_UPDT_PNT || ''
    }));
    if (addr) {
      // 주소 앞부분(시군구·도로명)이 겹치는 것을 앞으로
      const tok = addr.slice(0, 12);
      items.sort((a, b) => {
        const sa = (a.road + a.lot).replace(/\s+/g, '').includes(tok) ? 0 : 1;
        const sb = (b.road + b.lot).replace(/\s+/g, '').includes(tok) ? 0 : 1;
        return sa - sb;
      });
    }
    return res.status(200).send(JSON.stringify({ ready: true, source: '행정안전부 생활_골프연습장업 인허가 정보', query: q, total: out.total, items: items.slice(0, 30) }));
  } catch (e) {
    return res.status(502).send(JSON.stringify({ error: 'fetch_failed' }));
  }
};

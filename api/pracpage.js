// 행정안전부 '생활_골프연습장업' 인허가 정보 전체를 쪽 단위로 내려줌 (주변 연습장 일괄 계산용)
// 인증키는 Vercel 환경변수 DATA_GO_KR_KEY 에만 두고, 응답에는 절대 넣지 않음.
// 사용: /api/pracpage?page=1&rows=500   /api/pracpage?probe=1 (첫 항목의 필드 이름만)
const SETS = { prac: 'golf_practice_ranges', course: 'golf_courses' }; // 허용한 자료만 (골프연습장업·골프장업)

module.exports = async (req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  const key = process.env.DATA_GO_KR_KEY;
  if (!key) { res.setHeader('Cache-Control', 'no-store'); return res.status(200).send(JSON.stringify({ not_ready: true })); }
  const q = req.query || {};
  const page = Math.max(1, parseInt(q.page, 10) || 1);
  const rows = Math.min(1000, Math.max(1, parseInt(q.rows, 10) || 500));
  const BASE = 'https://apis.data.go.kr/1741000/' + (SETS[q.set] || SETS.prac) + '/info';
  const p = new URLSearchParams({ serviceKey: key, pageNo: String(page), numOfRows: String(rows), returnType: 'json' });
  try {
    const r = await fetch(BASE + '?' + p.toString(), { headers: { accept: 'application/json' } });
    const t = await r.text();
    let j;
    try { j = JSON.parse(t); } catch (e) { res.setHeader('Cache-Control', 'no-store'); return res.status(502).send(JSON.stringify({ error: 'bad_response', status: r.status })); }
    const body = (j.response || {}).body || {};
    let items = ((body.items || {}).item) || [];
    if (!Array.isArray(items)) items = [items];
    res.setHeader('Cache-Control', 's-maxage=43200, stale-while-revalidate=86400');
    if (q.probe) {
      const first = items[0] || {};
      const keys = Object.keys(first);
      // 값은 길이만 보여 줌 (주소·전화 같은 값은 내보내지 않음)
      return res.status(200).send(JSON.stringify({ total: body.totalCount, keys, sample: Object.fromEntries(keys.map(k => [k, String(first[k] == null ? '' : first[k]).slice(0, 24)])) }));
    }
    const out = items.map(x => ({
      n: x.BPLC_NM || '', road: x.ROAD_NM_ADDR || '', lot: x.LOTNO_ADDR || '',
      st: x.SALS_STTS_NM || '', dst: x.DTL_SALS_STTS_NM || '',
      x: x.CRD_INFO_X || '', y: x.CRD_INFO_Y || '', tel: x.TELNO || '',
      bld: x.BLDG_USG_NM || x.BLDG_USE_NM || '', fac: x.FCLT_SE_NM || x.FCLT_TYPE_NM || x.CULTR_SPRT_FCLT_SE_NM || '',
      upd: x.DAT_UPDT_PNT || ''
    }));
    return res.status(200).send(JSON.stringify({ total: body.totalCount || out.length, page, rows, items: out }));
  } catch (e) {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(502).send(JSON.stringify({ error: 'fetch_failed' }));
  }
};

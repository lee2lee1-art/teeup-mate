// 기상청 단기예보를 내려주는 기능 (날씨 자동 갱신용). 인증키는 DATA_GO_KR_KEY 에만 두고 응답에 넣지 않음
// 사용: /api/kma?nx=60&ny=127&date=20261231&time=0200
const URL_BASE = 'https://apis.data.go.kr/1360000/VilageFcstInfoService_2.0/getVilageFcst';

module.exports = async (req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  const send = (code, body) => res.status(code).send(JSON.stringify(body));
  const key = process.env.DATA_GO_KR_KEY;
  if (!key) return send(200, { not_ready: true });
  const q = req.query || {};
  const nx = parseInt(q.nx, 10), ny = parseInt(q.ny, 10);
  if (!(nx > 0 && nx < 150 && ny > 0 && ny < 255) || !/^\d{8}$/.test(q.date || '') || !/^\d{4}$/.test(q.time || '')) return send(400, { error: 'bad_query' });
  const p = new URLSearchParams({ serviceKey: key, dataType: 'JSON', numOfRows: '1100', pageNo: '1', base_date: q.date, base_time: q.time, nx: String(nx), ny: String(ny) });
  try {
    const r = await fetch(URL_BASE + '?' + p);
    const t = await r.text();
    let j;
    try { j = JSON.parse(t); } catch (e) { return send(502, { error: 'not_approved_or_bad', status: r.status }); }
    const head = (j.response || {}).header || {};
    if (head.resultCode !== '00') return send(502, { error: 'api', code: head.resultCode || String(r.status) });
    const items = (((j.response || {}).body || {}).items || {}).item || [];
    res.setHeader('Cache-Control', 's-maxage=10800');
    return send(200, { items: items.map(x => [x.category, x.fcstDate, x.fcstTime, x.fcstValue]) });
  } catch (e) {
    return send(502, { error: 'fetch_failed' });
  }
};

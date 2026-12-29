// 한국관광공사 국문 관광정보(KorService2) 중 음식점 자료만 내려주는 기능 (골프장 주변 식당·골퍼 정보 자동 수집용)
// 인증키는 Vercel 환경변수 DATA_GO_KR_KEY 에만 두고, 응답에는 절대 넣지 않음.
// 사용: /api/tour?op=loc&lat=37.5&lon=127.1&radius=15000&rows=30   (주변 음식점, 가까운 순)
//       /api/tour?op=intro&id=123456                                (음식점 소개: 영업시간·주차·쉬는날 등)
const BASE = 'https://apis.data.go.kr/B551011/KorService2/';

module.exports = async (req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  const key = process.env.DATA_GO_KR_KEY;
  if (!key) { res.setHeader('Cache-Control', 'no-store'); return res.status(200).send(JSON.stringify({ not_ready: true })); }
  const q = req.query || {};
  const p = new URLSearchParams({ serviceKey: key, MobileOS: 'ETC', MobileApp: 'TeeupMate', _type: 'json' });
  let op;
  if (q.op === 'loc') {
    const lat = Number(q.lat), lon = Number(q.lon);
    if (!(lat > 33 && lat < 39 && lon > 124 && lon < 132)) return res.status(400).send(JSON.stringify({ error: 'bad_point' }));
    op = 'locationBasedList2';
    p.set('mapX', String(lon)); p.set('mapY', String(lat));
    p.set('radius', String(Math.min(20000, Math.max(500, parseInt(q.radius, 10) || 15000))));
    p.set('contentTypeId', '39'); p.set('arrange', 'E');
    p.set('numOfRows', String(Math.min(100, Math.max(1, parseInt(q.rows, 10) || 30)))); p.set('pageNo', '1');
  } else if (q.op === 'intro') {
    if (!/^\d{1,10}$/.test(String(q.id || ''))) return res.status(400).send(JSON.stringify({ error: 'bad_id' }));
    op = 'detailIntro2';
    p.set('contentId', String(q.id)); p.set('contentTypeId', '39');
  } else {
    return res.status(400).send(JSON.stringify({ error: 'bad_op' }));
  }
  try {
    const r = await fetch(BASE + op + '?' + p.toString(), { headers: { accept: 'application/json' } });
    const t = await r.text();
    let j;
    try { j = JSON.parse(t); } catch (e) {
      res.setHeader('Cache-Control', 'no-store');
      const m = t.match(/<returnAuthMsg>([^<]*)|<resultMsg>([^<]*)/);
      return res.status(502).send(JSON.stringify({ error: 'bad_response', status: r.status, msg: m ? (m[1] || m[2]) : '' }));
    }
    const head = (j.response || {}).header || {};
    if (head.resultCode && head.resultCode !== '0000') { res.setHeader('Cache-Control', 'no-store'); return res.status(502).send(JSON.stringify({ error: 'api', code: head.resultCode, msg: head.resultMsg })); }
    const body = (j.response || {}).body || {};
    let items = ((body.items || {}).item) || [];
    if (!Array.isArray(items)) items = [items];
    res.setHeader('Cache-Control', 's-maxage=86400, stale-while-revalidate=604800');
    if (op === 'locationBasedList2') {
      return res.status(200).send(JSON.stringify({ total: body.totalCount || 0, items: items.map(x => ({
        id: String(x.contentid), n: x.title || '', addr: ((x.addr1 || '') + ' ' + (x.addr2 || '')).trim(),
        lat: Number(x.mapy), lon: Number(x.mapx), tel: x.tel || '', dist: Number(x.dist), cat: x.cat3 || x.lclsSystm3 || '', mod: x.modifiedtime || ''
      })) }));
    }
    const x = items[0] || {};
    return res.status(200).send(JSON.stringify({ item: {
      open: x.opentimefood || '', rest: x.restdatefood || '', parking: x.parkingfood || '', seat: x.seat || '',
      menu: x.firstmenu || '', treat: x.treatmenu || '', reserve: x.reservationfood || '', packing: x.packing || '', kids: x.kidsfacility || ''
    } }));
  } catch (e) {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(502).send(JSON.stringify({ error: 'fetch_failed' }));
  }
};

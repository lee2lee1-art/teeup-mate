// 지방행정 인허가 자료의 좌표(EPSG:5174, 보정된 Bessel 중부원점 TM)를 위도·경도(WGS84)로 바꾸는 계산
// 외부 패키지 없이 쓰려고 직접 구현함: TM 역변환 → Bessel 지심좌표 → 7변수 변환 → WGS84 위도·경도
const BESSEL = { a: 6377397.155, f: 1 / 299.1528128 };
const WGS84 = { a: 6378137.0, f: 1 / 298.257223563 };
const P = { lat0: 38, lon0: 127.0028902777778, k0: 1, x0: 200000, y0: 500000 };
// towgs84: dx,dy,dz(m), rx,ry,rz(초), 축척(ppm)
const H = [-115.80, 474.99, 674.11, 1.16, -2.31, -1.63, 6.43];
const rad = d => d * Math.PI / 180, deg = r => r * 180 / Math.PI;

function meridian(e2, a, phi) {
  const e4 = e2 * e2, e6 = e4 * e2;
  return a * ((1 - e2 / 4 - 3 * e4 / 64 - 5 * e6 / 256) * phi - (3 * e2 / 8 + 3 * e4 / 32 + 45 * e6 / 1024) * Math.sin(2 * phi)
    + (15 * e4 / 256 + 45 * e6 / 1024) * Math.sin(4 * phi) - (35 * e6 / 3072) * Math.sin(6 * phi));
}

function tmInverse(x, y) {
  const { a, f } = BESSEL, e2 = f * (2 - f), ep2 = e2 / (1 - e2);
  const M = meridian(e2, a, rad(P.lat0)) + (y - P.y0) / P.k0;
  const mu = M / (a * (1 - e2 / 4 - 3 * e2 * e2 / 64 - 5 * e2 ** 3 / 256));
  const e1 = (1 - Math.sqrt(1 - e2)) / (1 + Math.sqrt(1 - e2));
  const phi1 = mu + (3 * e1 / 2 - 27 * e1 ** 3 / 32) * Math.sin(2 * mu) + (21 * e1 ** 2 / 16 - 55 * e1 ** 4 / 32) * Math.sin(4 * mu)
    + (151 * e1 ** 3 / 96) * Math.sin(6 * mu) + (1097 * e1 ** 4 / 512) * Math.sin(8 * mu);
  const s = Math.sin(phi1), c = Math.cos(phi1), t = Math.tan(phi1);
  const N1 = a / Math.sqrt(1 - e2 * s * s), R1 = a * (1 - e2) / (1 - e2 * s * s) ** 1.5;
  const C1 = ep2 * c * c, T1 = t * t, D = (x - P.x0) / (N1 * P.k0);
  const lat = phi1 - (N1 * t / R1) * (D * D / 2 - (5 + 3 * T1 + 10 * C1 - 4 * C1 * C1 - 9 * ep2) * D ** 4 / 24
    + (61 + 90 * T1 + 298 * C1 + 45 * T1 * T1 - 252 * ep2 - 3 * C1 * C1) * D ** 6 / 720);
  const lon = rad(P.lon0) + (D - (1 + 2 * T1 + C1) * D ** 3 / 6 + (5 - 2 * C1 + 28 * T1 - 3 * C1 * C1 + 8 * ep2 + 24 * T1 * T1) * D ** 5 / 120) / c;
  return [lat, lon];
}

function toECEF(lat, lon, { a, f }) {
  const e2 = f * (2 - f), N = a / Math.sqrt(1 - e2 * Math.sin(lat) ** 2);
  return [N * Math.cos(lat) * Math.cos(lon), N * Math.cos(lat) * Math.sin(lon), N * (1 - e2) * Math.sin(lat)];
}

function fromECEF(X, Y, Z, { a, f }) {
  const e2 = f * (2 - f), b = a * (1 - f), ep2 = (a * a - b * b) / (b * b), p = Math.hypot(X, Y);
  const th = Math.atan2(Z * a, p * b);
  const lat = Math.atan2(Z + ep2 * b * Math.sin(th) ** 3, p - e2 * a * Math.cos(th) ** 3);
  return [lat, Math.atan2(Y, X)];
}

export function to4326(x, y) {
  x = Number(x); y = Number(y);
  if (!isFinite(x) || !isFinite(y) || x <= 0 || y <= 0) return null;
  const [lat, lon] = tmInverse(x, y);
  const [X, Y, Z] = toECEF(lat, lon, BESSEL);
  const [dx, dy, dz, rx, ry, rz, ds] = H, s = 1 + ds * 1e-6;
  const r = v => rad(v / 3600);
  // 위치 벡터(position vector) 방식의 7변수 변환 (proj 의 towgs84 와 같은 규약)
  const X2 = dx + s * (X - r(rz) * Y + r(ry) * Z);
  const Y2 = dy + s * (r(rz) * X + Y - r(rx) * Z);
  const Z2 = dz + s * (-r(ry) * X + r(rx) * Y + Z);
  const [la, lo] = fromECEF(X2, Y2, Z2, WGS84);
  return [Math.round(deg(la) * 1e6) / 1e6, Math.round(deg(lo) * 1e6) / 1e6];
}

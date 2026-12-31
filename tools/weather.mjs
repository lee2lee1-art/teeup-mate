#!/usr/bin/env node
// Open-Meteo 4일 예보로 wxdata.js 갱신. 한 묶음이라도 실패하면 그 격자는 기존 값을 둠
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const FILE = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'wxdata.js');
const src = fs.readFileSync(FILE, 'utf8');
const data = JSON.parse(src.slice(src.indexOf('=') + 1).trim().replace(/;$/, ''));
const keys = Object.keys(data.cells);
let ok = 0;
for (let i = 0; i < keys.length; i += 21) {
  const part = keys.slice(i, i + 21);
  const url = 'https://api.open-meteo.com/v1/forecast?latitude=' + part.map(k => k.split(',')[0]) + '&longitude=' + part.map(k => k.split(',')[1]) +
    '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max&timezone=Asia%2FSeoul&forecast_days=4';
  for (let n = 0; n < 3; n++) {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const list = [].concat(await res.json());
      if (list.length !== part.length) throw new Error('개수 불일치');
      list.forEach((j, x) => {
        const d = j.daily;
        data.cells[part[x]] = { t: d.time, c: d.weather_code, hi: d.temperature_2m_max.map(Math.round), lo: d.temperature_2m_min.map(Math.round), p: d.precipitation_probability_max, w: d.wind_speed_10m_max };
        ok++;
      });
      break;
    } catch (e) { console.log('실패', i, e.message); await new Promise(r => setTimeout(r, 15000)); }
  }
}
if (!ok) process.exit(1);
data.updated = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 16).replace('T', ' ');
fs.writeFileSync(FILE, 'window.WEATHER=' + JSON.stringify(data) + ';\n');
console.log(ok + '/' + keys.length);

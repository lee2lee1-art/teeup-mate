#!/bin/bash
# 이벤트 데이터만 실제 사이트에 배포
#   tools/events-deploy.sh sync     시작 전: 원격 최신 데이터 받기
#   tools/events-deploy.sh          검사 후 events.js 와 수집 기록만 main 에 올림
#   tools/events-deploy.sh --dry    검사만 하고 올리지 않음
# 다른 작업 중인 변경은 올라가지 않도록 origin/main 을 따로 펼쳐 이벤트 파일만 얹는다.
set -euo pipefail
cd "$(dirname "$0")/.."
FILES="events.js .sync/events-state.json .sync/events-queue.json"
git fetch -q origin main
if [ "${1:-}" = sync ]; then git merge -q --ff-only origin/main 2>/dev/null && echo "최신 상태" || echo "자동으로 합치지 못함: 지금 파일로 진행"; exit 0; fi

BASE=$(git rev-parse origin/main); TMP=$(mktemp -d); trap 'git worktree remove --force "$TMP/w" 2>/dev/null || true; rm -rf "$TMP"' EXIT
git worktree add -q --detach "$TMP/w" "$BASE"
cp "$TMP/w/events.js" "$TMP/old.js"
for f in $FILES; do cp "$f" "$TMP/w/$f"; done
if cmp -s events.js "$TMP/old.js"; then echo "이벤트 변경 없음: 배포하지 않음"; exit 0; fi

node --check "$TMP/w/events.js"
node - "$TMP/old.js" "$TMP/w/events.js" <<'JS'
const fs = require('fs'), vm = require('vm');
const load = f => { const w = {}; vm.runInNewContext(fs.readFileSync(f, 'utf8'), { window: w }); return w.AUTO_EVENTS || {}; };
const o = load(process.argv[2]), n = load(process.argv[3]), size = x => Object.values(x).flat().length, stop = m => { console.error('배포 중단: ' + m); process.exit(1); };
const T = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10), live = Object.values(o).flat().filter(e => !e.to || e.to >= T).length;
if (live >= 10 && size(n) < live / 2) stop(`이벤트가 갑자기 줄었음 (${live} -> ${size(n)})`);
if (size(n) - size(o) > 150) stop(`이벤트가 갑자기 늘었음 (${size(o)} -> ${size(n)})`);
for (const [id, l] of Object.entries(n)) for (const e of l) if (!/^c\d+$/.test(id) || !e.title || e.title.length > 30 || !e.desc || e.desc.length > 60 || /[<>]/.test(e.title + e.desc) || !/^https?:\/\//.test(e.source)) stop('형식이 잘못된 이벤트 ' + id + ' ' + e.title);
console.log(`검사 통과: ${size(o)}건 -> ${size(n)}건`);
JS
if [ "${1:-}" = --dry ]; then echo "검사만 함"; exit 0; fi

cd "$TMP/w"; git add $FILES
git commit -q -m "이벤트 자동 수집 $(TZ=Asia/Seoul date '+%Y-%m-%d')

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>"
NEW=$(git rev-parse HEAD); git push -q origin "$NEW:refs/heads/main"; cd - >/dev/null
# 이 폴더가 같은 지점에 있었다면 기록만 맞춤 (파일은 건드리지 않음)
if [ "$(git rev-parse HEAD)" = "$BASE" ] && git diff --cached --quiet; then git reset -q --mixed "$NEW"; fi
echo "올림: ${NEW:0:7}"
for i in $(seq 1 12); do sleep 5; if curl -s -m 10 https://teeup-mate.vercel.app/events.js | cmp -s - events.js; then echo "사이트 반영 확인"; exit 0; fi; done
echo "올렸지만 1분 안에 사이트 반영을 확인하지 못함"; exit 1

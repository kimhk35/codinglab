// 오프라인 저장: 화면 파일 목록이 빠짐없는지, 실행기 파일이 실제로 있는지
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { RUNTIMES, RUNTIME_CACHE } from '../site/js/offline-list.js';

const site = fileURLToPath(new URL('../site/', import.meta.url));
const sw = readFileSync(join(site, 'sw.js'), 'utf8');
const shell = JSON.parse(sw.match(/const SHELL = (\[[\s\S]*?\]);/)[1].replace(/'/g, '"'));
const walk = dir => readdirSync(join(site, dir)).flatMap(f => statSync(join(site, dir, f)).isDirectory() ? walk(`${dir}/${f}`) : [`${dir}/${f}`]);

test('화면 파일 목록에 js·css 가 모두 들어 있음', () => {
  const need = [...walk('js'), ...walk('css')];
  for (const f of need) assert.ok(shell.includes(f), `${f} 가 sw.js SHELL 에 없음`);
  assert.ok(shell.includes('./'), '첫 화면(./) 이 없음');
});
test('화면 파일 목록의 파일이 모두 있음', () => {
  for (const f of shell) if (f !== './') assert.ok(existsSync(join(site, f)), `${f} 없음`);
});
test('실행기 파일이 모두 있고 vendor 아래임', () => {
  assert.ok(RUNTIMES.py, 'Python 실행기 목록 없음');
  for (const [lang, r] of Object.entries(RUNTIMES)) {
    assert.ok(r.files.length > 0, lang + ' 파일 없음');
    for (const f of r.files) {
      assert.ok(f.startsWith('vendor/'), `${f} 는 vendor 아래가 아님`);
      assert.ok(existsSync(join(site, f)), `${f} 없음`);
    }
  }
});
test('서비스 워커와 화면이 같은 실행기 저장소 이름을 씀', () => {
  assert.ok(sw.includes(`'${RUNTIME_CACHE}'`), 'sw.js 의 실행기 저장소 이름이 다름');
});

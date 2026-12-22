// 개념 카드(C-1): 단원마다 4~5장, 빈칸 없는 형식, 코드가 있으면 결과도 적혀 있는지
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CONCEPT_LANGS } from '../site/js/concepts/index.js';

for (const lang of CONCEPT_LANGS) {
  test(`개념 카드 ${lang}: 모든 단원 4~5장, 형식이 맞음`, async () => {
    const course = (await import(`../site/js/courses/${lang}.js`)).default, cards = (await import(`../site/js/concepts/${lang}.js`)).default;
    assert.deepEqual(Object.keys(cards).sort(), course.units.map(u => u.id).sort(), '단원 목록이 과정과 다름');
    const titles = new Set();
    for (const [u, list] of Object.entries(cards)) {
      assert.ok(list.length >= 4 && list.length <= 5, `${u}: ${list.length}장`);
      for (const c of list) {
        for (const k of ['t', 'tag', 'say', 'memo', 'q', 'a']) assert.ok(typeof c[k] === 'string' && c[k].trim(), `${u} 「${c.t}」 ${k} 비었음`);
        if (c.code) assert.ok(typeof c.out === 'string', `${u} 「${c.t}」 결과(out) 없음`);
        assert.ok(!titles.has(c.t), `제목 겹침: ${c.t}`); titles.add(c.t);
      }
    }
  });
}

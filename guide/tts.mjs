// OpenAI 음성(gpt-4o-mini-tts)으로 대본 한 줄 → mp3. 같은 글·같은 목소리는 다시 만들지 않는다(캐시, 돈 아낌).
// 사용(모듈): import { speak } from './tts.mjs'; await speak(글, 파일, { voice })
import { readFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const CACHE = join(dirname(fileURLToPath(import.meta.url)), 'video', 'tts-cache');
const INSTR = '한국 중학교의 다정하고 차분한 정보 선생님 말투. 또박또박, 조금 느리게, 문장 끝을 부드럽게. 영어 낱말(Python, MATLAB 등)은 자연스러운 한국식 발음.';
let KEY = null;
const key = () => {
  if (KEY) return KEY;
  const env = readFileSync(process.env.USERPROFILE + '/.claude/secrets/.env', 'utf8');
  KEY = (env.match(/^OPENAI_API_KEY=(.+)$/m) || [])[1]?.trim();
  if (!KEY) throw new Error('OPENAI_API_KEY 없음');
  return KEY;
};
export let spentChars = 0;
export async function speak(text, out, { voice = 'coral', instructions = INSTR, model = 'gpt-4o-mini-tts' } = {}) {
  mkdirSync(CACHE, { recursive: true });
  const h = createHash('sha1').update([model, voice, instructions, text].join('\n')).digest('hex').slice(0, 16);
  const c = join(CACHE, h + '.mp3');
  if (!existsSync(c)) {
    const r = await fetch('https://api.openai.com/v1/audio/speech', { method: 'POST', headers: { Authorization: 'Bearer ' + key(), 'Content-Type': 'application/json' },
      body: JSON.stringify({ model, voice, input: text, instructions, response_format: 'mp3' }) });
    if (!r.ok) throw new Error('음성 실패 ' + r.status + ' ' + (await r.text()).slice(0, 200));
    writeFileSync(c, Buffer.from(await r.arrayBuffer())); spentChars += text.length;
  }
  if (out) { mkdirSync(dirname(out), { recursive: true }); writeFileSync(out, readFileSync(c)); }
  return c;
}

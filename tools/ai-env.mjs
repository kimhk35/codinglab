// 로컬에서 AI 선생님을 쓸 때 열쇠 보관소(~/.claude/secrets/.env)에서 필요한 값만 읽는다. 값은 화면에 찍지 않는다.
import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
const NAMES = ['OPENAI_API_KEY', 'SUPABASE_URL', 'SUPABASE_SECRET_KEY', 'CODINGLAB_CLASS_PASSWORD', 'CODINGLAB_AI_MODEL', 'CODINGLAB_AI_PER_PERSON', 'CODINGLAB_AI_DAILY_WON', 'CODINGLAB_SUPABASE_PUBLISHABLE_KEY'];
export function aiEnv() {
  const env = {};
  for (const line of readFileSync(join(homedir(), '.claude', 'secrets', '.env'), 'utf8').split(/\r?\n/)) {
    const m = /^([A-Z0-9_]+)=(.*)$/.exec(line);
    if (m && NAMES.includes(m[1])) env[m[1]] = m[2].trim().replace(/^["']|["']$/g, '');
  }
  return env;
}

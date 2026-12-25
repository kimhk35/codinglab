// 책 삽화(유료, OpenAI, 2026-12-26 사용자 허락: 표지·장 첫머리만). 사용: node book/gen-art.mjs [이름 ...]  그림은 book/art/<이름>.png, 이미 있으면 다시 그리지 않는다
// 쓴 돈은 book/art/cost.json 에 쌓고 한도(LIMIT 달러)에 가까워지면 멈춘다. 설명은 book/art/prompts.json
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
const dir = path.resolve(import.meta.dirname, "art"), LIMIT = 3.2, MODEL = "gpt-image-2.6-sunburst";
const key = /^\s*(?:export\s+)?OPENAI_API_KEY\s*=\s*["']?([^"'\s]+)/m.exec(fs.readFileSync(path.join(os.homedir(), ".claude/secrets/.env"), "utf8"))[1];
const costFile = path.join(dir, "cost.json");
const costs = fs.existsSync(costFile) ? JSON.parse(fs.readFileSync(costFile, "utf8")) : [];
const total = () => costs.reduce((a, c) => a + c.usd, 0);
const spec = JSON.parse(fs.readFileSync(path.join(dir, "prompts.json"), "utf8"));
const png = n => path.join(dir, n + ".png");

async function draw(name) {
  const it = spec.items[name];
  if (!it) return console.log(name, "설명이 없어요");
  if (fs.existsSync(png(name))) return;
  if (total() > LIMIT - 0.4) return console.log(name, "한도에 가까워 멈춤");
  const prompt = [it.text, spec[it.frame] || "", spec.style].join(" "), size = it.size || "1024x1024", quality = it.quality || "high";
  const clear = it.frame === "cutout" ? { background: "transparent", output_format: "png" } : {};
  for (let k = 0; k < 4; k++) {
    let r;
    if (it.ref) {
      const f = new FormData();
      for (const [a, b] of Object.entries({ model: MODEL, prompt, size, quality, ...clear })) f.set(a, b);
      f.append("image[]", new Blob([fs.readFileSync(png(it.ref))], { type: "image/png" }), it.ref + ".png");
      r = await fetch("https://api.openai.com/v1/images/edits", { method: "POST", headers: { Authorization: "Bearer " + key }, body: f });
    } else r = await fetch("https://api.openai.com/v1/images/generations", { method: "POST", headers: { Authorization: "Bearer " + key, "Content-Type": "application/json" }, body: JSON.stringify({ model: MODEL, prompt, size, quality, n: 1, ...clear }) });
    if ([429, 500, 502, 503].includes(r.status)) { await new Promise(z => setTimeout(z, 15000)); continue; }
    if (!r.ok) return console.log(name, "실패", r.status, (await r.text()).slice(0, 300));
    const j = await r.json(), u = j.usage || {}, d = u.input_tokens_details || {};
    fs.writeFileSync(png(name), Buffer.from(j.data[0].b64_json, "base64"));
    const usd = ((d.text_tokens || 0) * 5 + (d.image_tokens || 0) * 8 + (u.output_tokens || 0) * 30) / 1e6;
    costs.push({ name, usd: Math.round(usd * 1e5) / 1e5 });
    fs.writeFileSync(costFile, JSON.stringify(costs, null, 1));
    return console.log(name, "$" + usd.toFixed(3), "합계 $" + total().toFixed(2));
  }
  console.log(name, "여러 번 시도했지만 실패");
}
const names = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(spec.items);
// 본보기 그림이 먼저 있어야 하는 것은 나중에
for (const group of [names.filter(n => !spec.items[n]?.ref), names.filter(n => spec.items[n]?.ref)]) {
  const q = [...group];
  await Promise.all(Array.from({ length: 4 }, async () => { while (q.length) { const n = q.shift(); await draw(n).catch(e => console.log(n, e.message)); } }));
}

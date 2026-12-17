// three.js 를 site/js/lib/three-kit.js 한 파일로 묶는다(오프라인에서도 쓰려고 사이트에 함께 둔다).
import { build } from 'esbuild';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const at = p => fileURLToPath(new URL(p, import.meta.url));
const { version } = JSON.parse(readFileSync(at('../node_modules/three/package.json'), 'utf8'));
await build({
  entryPoints: [at('./three-kit.entry.js')], outfile: at('../site/js/lib/three-kit.js'),
  bundle: true, minify: true, format: 'esm', charset: 'utf8', legalComments: 'none',
  banner: { js: `/* three.js ${version} | MIT License | Copyright (c) 2010-2026 three.js authors | 만든 법: npm run build:three */` }
});
console.log('three', version);

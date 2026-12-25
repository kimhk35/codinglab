import { chromium } from 'playwright-core';
const b = await chromium.launch({ channel: 'msedge' }), p = await b.newPage({ viewport: { width: 1240, height: 900 } });
await p.goto('file:///' + process.argv[2].replace(/\\/g, '/'));
await p.click('#tabs button[data-s="s3"]');
await p.screenshot({ path: process.argv[3], clip: { x: 60, y: 270, width: 1120, height: 380 } });
await p.click('#tabs button[data-s="s1"]');
await p.screenshot({ path: process.argv[4], clip: { x: 620, y: 270, width: 290, height: 380 } });
await b.close();

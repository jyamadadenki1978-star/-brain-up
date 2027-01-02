import { chromium } from 'playwright';
import { spawn } from 'child_process';
import fs from 'fs';

const report = [];
const log = (msg) => {
  console.log(msg);
  report.push(msg);
};

log('=== 🤖 HugKids 全自動人間目線パトロール開始 ===');
log('開始時刻: ' + new Date().toLocaleString('ja-JP'));

const server = spawn('npx', ['vite', 'preview', '--port', '4173', '--host', 'localhost'], {
  stdio: 'ignore',
});

const targetUrl = 'http://localhost:4173/';

// サーバーが起動するまで最大15秒待機
for (let i = 0; i < 30; i++) {
  try {
    const res = await fetch(targetUrl);
    if (res.ok) break;
  } catch {}
  await new Promise((r) => setTimeout(r, 500));
}

const browser = await chromium.launch({ headless: true });
const viewports = [
  { name: 'スマホ縦画面 (375x812)', width: 375, height: 812 },
  { name: 'タブレット/PC画面 (1024x768)', width: 1024, height: 768 },
];

try {
  for (const vp of viewports) {
    log(`\n-----------------------------------------`);
    log(`📱 画面サイズチェック: ${vp.name}`);
    const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
    const page = await context.newPage();

    const pageErrors = [];
    page.on('pageerror', (err) => pageErrors.push(`💥 画面クラッシュエラー: ${err.message}`));
    page.on('console', (msg) => {
      if (msg.type() === 'error') pageErrors.push(`⚠️ コンソールエラー: ${msg.text()}`);
    });

    await page.goto(targetUrl, { waitUntil: 'networkidle' });
    await page.waitForTimeout(800);

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 2);
    log(overflow ? `❌ デザイン崩れ: 横方向に画面がはみ出しています！` : `✅ レイアウト: 横はみ出しなし`);

    const visitedLabels = new Set();
    let clickCount = 0;
    let deadButtons = [];

    for (let round = 0; round < 3; round++) {
      const buttons = await page.locator('button:visible').all();
      for (const btn of buttons) {
        const label = (await btn.innerText().catch(() => '')).replace(/\s+/g, ' ').trim();
        if (!label || label.includes('http') || visitedLabels.has(`${vp.name}-${round}-${label}`)) continue;
        visitedLabels.add(`${vp.name}-${round}-${label}`);

        const beforeHtml = await page.locator('body').innerHTML();
        try {
          await btn.click({ timeout: 1500 });
          clickCount++;process.stdout.write(`⏳ 巡回中: ${clickCount}件 [${label.slice(0,12)}]   `);
          await page.waitForTimeout(80);
          const afterHtml = await page.locator('body').innerHTML();
          if (beforeHtml === afterHtml) {
            deadButtons.push(label);
          }
          const subOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 2);
          if (subOverflow) {
            log(`❌ 「${label}」を押した後の画面で横はみ出し発生！`);
          }
        } catch (e) {}
      }
    }

    log(`🖱️ 自動クリック巡回数: ${clickCount}回`);
    const uniqueDead = [...new Set(deadButtons)];
    if (uniqueDead.length > 0) {
      log(`⚠️ 押しても画面変化がなかったボタン候補 (${uniqueDead.length}件 ※音声のみ・コピー完了等の可能性あり):`);
      uniqueDead.forEach((b) => log(`   - [${b}]`));
    } else {
      log(`✅ 死にボタン: ゼロ件`);
    }

    if (pageErrors.length > 0) {
      log(`🚨 検出されたエラー (${pageErrors.length}件):`);
      [...new Set(pageErrors)].forEach((e) => log(`   ${e}`));
    } else {
      log(`✅ プログラムエラー: ゼロ件`);
    }

    await context.close();
  }
} finally {
  await browser.close();
  server.kill();
}

log('\n=== 🤖 パトロール完了: ' + new Date().toLocaleString('ja-JP') + ' ===');
fs.writeFileSync('patrol_report.txt', report.join('\n'), 'utf-8');

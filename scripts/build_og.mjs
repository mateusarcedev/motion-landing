import { chromium } from 'playwright-core';
import fs from 'fs'; import path from 'path'; import { pathToFileURL } from 'url';

const dir = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const tpl = fs.readFileSync(dir + '/src/og.html', 'utf8');

// Main landing page OG variants
const variants = {
  pt: ['Código que vira <em>cinema.</em>', 'frame-driven · determinístico'],
  en: ['Code that becomes <em>cinema.</em>', 'frame-driven · deterministic']
};

// TRAVESSIA OG
const travessiaVariants = {
  pt: ['TRAVESSIA', 'Do cais ao destino · 3D Web · 16:9 & 9:16 CFR · 4:5 Carousel'],
  en: ['TRAVESSIA', 'From Port to Destination · 3D Web · 16:9 & 9:16 CFR · 4:5 Carousel']
};

// State Machines OG
const stateMachinesVariants = {
  pt: ['Máquinas de <em>Estados</em>', 'Explainer Motion · 9:16 · 60s CFR · Determinístico'],
  en: ['<em>State</em> Machines', 'Explainer Motion · 9:16 · 60s CFR · Deterministic']
};

// Herbário de Névoa OG (using one of the existing images)
const herbarioVariants = {
  pt: ['Herbário de Névoa', 'Vídeo Institucional 30s · 16:9 · Motion Design'],
  en: ['Herbário de Névoa', 'Institutional Video 30s · 16:9 · Motion Design']
};

const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });

// Main OG
for (const [k, [h, t]] of Object.entries(variants)) {
  fs.writeFileSync(dir + '/.og-tmp.html', tpl.replace('__H1__', h).replace('__TAG__', t));
  await p.goto(pathToFileURL(dir + '/.og-tmp.html').href); await p.waitForTimeout(400);
  await p.screenshot({ path: `${dir}/site/assets/og-${k}.png` });
}

// TRAVESSIA OG
for (const [k, [h, t]] of Object.entries(travessiaVariants)) {
  fs.writeFileSync(dir + '/.og-tmp.html', tpl.replace('__H1__', h).replace('__TAG__', t));
  await p.goto(pathToFileURL(dir + '/.og-tmp.html').href); await p.waitForTimeout(400);
  await p.screenshot({ path: `${dir}/site/assets/og-travessia-${k}.png` });
}

// State Machines OG
for (const [k, [h, t]] of Object.entries(stateMachinesVariants)) {
  fs.writeFileSync(dir + '/.og-tmp.html', tpl.replace('__H1__', h).replace('__TAG__', t));
  await p.goto(pathToFileURL(dir + '/.og-tmp.html').href); await p.waitForTimeout(400);
  await p.screenshot({ path: `${dir}/site/assets/og-state-machines-${k}.png` });
}

// Herbário de Névoa OG
for (const [k, [h, t]] of Object.entries(herbarioVariants)) {
  fs.writeFileSync(dir + '/.og-tmp.html', tpl.replace('__H1__', h).replace('__TAG__', t));
  await p.goto(pathToFileURL(dir + '/.og-tmp.html').href); await p.waitForTimeout(400);
  await p.screenshot({ path: `${dir}/site/assets/og-herbario-${k}.png` });
}

fs.unlinkSync(dir + '/.og-tmp.html');
await b.close();
console.log('✓ OG images generated: og-pt.png, og-en.png, og-travessia-pt.png, og-travessia-en.png, og-state-machines-pt.png, og-state-machines-en.png, og-herbario-pt.png, og-herbario-en.png');
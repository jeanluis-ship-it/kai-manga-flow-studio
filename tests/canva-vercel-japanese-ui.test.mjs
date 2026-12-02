import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const base = process.cwd();
const load = (p) => readFileSync(join(base, p), 'utf8');

test('Canva Kawaii Mascot & Hanko WebPs exist and have valid RIFF/WEBP headers', () => {
  for (const rel of [
    'public/landing/assets/kai-sensei-kawaii.webp',
    'public/landing/assets/kai-hanko-kawaii.webp',
  ]) {
    const full = join(base, rel);
    assert.ok(existsSync(full), `${rel} must exist`);
    assert.ok(statSync(full).size > 10_240, `${rel} must exceed 10 KB`);
    const buf = readFileSync(full);
    assert.equal(buf.subarray(0, 4).toString('ascii'), 'RIFF', `${rel} must start with RIFF`);
    assert.equal(buf.subarray(8, 12).toString('ascii'), 'WEBP', `${rel} must be WEBP`);
  }
});

test('Landing uses Japanese Kawaii KAI mascot assets and avoids comic yellow #facc15', () => {
  const html = load('public/landing/index.html');
  const heroBtn = load('public/landing/hero-button.css');
  const landingCss = load('public/landing/landing.css');

  assert.match(html, /\/landing\/assets\/kai-sensei-kawaii\.webp/);
  assert.match(html, /\/landing\/assets\/kai-hanko-kawaii\.webp/);
  assert.match(heroBtn, /開巻/);
  assert.match(landingCss, /\.nav-auth-link::before/);
  assert.doesNotMatch(heroBtn, /#facc15/i);
  assert.doesNotMatch(landingCss, /#facc15/i);
});

test('Canva Bridge exports real templates and wires CoverDesigner, ProjectManager, and PageEditor', () => {
  const bridge = load('lib/print/canvaBridge.ts');
  assert.match(bridge, /DAHciTfSPsg/);
  assert.match(bridge, /DAHciTmkkko/);
  assert.match(bridge, /exportImageAndOpenCanva/);
  assert.match(bridge, /renderCanvaB4SheetPng/);
  assert.match(bridge, /2150/);
  assert.match(bridge, /3035/);

  assert.match(load('app/studio/components/CoverDesigner.tsx'), /exportImageAndOpenCanva/);
  assert.match(load('app/studio/components/ProjectManager.tsx'), /CANVA_TEMPLATES\.b4Manuscript\.editUrl/);
  assert.match(load('app/studio/components/PageEditor.tsx'), /renderCanvaB4SheetPng/);
  assert.match(load('app/studio/components/KaiCopilotDrawer.tsx'), /kai-sensei-kawaii\.webp/);
});

test('Project root shortcuts and GitHub CI workflow exist cleanly', () => {
  assert.ok(existsSync(join(base, 'Iniciar_MANGAI_Local.cmd')));
  assert.ok(existsSync(join(base, 'Abrir_MANGAI_Web_Vercel.url')));
  assert.ok(existsSync(join(base, 'Abrir_MANGAI_Studio_Local.url')));

  const cmd = load('Iniciar_MANGAI_Local.cmd');
  assert.match(cmd, /npm\.cmd/);
  assert.match(load('Abrir_MANGAI_Web_Vercel.url'), /https:\/\/kai-manga-flow-studio\.vercel\.app/);

  const ci = load('.github/workflows/ci.yml');
  assert.match(ci, /npm run lint/);
  assert.match(ci, /npm run typecheck/);
  assert.match(ci, /npm test/);
  assert.match(ci, /npm run build/);
});

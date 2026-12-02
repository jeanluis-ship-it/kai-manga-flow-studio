import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const base = process.cwd();
const load = (p) => readFileSync(join(base, p), 'utf8');

test('Design Guardrails: DESIGN.md and agent rule reference exist', () => {
  assert.ok(existsSync(join(base, 'DESIGN.md')), 'DESIGN.md must exist at repository root');
  const rule = load('.agent/rules/mangai.md');
  assert.ok(rule.includes('DESIGN.md'), '.agent/rules/mangai.md must require reading DESIGN.md');
});

test('Design Guardrails: Shippori Mincho and Carmesi Sumi (#c8232c) are unified across /, /login, /studio, and /studio/demo', () => {
  const targets = [
    'public/landing/index.html',
    'public/landing/landing.css',
    'app/login/login.css',
    'app/studio/studio.css',
    'app/studio/demo/demo.css',
  ];

  for (const file of targets) {
    const content = load(file);
    assert.match(content, /Shippori[+ ]Mincho/i, `${file} must load or reference Shippori Mincho`);
  }

  for (const cssFile of [
    'public/landing/landing.css',
    'app/login/login.css',
    'app/studio/studio.css',
    'app/studio/demo/demo.css',
  ]) {
    const content = load(cssFile);
    assert.match(content, /#c8232c/i, `${cssFile} must define Carmesi Sumi #c8232c`);
  }
});

test('Design Guardrails: Landing forbids #facc15, Rubik, and Space Grotesk', () => {
  for (const file of ['public/landing/hero-button.css', 'public/landing/landing.css']) {
    const content = load(file);
    assert.doesNotMatch(content, /#facc15/i, `${file} must not contain comic yellow #facc15`);
    assert.doesNotMatch(content, /\bRubik\b/i, `${file} must not reference Rubik font`);
    assert.doesNotMatch(content, /Space Grotesk/i, `${file} must not reference Space Grotesk font`);
  }
});

test('Design Guardrails: Login, Demo, and Studio subcomponent CSS forbid SaaS indigo #4f46e5 and legacy Epilogue font', () => {
  for (const file of [
    'app/login/login.css',
    'app/studio/demo/demo.css',
    'app/studio/components/CharacterLibrary.css',
    'app/studio/components/CoverDesigner.css',
    'app/studio/components/PageEditor.css',
    'app/studio/components/ProjectManager.css',
    'app/studio/components/MangaFlipbookViewer.css',
    'app/studio/components/AuthModal.css',
    'app/studio/components/CollectionShelf.css',
    'app/studio/components/DrawingTabletWorkbench.css',
  ]) {
    const content = load(file);
    assert.doesNotMatch(content, /#4f46e5/i, `${file} must not contain SaaS indigo #4f46e5`);
  }

  for (const file of [
    'app/studio/components/CharacterLibrary.css',
    'app/studio/components/CoverDesigner.css',
    'app/studio/components/PageEditor.css',
    'app/studio/components/ProjectManager.css',
  ]) {
    const content = load(file);
    assert.doesNotMatch(content, /\bEpilogue\b/i, `${file} must not reference legacy Epilogue font`);
  }
});

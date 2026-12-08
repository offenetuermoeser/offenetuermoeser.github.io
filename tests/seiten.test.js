// Die Skripte direkt in den HTML-Seiten dürfen keine Syntaxfehler haben (sonst läuft die ganze Seite nicht).
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';
import vm from 'vm';

const seiten = ['einreichen.html', 'druck.html', 'index.html'];

describe('Skripte in den Seiten', () => {
  for (const seite of seiten) {
    it(`${seite} hat keine Syntaxfehler`, () => {
      const html = readFileSync(new URL('../' + seite, import.meta.url), 'utf8');
      const skripte = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
      for (const code of skripte) expect(() => new vm.Script(code)).not.toThrow();
    });
  }
  it('alle eingebundenen Dateien liegen im Offline-Speicher', () => {
    const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
    const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
    const eingebunden = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
    for (const datei of eingebunden) expect(sw).toContain(`'${datei}'`);
  });
});

/*
  Text nie mitten im Wort trennen (Regel 31/32). Statt auf die Silbentrennung des Browsers zu vertrauen
  (Safari trennt ohne Wörterbuch irgendwo, z. B. „Kinderschmink / en“), wird die Schrift so lange verkleinert,
  bis jedes Wort in eine Zeile passt und der Text höchstens `zeilen` Zeilen hat.
  Umbrüche sind nur zwischen Wörtern und nach einem Bindestrich erlaubt.
  Benutzt von App (Pass, Aufgabe, Ziel), Einreich-Vorschau und Druckseite.
*/
(function () {
  function wortZerrissen(el) {
    if (el.scrollWidth > el.clientWidth + 1) return true;   // ein Wort ragt über den Rand
    const t = el.firstChild;
    if (!t || t.nodeType !== 3) return false;
    const re = /[^\s-]+-?/g;
    let m;
    while ((m = re.exec(t.textContent))) {
      const r = document.createRange();
      r.setStart(t, m.index); r.setEnd(t, m.index + m[0].length);
      if (new Set([...r.getClientRects()].map(x => Math.round(x.top))).size > 1) return true;
    }
    return false;
  }
  function zeilen(el) {
    const r = document.createRange(); r.selectNodeContents(el);
    return new Set([...r.getClientRects()].map(x => Math.round(x.top))).size;
  }
  // Erst versuchen, mit höchstens `zeilen` Zeilen auszukommen. Klappt das bis `min` nicht, eine Zeile mehr erlauben.
  function passe(el, { max, min, zeilen: maxZeilen = 1, schritt = 0.5, einheit = 'px' }) {
    if (!el || !el.offsetParent) return;   // unsichtbar: später messen
    for (let z = maxZeilen; z <= maxZeilen + 1; z++) {
      let g = max;
      el.style.fontSize = g + einheit;
      while (g > min && (wortZerrissen(el) || zeilen(el) > z)) { g -= schritt; el.style.fontSize = g + einheit; }
      if (!wortZerrissen(el) && zeilen(el) <= z) return;
    }
  }
  // Gleiche Dinge gleich groß: jedes Element einpassen, dann alle auf die kleinste gefundene Größe setzen
  function passeGleich(els, opt) {
    const sichtbar = [...els].filter(el => el.offsetParent);
    if (!sichtbar.length) return;
    sichtbar.forEach(el => passe(el, opt));
    const kleinste = Math.min(...sichtbar.map(el => parseFloat(el.style.fontSize)));
    sichtbar.forEach(el => { el.style.fontSize = kleinste + (opt.einheit || 'px'); });
  }
  window.Einpassen = { passe, passeGleich, wortZerrissen, zeilen };
})();

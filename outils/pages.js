// Une page fixe par école et par langue, pour les moteurs de recherche : même texte que le site, lu dans le site construit.
// Usage : node outils/pages.js   (après outils/construire.py). Écrit site/ecole/. Ne met rien en ligne.
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const SITE = path.join(__dirname, '..', 'site'), OU = path.join(SITE, 'ecole');
const ech = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/* dans la page du site : garde le texte et les liens, retire ce qui demande un programme */
const lire = ([i, ar]) => {
  LG = ar; BAC = ''; ICI = ''; location.hash = '#/ecole/' + i; rendre();
  const m = document.querySelector('main').cloneNode(true);
  /* la fenêtre « toutes les dates et les papiers » s'ouvre par un programme : ici, son contenu est écrit après les étapes */
  const w = document.createElement('div'); w.innerHTML = FEN.ins[1](i);
  const suite = [...w.querySelectorAll('.ruban, .ruban + .pts, details')].map(e => e.outerHTML).join('') + (F[i].un ? '' : ul(regles(F[i], 'Où étudier')));
  if (suite) m.querySelector('.route').insertAdjacentHTML('afterend', `<section><h2>${t('fIns')}</h2>${suite}</section>`);
  m.querySelectorAll('button, .c3, .champ, .vh, .actes').forEach(e => e.remove());
  m.querySelectorAll('[tabindex]').forEach(e => e.removeAttribute('tabindex'));
  m.querySelectorAll('img').forEach(e => e.setAttribute('src', '../' + (e.dataset.src || e.getAttribute('src'))));
  m.querySelectorAll('a[href^="#/"]').forEach(a => {
    const [x, y, z] = a.getAttribute('href').slice(2).split('/');
    a.setAttribute('href', x === 'ecole' && !z ? y + (ar ? '-ar' : '') + '.html' : '../index.html' + a.getAttribute('href'));
  });
  m.querySelectorAll('br').forEach(b => { while (b.nextSibling && b.nextSibling.nodeName === 'BR') b.nextSibling.remove(); if (!b.nextSibling) b.remove(); });
  const essentiel = [...m.querySelectorAll('.cle > div')].map(d => d.children[0].textContent + (ar ? ': ' : '\u00a0: ') + d.children[1].textContent);
  return { h: m.innerHTML, titre: (sig(i) ? sig(i) + ' : ' : '') + nom(i), nom: t('nom'), non: t('nonOff'), pied: t('pied'), complet: t('dansS'),
    desc: [bi(F[i].pr), ...essentiel].join(' ').slice(0, 300) };
};

(async () => {
  const b = await chromium.launch(), p = await b.newPage();
  await p.goto('file://' + path.join(SITE, 'index.html'));
  const ids = await p.evaluate(() => Object.keys(F));
  const robots = fs.readFileSync(path.join(SITE, 'src', 'gabarit.html'), 'utf8').match(/<meta name="robots"[^>]*>/);
  fs.mkdirSync(OU, { recursive: true });
  fs.copyFileSync(path.join(SITE, 'src', 'style.css'), path.join(OU, 'style.css'));
  for (const i of ids) for (const ar of [0, 1]) {
    const r = await p.evaluate(lire, [i, ar]), autre = i + (ar ? '' : '-ar') + '.html';
    fs.writeFileSync(path.join(OU, i + (ar ? '-ar' : '') + '.html'), `<!DOCTYPE html>
<html lang="${ar ? 'ar' : 'fr'}" dir="${ar ? 'rtl' : 'ltr'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${ech(r.titre)} · ${ech(r.nom)}</title>
<meta name="description" content="${ech(r.desc)}">
${robots ? robots[0] + '\n' : ''}<link rel="alternate" hreflang="${ar ? 'fr' : 'ar'}" href="${autre}">
<link rel="stylesheet" href="style.css">
</head>
<body>
<header id="tete"><div class="haut"><div class="in"><a class="logo" href="../index.html#/"><b>${ech(r.nom)}</b><span>${ech(r.non)}</span></a><a class="bt" lang="${ar ? 'fr' : 'ar'}" href="${autre}">${ar ? 'Français' : 'العربية'}</a></div></div></header>
<main class="in corps"><p><a class="bt" href="../index.html#/ecole/${i}">${ech(r.complet)}</a></p>${r.h}</main>
<footer id="pied"><div class="in"><p>${r.pied}</p></div></footer>
</body>
</html>
`);
  }
  await b.close();
  console.log(ids.length * 2 + ' pages écrites dans site/ecole/');
})();

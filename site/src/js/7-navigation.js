/* ---------- bourse, logement ---------- */
const rangs = l =>
  `<ul class="fiche deux">${l.map(([at, a, b]) => `<li><button type="button" ${at} aria-haspopup="dialog"><span class="c">${a}</span><span class="v">${b}</span><span class="l">${t('ouvrir')}</span></button></li>`).join('')}</ul>`;
const aides = () => rangs(Object.entries(FA).map(([i, a]) => [`data-a="${i}"`, bi(a.n), bi(a.s)]));

/* ---------- fenêtre ---------- */
let retour = null;
function ouvrir(titre, sous, h, suite) {
  const d = $('fen'),
    [e0, e1] = lieu();
  d.dataset.c = e0 === 'ecole' && F[e1] ? DOMS[F[e1].dom].c : '';
  d.innerHTML = `<div class="hf"><div><p>${esc(sous)}</p><h2 id="tf" tabindex="-1">${esc(titre)}</h2></div><button type="button" class="x">${t('fermer')}</button></div><div class="cf" tabindex="0" role="region" aria-labelledby="tf">${h}</div>${suite || ''}`;
  if (!d.open) {
    if (d.showModal) d.showModal();
    else d.setAttribute('open', '');
    document.documentElement.classList.add('fige');
  }
  $('tf').focus();
  d.querySelector('.cf').scrollTop = 0;
  monter(d);
}
function fermer() {
  const d = $('fen');
  if (d.open) d.close ? d.close() : d.removeAttribute('open');
  document.documentElement.classList.remove('fige');
}
function fenetre(i, w) {
  const h = FEN[w][1](i);
  if (!h) {
    fermer();
    history.replaceState(history.state, '', '#/ecole/' + i);
    return;
  } /* rien de sûr à montrer */
  ouvrir(t(w === 'seuils' && !F[i].se ? 'calcH' : FEN[w][0]), tit(i), h);
}
const fenA = i => {
  ouvrir(bi(FA[i].n), t('dAide'), FEN.bac[1](i) + FEN.ins[1](i) + `<h3>${t('fSrc')}</h3>` + FEN.src[1](i));
};

/* ---------- navigation ---------- */
let ICI = '';
const lieu = () => decodeURIComponent(location.hash.replace(/^#\/?/, '')).split('/');
function rendre(foc) {
  let [a, b, w] = lieu();
  if (a === 'ville' && !VILLES.includes(b)) a = ''; /* une ville sans école n'a pas de page */
  const d = DOMS.find(z => z.r === a),
    e = a === 'ecole' && F[b],
    page = e ? 'ecole/' + b : a === 'ville' && D.V[b] ? 'ville/' + b : a === 'metier' && M[b] ? 'metier/' + b : a,
    cle = [page || '', LG, BAC].join('|');
  document.documentElement.lang = k() ? 'ar' : 'fr';
  document.documentElement.dir = k() ? 'rtl' : 'ltr';
  if (cle !== ICI) {
    const [tt, h, plein] = e
        ? pages.ecole(b)
        : d
          ? pages.domaine(d)
          : a === 'ville' && D.V[b]
            ? pages.ville(b)
            : a === 'metier' && M[b]
              ? pages.metier(b)
              : a === 'metiers'
                ? pages.metiers()
                : a === 'ecoles'
                  ? pages.tous()
                  : a === 'villes'
                    ? pages.villes()
                    : a === 'dates'
                      ? pages.dates()
                      : a === 'seuils'
                        ? pages.seuils()
                        : a === 'ma-liste'
                          ? pages.liste()
                          : a === 'a-propos'
                            ? pages.apropos()
                            : pages.accueil(),
      meme = ICI && ICI.split('|')[0] === (page || '');
    ICI = cle;
    document.documentElement.classList.remove('cherche');
    const moins = new Date(Date.now() - 45 * 864e5).toISOString().slice(0, 10),
      vieux = moins > D.vu;
    const act =
      a === 'ecoles'
        ? 'nTous'
        : !a || d || e
          ? 'nDom'
          : /^metier/.test(a)
            ? 'nMet'
            : /^ville/.test(a)
              ? 'nVil'
              : a === 'ma-liste'
                ? 'nLis'
                : a === 'dates'
                  ? 'nDat'
                  : a === 'seuils'
                    ? 'hSeu'
                    : '';
    const lien = (c, h2) =>
        `<a href="${h2}"${c === act ? ' aria-current="page"' : ''}>${t(c)}${c === 'nLis' ? `<span id="nl">${LISTE.length ? ` (${LISTE.length})` : ''}</span>` : ''}</a>`,
      MENU = [
        ['nDom', '#/'],
        ['nMet', '#/metiers'],
        ['nVil', '#/villes'],
        ['nDat', '#/dates'],
        ['hSeu', '#/seuils'],
        ['nLis', '#/ma-liste']
      ];
    $('tete').innerHTML =
      `<div class="haut"><div class="in"><a class="logo" href="#/"><b>${t('nom')}</b><span>${t('nonOff')}</span></a><button type="button" id="langue" lang="${k() ? 'fr' : 'ar'}">${T.autre[k()]}</button></div></div>${vieux ? `<p class="vieux">${t('perime', jour(D.vu, 1))}</p>` : ''}`;
    $('barre').innerHTML =
      `<div class="in"><a class="tous" href="#/ecoles"${act === 'nTous' ? ' aria-current="page"' : ''}><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M2 4h4v4H2zM9 4h13v4H9zM2 10h4v4H2zM9 10h13v4H9zM2 16h4v4H2zM9 16h13v4H9z"/></svg>${t('nTous')}</a><button type="button" id="ouvreur" aria-expanded="false" aria-controls="men">${t('menu')}</button><div class="men" id="men">${MENU.map(z => lien(...z)).join('')}</div></div>`;
    $('barre').setAttribute('aria-label', t('navL'));
    $('contenu').innerHTML = plein ? h : `<div class="in corps">${h}</div>`;
    monter($('contenu'));
    photos($('contenu'));
    setTimeout(() => {
      if (!document.querySelector('.vues .ici')) montrer(0);
    }, 40);
    $('pied').innerHTML =
      `<div class="in"><div><h2>${t('nom')}</h2><p>${t('pied')}</p></div><div><h2>${t('liens')}</h2><ul>${[['nTous', '#/ecoles'], ...MENU].map(([c, h2]) => `<li><a href="${h2}">${t(c)}</a></li>`).join('')}</ul></div><div><h2>${t('info')}</h2><p>${t('photosS')}</p><p><a href="#/a-propos">${t('apropos')}</a></p></div></div>`;
    document.querySelector('.saut').textContent = t('saut');
    document.title = (e || d || a ? tt + ' · ' : '') + t('nom');
    fermer();
    if (foc && !meme) {
      const r = history.state || {},
        q = $('q') || $('qe');
      if (r.q && q) {
        q.value = r.q;
        filtrer(q);
      }
      scrollTo(0, r.y || 0);
      const z = (r.h && document.querySelector(`main a[href="${r.h}"]`)) || document.querySelector('h1');
      if (z) z.focus({ preventScroll: true });
    }
  }
  if (e && FEN[w]) fenetre(b, w);
  else if (e) {
    fermer();
    if (retour) {
      const z = document.querySelector(`[data-f="${retour}"]`);
      if (z) z.focus();
      retour = null;
    }
  }
}
const quitter = () => {
  const [a, b, w] = lieu();
  if (a === 'ecole' && w) {
    retour = w;
    if (history.state && history.state.f) history.back();
    else location.replace('#/ecole/' + b);
  } else {
    fermer();
    if (retour) {
      const z = document.querySelector(retour);
      if (z) z.focus();
      retour = null;
    }
  }
};
function chercher(q) {
  const [n, ok] = trouve(q);
  if (!n) {
    $('liste').innerHTML = accueilBas();
    monter($('liste'));
    photos($('liste'));
    return;
  }
  const l = TOUTES.filter(i => ok(motsDe(i))),
    ms = Object.keys(M).filter(z => ok(M[z].n));
  $('liste').innerHTML =
    `<div class="in"><h2 role="status">${t('resultats')}${k() ? ': ' : '\u00a0: '}${compte('ecoles', l.length)}</h2>${ms.length ? `<h3>${t('nMet')}</h3>${metiers(ms)}` : ''}${l.length ? ecoles(l) : `<p>${t('rien')}</p>`}</div>`;
}
const filtrer = n => {
  if (n.id === 'q') {
    chercher(n.value);
    /* l'élève voit les résultats sous le champ : l'alerte se retire et la page descend jusqu'à la recherche */
    const r = document.documentElement.classList,
      q = !!n.value.trim();
    if (q !== r.contains('cherche')) {
      r.toggle('cherche', q);
      if (q) n.closest('.rech').scrollIntoView({ block: 'start' });
    }
  }
  else $('tous').innerHTML = tous(n.value);
};
/* avant de quitter une liste, on note l'endroit : le bouton retour y ramène l'élève */
history.scrollRestoration = 'manual';
document.addEventListener(
  'click',
  e => {
    const z = e.target.closest('a[href^="#/"]'),
      q = $('q') || $('qe');
    if (z) history.replaceState({ ...history.state, y: scrollY, h: z.getAttribute('href'), q: q ? q.value : '' }, '');
  },
  true
);
document.addEventListener('click', e => {
  const g = s => e.target.closest(s),
    [a, b, w] = lieu();
  let z;
  if ((z = g('[data-v]'))) montrer(+z.dataset.v);
  else if ((z = g('#pause')))
    z.setAttribute('aria-label', t(z.closest('.vues').classList.toggle('arret') ? 'vueSuite' : 'vueStop'));
  else if ((z = g('[data-ad]'))) atDomaine(+z.dataset.ad);
  else if ((z = g('[data-av]'))) atVille(z.dataset.av);
  else if ((z = g('#ouvreur'))) {
    const o = z.getAttribute('aria-expanded') !== 'true';
    z.setAttribute('aria-expanded', o);
    $('men').classList.toggle('ouvert', o);
  } else if (g('#langue')) {
    LG = 1 - LG;
    garder('langue', LG ? 'ar' : 'fr');
    rendre();
    $('langue').focus();
  } else if ((z = g('[data-f]'))) {
    const dans = $('fen').open,
      h = `#/ecole/${b}/${z.dataset.f}`;
    if (dans) {
      history.replaceState(history.state, '', h);
      rendre();
    } else {
      history.pushState({ f: 1 }, '', h);
      rendre();
    }
  } else if ((z = g('[data-a]'))) {
    retour = `[data-a="${z.dataset.a}"]`;
    fenA(z.dataset.a);
  } else if (g('#garder')) {
    LISTE = LISTE.includes(b) ? LISTE.filter(i => i !== b) : [...LISTE, b];
    garder('liste', LISTE.join(' '));
    const o = LISTE.includes(b),
      z2 = $('garder');
    z2.setAttribute('aria-pressed', o);
    z2.textContent = t(o ? 'garde' : 'garder');
    $('nl').textContent = LISTE.length ? ` (${LISTE.length})` : '';
  } else if ((z = g('[data-r]'))) {
    LISTE = LISTE.filter(i => i !== z.dataset.r);
    garder('liste', LISTE.join(' '));
    ICI = '';
    rendre();
    const h = document.querySelector('h1');
    if (h) h.focus();
  } else if (g('.x') || e.target === $('fen')) quitter();
  else if (g('#impr')) print();
  else if (g('.saut')) {
    e.preventDefault();
    $('contenu').focus();
  }
});
document.addEventListener('input', e => {
  const n = e.target;
  if (n.id === 'atd') atDomaine(+n.value);
  else if (n.id === 'q' || n.id === 'qe') filtrer(n);
  else if (n.id === 'ofv') {
    OFV = +n.value;
    $('ofl').innerHTML = ofListe();
  } else if (n.id === 'bac') {
    BAC = n.value;
    garder('bac', BAC);
    const q = $('q') && $('q').value;
    rendre();
    if (q) {
      $('q').value = q;
      chercher(q);
    }
    $('bac').focus();
  } else if (n.form && n.form.id === 'calc') {
    const v = s => {
        s = s.trim().replace(',', '.');
        return /^\d{1,2}(\.\d{1,2})?$/.test(s) && +s <= 20 ? +s : null;
      },
      f2 = n.form,
      a = v(f2.n.value),
      b = v(f2.r.value),
      o = f2.querySelector('output');
    [f2.n, f2.r].forEach(c => c.setAttribute('aria-invalid', !!c.value && v(c.value) === null));
    o.textContent =
      a !== null && b !== null
        ? (Math.round(a * 75 + b * 25 + 1e-7) / 100).toFixed(2).replace('.', ',')
        : (f2.n.value && a === null) || (f2.r.value && b === null)
          ? t('calcE')
          : '–';
  }
});
document.addEventListener('submit', e => e.preventDefault());
$('fen').addEventListener('cancel', e => {
  e.preventDefault();
  quitter();
});
addEventListener('hashchange', () => rendre(true));
addEventListener('popstate', () => rendre(true));
addEventListener('beforeprint', () => {
  const [a, b] = lieu();
  PAPIER = true;
  if (a === 'ecole' && F[b])
    $('papier').innerHTML =
      `<h1>${esc(nom(b))} ${sig(b) ? `(${lat(sig(b))})` : ''}</h1>` +
      [
        ...new Set([
          'carte',
          'etudes',
          ...lignes(b)
            .map(c => c[0])
            .filter(Boolean),
          'src'
        ])
      ]
        .map(w => [w, FEN[w][1](b)])
        .filter(z => z[1])
        .map(([w, h]) => `<section><h2>${t(FEN[w][0])}</h2>${h.replace(/<details/g, '<details open')}</section>`)
        .join('') +
      `<p>${t('pied')}</p>`;
  PAPIER = false;
});
addEventListener('afterprint', () => {
  $('papier').innerHTML = '';
});
{
  const l = lireL('langue');
  LG = l ? +(l === 'ar') : +/^ar/.test(navigator.language || '');
  const b = lireL('bac');
  BAC = b && S[b] ? b : '';
}
rendre();

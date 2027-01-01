/* ---------- pages ---------- */
/* une photo n'est téléchargée que lorsqu'elle va être vue : « tot » la demande tout de suite */
const photo = (c, tot, i) => {
  const p = i && F[i].ph + 1 ? D.PE[F[i].ph] : D.PH[c];
  return `<img ${tot ? '' : 'data-'}src="${p[0]}" alt="${esc(p[1 + k()])}" width="900" height="600" decoding="async">`;
};
const venir = m => {
  if (!m || !m.dataset.src) return;
  m.src = m.dataset.src;
  m.removeAttribute('data-src');
};
const vigie =
  'IntersectionObserver' in window
    ? new IntersectionObserver(
        l =>
          l.forEach(e => {
            if (!e.isIntersecting) return;
            venir(e.target);
            vigie.unobserve(e.target);
          }),
        { rootMargin: '200px' }
      )
    : null;
const photos = z => z.querySelectorAll('img[data-src]:not(.vues img)').forEach(m => (vigie ? vigie.observe(m) : venir(m)));
const M = D.M,
  metDe = i => Object.keys(M).filter(m => M[m].e.includes(i)),
  /* les métiers auxquels mène un domaine ; « seul » range chaque métier dans un seul domaine */
  metDom = (n, seul) => Object.keys(M).filter(m => (seul ? M[m].e.slice(0, 1) : M[m].e).some(i => F[i].dom === n));
let LISTE = (lireL('liste') || '').split(' ').filter(i => F[i]);
const fil = (...l) =>
  `<nav class="fil" aria-label="${t('filL')}"><a href="#/">${t('nDom')}</a>${l.map(([h, n]) => ` <span aria-hidden="true">/</span> <a href="${h}">${esc(n)}</a>`).join('')}</nav>`;
const enTete = i => (sig(i) ? `${k() ? lat(sig(i)) : esc(sig(i))}` : '');
const uneEcole = (i, C) => {
  const d = F[i],
    z = seuilT(i);
  return `<li data-c="${DOMS[d.dom].c}"><a href="#/ecole/${i}"><span class="qui">${sig(i) ? `<b>${enTete(i)}</b> <span>${esc(nom(i))}</span>` : `<b>${esc(nom(i))}</b>`}${verdict(i, 'em')}</span>${C.map(
    ([c]) =>
      `<span class="${c}">${{
        ou: () =>
          d.v.length
            ? esc(
                court(
                  F[i].v.map(v => nomV(v[0])),
                  2
                )
              )
            : '',
        du: () => dureeC(i),
        di: () => (d.di ? esc(bi(d.di)) : ''),
        se: () => (z ? `<i>${t('fSeuil')} </i><b>${z[0]}</b> <small>(${z[1]})</small>` : '')
      }[c]()}</span>`
  ).join('')}</a></li>`;
};
/* une colonne qui serait vide pour toutes ces écoles n'est pas montrée */
const COLS = [
  ['ou', 'ville', 1.5, d => d.v.length],
  ['du', 'duree', 0.75, d => f(d, 'durée').length],
  ['di', 'diplome', 1.5, d => d.di],
  ['se', 'fSeuil', 1.15, d => d.se]
];
const ecoles = l => {
  const C = COLS.filter(c => l.some(i => c[3](F[i])));
  return `${l.some(i => F[i].se) ? `<p class="gris">${t('seuilsS')}</p>` : ''}<div class="ecoles" style="--cols:minmax(0,2.5fr)${C.map(c => ` minmax(0,${c[2]}fr)`).join('')}"><p class="th" aria-hidden="true"><span>${t('ecole')}</span>${C.map(c => `<span>${t(c[1])}</span>`).join('')}</p><ul>${[
    ...l
  ]
    .sort((a, b) => (accepte(a) === false) - (accepte(b) === false))
    .map(i => uneEcole(i, C))
    .join('')}</ul></div>`;
};
const bloc = (d, n, l) => `<section data-c="${d.c}"><h2>${esc(bi(d.nom))} <small>${n}</small></h2><ul>${l}</ul></section>`;
/* une école se trouve par son nom, sa ville, sa spécialité, son domaine ou un métier, dans les deux langues */
const motsDe = i => {
  const d = F[i];
  return [
    d.sigle,
    ...d.n,
    i,
    ...d.v.flatMap(v => [v[0], D.V[v[0]][0]]),
    ...(d.sp || []).flat(),
    ...(CE[i] ? CE[i].s.flatMap(z => [...z[0], (D.X[z[0][0]] || [])[1]]) : []),
    ...(i === 'ofppt' ? [...D.OF.f.flatMap(z => z[0]), ...D.OF.v.flatMap(v => v.slice(0, 2))] : []),
    ...Object.values(d.es || {})
      .flat()
      .flatMap(z => [z[0], D.X[z[0]][1]]),
    ...D.DOM[d.dom],
    ...(d.di || []),
    ...metDe(i).flatMap(z => M[z].n)
  ];
};
/* « sport » ne doit pas trouver « transport » : un mot français se compare depuis son début.
   Un mot arabe peut porter « ال » ou « و » : il se cherche partout. « avocat » cherche aussi « droit » (mots-recherche.csv). */
const separe = s => ' ' + plat(s).replace(/[^\p{L}\p{N}]+/gu, ' ').trim(),
  PROCHES = new Map(D.MR.map(m => [separe(m[0]).trim(), separe(m[1]).trim().split(' ')]));
const trouve = q => {
  const m = separe(q).trim().split(' ').filter(Boolean),
    a = (z, y) => z.includes(/[a-z0-9]/.test(y) ? ' ' + y : y);
  return [m.length, l => (z => m.every(y => a(z, y) || (PROCHES.has(y) && PROCHES.get(y).every(x => a(z, x)))))(separe(l.join(' ')))];
};
const tous = q => {
  const ok = i => trouve(q)[1](motsDe(i));
  const h = DOMS.slice(0, 10)
    .map(d => [d, d.l.filter(ok)])
    .filter(z => z[1].length)
    .map(([d, l]) =>
      bloc(
        d,
        compte('ecoles', l.length),
        l
          .map(
            i =>
              `<li><a href="#/ecole/${i}"><span>${sig(i) ? `<b>${enTete(i)}</b> ${esc(nom(i))}` : `<b>${esc(nom(i))}</b>`}</span></a></li>`
          )
          .join('')
      )
    )
    .join('');
  return h || `<p>${t('rien')}</p>`;
};
const metiers = l => `<ul class="noms">${l.map(m => `<li><a href="#/metier/${m}">${esc(bi(M[m].n))}</a></li>`).join('')}</ul>`;
const dansVille = v => TOUTES.filter(i => F[i].v.some(z => z[0] === v));
const VILLES = Object.keys(D.V).filter(v => dansVille(v).length);
const choixBac = q0 =>
  `<label class="champ"><span>${t(q0 ? 'monBacQ' : 'monBac')}</span><select id="bac"><option value="">${t(q0 ? 'choisir' : 'tousBacs')}</option>${[
    ['gens', c => !c.startsWith('PRO-')],
    ['pros', c => c.startsWith('PRO-')]
  ]
    .map(
      ([g, q]) =>
        `<optgroup label="${t(g)}">${Object.keys(S)
          .filter(q)
          .map(c => `<option value="${c}"${c === BAC ? ' selected' : ''}>${esc(bi(S[c]))}</option>`)
          .join('')}</optgroup>`
    )
    .join('')}</select></label>`;
const nombre = d =>
  d.l.some(i => F[i].un)
    ? t('univNb', new Set(d.l.flatMap(i => Object.values(F[i].un || {}).map(u => u[0]))).size, compte('ecoles', d.l.length))
    : d.n < 10
      ? compte('ecoles', d.l.filter(i => accepte(i) !== false).length)
      : bi(T.minhaty);
const doms = () =>
  `<ul class="doms">${DOMS.map((d, n) => `<li data-c="${d.c}"><a href="#/${d.r}">${photo(d.c)}<b>${esc(bi(d.nom))}</b><span>${nombre(d)}</span></a></li>`).join('')}</ul>`;
/* les écoles sur la carte : un domaine, une ville, les écoles ; tout reste sur la même page */
let AT = { d: -1, v: '' };
const dansAt = v => dansVille(v).filter(i => AT.d < 0 || F[i].dom === AT.d),
  DAT = DOMS.slice(0, 10).filter(d => d.l.some(i => F[i].v.length));
const atlasV = () => {
  if (AT.v) {
    const l = dansAt(AT.v);
    return `<h3 tabindex="-1">${esc(nomV(AT.v))} <small>${compte('ecoles', l.length)}</small></h3><ul class="atl">${l.map(i => `<li data-c="${DOMS[F[i].dom].c}"><a href="#/ecole/${i}">${sig(i) ? `<b>${enTete(i)}</b> ` : ''}<span>${esc(nom(i))}</span></a></li>`).join('')}</ul><button type="button" class="bt" data-av="">${t('retV')}</button>`;
  }
  const l = VILLES.filter(v => dansAt(v).length)
    .map(v => [nomV(v), v])
    .sort((a, b) => a[0].localeCompare(b[0], k() ? 'ar' : 'fr'));
  return `<h3 tabindex="-1">${compte('villes', l.length)}</h3><ul class="atn">${l.map(([n, v]) => `<li><button type="button" data-av="${esc(v)}">${esc(n)} <small>${dansAt(v).length}</small></button></li>`).join('')}</ul>`;
};
const atlas = () =>
  `<div class="at3" data-c="${AT.d < 0 ? '' : DOMS[AT.d].c}"><div class="atd"><label class="champ"><span>${t('choixD')}</span><select id="atd"><option value="-1">${t('tousDo')}</option>${DAT.map(d => `<option value="${d.n}"${d.n === AT.d ? ' selected' : ''}>${esc(bi(d.nom))}</option>`).join('')}</select></label><ul>${[{ n: -1, c: '', nom: T.tousDo }, ...DAT].map(d => `<li data-c="${d.c}"><button type="button" data-ad="${d.n}" aria-pressed="${d.n === AT.d}">${esc(bi(d.nom))}</button></li>`).join('')}</ul></div><div>${relief(
    VILLES.map(v => [v, dansVille(v).length]),
    { at: true }
  )}</div><div class="atv">${atlasV()}</div></div>`;
const atDomaine = n => {
  AT.d = n;
  if (AT.v && !dansAt(AT.v).length) AT.v = '';
  const z = document.querySelector('.at3');
  z.dataset.c = n < 0 ? '' : DOMS[n].c;
  z.querySelectorAll('[data-ad]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.ad === n));
  $('atd').value = n;
  z.querySelector('.atv').innerHTML = atlasV();
  z.querySelector('.c3').regler();
};
const atVille = (v, carte) => {
  const de = AT.v;
  AT.v = v;
  const z = document.querySelector('.at3'),
    p = z.querySelector('.atv');
  p.innerHTML = atlasV();
  z.querySelector('.c3').regler();
  const h = (!v && [...p.querySelectorAll('[data-av]')].find(b => b.dataset.av === de)) || p.querySelector('h3');
  h.focus({ preventScroll: true });
  if (h.getBoundingClientRect().bottom > innerHeight - 60 || h.getBoundingClientRect().top < 60)
    h.scrollIntoView({
      block: carte ? 'center' : 'nearest',
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    });
};
/* les dates d'inscription sur une ligne de temps : une ligne par école, dans l'ordre des dates limites */
const calendrier = () => {
  const L = TOUTES.flatMap(i =>
      ruban(F[i])
        .filter(z => z[2] === 'dIns' || z[2] === 'dClo')
        .map(([a, b, , e]) => ({ i, e, a: b ? a : '', b: b || a }))
    ).sort((p, q) => (p.b.slice(5) < q.b.slice(5) ? -1 : p.b.slice(5) > q.b.slice(5) ? 1 : 0)),
    mo = L.flatMap(z => [z.a || z.b, z.b]).map(z => +z.slice(5, 7)),
    m0 = Math.min(...mo),
    nb = Math.max(...mo) - m0 + 1,
    MC = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'],
    /* la barre commence le matin de l'ouverture et finit le soir de la date limite */
    pos = (z, fin) =>
      ((+z.slice(5, 7) - m0 + (+z.slice(8) - (fin ? 0 : 1)) / new Date(+z.slice(0, 4), +z.slice(5, 7), 0).getDate()) / nb) * 100,
    sans = TOUTES.filter(i => !L.some(z => z.i === i));
  return `<div class="cal" style="--nb:${nb}"><div class="cam" aria-hidden="true"><span></span><ol>${Array.from({ length: nb }, (_, j) => `<li>${k() ? MOIS[m0 - 1 + j][1] : MC[m0 - 1 + j]}</li>`).join('')}</ol></div><ol class="cal1">${L.map(({ i, e, a, b }) => `<li data-c="${DOMS[F[i].dom].c}"><a href="#/ecole/${i}/ins">${sig(i) ? `<b>${enTete(i)}</b> ` : ''}<span>${esc(nom(i))}</span></a><p><b class="date">${a ? periode(a, b) : t('jusqu', jour(b))}</b>${marque(e)}${prec(e)}</p><div class="axe" aria-hidden="true"><i style="${a ? `inset-inline-start:${pos(a).toFixed(2)}%;width:${(pos(b, 1) - pos(a)).toFixed(2)}%` : `inset-inline-start:calc(${pos(b, 1).toFixed(2)}% - 7px)`}"></i></div></li>`).join('')}</ol></div>${[
    ['facL', sans.filter(i => F[i].un)],
    ['voirO', sans.filter(i => !F[i].un)]
  ]
    .filter(z => z[1].length)
    .map(
      ([c, l]) =>
        `<h2>${t(c)}</h2><ul class="noms longs">${l.map(i => `<li><a href="#/ecole/${i}">${sig(i) ? `<b>${enTete(i)}</b> ` : ''}${esc(nom(i))}</a></li>`).join('')}</ul>`
    )
    .join('')}`;
};
/* « Ma liste » : les écoles gardées, côte à côte */
const comparer = l =>
  `<div class="defile" tabindex="0" role="region" aria-label="${t('compare')}"><table class="compare"><thead><tr><td></td>${l.map(i => `<th scope="col" data-c="${DOMS[F[i].dom].c}"><a href="#/ecole/${i}">${enTete(i) || esc(nom(i))}</a><button type="button" class="lien" data-r="${i}">${t('retirer')}<span class="vh"> ${esc(tit(i))}</span></button></th>`).join('')}</tr></thead><tbody>${[
    'fCarte',
    'duree',
    'diplome',
    'bacs',
    'fSeuils',
    'fSel',
    'inscr'
  ]
    .map(c => [c, l.map(i => (lignes(i).find(y => y[1] === c) || [])[2] || '')])
    .filter(z => z[1].some(Boolean))
    .map(([c, z]) => `<tr><th scope="row">${t(c)}</th>${z.map(h => `<td>${h}</td>`).join('')}</tr>`)
    .join('')}</tbody></table></div>`;

const pages = {
  accueil: () => [
    t('h1'),
    `${vues()}<div class="rech"><div class="in outils"><label class="champ large"><span>${t('cher')}</span><input id="q" type="search" placeholder="${t('cherEx')}" autocomplete="off"></label>${choixBac()}</div></div>${alerte()}<div id="liste">${accueilBas()}</div>`,
    1
  ],
  domaine: d => [
    bi(d.nom),
    `<div data-c="${d.c}">${fil()}<div class="tetiere bande"><div><h1 tabindex="-1">${esc(bi(d.nom))}</h1>${d.n < 10 ? `<p>${t('cliquez')}</p>${choixBac()}` : ''}</div>${photo(d.c, 1)}</div>${d.n < 10 ? ecoles(d.l) : aides()}</div>`
  ],
  tous: () => [
    t('nTous'),
    `<h1 tabindex="-1">${t('nTous')}</h1><p class="chapo">${t('tousS', compte('ecoles', TOUTES.length))}</p><div class="outils"><label class="champ large"><span>${t('cherL')}</span><input id="qe" type="search" placeholder="${t('cherEx')}" autocomplete="off"></label></div><div class="blocs" id="tous">${tous('')}</div>`
  ],
  metiers: () => [
    t('nMet'),
    `<h1 tabindex="-1">${t('nMet')}</h1><p class="chapo">${t('hMetS')}</p><div class="blocs trois">${DOMS.slice(0, 10)
      .filter(d => metDom(d.n, 1).length)
      .map(d =>
        bloc(
          d,
          '',
          metDom(d.n, 1)
            .map(m => `<li><a href="#/metier/${m}"><span>${esc(bi(M[m].n))}</span></a></li>`)
            .join('')
        )
      )
      .join('')}</div>`
  ],
  metier: m => {
    const e = M[m],
      n = F[e.e[0]].dom;
    return [
      bi(e.n),
      `${fil(['#/metiers', t('nMet')])}<h1 tabindex="-1">${esc(bi(e.n))}</h1><p class="chapo">${esc(bi(e.t))}</p><h2>${t('mEc')}</h2>${ecoles(e.e)}<h2>${t('mAu')}</h2>${metiers(metDom(n).filter(z => z !== m))}`
    ];
  },
  villes: () => [t('nVil'), `<h1 tabindex="-1">${t('nVil')}</h1><p>${t('atS')}</p><h2 class="vh">${t('parVille')}</h2>${atlas()}`],
  dates: () => [t('datesT'), `<h1 tabindex="-1">${t('datesT')}</h1><p class="note">${t('derN', PROCH)}</p>${calendrier()}`],
  ville: v => [
    t('villeH', nomV(v)),
    `${fil(['#/villes', t('nVil')])}<h1 tabindex="-1">${esc(t('villeH', nomV(v)))}</h1><p>${t('villeS')}</p><div class="outils">${choixBac()}</div>${ecoles(dansVille(v))}`
  ],
  liste: () => [
    t('nLis'),
    `<h1 tabindex="-1">${t('nLis')}</h1>${LISTE.length ? `<p>${t('lisS')}</p>${comparer(LISTE)}` : `<p>${t('lisV')}</p><p><a class="bt" href="#/ecoles">${t('nTous')}</a></p>`}`
  ],
  ecole: i => {
    const d = F[i],
      m = DOMS[d.dom],
      g = LISTE.includes(i);
    return [
      tit(i),
      `<div data-c="${m.c}">${fil(['#/' + m.r, bi(m.nom)])}<div class="tetiere bande"><div><h1 tabindex="-1">${sig(i) ? `<b>${enTete(i)}</b> ` : ''}${esc(nom(i))}</h1><p class="chapo">${esc(bi(d.pr))}</p><p class="actes"><button type="button" class="bt" id="garder" aria-pressed="${g}">${t(g ? 'garde' : 'garder')}</button><button type="button" class="lien" id="impr">${t('imprimer')}</button><button type="button" class="lien" data-f="src" aria-haspopup="dialog">${t('fSrc')}</button></p></div>${photo(m.c, 1, i)}</div>${essentiel(i)}
<div class="page${d.v.length ? '' : ' seule'}"><section><h2>${t('parc')}</h2>${parcours(i)}</section>${d.v.length ? `<section class="ou2"><h2>${t('ouE')}</h2>${lieux(i)}</section>` : ''}</div>
<h2>${t('autres')}</h2><ul class="noms longs">${m.l
        .filter(j => j !== i)
        .map(j => `<li><a href="#/ecole/${j}">${sig(j) ? `<b>${enTete(j)}</b> ` : ''}${esc(nom(j))}</a></li>`)
        .join('')}</ul></div>`
    ];
  },
  seuils: () => [
    t('hSeu'),
    `${fil()}<h1 tabindex="-1">${t('hSeu')}</h1><p>${t('seuilsS')}</p>${TOUTES.filter(i => F[i].se)
      .map(i => {
        const z = seuilT(i);
        return `<div data-c="${DOMS[F[i].dom].c}">${plier(`<span>${sig(i) ? `<b>${enTete(i)}</b> ` : ''}${esc(nom(i))}</span>${z ? ` <span class="val"><b class="imp">${z[0]}</b> <small>(${z[1]})</small></span>` : ''}`, tabSeuils(i) + `<a href="#/ecole/${i}">${t('ouvrir')}</a>`)}</div>`;
      })
      .join('')}`
  ],
  apropos: () => [
    t('apropos'),
    `<div class="texte"><h1 tabindex="-1">${t('apropos')}</h1>${T.ap[k()].map(p => `<p>${fin(p).replace('{0}', PROCH)}</p>`).join('')}<p>${D.relu ? t('relu', jour(D.relu, 1)) : t('reluN')}</p><h2>${t('credits')}</h2><p>${t('photosS')}</p><ul>${[...Object.values(D.PH), ...D.PE]
      .map(
        p =>
          `<li>${esc(p[1 + k()])}${k() ? ': ' : '\u00a0: '}<bdi lang="en">${esc(p[3])}</bdi>, <a href="${esc(p[5])}" target="_blank" rel="noopener noreferrer"><bdi lang="en">${esc(p[4])}</bdi><span class="vh"> (${t('nouvelle')})</span></a></li>`
      )
      .join('')}</ul></div>`
  ]
};
const accueilBas = () =>
  `<div class="in"><h2 class="tit">${t('choixD')}</h2>${doms()}</div><section class="atlas"><div class="in"><h2 class="tit">${t('parVille')}</h2><p>${t('atS')}</p>${atlas()}</div></section>${chiffres()}<div class="in"><h2 class="tit">${t('hSeu')}</h2><p>${t('seuilsS')}</p><p><a class="bt" href="#/seuils">${t('vSeuT')}</a></p></div>`;
/* grandes photos de l'accueil : la photo avance lentement, le titre arrive mot par mot, puis la photo suivante prend la place.
   Un bouton arrête tout. Rien ne bouge seul si l'appareil demande moins de mouvement ou économise les données. */
const mots = s =>
  s
    .split(' ')
    .map((m, i) => `<span style="--i:${i}">${esc(m)}</span>`)
    .join(' ');
const vue = (c, titre, texte, h, bouton, cache) =>
  `<li data-c="${c}">${photo(c, cache)}<div class="in"><h2${cache ? ' aria-hidden="true"' : ''}>${mots(titre)}</h2><p>${texte}</p><a class="bt" href="${h}">${bouton}</a></div></li>`;
const calme = () =>
  matchMedia('(prefers-reduced-motion: reduce)').matches || !!(navigator.connection && navigator.connection.saveData);
const vues = () =>
  `<section class="vues${calme() ? ' fixe' : ''}"><h1 class="vh" tabindex="-1">${t('h1c')}</h1><ul>${vue('g', t('h1c'), t('heroP'), '#/ecoles', t('nTous'), 1)}${[
    1, 2, 6, 4, 3
  ]
    .map(n => DOMS[n])
    .map(d =>
      vue(
        d.c,
        bi(d.nom),
        esc(
          court(
            d.l.map(i => tit(i)),
            4
          )
        ),
        '#/' + d.r,
        t('voirEc')
      )
    )
    .join(
      ''
    )}</ul><button type="button" data-v="-1" aria-label="${t('vuePrec')}"></button><button type="button" data-v="1" aria-label="${t('vueSuiv')}"></button><button type="button" id="pause" aria-label="${t('vueStop')}"></button><i class="temps"></i></section>`;
const montrer = pas => {
  const z = document.querySelector('.vues');
  if (!z) return;
  const l = [...z.querySelectorAll('li')],
    i = l.findIndex(e => e.classList.contains('ici')),
    v = i < 0 ? 0 : (i + pas + l.length) % l.length,
    b = z.querySelector('.temps');
  l.forEach((e, n) => {
    e.classList.toggle('sort', n === i && i !== v);
    e.classList.toggle('ici', n === v);
  });
  venir(l[v].querySelector('img'));
  /* la photo suivante est demandée un peu avant son tour, sauf si rien ne bouge seul */
  if (!calme()) setTimeout(() => venir(l[(v + 1) % l.length].querySelector('img')), 3000);
  b.replaceWith(b.cloneNode());
};
document.addEventListener('animationend', e => {
  if (e.target.className === 'temps') montrer(1);
});
let doigt = null;
document.addEventListener(
  'touchstart',
  e => {
    const c = e.changedTouches[0];
    doigt = e.target.closest('.vues') ? [c.clientX, c.clientY] : null;
  },
  { passive: true }
);
document.addEventListener(
  'touchend',
  e => {
    if (!doigt) return;
    const c = e.changedTouches[0],
      x = c.clientX - doigt[0],
      y = c.clientY - doigt[1];
    doigt = null;
    if (Math.abs(x) > 45 && Math.abs(x) > 1.5 * Math.abs(y)) montrer(x < 0 === (document.documentElement.dir !== 'rtl') ? 1 : -1);
  },
  { passive: true }
);
/* seulement les avis officiels qui le disent eux-mêmes dans faits.csv */
const alerte = () => {
  const l = TOUTES.flatMap(i =>
    f(F[i], 'clôture')
      .filter(e => DATE.test(e[0]) && /avant les résultats du bac/i.test(e[1]))
      .map(e => [e[0].slice(5), i, e])
  ).sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
  return l.length
    ? `<section class="alerte"><div class="in"><svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M12 2a2 2 0 0 0-2 2v.6A6.5 6.5 0 0 0 5.5 11v5L3 18.5V20h18v-1.500L18.500 16v-5A6.500 6.500 0 0 0 14 4.600V4a2 2 0 0 0-2-2zM9.500 21a2.500 2.500 0 0 0 5 0z"/></svg><div><h2>${t('alerte')}</h2><ul>${l.map(([, i, e]) => `<li><a href="#/ecole/${i}">${sig(i) ? enTete(i) : esc(nom(i))}</a> <b class="date">${jour(e[0])}</b></li>`).join('')}</ul></div><a class="bt" href="#/dates">${t('datesV')}</a></div></section>`
    : '';
};
const chiffres = () =>
  `<section class="chiffres"><ul class="in">${[
    [TOUTES.length, 'cEc', 'ecoles'],
    [Object.keys(M).length, 'cMe', 'metiers'],
    [VILLES.length, 'cVi', 'villes']
  ]
    .map(([n, c, h]) => `<li><a href="#/${h}"><b>${n}</b> <span>${t(c)}</span></a></li>`)
    .join('')}</ul></section>`;

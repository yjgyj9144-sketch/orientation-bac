/* ---------- la fiche d'une école : une ligne par information, dans l'ordre du guide ---------- */
const nomV = v => (k() ? D.V[v][0] : v);
const court = (l, m) => (l.length <= m + 1 ? l.join(vg()) : l.slice(0, m).join(vg()) + ' ' + t('etAutres', l.length - m));
const aConf = e => (e[2] < AN ? `<small>${t('avisDe', e[2])}</small>` : '');
/* [fenêtre, titre de la ligne, valeur, texte du lien] */
function lignes(i) {
  const d = F[i],
    L = [],
    du = dureeC(i),
    sp = [
      ...new Set((parSpe(i) || (d.sp || []).map(z => [bi(z)])).map(z => esc(i === 'cpge' ? z[0].replace(/\s?:.*/, '') : z[0])))
    ];
  if (d.v.length)
    L.push([
      'carte',
      'fCarte',
      esc(
        court(
          F[i].v.map(v => nomV(v[0])),
          6
        )
      ),
      'vCarte'
    ]);
  const plus = regles(d, 'Présentation').length || f(d, 'coût annuel').length;
  if (du) L.push([plus ? 'etudes' : '', 'duree', du + aConf(f(d, 'durée')[0]), 'vPlus']);
  if (d.di) L.push(['', 'diplome', esc(bi(d.di))]);
  if (i === 'ofppt')
    L.push([
      'spe',
      'fSpe',
      t('ofNb', ...[0, 1].map(n => D.OF.f.filter(z => z[1] === n).length), compte('villes', D.OF.v.length)),
      'vSpe'
    ]);
  else if (!d.sans && sp.length) L.push(['spe', 'fSpe', d.es ? t('estSpe') : court(sp, 5), 'vSpe']);
  const n = d.series ? d.series.length : 0;
  L.push([
    'bac',
    'bacs',
    (!n
      ? d.sf
        ? t('serVoir')
        : voir()
      : d.niveau === 'Sans bac'
        ? t('niveauB')
        : n >= Object.keys(S).length
          ? t('tousBacs')
          : esc(court(noms(d.series), 5))) + verdict(i, 'strong'),
    'vBac'
  ]);
  const z = seuilT(i),
    mo = f(d, 'moyenne minimale')[0];
  if (z) L.push(['seuils', 'fSeuils', `${z[0]} ${t('seuilAn', z[1])}<small>${t('seuilsS')}</small>`, 'vSeuils']);
  else if (mo) L.push(['', 'fSeuils', `${t('moy')} <bdi dir="ltr">${esc(mo[0])}/20</bdi>${aConf(mo)}`]);
  const st = selT(i);
  if (st) L.push(['sel', 'fSel', st, 'vPlus']);
  const cs = f(d, 'clôture').filter(e => DATE.test(e[0])),
    cl = cs[0],
    ad = (d.f['adresse de candidature'] || [])[0];
  L.push([
    'ins',
    'inscr',
    (cl
      ? (new Set(cs.map(e => e[0])).size > 1 ? t('plusD') : t('jusqu', jour(cl[0]))) +
        aConf(cl) +
        (cl[0] < PROCH ? `<small>${t('derS')}</small>` : '')
      : voir()) + (ad ? `<small>${lat(ad[0])}</small>` : ''),
    'vIns'
  ]);
  return L;
}
const seuilT = i => {
  const d = F[i];
  if (!d.se) return null;
  const y = d.sy,
    l = d.se.flatMap(s => s[1].filter(q => q[0] === y).map(q => [bi(s[0]), q[1]])),
    v = l.map(q => q[1]).sort((p, q) => parseFloat(p.replace(',', '.')) - parseFloat(q.replace(',', '.'))),
    z = n => `<bdi dir="ltr">${n}</bdi>`,
    /* le seuil d'une seule ville ne doit pas se lire comme un seuil national */
    une = l.length === 1 && d.v.length > 1 && d.se.some(s => D.V[s[0][0]]);
  return [
    v[0] === v[v.length - 1] ? z(v[0]) + (l.length === 1 ? ` (${esc(une ? t('seuilV', l[0][0]) : l[0][0])})` : '') : t('a', z(v[0]), z(v[v.length - 1])),
    y,
    l.length > 1 ? `<ul class="villes n">${l.map(([n, q]) => `<li><span>${esc(n)}</span><b>${z(q)}</b></li>`).join('')}</ul>` : ''
  ];
};

/* ---------- la page d'une école : le parcours de l'élève, en quatre étapes datées ---------- */
const lienF = (w, c) => `<button type="button" class="lien" data-f="${w}" aria-haspopup="dialog">${t(c)}</button>`;
/* à gauche de l'étape : la date, une seule fois, avec sa remarque. Une date passée est toujours celle de la dernière session. */
const maj = s => s.replace(/^\p{Ll}/u, c => c.toUpperCase()),
  passee = z => (z[1] || z[0]) < PROCH;
const quand = l =>
  !l.length
    ? ''
    : l
        .map(
          ([a, b, n, e]) =>
            maj(t(LE[n] || (n === 'dClo' ? 'jusqu' : 'dTel'), b ? periode(a, b) : jour(a))) + marque(e) + prec(e)
        )
        .join('<br>') + (l.some(passee) ? `<small>${t('derS')}</small>` : '');
const LE = { dEcr: 'ecritLe', dCon: 'concLe', dOral: 'oralLe' };
const deposer = d => ruban(d).filter(z => ['dIns', 'dOuv', 'dClo'].includes(z[2])),
  epreuvesD = d => ruban(d).filter(z => LE[z[2]]);
const ETAPES = [
  [
    'e1',
    () => '',
    i => {
      const d = F[i],
        a = accepte(i),
        g = d.f['séries'] || [],
        nl = noms(d.series || []),
        plus = g.length > 1 || nl.length > 7;
      const l =
        (!g.length && !d.sf
          ? voirL(i)
          : d.niveau === 'Sans bac'
            ? t('niveauB')
            : g.length !== 1
              ? t('serVoir') + (g.length ? '' : '<br>' + (i === 'ofppt' ? lienF('spe', 'vSpe') : voirL(i)))
              : esc(court(nl, plus ? 4 : 7)) + marque(g[0]) + (g[0][1] && !plus ? prec(g[0]) : '')) +
        (d.niveau !== 'Bac' && d.niveau !== 'Sans bac' && (g.length || d.sf)
          ? `<br>${t(d.niveau === 'Niveau bac' ? 'niveau' : 'bacOuN')}`
          : '') +
        (a === null ? '' : '<br>' + verdict(i, 'strong')) +
        (plus ? '<br>' + lienF('bac', g.length > 1 ? 'vBac' : 'vSer') : '') +
        (d.sv || d.sx ? `<small>${t(d.sv ? 'voirR' : 'voirA')}${k() ? ': ' : '\u00a0: '}${voirL(i)}</small>` : '');
      return (d.series && (parSp(i) || d.series.length < Object.keys(S).length) ? choixBac(1) : '') + FEN.bac[1](i, l);
    }
  ],
  [
    'e2',
    i => {
      const r = deposer(F[i]).filter(z => z[2] !== 'dOuv');
      return r.length === 1 ? quand(r) : r.length ? t('plusD') + (r.some(passee) ? `<small>${t('derS')}</small>` : '') : '';
    },
    i => {
      const d = F[i],
        a = (d.f['adresse de candidature'] || []).slice(0, 2),
        r = deposer(d),
        lim = r.filter(z => z[2] !== 'dOuv'),
        corps = lim.length === 1 ? r.filter(z => z[2] === 'dOuv') : r;
      return (
        dl(
          ligne('site', a.map(e => `<div>${adr(e) + marque(e) + prec(e)}</div>`).join('')),
          ligne(
            'siteO',
            siteO(i)
              .map(e => adr(e, 1) + prec(e))
              .join('')
          ),
          ligne(
            lim.length === 1 ? 'dOuv' : 'periode',
            corps
              .map(
                ([a0, b0, n, e]) =>
                  `<b class="date">${b0 ? periode(a0, b0) : n === 'dClo' ? t('jusqu', jour(a0)) : jour(a0)}</b>` + marque(e) + prec(e)
              )
              .join('<br>')
          ),
          lim.length ? '' : ligne('dClo', (d.un ? t('facD') + '<br>' : '') + voirL(i)),
          ligne(
            'dConf',
            ruban(d)
              .filter(z => z[2] === 'dConf')
              .map(
                ([a0, b0, , e, e0]) =>
                  `<b class="date">${b0 ? periode(a0, b0) : jour(a0)}</b>${marque(e)}${prec(e)}${e0 && e0 !== e ? prec(e0) : ''}`
              )
              .join('<br>')
          ),
          ligne(
            'choix',
            f(d, 'nombre de choix')
              .map(e => esc(e[0]) + marque(e) + prec(e))
              .join('<br>')
          ),
          ligne(
            'frais',
            f(d, 'frais de dossier')
              .map(e => nb(e[0]) + '\u00a0' + esc(x(e[1])) + marque(e))
              .join('<br>')
          )
        ) +
        ul(regles(d, 'Candidature')) +
        (ruban(d).length || d.pc ? lienF('ins', 'datesP') : '')
      );
    }
  ],
  [
    'e3',
    i => {
      const l = epreuvesD(F[i]);
      return l.length < 4 ? quand(l) : t('plusD') + (l.some(passee) ? `<small>${t('derS')}</small>` : '');
    },
    i => {
      const d = F[i],
        z = seuilT(i),
        s = f(d, 'sélection'),
        co = Object.keys(d.co || {}).length,
        rg = regles(d, 'Sélection'),
        dx = epreuvesD(d);
      if (d.un) return ''; /* faculté : accès ouvert, dit en tête de page */
      const lesD = () =>
        dx
          .map(y => `<b class="date">${t(LE[y[2]], y[1] ? periode(y[0], y[1]) : jour(y[0]))}</b>${marque(y[3])}${prec(y[3])}`)
          .join('<br>');
      const corps =
        dl(
          ligne(
            'methode',
            selT(i) &&
              `<b class="imp">${selT(i)}</b>` +
                s
                  .map(e => marque(e) + (/%|×/.test(e[0]) ? '' : prec(e)))
                  .slice(0, 1)
                  .join('')
          ),
          dx.length > 3 ? ligne('dates', lesD()) : '',
          ligne(
            'nbPl',
            f(d, 'places')
              .map(e => `<b class="imp">${nb(e[0])}</b>${marque(e)}${prec(e)}`)
              .join('<br>')
          ),
          ligne(
            'epreuves',
            f(d, 'épreuves')
              .filter(e => !/^Aucune/.test(e[0]))
              .map(e => esc(x(e[0])) + marque(e) + prec(e))
              .join('<br>')
          ),
          ligne(
            'elim',
            f(d, 'note éliminatoire')
              .map(e => esc(x(e[1])) + marque(e))
              .join('<br>')
          ),
          z
            ? ligne(
                'fSeuils',
                `${z[2] ? maj(t('seuilAn', z[1])) + z[2] : `<b class="imp">${z[0]}</b> ${t('seuilAn', z[1])}`} <small>${t('seuilsS')}</small>${lienF('seuils', 'vSeuils')}`
              )
            : calculable(d)
              ? ligne('calcH', lienF('seuils', 'vCalc'))
              : ''
        ) +
        ul(rg.map(e => (e[1].length > 90 ? [e[0], '', ...e.slice(2)] : e))) +
        (co || rg.some(e => e[1].length > 90) || s.some(e => /%|×/.test(e[0])) ? lienF('sel', 'vSel') : '');
      return corps;
    }
  ],
  [
    'e4',
    () => '',
    i => {
      const d = F[i],
        du = f(d, 'durée'),
        z = lignes(i).find(l => l[1] === 'fSpe');
      return (
        dl(
          ligne('duree', du.map(e => `<b class="imp">${dureeT(e[0])}</b>` + marque(e) + prec(e)).join('')),
          z ? ligne('fSpe', z[2] + (z[0] ? '<br>' + lienF('spe', 'vSpe') : '')) : '',
          ligne('diplome', d.di ? `<b class="imp">${esc(bi(d.di))}</b>` : ''),
          ligne(
            'cout',
            f(d, 'coût annuel')
              .map(e => nb(e[0]) + '\u00a0' + esc(x(e[1])) + marque(e))
              .join('<br>')
          )
        ) + ul(regles(d, 'Présentation'))
      );
    }
  ]
];
/* une étape sans aucune information sûre n'est pas montrée */
const parcours = i =>
  `${ruban(F[i]).some(passee) ? `<p class="note">${t('derN', PROCH)}</p>` : ''}<ol class="route">${ETAPES.map(([c, q, g]) => [c, q(i), g(i)])
    .filter(z => z[1] || z[2])
    .map(
      ([c, q, h], n) =>
        `<li><div class="qd"><h2><span>${n + 1}</span> ${t(c === 'e2' && F[i].un ? 'inscr' : c)}</h2>${q && `<p>${q}</p>`}</div><div class="quoi">${h}</div></li>`
    )
    .join('')}</ol>`;
/* les villes d'une école ; pour une faculté, son nom exact quand il change, et son université */
function listeV(i, l, det) {
  const d = F[i],
    w = d.web || {},
    g = CE[i],
    n = v => (g && g.s.length && !d.un ? g.c.filter(c => c[2] === v).length : 0),
    tri =
      det && l.some(v => v[1])
        ? [...l].sort((a, b) => b[1] - a[1])
        : [...l].sort((a, b) => nomV(a[0]).localeCompare(nomV(b[0]), k() ? 'ar' : 'fr'));
  const plus = v =>
    i === 'cpge'
      ? [...new Set(g.c.filter(c => c[2] === v).map(c => bi(g.s[c[0]][0]).replace(/\s?:.*/, '')))].join(vg())
      : n(v) > 1 && !det
        ? compte('spes', n(v))
        : '';
  const li = ([v, q]) => {
    const u = d.un && d.un[v],
      lien = w[v]
        ? `<a href="${url(w[v])}" target="_blank" rel="noopener noreferrer">${lat(w[v])}<span class="vh"> (${t('nouvelle')})</span></a>`
        : '';
    return `<li${u ? ' class="f"' : ''}><span>${esc(nomV(v))}${plus(v) ? ` <small>${plus(v)}</small>` : ''}${u ? `<small class="u">${esc([...(det && u[1] ? [bi(u.slice(1))] : []), x(u[0])].join(vg()))}</small>` : ''}${det && !u && lien ? `<small class="u">${lien}</small>` : ''}</span>${det && !u && q ? `<b>${nb(q)}</b>` : det && !u ? '' : lien}</li>`;
  };
  if (i === 'ofppt')
    return plier(
      `${t('nVil')} (${D.OF.v.length})`,
      D.ZP.map(([f2, a], r) => {
        const z = D.OF.v.filter(v => v[2] === r);
        return z.length ? `<h4>${esc(bi([f2, a]))}</h4><p>${z.map(v => esc(bi(v))).join(vg())}</p>` : '';
      }).join('')
    );
  return `<ul class="villes${det ? ' n' : ''}">${tri.map(li).join('')}</ul>`;
}
const lieux = i => {
  const d = F[i],
    l = F[i].v,
    z = zonee(i);
  if (!d.v.length) return '';
  return `${z && !d.un ? `<p class="note">${t(CE[i].r)}</p>` : ''}${relief(l, { fen: true })}${i === 'ofppt' ? lienF('spe', 'ofBtn') : z && !d.un ? lienF(CE[i].s.length ? 'spe' : 'carte', CE[i].s.length ? 'vCen' : 'vProv') : ''}${listeV(i, l)}${d.ad ? `<p>${esc(bi(d.ad))}</p>` : ''}${d.un ? ul(regles(d, 'Où étudier')) : ''}`;
};

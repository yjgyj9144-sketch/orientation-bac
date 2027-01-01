/* ---------- contenu de chaque fenêtre ---------- */
const ruban = d => {
  const L = [];
  const un = (c, n) => {
    const l = f(d, c).filter(e => DATE.test(e[0]));
    l.forEach(e => L.push([e[0], '', n, e]));
  };
  const ou = f(d, 'ouverture').filter(e => DATE.test(e[0])),
    cl = f(d, 'clôture').filter(e => DATE.test(e[0]));
  /* chaque ouverture avec sa clôture : la même année, et la même spécialité quand il y en a plusieurs */
  const paires = ou.map(o =>
    cl.filter(c => c[2] === o[2] && ((ou.length === 1 && cl.length === 1) || (o[1] && c[1] && x(c[1]).startsWith(x(o[1])))))
  );
  if (
    ou.length &&
    ou.length === cl.length &&
    paires.every(p => p.length === 1) &&
    new Set(paires.map(p => p[0])).size === cl.length
  )
    ou.forEach((o, n) => L.push([o[0], paires[n][0][0], 'dIns', paires[n][0], o]));
  else {
    un('ouverture', 'dOuv');
    un('clôture', 'dClo');
  }
  un('dossier papier limite', 'dPap');
  un('présélection', 'dPre');
  un('convocation', 'dConv');
  un('écrit', 'dEcr');
  const pr = (a, b, n) => {
    const u = f(d, a).filter(e => DATE.test(e[0])),
      v = f(d, b).filter(e => DATE.test(e[0]));
    if (u.length === 1 && v.length === 1) L.push([u[0][0], v[0][0], n, v[0], u[0]]);
    else {
      u.forEach(e => L.push([e[0], '', n, e]));
      if (!u.length) v.forEach(e => L.push([e[0], '', n, e]));
    }
  };
  pr('confirmation début', 'confirmation fin', 'dConf');
  pr('concours début', 'concours fin', 'dCon');
  pr('oral début', 'oral fin', 'dOral');
  un('résultats', 'dRes');
  const att = f(d, "liste d'attente fin").length,
    mieux = f(d, 'amélioration des choix').length;
  pr('inscription début', 'inscription fin', att ? 'dInsP' : 'dInsD');
  un('amélioration des choix', 'dAme');
  /* ceux qui obtiennent un meilleur choix s'inscrivent les mêmes jours que la liste d'attente */
  if (f(d, "liste d'attente début").length) pr("liste d'attente début", "liste d'attente fin", mieux ? 'dAmI' : 'dAtI');
  else un("liste d'attente fin", 'dAtt');
  /* l'année n'est pas affichée : une date d'un avis plus ancien est rangée à sa place dans la session */
  const der = Math.max(...L.map(z => +z[3][2])),
    rang = z => +z[0].slice(0, 4) + der - z[3][2] + z[0].slice(4);
  /* une présélection d'un avis ancien ne peut pas suivre l'épreuve de la dernière session : elle n'est pas montrée */
  const ec = L.filter(z => z[2] === 'dEcr' && +z[3][2] === der).map(rang),
    tard = z => +z[3][2] < der && ['dPre', 'dConv'].includes(z[2]) && ec.some(q => rang(z) >= q);
  return L.filter(z => !tard(z)).sort((a, b) => (rang(a) < rang(b) ? -1 : rang(a) > rang(b) ? 1 : 0));
};
const calculable = d => (d.f['sélection'] || []).some(e => e[0] === '75 % examen national + 25 % examen régional');
const formation = i => F[i] || D.aide[i];

const tabSeuils = i => {
  const l = F[i].se,
    an = [...new Set(l.flatMap(s => s[1].map(q => q[0])))].sort().reverse();
  return `<table class="tab"><thead><tr><td></td>${an.map(y => `<th scope="col">${y}</th>`).join('')}</tr></thead><tbody>${l
    .map(
      ([n, a]) =>
        `<tr><th scope="row">${esc(bi(n))}</th>${an
          .map(y => {
            const q = a.find(z => z[0] === y);
            return `<td>${q ? `<bdi dir="ltr">${q[1]}</bdi>` : ''}</td>`;
          })
          .join('')}</tr>`
    )
    .join('')}</tbody></table>`;
};
const FEN = {
  carte: [
    'fCarte',
    i => {
      const d = F[i];
      if (!d.v.length) return '';
      const l = F[i].v,
        pl = d.v.some(v => v[1]),
        z = zonee(i) && !d.un;
      return `${z ? `<p class="note">${t(CE[i].r)}</p>` : ''}<div class="duo"><div class="fond">${relief(l)}</div><div>${pl ? `<p class="gris">${t('places', (f(d, 'places')[0] || [0, 0, AN])[2])}</p>` : ''}${listeV(i, l, 1)}${d.ad ? dl(ligne('adresse', esc(bi(d.ad)))) : ''}</div></div>${ul(regles(d, 'Où étudier'))}${provinces(i)}`;
    }
  ],
  etudes: [
    'fEtudes',
    i => {
      const d = F[i],
        du = f(d, 'durée'),
        c = f(d, 'coût annuel');
      return `<p class="chapo">${esc(bi(d.pr))}</p>${dl(ligne('duree', du.map(e => dureeT(e[0]) + marque(e) + prec(e)).join('<br>')), ligne('diplome', d.di ? esc(bi(d.di)) : ''), ligne('cout', c.map(e => nb(e[0]) + '\u00a0' + esc(x(e[1])) + marque(e)).join('<br>')))}${regles(d, 'Présentation').length ? `<h3>${t('aSavoir')}</h3>${ul(regles(d, 'Présentation'))}` : ''}`;
    }
  ],
  bac: [
    'fBac',
    (i, court1) => {
      const d = formation(i),
        mi = f(d, 'âge minimum'),
        ma = f(d, 'âge maximum'),
        g = d.f['séries'] || [];
      /* « moins de 25 ans à la date du concours » dit déjà tout : l'âge n'est pas répété. L'accès aux facultés ne dépend pas de l'âge. */
      const moins = e => /^Moins de/.test(e[1]);
      const age = d.un
        ? ''
        : (mi.length === 1 && ma.length === 1 && !moins(ma[0])
            ? t('ageMM', mi[0][0], ma[0][0]) + marque(ma[0]) + (prec(ma[0]) || prec(mi[0]))
            : [
                ...ma.map(e => (moins(e) ? esc(x(e[1])) + marque(e) : t('ageM', e[0]) + marque(e) + prec(e))),
                ...mi.map(e => t('agem', e[0]) + marque(e) + prec(e)),
                ...f(d, 'âge libre').map(e => esc(x(e[0])))
              ].join('<br>')) || voirL(i);
      const ta = ['hommes', 'femmes']
        .map((z, n) => (d.f['taille ' + z] || []).slice(-1).map(e => t(n ? 'tF' : 'tH', esc(e[0])) + marque(e))[0])
        .filter(Boolean)
        .join('<br>');
      const ser = g.length
        ? (g.length === 1
            ? puces(codes(g[0][0])) + marque(g[0]) + prec(g[0])
            : g.map(e => `<h4>${esc(x(e[1]) || t('bacs'))}${marque(e)}</h4>${puces(codes(e[0]))}`).join('')) +
          (d.sx ? `<h4>${t('voirP')}</h4>${puces(codes(d.sx.join(', ')))}<p>${voirL(i)}</p>` : '') +
          (d.sv ? `<h4>${t('voirR')}</h4><p>${voirL(i)}</p>` : '')
        : !F[i]
          ? ''
          : d.sf
            ? `<p>${t('serVoir')}</p>${i === 'ofppt' ? '' : `<p>${voirL(i)}</p>`}`
            : `<p>${voirL(i)}</p>`;
      const reste = dl(
        court1 ? ligne('bacs', court1) : '',
        ligne(
          'anBac',
          f(d, 'année du bac')
            .map(e => esc(x(e[0])) + marque(e) + prec(e))
            .join('<br>')
        ),
        ligne('age', age),
        ligne(
          'moy',
          f(d, 'moyenne minimale')
            .map(e => `<bdi dir="ltr">${esc(e[0])}/20</bdi>` + marque(e) + prec(e))
            .join('<br>')
        ),
        ligne('taille', ta)
      );
      if (court1) return reste + ul(regles(d, 'Conditions'));
      return `${F[i] && d.niveau !== 'Bac' && (g.length || d.sf) ? `<p class="fort">${t(d.niveau === 'Sans bac' ? 'niveauB' : d.niveau === 'Niveau bac' ? 'niveau' : 'bacOuN')}</p>` : ''}${ser ? `<h3>${t('bacs')}</h3>${ser}` : ''}${reste}${regles(d, 'Conditions').length ? `<h3>${t('autresC')}</h3>${ul(regles(d, 'Conditions'))}` : ''}`;
    }
  ],
  seuils: [
    'fSeuils',
    i => {
      const d = F[i],
        tab = d.se ? `<p>${t('seuilsS')}</p>${tabSeuils(i)}` : '';
      return (
        tab +
        (calculable(d)
          ? `<form class="calc" id="calc"><h3>${t('calcH')}</h3><p class="gris">${t('calcF')}</p><div><label>${t('nat')}<input name="n" inputmode="decimal" autocomplete="off" maxlength="5"></label><label>${t('reg')}<input name="r" inputmode="decimal" autocomplete="off" maxlength="5"></label><output aria-live="polite">–</output></div></form>`
          : '')
      );
    }
  ],
  spe: ['fSpe', i => specialites(i)],
  sel: [
    'fSel',
    i => {
      const d = F[i],
        s = f(d, 'sélection'),
        e2 = f(d, 'épreuves'),
        co = d.co || {};
      return `${dl(
        ligne('methode', selT(i) && selT(i) + (s[0] && !/%|×/.test(s[0][0]) ? marque(s[0]) : '')),
        ligne(
          'calcul',
          s
            .filter(e => /%|×/.test(e[0]))
            .map(e => esc(x(e[0])) + marque(e))
            .join('<br>')
        ),
        ligne('epreuves', e2.map(e => esc(x(e[0])) + marque(e) + prec(e)).join('<br>')),
        ligne(
          'elim',
          f(d, 'note éliminatoire')
            .map(e => esc(x(e[1])) + marque(e))
            .join('<br>')
        )
      )}${ul(regles(d, 'Sélection'))}${
        Object.keys(co).length
          ? `<h3>${t('coef')}</h3>${Object.entries(co)
              .map(([g, v]) =>
                plier(
                  esc(x(g)),
                  `<ul class="coef">${Object.entries(v[0])
                    .sort((a, b) => parseFloat(b[0].replace(',', '.')) - parseFloat(a[0].replace(',', '.')))
                    .map(([c, l]) => `<li><b><bdi dir="ltr">× ${c}</bdi></b><span>${noms(l).map(esc).join(vg())}</span></li>`)
                    .join('')}</ul>`
                )
              )
              .join('')}`
          : ''
      }`;
    }
  ],
  ins: [
    'fIns',
    i => {
      const d = formation(i),
        a = d.f['adresse de candidature'] || [],
        ru = ruban(d),
        clos = ru.some(z => z[2] === 'dIns' || z[2] === 'dClo'),
        q = f(d, 'qui peut déposer'),
        der = ru.length ? ru.reduce((m, z) => ((z[1] || z[0]) > m ? z[1] || z[0] : m), '') : '';
      const sites = a
        .slice(0, 3)
        .map(e => `<div>${adr(e) + marque(e) + prec(e)}</div>`)
        .join('');
      const pc = d.pc || [],
        pa = [0, 1, 2]
          .map(m => {
            const l = pc.filter(p => p[0] === m);
            return l.length
              ? `<h4>${t('m' + m)}</h4><ul class="pts">${l.map(p => `<li>${esc(fin(k() ? p[2] : p[1]))}</li>`).join('')}</ul>`
              : '';
          })
          .join('');
      return `${q.map(e => `<p class="chapo">${esc(x(e[0]))}.${e[1] ? ' ' + esc(x(e[1])) + '.' : ''}${marque(e)}</p>`).join('')}${sites ? `<h3>${t('site')}</h3><div class="sites">${sites}</div>` : ''}${
        siteO(i).length
          ? `<h3>${t('siteO')}</h3><div class="sites">${siteO(i)
              .map(e => adr(e, 1) + prec(e))
              .join('')}</div>`
          : ''
      }<h3>${t('dates')}</h3>${ru.length ? `<p class="gris">${der.slice(0, 4) < PROCH ? t('datesS', PROCH) : t('datesS2')}</p>` : ''}<ol class="ruban">${clos ? '' : `<li><b class="date">${voirL(i)}</b><span>${t(d.un ? 'facD' : 'dClo')}</span></li>`}${ru.map(([a0, b0, n, e, e0]) => `<li><b class="date">${b0 ? periode(a0, b0) : jour(a0)}</b><span>${t(n)}${marque(e)}</span>${prec(e)}${e0 && e0 !== e && e0[1] && !prec(e).includes(prec(e0).slice(7, -8)) ? prec(e0) : ''}</li>`).join('')}</ol>${ul(regles(d, 'Dates'))}${dl(
        ligne(
          'frais',
          f(d, 'frais de dossier')
            .map(e => nb(e[0]) + '\u00a0' + esc(x(e[1])) + marque(e))
            .join('<br>')
        ),
        ligne(
          'choix',
          f(d, 'nombre de choix')
            .map(e => esc(e[0]) + marque(e) + prec(e))
            .join('<br>')
        )
      )}${ul(regles(d, 'Candidature'))}${plier(t('papiers'), pa)}${plier(t('apres'), ul(regles(d, 'Après les résultats')))}`;
    }
  ],
  src: [
    'fSrc',
    i => {
      const d = formation(i),
        v = new Map();
      const aj = (s, p) => {
        if (!D.src[s]) return;
        const g = v.get(s) || v.set(s, new Set()).get(s);
        if (p)
          String(p)
            .split(/, | et /)
            .forEach(z => g.add(z));
      };
      Object.values(d.f)
        .flat()
        .forEach(e => aj(e[3], e[4]));
      (d.pc || []).forEach(p => aj(p[3], p[4]));
      (d.pl || []).forEach(p => aj(p[3], p[4]));
      if (d.ss) d.ss[0].forEach(s => aj(s, d.ss[1]));
      if (CE[i]) CE[i].q.forEach(([s, p]) => aj(s, p.join(', ')));
      if (i === 'ofppt') aj('site-myway-2026', '');
      if (d.pg) aj('guide-2026', d.pg);
      if (d.sg) aj('guide-2026', d.sg);
      const off = s =>
        /^(Note|Avis|Guide du candidat|Annexe|Calendrier|Communiqué|Rapport officiel|Plateforme officielle|Texte en vigueur|Répertoire officiel|Règlement officiel)/i.test(s[3]) &&
        !/priv/i.test(s[3]);
      return `<p class="note">${t('srcS')}</p><ul class="src">${[...v]
        .map(([s, p]) => {
          const z = D.src[s],
            o = !/guide-2026/.test(s) && off(z),
            n = [...p].sort((a, b) => parseInt(a) - parseInt(b)).join(vg());
          return `<li class="${o ? 'o' : ''}"><b lang="fr" dir="auto">${esc(z[0])}</b><span>${[esc(k() ? z[5] || z[4] : z[4]), z[6] && t('num', isole(esc(z[6]))), z[7] && DATE.test(z[7]) && jour(z[7], 1), n && t('page', isole(esc(n)))].filter(Boolean).join(' · ')}</span><small>${t(o ? 'srcA' : 'srcI')}${z[1] && /^https?:/.test(z[1]) ? ` · <a href="${esc(z[1])}" target="_blank" rel="noopener noreferrer">${t('copie')}<span class="vh"> (${t('nouvelle')})</span></a>` : ''}</small></li>`;
        })
        .join('')}</ul>`;
    }
  ]
};
const dureeT = v => {
  const m = /^(\d+) (ans?|mois)$/.exec(v);
  if (!m) return esc(x(v));
  const n = +m[1];
  return k() ? (m[2] === 'mois' ? n + ' شهرا' : n === 1 ? 'سنة واحدة' : n === 2 ? 'سنتان' : n + ' سنوات') : fin(v);
};
/* « 5 ans ou 6 ans » quand la durée change avec le diplôme */
const dureeC = i => {
  const u = [...new Set(f(F[i], 'durée').map(e => e[0]))].sort();
  return u.length > 1 ? t('ou', parseInt(u[0]), dureeT(u[1])) : u.length ? dureeT(u[0]) : '';
};
const selT = i => {
  const d = F[i],
    s = f(d, 'sélection')[0],
    e = f(d, 'épreuves')[0];
  if (s) return esc(x(/%|×/.test(s[0]) ? s[1] || (e ? e[0] : t('dossier')) : s[0]));
  return e ? t('concours') : '';
};

/* l'essentiel, sous le nom de l'école : combien de temps, quel diplôme, avec ou sans épreuves */
const entree = i => {
  const d = F[i],
    s = f(d, 'sélection')[0],
    e = f(d, 'épreuves').some(z => !/^Aucune/.test(z[0]));
  if (!s) return e ? t('enE') : '';
  if (/^Accès ouvert/.test(s[0])) return t('enO');
  if (/^Sur dossier\. Épreuve .*possible/.test(s[1])) return t('enP');
  return e || /écrit|oral|test|concours|récitation|entretien/i.test(s[0] + s[1]) ? t('enE') : t('enD');
};
const essentiel = i => {
  const d = F[i],
    l = [
      ['duree', f(d, 'durée').map(e => dureeT(e[0]) + prec(e)).join('')],
      ['diplome', d.di ? esc(bi(d.di)) : ''],
      ['entree', entree(i)]
    ].filter(z => z[1]);
  return l.length ? `<dl class="cle">${l.map(([c, v]) => `<div><dt>${t(c)}</dt><dd>${v}</dd></div>`).join('')}</dl>` : '';
};

/* ---------- spécialités : certaines ont une fiche à ouvrir ---------- */
function parSpe(i) {
  if (i === 'fst' || i === 'licence-education') {
    const o = new Map();
    if (i === 'fst')
      F.fst.pl.forEach(p => {
        (o.get(p[1]) || o.set(p[1], []).get(p[1])).push([p[0], p[2]]);
      });
    else Object.entries(D.LE).forEach(([n, l]) => o.set(n, l));
    return [...o].map(([n, l]) => [
      x(n),
      `<ul class="villes n">${l.map(v => `<li><span>${esc(x(v[0]))}${v[2] ? ` <small>${esc(x(v[2]))}</small>` : ''}</span><b>${nb(v[1])}</b></li>`).join('')}</ul>`,
      l.length
    ]);
  }
  if (F[i].es)
    return Object.entries(F[i].es)
      .sort((a, b) => nomV(a[0]).localeCompare(nomV(b[0]), k() ? 'ar' : 'fr'))
      .map(([v, l]) => [
        nomV(v),
        `<ul class="villes n">${l.map(z => `<li><span>${esc(x(z[0]))}${k() ? `<br><small lang="fr" dir="ltr">${esc(z[0])}</small>` : ''}</span>${z[1] ? `<b>${nb(z[1])}</b>` : ''}</li>`).join('')}</ul>`,
        l.length
      ]);
  if (CE[i] && CE[i].s.length) return CE[i].s.map((s, n) => [bi(s[0]), '', CE[i].c.filter(c => c[0] === n).length]);
  return null;
}
/* une liste officielle de l'année n'a pas besoin de remarque ; une liste plus ancienne donne son année */
const anSpe = d => (d.ss && D.src[d.ss[0][0]][2]) || '';
const speNote = d => (+anSpe(d) < AN ? t('speAnc', isole(esc(anSpe(d)))) : '');
function specialites(i) {
  const d = F[i],
    p = parSpe(i),
    reste = d.es ? d.v.filter(v => !d.es[v[0]]).map(v => esc(nomV(v[0]))) : [];
  if (i === 'ofppt') return ofppt();
  if (CE[i] && CE[i].s.length) return centres(i);
  if (p)
    return (
      (/^site-/.test(d.ss && d.ss[0][0]) ? '' : `<p class="gris">${t('places', AN)}</p>`) +
      p.map(([n, h]) => plier(esc(n), h)).join('') +
      (reste.length ? `<p class="gris">${t('autV', reste.join(vg()))}</p>` : '')
    );
  if (!d.sp) return '';
  return `<ul class="cases">${d.sp.map(s => `<li>${esc(bi(s))}</li>`).join('')}</ul>${(n => n && `<p class="gris">${n}</p>`)(speNote(d))}`;
}
/* un centre : son nom, sa ville, ses places, et les élèves qu'il reçoit */
const unCentre = (c, z, fac) =>
  `<li><span><b>${esc([c[1] && x(c[1]), nomV(c[2])].filter(Boolean).join(vg()))}</b>${z && !(fac && ZONES[c[4]]) ? `<small>${esc(zoneT(c[4]))}</small>` : ''}${c[5] ? `<small>${esc(x(c[5]))}</small>` : ''}</span>${c[3] ? `<span>${t('place', nb(c[3]))}</span>` : ''}</li>`;
const lesCentres = (l, z, fac) => `<ul class="villes ce">${l.map(c => unCentre(c, z, fac)).join('')}</ul>`,
  nomsV = (l, n) => {
    const u = [...new Set(l.map(c => nomV(c[2])))];
    return u.length > 3 ? compte(n, u.length) : u.join(vg());
  };
function centres(i) {
  const g = CE[i],
    z = zonee(i),
    fac = F[i].un,
    an = (f(F[i], 'places')[0] || [0, 0, AN])[2];
  return (
    (z && !fac ? `<p class="note">${t(g.r)}</p>` : '') +
    (g.c.some(c => c[3]) ? `<p class="gris">${t('places', an)}</p>` : '') +
    g.s
      .map((s, n) => {
        const l = g.c.filter(c => c[0] === n),
          pas = BAC && s[1].length && !s[1].includes(BAC),
          e = s[2],
          m = Array.isArray(e);
        const info =
          dl(
            ligne('bacs', i === 'cpge' ? esc(x(e)) : s[1].length ? puces(s[1]) : ''),
            ligne('epSp', i === 'ispits' ? esc(x(e)) : ''),
            m ? ligne('partP', t('partT', e[0], e[1])) : ''
          ) +
          (m && e[2] ? `<p>${t('epPl')}</p>` : '') +
          (m && e[3] ? `<p>${esc(x(e[3]))}</p>` : '');
        if (PAPIER)
          return `<p><b>${esc(bi(s[0]))}</b>${k() ? ': ' : '\u00a0: '}${esc([...new Set(l.map(c => nomV(c[2])))].join(vg()))}</p>`;
        return plier(
          `${esc(bi(s[0]))} <small class="lv">${esc(nomsV(l, fac ? 'unis' : 'villes'))}</small>${pas ? ` <small class="pas">${t('non')}</small>` : ''}`,
          info + lesCentres(l, z, fac)
        );
      })
      .join('')
  );
}
/* OFPPT : une ville, puis ses filières ; sans ville choisie, chaque filière avec toutes ses villes */
let OFV = -1;
const nomF = n => esc(bi(n)) + (k() ? ` <small class="fr" lang="fr" dir="ltr">${esc(n[0])}</small>` : '');
const ofListe = () => {
  const { f: L, v: V } = D.OF;
  return [0, 1]
    .map(n => {
      const l = L.map((f2, j) => [f2, j]).filter(([f2, j]) => f2[1] === n && (OFV < 0 || V[OFV][4].includes(j)));
      return l.length
        ? `<h3>${t(n ? 'tech' : 'ts')} <small>(${l.length})</small></h3>${
            PAPIER
              ? `<p>${l.map(([f2]) => esc(bi(f2[0]))).join(vg())}</p>`
              : l
                  .map(([f2, j]) =>
                    plier(
                      nomF(f2[0]),
                      dl(
                        ligne('bacs', f2[2].map(b => esc(x(b))).join(vg())),
                        OFV < 0
                          ? ligne(
                              'nVil',
                              V.filter(v => v[4].includes(j))
                                .map(v => esc(bi(v)))
                                .join(vg())
                            )
                          : ''
                      )
                    )
                  )
                  .join('')
          }`
        : '';
    })
    .join('');
};
const ofppt = () => {
  const V = D.OF.v;
  return `${PAPIER ? '' : `<label class="champ"><span>${t('ofVil')}</span><select id="ofv"><option value="-1">${t('ofTou')}</option>${D.ZP.map(([f2, a], r) => (V.some(v => v[2] === r) ? `<optgroup label="${esc(bi([f2, a]))}">${V.map((v, j) => (v[2] === r ? `<option value="${j}"${j === OFV ? ' selected' : ''}>${esc(bi(v))}</option>` : '')).join('')}</optgroup>` : '')).join('')}</select></label>`}<div id="ofl">${ofListe()}</div>`;
};

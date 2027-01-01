/* ---------- outils ---------- */
const $ = i => document.getElementById(i),
  F = D.F,
  S = D.S;
let LG = 0;
const k = () => LG;
const lireL = c => {
    try {
      return localStorage.getItem('rpb.' + c);
    } catch (e) {
      return null;
    }
  },
  garder = (c, v) => {
    try {
      v ? localStorage.setItem('rpb.' + c, v) : localStorage.removeItem('rpb.' + c);
    } catch (e) {}
  };
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
/* en arabe, « 488-3 » s'afficherait « 3-488 » : le nombre à tiret est isolé pour garder l'ordre du document */
const isole = s => String(s).replace(/\d+(?:[-–]\d+)+/g, '\u2066$&\u2069');
const fin = s =>
  k()
    ? isole(s)
    : String(s)
        .replace(/« /g, '«\u00a0')
        .replace(/ ([»:;?!%])/g, '\u00a0$1')
        .replace(/(\d) (?=DH|h\b|m\b|ans\b|\d{3}\b)/g, '$1\u00a0');
const t = (c, ...a) => a.reduce((s, x, i) => s.split('{' + i + '}').join(x), fin(T[c][k()]));
/* « au 31 décembre 2026 » s'affiche « au 31 décembre » ; une date de naissance garde son année */
const ANNEE = new RegExp(
  `((?:\\d{1,2}|1er|de|فاتح|متم) (?:${MOIS.flat().join('|')})) (?:${AN}|${PROCH})(?!\\d)|(?:, en|، في) ${AN}$`,
  'g'
);
const sansAn = s => (/né le|مزداد/.test(s) ? s : s.replace(ANNEE, '$1'));
const bi = e => fin(e[k()]),
  x = v => {
    const e = D.X[v];
    return fin(sansAn(String(e ? e[k()] : v)));
  };
/* une adresse courte reste sur une seule ligne ; une adresse longue se coupe avant un point */
const lat = s =>
  `<bdi dir="ltr" lang="fr"${s.length < 26 ? ' class="un"' : ''}>${s.length < 26 ? esc(s) : esc(s).replace(/\./g, '<wbr>.')}</bdi>`;
const nb = n => String(n).replace(/\B(?=(\d{3})+$)/g, k() ? '' : '\u00a0');
const compte = (c, n) => {
  const [f, a] = T[c];
  return k()
    ? n === 1
      ? a[0]
      : n === 2
        ? a[1]
        : n % 100 > 2 && n % 100 < 11
          ? n + ' ' + a[2]
          : n + ' ' + a[3]
    : n === 1
      ? f[0]
      : n + '\u00a0' + f[1];
};
const plat = s =>
  String(s)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f\u064b-\u065f]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[’']/g, ' ');
/* les dates s'affichent sans l'année ; an = 1 la garde (date d'un avis, date des données) */
const jour = (iso, an) => {
  const [a, m, j] = iso.split('-').map(Number);
  return (k() ? `${j} ${MOIS[m - 1][1]}` : `${j === 1 ? '1er' : j}\u00a0${MOIS[m - 1][0]}`) + (an ? ' ' + a : '');
};
const periode = (a, b) => {
  if (a === b) return jour(a);
  const n = z => (!k() && +z.slice(8) === 1 ? '1er' : +z.slice(8)),
    d = a.slice(0, 7) === b.slice(0, 7) ? n(a) : jour(a);
  return k() ? `من ${d} إلى ${jour(b)}` : `du ${d} au ${jour(b)}`;
};
const DATE = /^\d{4}-\d\d-\d\d$/,
  vg = () => (k() ? '، ' : ', ');

/* ---------- domaines ---------- */
const CLES = [...'gsbmacupfjh'];
const ROUTE = [
  'grandes-ecoles',
  'sante',
  'batiment',
  'armee',
  'arts',
  'prepas-bts',
  'universite',
  'formation-pro',
  'agriculture',
  'sport',
  'bourse'
];
const TOUTES = Object.keys(F),
  DOMS = CLES.map((c, n) => ({
    c,
    n,
    r: ROUTE[n],
    nom: n < 10 ? D.DOM[n] : T.dAide,
    l: n < 10 ? TOUTES.filter(i => F[i].dom === n) : []
  }));
const nom = i => bi(F[i].n),
  sig = i => (F[i].sigle && !/^FM[PD]$/.test(F[i].sigle) ? F[i].sigle : ''),
  tit = i => sig(i) || nom(i);
const FA = { minhaty: { n: T.minhaty, s: T.minhatyS }, 'logement-universitaire': { n: T.logement, s: T.logementS } };
let BAC = '';
/* provinces, régions et centres : quelle ville reçoit quel élève */
const PROVS = D.ZP.flatMap(([, , l], n) => l.map(p => [p, n])),
  CE = D.CE;
const ZONES = D.ZZ.map(z =>
  z.length ? new Set(z.flatMap(n => (n < 0 ? PROVS.flatMap((p, i) => (p[1] === -n - 1 ? [i] : [])) : [n]))) : null
);
const zonee = i => !!CE[i] && CE[i].c.some(c => ZONES[c[4]]);
const zoneT = n =>
  !ZONES[n]
    ? t('toutM')
    : t(
        'elev',
        D.ZP.flatMap(([f, a, l], r) => {
          const de = PROVS.flatMap((p, i) => (p[1] === r ? [i] : [])),
            ok = de.filter(i => ZONES[n].has(i)),
            non = de.filter(i => !ZONES[n].has(i)),
            nr = bi([f, a]),
            L = z => z.map(i => bi(PROVS[i][0])).join(vg());
          return !ok.length
            ? []
            : [!non.length ? nr : non.length < 4 && ok.length > non.length ? t('sauf', nr, L(non)) : `${nr} (${L(ok)})`];
        }).join(k() ? ' ؛ ' : ' ; ')
      );
/* villes sans spécialité : celles qui reçoivent les mêmes provinces sont écrites ensemble */
const provinces = i => {
  const c = CE[i] ? CE[i].c : [];
  return zonee(i) && !CE[i].s.length
    ? `<h3>${t('provV')}</h3><ul class="villes ce">${[...new Set(c.map(z => z[4]))]
        .map(
          z =>
            `<li><span><b>${esc(
              c
                .filter(y => y[4] === z)
                .map(y => nomV(y[2]))
                .join(vg())
            )}</b><small>${esc(zoneT(z))}</small></span></li>`
        )
        .join('')}</ul>`
    : '';
};
/* « non cité » ne se dit jamais quand le bac d'une autre spécialité reste à voir, ni quand l'avis laisse un doute sur cette série */
const accepte = i => (!BAC || !F[i].series ? null : F[i].series.includes(BAC) || (F[i].sv || codes((F[i].sx || []).join(', ')).includes(BAC) ? null : false));

const parSp = (i, bac) => {
  const g = F[i].f['séries'] || [];
  if (F[i].sv) return true;
  if (CE[i] && CE[i].s.some(s => s[1].length)) return !bac || CE[i].s.some(s => !s[1].includes(BAC));
  return g.length > 1 && !(bac && g.every(e => codes(e[0]).includes(BAC)));
};
/* « accepté » ne se dit sans réserve que si toutes les spécialités acceptent ce bac */
const verdict = (i, b) => {
  const a = accepte(i);
  /* la série est choisie, mais l'avis ne permet pas de répondre : on le dit, sauf si la ligne renvoie déjà au site officiel */
  if (a === null)
    return BAC && (F[i].series || (b === 'em' && !F[i].sf)) ? `<${b} class="nsp">${t('nsp')}</${b}>` : '';
  const part = a && parSp(i, 1);
  return `<${b} class="${a ? 'oui' : 'pas'}">${t(part ? 'okSp' : a ? 'ok' : 'non')}</${b}>`;
};

/* ---------- valeurs ----------
   outils/construire.py n'envoie ici que des données sûres. Ce qui manque n'a pas de ligne,
   sauf la date limite, le bac demandé et l'âge : voir() renvoie l'élève au site officiel. */
const voir = c => `<span class="voir">${t(c || 'voirO')}</span>`;
/* la même phrase, avec un lien : le site officiel ; sinon la liste des sites, ville par ville ; sinon le site d'inscription */
const siteO = i => ((formation(i) || {}).f || {})['site officiel'] || [];
const voirL = i => {
  const d = formation(i) || {},
    o = d.un ? 'voirU' : 'voirO',
    e = siteO(i)[0] || (d.web ? 0 : ((d.f || {})['adresse de candidature'] || [])[0]);
  return e
    ? `<a class="voir" href="${url(e[0])}" target="_blank" rel="noopener noreferrer">${t(o)}<span class="vh"> (${t('nouvelle')})</span></a>`
    : d.web
      ? `<a class="voir" href="#/ecole/${i}/carte">${t(o)}</a>`
      : voir(F[i] ? '' : 'voirS');
};
const marque = e => (e[2] < AN ? ` <span class="nc">${t('avisDe', e[2])}</span>` : '');
const f = (d, c) => {
  const l = d.f[c] || [];
  if (l.length < 2) return l;
  const m = l.reduce((a, e) => (e[2] > a ? e[2] : a), '');
  /* un avis plus ancien reste montré s'il parle d'une autre spécialité que l'avis récent */ const n = l.filter(e => e[2] === m);
  return l.filter(e => e[2] === m || (e[1] && n.every(z => z[1] && z[1] !== e[1])));
};
/* l'année de l'avis est déjà dite par marque() : la précision ne la répète pas */
const prec = e => {
  let z = e[1] && !/^En \d{4} : bac /.test(e[1]) ? x(e[1]) : '';
  if (e[2] < AN) z = z.replace(/(^|\. ?)(Avis de|إعلان) \d{4}\.?$/, '');
  /* « 16 h 30 » reste sur une seule ligne */ return z
    ? `<small>${esc(z).replace(/\d+\sh(\s\d\d)?(?!\d)/g, '<span class="hr">$&</span>')}</small>`
    : '';
};
const ligne = (c, h) => (h ? `<div><dt>${t(c)}</dt><dd>${h}</dd></div>` : '');
const dl = (...l) => {
  const h = l.join('');
  return h ? `<dl>${h}</dl>` : '';
};
const regles = (d, r) => (d.f['règle'] || []).filter(e => e[5] === r);
const ul = l => (l.length ? `<ul class="pts">${l.map(e => `<li>${esc(x(e[0]))}${marque(e)}${prec(e)}</li>`).join('')}</ul>` : '');
const plier = (tt, h, ouvert) => (h ? `<details${ouvert ? ' open' : ''}><summary>${tt}</summary><div>${h}</div></details>` : '');
const url = a => `http${D.ht.includes(a.split('/')[0]) ? 's' : ''}://${esc(a)}`;
const adr = (e, court) => {
  return `<a class="site" href="${url(e[0])}" target="_blank" rel="noopener noreferrer">${lat(court ? e[0].split('/')[0] : e[0])}<span class="vh"> (${t('nouvelle')})</span></a>`;
};

/* ---------- séries du bac ---------- */
const codes = v =>
  v
    .split(', ')
    .flatMap(c => (c === 'TOUTES' ? Object.keys(S) : c === 'PRO' ? Object.keys(S).filter(z => z.startsWith('PRO-')) : [c]));
function noms(l0) {
  const l = l0.flatMap(codes);
  const tous = Object.keys(S),
    pro = tous.filter(c => c.startsWith('PRO-'));
  if (l.length >= tous.length) return [t('tousBacs')];
  const o = [];
  let r = [...l];
  if (r.includes('SM-A') && r.includes('SM-B')) {
    o.push(k() ? 'العلوم الرياضية أ وب' : 'Sciences mathématiques A et B');
    r = r.filter(c => !/^SM-/.test(c));
  }
  const tp = pro.every(c => r.includes(c));
  if (tp) r = r.filter(c => !c.startsWith('PRO-'));
  r.forEach(c => o.push((c.startsWith('PRO-') ? (k() ? 'مهنية: ' : 'Pro\u00a0: ') : '') + bi(S[c])));
  if (tp) o.push(k() ? 'كل الشعب المهنية' : 'Tous les bacs professionnels');
  return o;
}
/* les bacs professionnels, souvent nombreux, s'ouvrent au clic */
const puces = l => {
  const h = z => `<ul class="puces">${z.map(n => `<li>${esc(n)}</li>`).join('')}</ul>`,
    c = l.flatMap(codes),
    pro = c.filter(z => z.startsWith('PRO-')),
    gen = c.filter(z => !z.startsWith('PRO-'));
  return pro.length < 4 || !gen.length || pro.length >= Object.keys(S).filter(z => z.startsWith('PRO-')).length
    ? h(noms(l))
    : h(noms(gen)) + plier(`${t('pros')} (${pro.length})`, h(pro.map(z => bi(S[z]))));
};

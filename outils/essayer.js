// Essaie le site comme un élève, puis compare ce qu'il affiche aux fichiers de donnees/.
// Usage : node outils/essayer.js [autre-page.html]   (il faut Playwright et Chromium)
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), zlib = require('zlib');
const R = path.join(__dirname, '..'), PAGE = process.argv[2] ? path.resolve(process.argv[2]) : path.join(R, 'site/index.html'), URL_ = 'file://' + PAGE;
const csv = f => { const s = fs.readFileSync(path.join(R, 'donnees', f), 'utf8').replace(/^\uFEFF/, ''), sep = [';', ',', '\t'].sort((a, b) => s.split('\n')[0].split(b).length - s.split('\n')[0].split(a).length)[0], L = []; let c = '', l = [], q = false;
  for (let i = 0; i < s.length; i++) { const h = s[i]; if (q) { if (h === '"') { if (s[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += h; } else if (h === '"') q = true; else if (h === sep) { l.push(c); c = ''; } else if (h === '\n') { l.push(c.replace(/\r$/, '')); if (l.length > 1) L.push(l); l = []; c = ''; } else c += h; }
  if (c || l.length) { l.push(c); L.push(l); } const t = L.shift(), pr = v => { v = (v || '').replace(/\u00a0/g, ' ').trim(); const m = /^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})(?: 0?0:00(?::00)?)?$/.exec(v); return m ? `${m[3]}-${m[2].padStart(2, 0)}-${m[1].padStart(2, 0)}` : v; }; return L.filter(l => l.some(Boolean)).map(l => Object.fromEntries(t.map((n, i) => [n, pr(l[i])]).filter(([n]) => n))); };
const faits = csv('faits.csv'), formations = csv('formations.csv'), regl = Object.fromEntries(csv('reglages.csv').map(r => [r['Réglage'], r.Valeur])), AN = regl['année des notes'], PROCH = regl['année préparée'];
const existe = i => formations.some(f => f.Identifiant === i), val = (i, c, deb = AN + '-') => faits.filter(f => f.Formation === i && f.Champ === c && f.Valeur.startsWith(deb)).sort((a, b) => a.Valeur < b.Valeur ? 1 : -1)[0], ids = formations.map(f => f.Identifiant);
const jourJ = d => new Date(d + 'T12:00:00Z'), plusJ = (d, n) => new Date(+jourJ(d) + n * 864e5).toISOString().slice(0, 10);
/* prochaine échéance attendue, recalculée ici depuis faits.csv, sans utiliser le site */
const attendue = (i, auj) => { const c = val(i, 'clôture', '20'); if (!c) return null; const f = c.Valeur, o = (faits.filter(g => g.Formation === i && g.Champ === 'ouverture' && /^20/.test(g.Valeur) && g.Valeur <= f && jourJ(f) - jourJ(g.Valeur) < 200 * 864e5)[0] || {}).Valeur; if (f >= auj) return { v: o && o > auj ? o : auj, reel: 1 }; if (f >= AN + '-11-01') return { v: null, clos: 1 }; const d = o || plusJ(f, -21); let a = +d.slice(0, 4); do a++; while (a + d.slice(4) < AN + '-10-01'); return { v: a + d.slice(4), fin: a + (+f.slice(0, 4) - +d.slice(0, 4)) + f.slice(4) }; };
let ko = 0; const dire = (nom, ok, info = '') => { if (!ok) ko++; console.log((ok ? 'OK    ' : 'ÉCHEC ') + nom + (info ? ' : ' + info : '')); };
const M = [['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'], ['يناير', 'فبراير', 'مارس', 'أبريل', 'ماي', 'يونيو', 'يوليوز', 'غشت', 'شتنبر', 'أكتوبر', 'نونبر', 'دجنبر']];
const etat = (p, e, h) => p.evaluate(([e, h]) => { S = Object.assign(VIDE(), { l: 'fr' }, e); garder(); if (location.hash.slice(1) === h) voir(1); else location.hash = h; return new Promise(r => setTimeout(r, 60)); }, [e, h]);
const net = s => s.replace(/[\u202f\u00a0\u2066-\u2069]/g, ' ').replace(/\s+/g, ' ');
const dit = (iso, k, an) => { const [a, m, j] = iso.split('-').map(Number); return `${!k && j === 1 ? '1er' : j} ${M[k][m - 1]}${an ? ' ' + a : ''}`; };

(async () => {
  const b = await chromium.launch();
  const page = async (o = {}, avant) => { const c = await b.newContext(Object.assign({ viewport: { width: 390, height: 844 }, locale: 'fr-FR' }, o)); if (avant) await c.addInitScript(avant); const p = await c.newPage(); p.setDefaultTimeout(5000); p.err = []; p.req = []; p.on('pageerror', e => p.err.push(e.message)); p.on('request', r => p.req.push(r.url())); await p.goto(URL_); return p; };

  const exactitude = async () => {
    const p = await page(), noms = await p.evaluate(() => CH);
    const V = await p.evaluate(() => { const o = {}; for (const l of ['fr', 'ar']) { S.l = l; for (const i in F) { const d = document.createElement('div'); d.innerHTML = fiche(i); o[l + i] = [...d.querySelectorAll('dl > div')].map(e => [e.querySelector('dt').textContent, e.querySelector('dd').textContent]).concat([...d.querySelectorAll('.regles li')].map(e => [CH['règle'][+(l === 'ar')], e.textContent])); } } S.l = 'fr'; return o; });
    let n = 0; const faux = [];
    for (const f of faits) {
      if (!noms[f.Champ] || !f.Valeur && !f['Précision'] || !V['fr' + f.Formation]) continue;
      ['fr', 'ar'].forEach((l, k) => {
        const lignes = V[l + f.Formation].filter(e => e[0] === noms[f.Champ][k]).map(e => net(e[1]));
        let att = f.Valeur;
        if (/^\d{4}-\d\d-\d\d$/.test(att)) att = dit(att, k, 1); else if (/^\d{4,}$/.test(att)) att = k ? att : att.replace(/\B(?=(\d{3})+$)/g, ' '); else if (!/^[\d.,/]+$/.test(att) || f.Champ === 'séries') att = null;
        if (k && /âge|durée/.test(f.Champ) && att === '2') att = 'سنتان';
        const page = f['Page de la source'] ? (k ? 'ص ' : 'p. ') + f['Page de la source'] : '';
        const ok = lignes.some(t => (!att || t.includes(att)) && (!page || t.includes(page)) && (!f.Valeur || t.includes(k ? 'غير مؤكد' : 'non confirmé') === (f.Statut === 'Incertaine')));
        n++; if (!ok) faux.push(`${l} ${f.Formation} ${f.Champ} ${f.Valeur} ${page} → ${lignes[0] || 'absent'}`);
      });
    }
    dire('fiches : chaque valeur est celle du fichier, avec sa page et son statut', !faux.length, `${n} comparaisons` + (faux.length ? ', ' + faux.length + ' écarts\n   ' + faux.slice(0, 8).join('\n   ') : ''));
    const att = Object.fromEntries(faits.filter(f => f.Champ === 'clôture' && formations.some(z => z.Identifiant === f.Formation) && f.Valeur.startsWith(AN + '-') && f.Valeur < AN + '-11-01').map(f => [f.Formation, f]));
    const vus = {}; for (const vue of ['graphe', 'table']) { await etat(p, { vue }, ''); vus[vue] = await p.evaluate(v => Object.fromEntries([...document.querySelectorAll(v === 'graphe' ? '.grille li' : '.donnees tbody tr')].map(e => [e.querySelector('a').getAttribute('href').slice(3), [(v === 'graphe' ? e.querySelector('.clo') : e.querySelectorAll('td')[1]).textContent, e.textContent]])), vue); }
    const mal = Object.entries(vus).flatMap(([v, l]) => [...Object.keys(att).filter(i => !l[i] || net(l[i][0]) !== dit(att[i].Valeur, 0) || (att[i].Statut === 'Incertaine') && !/non confirmé/.test(net(l[i][1]))), ...Object.keys(l).filter(i => !att[i])].map(i => v + ' ' + i));
    dire('chronogramme et tableau : mêmes clôtures que le fichier', !mal.length, Object.keys(att).length + ' formations datées' + (mal.length ? ' ; ' + mal : ''));
    const pos = await p.evaluate(() => { S.vue = 'graphe'; voir(); const f = document.querySelector('.fond').getBoundingClientRect(), E = echelle(parCloture(visibles())), a = Date.UTC(+AN, E.m0 - 1, 1), z = Date.UTC(+AN, E.m1, 1); return [...document.querySelectorAll('.grille li')].filter(e => { const i = e.querySelector('a').getAttribute('href').slice(3), d = e.querySelector('.dep, .fin').getBoundingClientRect(), c = Date.UTC(...date(i, 'clôture').split('-').map((n, k) => k === 1 ? n - 1 : +n)), x = f.left + (c - a) / (z - a) * f.width; return Math.abs((e.querySelector('.dep') ? d.right : d.left) - x) > 6; }).length; });
    dire('chronogramme : chaque barre finit au bon endroit', pos === 0, pos ? pos + ' décalées' : '');
    // Admission recalculée ici depuis les fichiers, sans utiliser le site : une formation affichée à tort peut coûter une année.
    const codes = csv('series.csv').map(s => s.Code).filter(c => c !== 'PRO' && c !== 'TOUTES'), admis = {};
    for (const f of faits) if (f.Champ === 'séries' && f.Valeur) { const l = admis[f.Formation] = admis[f.Formation] || new Set(); for (const s of f.Valeur.split(', ')) codes.filter(c => s === 'TOUTES' || s === c || s === 'PRO' && c.startsWith('PRO-')).forEach(c => l.add(c)); }
    const vu = await p.evaluate(() => { const o = {}; S.l = 'fr'; Q = ''; for (const s of Object.keys(D.S)) { Object.assign(S, { serie: s, dom: '', sit: '', prov: '' }); const v = visibles(); o[s] = TOUTES.map(i => { const d = document.createElement('div'); d.innerHTML = fiche(i); return [i, v.includes(i), d.querySelector('.adm').textContent]; }); } return o; });
    const err = []; let m = 0; for (const s of codes) for (const [i, visible, texte] of vu[s] || [[0]]) { m++; const v = !admis[i] ? 'vérifier' : admis[i].has(s) ? 'admise' : 'non admise'; if (visible !== (v !== 'non admise') || !(v === 'vérifier' ? /à vérifier/ : v === 'admise' ? /: admise$/ : /: non admise$/).test(net(texte))) err.push(s + ' ' + i); }
    dire('admission selon la série : identique aux fichiers, dans la liste et sur la fiche', !err.length && m === codes.length * formations.length, m + ' cas' + (err.length ? ' ; ' + err.length + ' faux : ' + err.slice(0, 5) : ''));
    dire('aucune erreur de programme', !p.err.length, p.err[0]); dire('aucune requête vers l\'extérieur', p.req.every(u => /^(file|data|blob):/.test(u)));
  };

  const ecrans = async (l, w) => {
    const p = await page({ viewport: { width: w, height: 844 } }), T_ = { lat: new Set(), pet: new Set(), con: new Set(), deb: new Set(), sem: new Set(), deug: new Set() }; let n = 0;
    for (const e of [{ serie: 'SP', prov: 'nador', sit: 'ratt', r: ['medecine', 'pharmacie', 'ensa', 'imslec', 'est', 'inau', 'police'] }, { serie: 'PRO-ELEC', prov: 'ailleurs', sit: 'sans', vue: 'table', r: ['ofppt'] }, { serie: '', r: [] }]) {
      await etat(p, Object.assign({ l }, e), 'dossier');
      const r = await p.evaluate(async ([l, tout]) => {
        const out = { lat: [], pet: [], con: [], deb: [], sem: [], deug: [] }, H = ['', 'comparer', 'dossier', 'prive', 'methode', ...TOUTES.filter((i, n) => tout || n % 5 === 0).map(i => 'f-' + i)];
        const lum = c => { const v = c.map(x => { x /= 255; return x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; }); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; }, rgb = s => (s.match(/[\d.]+/g) || []).map(Number);
        for (const h of H) {
          history.replaceState(null, '', '#' + h); voir();
          if (document.documentElement.scrollWidth > innerWidth) out.deb.push(h);
          document.querySelectorAll('details').forEach(e => { e.open = true; });
          (document.getElementById('contenu').textContent.match(/\b(DEUG|DEUP|DEUST)\b|bac ?\+ ?[2-9]|باك ?\+ ?\d|passerelle|الجسور/gi) || []).forEach(m => out.deug.push(h + ' ' + m));
          if (document.querySelectorAll('h1').length !== 1) out.sem.push(h + ' h1'); const t0 = [...document.querySelectorAll('h1,h2,h3')].map(e => +e.tagName[1]); if (t0.some((n, i) => i && n - t0[i - 1] > 1)) out.sem.push(h + ' ordre des titres');
          document.querySelectorAll('input,select').forEach(e => { if (!e.labels.length || !e.labels[0].textContent.trim()) out.sem.push(h + ' champ sans nom'); });
          const ids = [...document.querySelectorAll('[id]')].map(e => e.id); if (new Set(ids).size !== ids.length) out.sem.push(h + ' identifiant double');
          document.querySelectorAll('button,select,summary,.coche,nav a,input[type=search]').forEach(e => { const r = e.getBoundingClientRect(); if (r.width && r.height < 43.5) out.pet.push(h + ' ' + e.textContent.slice(0, 20) + ' ' + Math.round(r.height)); });
          const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let t;
          while ((t = w.nextNode())) { const e = t.parentElement; if (!t.data.trim() || /SCRIPT|STYLE|NOSCRIPT|OPTION/.test(e.tagName) || !e.getClientRects().length || e.closest('.saut,.vh,[hidden]')) continue;
            if (l === 'ar' && !e.closest('[lang=fr]')) (t.data.match(/[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ.'-]+/g) || []).forEach(m => out.lat.push(m));
            const c = getComputedStyle(e); let f = e, g; while (f && (g = rgb(getComputedStyle(f).backgroundColor), g.length === 4 && g[3] < .5)) f = f.parentElement; if (!f) g = [255, 255, 255];
            const a = lum(rgb(c.color)), z = lum(g), q = (Math.max(a, z) + .05) / (Math.min(a, z) + .05), gros = parseFloat(c.fontSize) >= 24 || parseFloat(c.fontSize) >= 18.66 && +c.fontWeight >= 600;
            if (q < (gros ? 3 : 4.5)) out.con.push(h + ' « ' + t.data.trim().slice(0, 24) + ' » ' + q.toFixed(1)); }
        } out.n = H.length; return out; }, [l, e.serie === 'SP']);
      n += r.n; for (const c in T_) r[c].forEach(m => T_[c].add(m));
    }
    const sig = new Set(formations.map(f => f.Sigle).join(' ').split(/[^A-Za-zÀ-ÿ]+/)), dip = 'DUT BTS MPSI PCSI TSI ECS ECT TAFEM ONOUSC AAP PDF USB PNG JPG JPEG'.split(' ');
    return { l, w, n, err: p.err, deb: [...T_.deb], con: [...T_.con], pet: [...T_.pet], sem: [...T_.sem], deug: [...T_.deug], lat: [...T_.lat].map(m => m.replace(/\.$/, '')).filter(m => !sig.has(m) && !dip.includes(m) && !/\.(ma|com)$/.test(m)) };
  };
  // Pièces, places, coefficients, BTS, classes préparatoires, OFPPT, privé : tout ce qui est dans les fichiers doit se lire sur la page, et rien de plus.
  const listes = async () => {
    const p = await page(), lu = await p.evaluate(() => { const o = {}; const tx = h => { const d = document.createElement('div'); d.innerHTML = h; return d; }; for (const l of ['fr', 'ar']) { S = Object.assign(VIDE(), { l }); for (const i in F) { const d = tx(fiche(i)); o[l + i] = { t: d.textContent, p: [...d.querySelectorAll('.pieces li')].map(e => e.textContent), v: [...d.querySelectorAll('.parville tbody tr')].map(e => [e.querySelector('th b').textContent, e.querySelector('td b').textContent]), f: [...d.querySelectorAll('.plis details')].map(e => [e.querySelector('summary').textContent, [...e.querySelectorAll('li')].map(z => z.textContent)]) }; } o[l + 'prive'] = tx(prive()).textContent; const li = (h, q) => [...tx(h).querySelectorAll(q)].map(e => [...e.children].map(z => z.textContent)); for (const i of ['bts', 'cpge', 'ispits']) o[l + i].r = li(fiche(i), '.donnees tbody tr'); o[l + 'ofppt'].r = li(fiche('ofppt'), '.etab'); o[l + 'prive_'] = li(prive(), '.recon tbody tr'); }
      const co = {}; S.l = 'fr'; for (const s of Object.keys(D.S)) { S.serie = s; for (const i of ['est', 'fst', 'ensad', 'licence-education']) co[s + ' ' + i] = [...tx(coefficients(i, References())).querySelectorAll('tbody tr')].map(e => [e.querySelector('th').textContent, e.querySelector('td').textContent]); } return { o, co, X: D.X }; });
    const o = lu.o, tr = (v, k) => net((lu.X[v] || [v, v])[k]), mal = []; let n = 0; const voit = (ok, m) => { n++; if (!ok) mal.push(m); }, esp = v => String(v).replace(/\B(?=(\d{3})+$)/g, ' '), pieces = csv('pieces.csv');
    for (const i in Object.fromEntries(formations.map(f => [f.Identifiant, 1]))) { const l = pieces.filter(z => z.Formation === i); for (const [g, c] of [['fr', 'Pièce'], ['ar', 'Pièce en arabe']]) { const a = l.map(z => net(z[c])).sort(), v = o[g + i].p.map(net).map(z => z.replace(/« /g, '« ')).sort(); voit(a.length === v.length && a.every((z, q) => z === v[q]), `pièces ${g} ${i}`); if (!l.length) voit(/pièces reste à chercher|ne donne pas de liste|لا تتضمن لائحة|يجب البحث عنها/.test(net(o[g + i].t)), 'silence sur les pièces ' + i); } }
    const vil = {}; for (const l of csv('places.csv')) if (!l['Ville ou filière'].startsWith('TOTAL')) { const v = l['Ville ou filière'].split(/ — |, /)[0], g = vil[l.Formation] = vil[l.Formation] || {}; g[v] = (g[v] || 0) + +l['Places en première année']; }
    for (const i in vil) for (const [k, g] of ['fr', 'ar'].entries()) { const v = Object.fromEntries(o[g + i].v.map(z => z.map(net))); voit(Object.keys(v).length === Object.keys(vil[i]).length && Object.entries(vil[i]).every(([c, q]) => v[tr(c, k)] === (k ? String(q) : esp(q))), `places ${g} ${i}`); }
    const le = {}; for (const l of csv('licence-education-places.csv')) if (l['Places']) (le[l['Filière']] = le[l['Filière']] || []).push([l.Ville, l['Places']]);
    for (const [f, l] of Object.entries(le)) { const d = o['frlicence-education'].f.map(z => [net(z[0]), z[1].map(net)]).find(z => z[0].startsWith(f + ' ')); voit(d && d[1].length === l.length && l.every(([v, q]) => d[1].some(z => z.startsWith(v) && z.endsWith(' ' + esp(q)))), 'filière ' + f); }
    const att = {}; for (const c of csv('coefficients.csv')) for (const s of Object.keys(lu.co).map(z => z.split(' ')[0]).filter((z, q, a) => a.indexOf(z) === q)) if (c['Série du bac'] === s || c['Série du bac'] === 'TOUTES' || c['Série du bac'] === 'PRO' && s.startsWith('PRO-')) (att[s + ' ' + c.Formation] = att[s + ' ' + c.Formation] || {})[c['Groupe de filières']] = c.Coefficient;
    for (const [c, l] of Object.entries(lu.co)) for (const [g, v] of l) voit(net(v) === ((att[c] || {})[net(g)] || 'série non citée'), `coefficient ${c} ${g} : ${v}`);
    for (const [k, g] of ['fr', 'ar'].entries()) {
      const li = (i, tete) => (o[g + i].r || []).map(z => z.map(net)).filter(z => z[0].startsWith(tete)), un = (i, tete, mots, m) => voit(li(i, tete).some(z => mots.every(w => z.join(' ').includes(w))), g + ' ' + m), n0 = (i, f) => voit((o[g + i].r || []).length === f, `${g} ${i} : ${(o[g + i].r || []).length} lignes au lieu de ${f}`), pg = k ? 'ص ' : 'p. ', bt = csv('bts-oriental.csv'), cp = csv('cpge-oriental.csv'), is = csv('ispits-oriental.csv').filter(z => z.Ville !== 'Non proposée'), of = csv('ofppt-oriental.csv'), et = {};
      for (const b of bt) un('bts', k ? b['Nom arabe'] : b['Spécialité'], [tr(b.Ville, k) + (k ? '، ' : ', ') + tr(b["Lycée pour un élève de l'Oriental"], k), pg + b['Page de la source']], 'BTS ' + b['Spécialité']); n0('bts', bt.length);
      for (const c of cp) un('cpge', c['Filière'], [tr(c.Ville, k) + (k ? '، ' : ', ') + tr(c["Lycée pour un élève de l'Oriental"], k), c.Places, tr(c['Séries et part des places'], k), pg + c['Page des places']], 'prépa ' + c['Filière']); n0('cpge', cp.length);
      for (const z of is) un('ispits', k ? z['Nom arabe'] : z['Spécialité'], [tr(z.Ville, k)], 'ISPITS ' + z['Spécialité']); n0('ispits', is.length);
      for (const f of of) { const e = et[f.Province + f['Établissement']] = et[f.Province + f['Établissement']] || { n: tr(f['Établissement'], k), t: new Set(), s: new Set() }; (f.Niveau === 'Technicien spécialisé' ? e.s : e.t).add(tr(f['Filière'], k)); }
      n0('ofppt', Object.keys(et).length); for (const e of Object.values(et)) { const l = li('ofppt', e.n).find(z => z[0] === e.n) || [], dec = re => ((l.find(z => re.test(z)) || '').replace(re, '')), cmp = (v, a) => voit([...a].every(f => v.includes(f)) && v.length === [...a].join(k ? '، ' : ', ').length, g + ' OFPPT ' + e.n); cmp(dec(k ? /^تقني متخصص \(البكالوريا\): / : /^Technicien spécialisé \(bac\) : /), e.s); cmp(dec(k ? /^تقني \(مستوى السنة الختامية\): / : /^Technicien \(niveau terminale\) : /), e.t); }
      const pr = csv('prive-reconnu.csv'), v = o[g + 'prive_'].map(z => z.map(net)); voit(v.length === pr.length, 'écoles reconnues'); pr.forEach((l, q) => voit(v[q] && v[q][0].startsWith(net(l['Établissement'])) && v[q][2].endsWith(l['Fin de la reconnaissance'].replace('/', '-')) && (k ? /مشمول/ : /couverte/).test(v[q][3]) === (+l['Fin de la reconnaissance'].slice(0, 4) >= +PROCH), g + ' reconnu ' + l['Établissement']));
    }
    for (const [f, c] of [['prive-reconnu.csv', 'Établissement'], ['prive-universites-autorisees.csv', 'Établissement'], ['prive-ecoles-autorisees.csv', 'École']]) for (const l of csv(f)) voit(net(o.frprive).includes(net(l[c])), f + ' ' + l[c]);
    dire('pièces, places, coefficients, BTS, prépas, OFPPT, privé : identiques aux fichiers', !mal.length, n + ' comparaisons' + (mal.length ? ' ; ' + mal.length + ' écarts : ' + mal.slice(0, 6).join(' | ') : ''));
    const lg = []; for (const w of [320, 1280]) { await p.setViewportSize({ width: w, height: 844 }); for (const [l, i] of [['fr', 'licence-education'], ['ar', 'fst'], ['fr', 'medecine']]) { await etat(p, { l }, 'f-' + i); lg.push(...await p.evaluate(i => { const b = [...document.querySelectorAll('.parville tbody tr')].map(e => [e.querySelector('i').getBoundingClientRect().width, +e.querySelector('td b').textContent.replace(/\D/g, '')]), k = b[0][0] / b[0][1]; return b.filter(([w, n]) => Math.abs(w - n * k) > 2.5 || w < 1).map(z => i + ' ' + z); }, i)); } }
    dire('places : la longueur des barres suit les nombres', !lg.length, lg.slice(0, 4).join(' | '));
    await etat(p, { l: 'fr' }, ''); const b7 = csv('calendrier-bac.csv').filter(z => z['Année'] === PROCH), tb = net(await p.textContent('.bac7'));
    dire('dates du bac : signalées non confirmées tant que le document officiel manque', b7.length === 4 && /non confirmé/.test(tb) === b7.some(z => z.Statut === 'Incertaine'), tb.slice(0, 60));
    const jr = regl['dernière recherche'], d = await page(); await d.clock.setFixedTime(new Date(jr + 'T10:00:00')); await d.reload(); const m = await d.evaluate(() => { const b = document.createElement('div'); b.innerHTML = maintenant(TOUTES); return { v: Object.fromEntries(TOUTES.map(i => { const z = prochain(i); return [i, z ? z.v : 'rien']; })), l: [...b.querySelectorAll('a')].map(a => a.getAttribute('href').slice(3)).sort(), p: publies(TOUTES) }; }), at = Object.fromEntries(ids.map(i => [i, attendue(i, jr)])), ec = ids.filter(i => m.v[i] !== (at[i] ? at[i].v : 'rien')), mt = ids.filter(i => at[i] && !at[i].reel && !at[i].clos && at[i].v <= plusJ(jr, 7) && at[i].fin >= plusJ(jr, -21)).sort();
    dire('prochaine échéance et liste « à vérifier maintenant » : recalculées depuis le fichier', !ec.length && m.l.join() === mt.join(), (ec.length ? 'écarts : ' + ec : '') + ' à vérifier : ' + (mt.join(', ') || 'aucune')); const re = ids.filter(i => at[i] && (at[i].reel || at[i].clos)); dire('dates déjà publiées pour ' + PROCH + ' : toutes à l\'accueil', re.every(i => m.p.includes('#f-' + i + '"')) && !!re.length === !!m.p, re.length + ' formation(s)');
    await etat(p, {}, 'prive'); await p.fill('[data-qp]', 'oujda'); const q = await p.evaluate(() => [...document.querySelectorAll('#prives tbody tr')].length); await p.fill('[data-qp]', 'zzz'); dire('privé : recherche par ville, et message si rien', q > 0 && q < 10 && /ne prouve pas/.test(await p.textContent('#prives')), q + ' reconnus à Oujda');
    await etat(p, {}, ''); await p.fill('[data-q]', 'infographie'); dire('recherche dans les spécialités : infographie mène à l\'OFPPT', (await p.$$('#resultat a[href="#f-ofppt"]')).length > 0);
  };
  const tousEcrans = async () => {
    const R_ = await Promise.all(['fr', 'ar'].flatMap(l => [320, 390, 1280].map(w => ecrans(l, w)))), u = c => [...new Set(R_.flatMap(r => r[c].map(m => c === 'deb' ? r.w + ' ' + r.l + ' ' + m : m)))], d = (t, c) => { const l = u(c); dire(t, !l.length, l.slice(0, 7).join(' | ')); };
    d('aucun débordement à 320, 390 et 1280 px', 'deb'); d('texte lisible (contraste 4,5 ; 3 en grand)', 'con'); d('commandes d\'au moins 44 px', 'pet'); d('titres, champs et repères nommés pour le lecteur d\'écran', 'sem'); d('version arabe sans mots français', 'lat'); d('écrans sans erreur', 'err'); d('règle : aucune entrée par DEUG ou autre diplôme après le bac', 'deug');
    console.log('      ' + R_.reduce((a, r) => a + r.n, 0) + ' écrans mesurés');
  };

  const clavier = async () => {
    const p = await page(); let n = 0; const vers = async s => { for (let i = 0; i < 160; i++) { await p.keyboard.press('Tab'); n++; if (await p.evaluate(s => document.activeElement.matches(s), s)) { if (!await p.evaluate(() => { const c = getComputedStyle(document.activeElement); return c.outlineStyle !== 'none' && parseFloat(c.outlineWidth) >= 3 || c.outlineStyle === 'auto'; })) throw Error('focus invisible sur ' + s); return; } } throw Error('inaccessible : ' + s); };
    try {
      await vers('[data-a=langue]'); await p.keyboard.press('Enter'); await vers('[data-f=serie]'); for (let i = 0; i < 4; i++) await p.keyboard.press('ArrowDown'); await vers('[data-r=ensa]'); await p.keyboard.press('Space'); await vers('#resultat a[href="#f-ensam"]'); await p.keyboard.press('Enter'); await p.waitForTimeout(80);
      await vers('[data-a=dossier]'); await p.keyboard.press('Enter'); await p.keyboard.press('Shift+Tab'); await p.evaluate(() => $('contenu').focus()); await p.keyboard.press('Shift+Tab'); for (let i = 0; i < 8 && !await p.evaluate(() => document.activeElement.matches('nav a[href="#dossier"]')); i++) await p.keyboard.press('Shift+Tab'); await p.keyboard.press('Enter'); await p.waitForTimeout(80);
      dire('parcours au clavier, focus visible, en arabe', await p.evaluate(() => location.hash === '#dossier' && S.l === 'ar' && S.serie === 'SVT' && S.r.join() === 'ensa,ensam'), n + ' tabulations' + await p.evaluate(() => ' ' + S.serie + ' ' + S.r));
    } catch (e) { dire('parcours au clavier', false, e.message); }
    await p.reload(); dire('rechargement : le dossier reste', await p.evaluate(() => location.hash === '#dossier' && S.r.length === 2 && document.querySelectorAll('.plan tbody tr').length === plan().length + 2));
    await p.goBack(); await p.waitForTimeout(60); dire('bouton retour du téléphone', await p.evaluate(() => location.hash) === '#f-ensam');
    const i = await p.evaluate(() => { S.r = TOUTES.slice(); return { s: ics(), n: rappels().length, d: plan().filter(z => z.v).flatMap(z => z.ids).sort(), a: auj() }; }), L = i.s.split('\r\n'), da = ids.filter(z => (attendue(z, i.a) || {}).v).sort();
    dire('agenda : format valable, un rappel par candidature datée', i.n >= 1 && (i.s.match(/BEGIN:VEVENT/g) || []).length === i.n && i.d.join() === da.join() && L.every(l => Buffer.byteLength(l) <= 75) && !/undefined|NaN|<|null/.test(i.s), i.n + ' rappels, ' + da.length + ' formations');
    await p.click('[data-a=effacer]'); await p.waitForTimeout(60); dire('effacer : plus rien dans l\'appareil', await p.evaluate(() => localStorage.length === 0 && !S.serie && !S.r.length && !location.hash.slice(1)));
  };

  const pannes = async () => {
    const p = await page({}, () => Object.defineProperty(window, 'localStorage', { get() { throw new Error('refusé'); } }));
    await p.selectOption('[data-f=serie]', 'LET'); await p.check('#resultat [data-r] >> nth=0'); await p.click('nav a[href="#dossier"]'); await p.waitForTimeout(60);
    dire('mémoire refusée : le site marche', !!await p.$('.plan') && !p.err.length, p.err[0]);
    await p.evaluate(() => { location.hash = 'nimporte-quoi'; }); await p.waitForTimeout(60); dire('adresse fausse : retour au calendrier', !!await p.$('.filtres'));
    await p.fill('[data-q]', 'zzzz'); dire('recherche vide : message et sortie', !!await p.$('[data-a=raz]')); await p.click('[data-a=raz]'); await p.fill('[data-q]', 'INFIRMieres'); dire('recherche sans accent ni casse', (await p.$$('#resultat a[href="#f-ispits"]')).length > 0 && (await p.$$('#resultat a[href="#f-encg"]')).length === 0);
    const g = await page(), alerte = async (l, re) => { await etat(g, { r: l }, 'dossier'); const e = await g.$('.alertes'); return !!e && re.test(net(await e.textContent())); };
    // deux épreuves le même jour, venues de deux documents différents : le dossier doit le dire
    const ec = ids.map(i => [i, val(i, 'écrit')]).filter(z => z[1]), paires = ec.flatMap(([i, f], n) => ec.slice(n + 1).filter(([, h]) => h.Valeur === f.Valeur && h.Source !== f.Source).map(([j]) => [i, j, f.Valeur])), mal = []; for (const [i, j, d] of paires.slice(0, 12)) if (!await alerte([i, j], RegExp('épreuves le même jour, le ' + dit(d, 0, 1)))) mal.push(i + ' ' + j);
    dire('dossier : épreuves le même jour signalées', !mal.length, paires.length + ' paires' + (mal.length ? ' ; oubliées : ' + mal : ''));
    const manq = []; let nb = 0; for (const i of ids) { const v = []; if (faits.some(f => f.Formation === i && f.Champ === 'règle' && /vaut refus/.test(f.Valeur))) v.push(/refus définitif/); if (val(i, 'confirmation fin')) v.push(RegExp('confirmer sa présence.*' + dit(val(i, 'confirmation fin').Valeur, 0, 1))); if (val(i, 'dossier papier limite')) v.push(RegExp('dossier papier.*' + dit(val(i, 'dossier papier limite').Valeur, 0, 1))); for (const z of v) { nb++; if (!await alerte([i], z)) manq.push(i); } } dire('dossier : silence, confirmation, dossier papier signalés', !manq.length, nb + ' cas' + (manq.length ? ' ; oubliés : ' + manq : ''));
    const med = ['medecine', 'pharmacie', 'dentaire'], un = new Set(med.map(i => { const c = val(i, 'clôture', '20'); return c && c.Source + c.Valeur; })).size === 1; await etat(g, { r: med }, 'dossier'); dire('un seul concours pour plusieurs formations : une seule ligne', !un || (await g.$$('.plan tbody tr')).length === 3 && !await g.$('.alertes li:has-text("même jour")'));
    const nc = ids.find(i => { const c = val(i, 'clôture', '20'); return c && c.Statut === 'Incertaine' && c.Valeur < AN + '-11-01'; }); if (nc) { await etat(g, { r: [nc] }, 'dossier'); dire('dossier : date non confirmée signalée', /non confirmé/.test(await g.textContent('.plan')) && /ne sont pas confirmées/.test(await g.textContent('.action')), nc); }
    for (const l of ['fr', 'ar']) { const i = await page({ viewport: { width: 720, height: 1000 } }); await etat(i, { l, serie: 'SVT', prov: 'nador', r: ['ensa', 'medecine', 'est', 'ispits', 'ofppt'] }, 'dossier'); await i.emulateMedia({ media: 'print' }); dire('impression du dossier (' + l + ') : rien ne sort de la page', await i.evaluate(() => { const e = document.documentElement; return e.scrollWidth <= innerWidth && [...document.querySelectorAll('main *')].every(z => { const r = z.getBoundingClientRect(); return !r.width || r.left > -2 && r.right < innerWidth + 2; }) && getComputedStyle($('tete')).display === 'none' && !!document.querySelector('.impr').offsetHeight; })); }
    const po = zlib.gzipSync(fs.readFileSync(PAGE)).length / 1024; dire('poids transmis sous 250 Ko', po < 250, Math.round(po) + ' Ko');
  };
  await Promise.all([exactitude(), listes(), tousEcrans(), clavier(), pannes()].map(x => x.catch(e => dire('essai interrompu', false, e.message.slice(0, 300)))));
  await b.close(); console.log(ko ? `\n${ko} échec(s)` : '\nTout passe.'); process.exit(ko ? 1 : 0);
})();

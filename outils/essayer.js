// Essaie le site comme un élève, puis compare ce qu'il affiche aux fichiers de donnees/.
// Usage : node outils/essayer.js [autre-page.html]   (il faut Playwright et Chromium)
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), zlib = require('zlib');
const R = path.join(__dirname, '..'), PAGE = process.argv[2] ? path.resolve(process.argv[2]) : path.join(R, 'site/index.html'), URL_ = 'file://' + PAGE;
const csv = f => { const s = fs.readFileSync(path.join(R, 'donnees', f), 'utf8').replace(/^\uFEFF/, ''), L = []; let c = '', l = [], q = false;
  for (let i = 0; i < s.length; i++) { const h = s[i]; if (q) { if (h === '"') { if (s[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += h; } else if (h === '"') q = true; else if (h === ';') { l.push(c); c = ''; } else if (h === '\n') { l.push(c.replace(/\r$/, '')); if (l.length > 1) L.push(l); l = []; c = ''; } else c += h; }
  if (c || l.length) { l.push(c); L.push(l); } const t = L.shift(); return L.map(l => Object.fromEntries(t.map((n, i) => [n, l[i] || '']))); };
const faits = csv('faits.csv'), formations = csv('formations.csv');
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
        const ok = lignes.some(t => (!att || t.includes(att)) && (!page || t.includes(page)) && (f.Statut !== 'Incertaine' || t.includes(k ? 'غير مؤكد' : 'non confirmé')));
        n++; if (!ok) faux.push(`${l} ${f.Formation} ${f.Champ} ${f.Valeur} ${page} → ${lignes[0] || 'absent'}`);
      });
    }
    dire('fiches : chaque valeur est celle du fichier, avec sa page et son statut', !faux.length, `${n} comparaisons` + (faux.length ? ', ' + faux.length + ' écarts\n   ' + faux.slice(0, 8).join('\n   ') : ''));
    const att = Object.fromEntries(faits.filter(f => f.Champ === 'clôture' && formations.some(z => z.Identifiant === f.Formation) && f.Valeur.startsWith('2026-')).map(f => [f.Formation, f]));
    const vus = {}; for (const vue of ['graphe', 'table']) { await etat(p, { vue }, ''); vus[vue] = await p.evaluate(v => Object.fromEntries([...document.querySelectorAll(v === 'graphe' ? '.grille li' : '.donnees tbody tr')].map(e => [e.querySelector('a').getAttribute('href').slice(3), [(v === 'graphe' ? e.querySelector('.clo') : e.querySelectorAll('td')[1]).textContent, e.textContent]])), vue); }
    const mal = Object.entries(vus).flatMap(([v, l]) => [...Object.keys(att).filter(i => !l[i] || net(l[i][0]) !== dit(att[i].Valeur, 0) || (att[i].Statut === 'Incertaine') && !/non confirmé/.test(net(l[i][1]))), ...Object.keys(l).filter(i => !att[i])].map(i => v + ' ' + i));
    dire('chronogramme et tableau : mêmes clôtures que le fichier', !mal.length, Object.keys(att).length + ' formations datées' + (mal.length ? ' ; ' + mal : ''));
    const pos = await p.evaluate(() => { S.vue = 'graphe'; voir(); const f = document.querySelector('.fond').getBoundingClientRect(), E = echelle(parCloture(visibles())), a = Date.UTC(2026, E.m0 - 1, 1), z = Date.UTC(2026, E.m1, 1); return [...document.querySelectorAll('.grille li')].filter(e => { const i = e.querySelector('a').getAttribute('href').slice(3), d = e.querySelector('.dep, .fin').getBoundingClientRect(), c = Date.UTC(...date(i, 'clôture').split('-').map((n, k) => k === 1 ? n - 1 : +n)), x = f.left + (c - a) / (z - a) * f.width; return Math.abs((e.querySelector('.dep') ? d.right : d.left) - x) > 6; }).length; });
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
    const p = await page({ viewport: { width: w, height: 844 } }), T_ = { lat: new Set(), pet: new Set(), con: new Set(), deb: new Set(), sem: new Set() }; let n = 0;
    for (const e of [{ serie: 'SP', prov: 'nador', sit: 'ratt', r: ['medecine', 'pharmacie', 'ensa', 'imslec', 'est', 'inau', 'police'] }, { serie: 'PRO-ELEC', prov: 'ailleurs', sit: 'sans', vue: 'table', r: ['ofppt'] }, { serie: '', r: [] }]) {
      await etat(p, Object.assign({ l }, e), 'dossier');
      const r = await p.evaluate(async ([l, tout]) => {
        const out = { lat: [], pet: [], con: [], deb: [], sem: [] }, H = ['', 'comparer', 'dossier', 'methode', ...TOUTES.filter((i, n) => tout || n % 5 === 0).map(i => 'f-' + i)];
        const lum = c => { const v = c.map(x => { x /= 255; return x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; }); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; }, rgb = s => (s.match(/[\d.]+/g) || []).map(Number);
        for (const h of H) {
          history.replaceState(null, '', '#' + h); voir();
          if (document.documentElement.scrollWidth > innerWidth) out.deb.push(h);
          if (document.querySelectorAll('h1').length !== 1) out.sem.push(h + ' h1'); const t0 = [...document.querySelectorAll('h1,h2,h3')].map(e => +e.tagName[1]); if (t0.some((n, i) => i && n - t0[i - 1] > 1)) out.sem.push(h + ' ordre des titres');
          document.querySelectorAll('input,select').forEach(e => { if (!e.labels.length || !e.labels[0].textContent.trim()) out.sem.push(h + ' champ sans nom'); });
          const ids = [...document.querySelectorAll('[id]')].map(e => e.id); if (new Set(ids).size !== ids.length) out.sem.push(h + ' identifiant double');
          document.querySelectorAll('button,select,.coche,nav a,input[type=search]').forEach(e => { const r = e.getBoundingClientRect(); if (r.width && r.height < 43.5) out.pet.push(h + ' ' + e.textContent.slice(0, 20) + ' ' + Math.round(r.height)); });
          const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let t;
          while ((t = w.nextNode())) { const e = t.parentElement; if (!t.data.trim() || /SCRIPT|STYLE|NOSCRIPT|OPTION/.test(e.tagName) || !e.getClientRects().length || e.closest('.saut,.vh,[hidden]')) continue;
            if (l === 'ar' && !e.closest('[lang=fr]')) (t.data.match(/[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ.'-]+/g) || []).forEach(m => out.lat.push(m));
            const c = getComputedStyle(e); let f = e, g; while (f && (g = rgb(getComputedStyle(f).backgroundColor), g.length === 4 && g[3] < .5)) f = f.parentElement; if (!f) g = [255, 255, 255];
            const a = lum(rgb(c.color)), z = lum(g), q = (Math.max(a, z) + .05) / (Math.min(a, z) + .05), gros = parseFloat(c.fontSize) >= 24 || parseFloat(c.fontSize) >= 18.66 && +c.fontWeight >= 600;
            if (q < (gros ? 3 : 4.5)) out.con.push(h + ' « ' + t.data.trim().slice(0, 24) + ' » ' + q.toFixed(1)); }
        } out.n = H.length; return out; }, [l, e.serie === 'SP']);
      n += r.n; for (const c in T_) r[c].forEach(m => T_[c].add(m));
    }
    const sig = new Set(formations.map(f => f.Sigle).join(' ').split(/[^A-Za-zÀ-ÿ]+/)), dip = 'DEUG DUT DEUP DEUST DTS BTS MPSI PCSI TSI ECS ECT TAFEM ONOUSC'.split(' ');
    return { l, w, n, err: p.err, deb: [...T_.deb], con: [...T_.con], pet: [...T_.pet], sem: [...T_.sem], lat: [...T_.lat].map(m => m.replace(/\.$/, '')).filter(m => !sig.has(m) && !dip.includes(m) && !/\.(ma|com)$/.test(m)) };
  };
  const tousEcrans = async () => {
    const R_ = await Promise.all(['fr', 'ar'].flatMap(l => [320, 390, 1280].map(w => ecrans(l, w)))), u = c => [...new Set(R_.flatMap(r => r[c].map(m => c === 'deb' ? r.w + ' ' + r.l + ' ' + m : m)))], d = (t, c) => { const l = u(c); dire(t, !l.length, l.slice(0, 7).join(' | ')); };
    d('aucun débordement à 320, 390 et 1280 px', 'deb'); d('texte lisible (contraste 4,5 ; 3 en grand)', 'con'); d('commandes d\'au moins 44 px', 'pet'); d('titres, champs et repères nommés pour le lecteur d\'écran', 'sem'); d('version arabe sans mots français', 'lat'); d('écrans sans erreur', 'err');
    console.log('      ' + R_.reduce((a, r) => a + r.n, 0) + ' écrans mesurés');
  };

  const clavier = async () => {
    const p = await page(); let n = 0; const vers = async s => { for (let i = 0; i < 160; i++) { await p.keyboard.press('Tab'); n++; if (await p.evaluate(s => document.activeElement.matches(s), s)) { if (!await p.evaluate(() => { const c = getComputedStyle(document.activeElement); return c.outlineStyle !== 'none' && parseFloat(c.outlineWidth) >= 3 || c.outlineStyle === 'auto'; })) throw Error('focus invisible sur ' + s); return; } } throw Error('inaccessible : ' + s); };
    try {
      await vers('[data-a=langue]'); await p.keyboard.press('Enter'); await vers('[data-f=serie]'); for (let i = 0; i < 4; i++) await p.keyboard.press('ArrowDown'); await vers('[data-r=ensa]'); await p.keyboard.press('Space'); await vers('.grille a[href="#f-ensam"]'); await p.keyboard.press('Enter'); await p.waitForTimeout(80);
      await vers('[data-a=dossier]'); await p.keyboard.press('Enter'); await p.keyboard.press('Shift+Tab'); await p.evaluate(() => $('contenu').focus()); await p.keyboard.press('Shift+Tab'); for (let i = 0; i < 8 && !await p.evaluate(() => document.activeElement.matches('nav a[href="#dossier"]')); i++) await p.keyboard.press('Shift+Tab'); await p.keyboard.press('Enter'); await p.waitForTimeout(80);
      dire('parcours au clavier, focus visible, en arabe', await p.evaluate(() => location.hash === '#dossier' && S.l === 'ar' && S.serie === 'SVT' && S.r.join() === 'ensa,ensam'), n + ' tabulations' + await p.evaluate(() => ' ' + S.serie + ' ' + S.r));
    } catch (e) { dire('parcours au clavier', false, e.message); }
    await p.reload(); dire('rechargement : le dossier reste', await p.evaluate(() => location.hash === '#dossier' && S.r.length === 2 && document.querySelectorAll('.plan tbody tr').length === 4));
    await p.goBack(); await p.waitForTimeout(60); dire('bouton retour du téléphone', await p.evaluate(() => location.hash) === '#f-ensam');
    const i = await p.evaluate(() => { S.r = TOUTES.slice(); return { s: ics(), n: plan().filter(z => z.v).length }; }), L = i.s.split('\r\n');
    dire('agenda : format valable, un rappel par candidature datée', i.n > 30 && (i.s.match(/BEGIN:VEVENT/g) || []).length === i.n && L.every(l => Buffer.byteLength(l) <= 75) && !/undefined|NaN|<|null/.test(i.s), i.n + ' rappels');
    await p.click('[data-a=effacer]'); await p.waitForTimeout(60); dire('effacer : plus rien dans l\'appareil', await p.evaluate(() => localStorage.length === 0 && !S.serie && !S.r.length && !location.hash.slice(1)));
  };

  const pannes = async () => {
    const p = await page({}, () => Object.defineProperty(window, 'localStorage', { get() { throw new Error('refusé'); } }));
    await p.selectOption('[data-f=serie]', 'LET'); await p.check('[data-r=isic]'); await p.click('nav a[href="#dossier"]'); await p.waitForTimeout(60);
    dire('mémoire refusée : le site marche', !!await p.$('.plan') && !p.err.length, p.err[0]);
    await p.evaluate(() => { location.hash = 'nimporte-quoi'; }); await p.waitForTimeout(60); dire('adresse fausse : retour au calendrier', !!await p.$('.filtres'));
    await p.fill('[data-q]', 'zzzz'); dire('recherche vide : message et sortie', !!await p.$('[data-a=raz]')); await p.click('[data-a=raz]'); await p.fill('[data-q]', 'infirm'); dire('recherche sans accent ni casse', (await p.$$('.grille li')).length === 1);
    const g = await page(); await etat(g, { serie: 'SP', r: ['imslec', 'ensa', 'medecine', 'pharmacie', 'dentaire', 'est', 'inau', 'police'] }, 'dossier'); const al = net(await g.textContent('.alertes')), pl = await g.$$('.plan tbody tr');
    dire('dossier : épreuves le même jour signalées', /22 juillet : épreuves le même jour/.test(al) && (await g.evaluate(() => JSON.stringify(memeJour(['ispits', 'ena', 'medecine', 'pharmacie'])))) === '[["2026-07-26",["ispits","ena"]]]'); dire('dossier : silence, confirmation, dossier papier signalés', /EST : ne pas répondre/.test(al) && /INAU : confirmer/.test(al) && /papier/.test(al)); dire('médecine, pharmacie, dentaire : une seule ligne, un seul concours', pl.length === 8 && !/18 juillet/.test(al), pl.length + ' lignes');
    await etat(g, { r: ['ofppt'] }, 'dossier'); dire('dossier : date non confirmée signalée', /non confirmé/.test(await g.textContent('.plan')) && /ne sont pas confirmées/.test(await g.textContent('.action')));
    for (const l of ['fr', 'ar']) { const i = await page({ viewport: { width: 720, height: 1000 } }); await etat(i, { l, serie: 'SVT', prov: 'nador', r: ['ensa', 'medecine', 'est', 'ispits', 'ofppt'] }, 'dossier'); await i.emulateMedia({ media: 'print' }); dire('impression du dossier (' + l + ') : rien ne sort de la page', await i.evaluate(() => { const e = document.documentElement; return e.scrollWidth <= innerWidth && [...document.querySelectorAll('main *')].every(z => { const r = z.getBoundingClientRect(); return !r.width || r.left > -2 && r.right < innerWidth + 2; }) && getComputedStyle($('tete')).display === 'none' && !!document.querySelector('.impr').offsetHeight; })); }
    const po = zlib.gzipSync(fs.readFileSync(PAGE)).length / 1024; dire('poids transmis sous 250 Ko', po < 250, Math.round(po) + ' Ko');
  };
  await Promise.all([exactitude(), tousEcrans(), clavier(), pannes()].map(x => x.catch(e => dire('essai interrompu', false, e.message.slice(0, 300)))));
  await b.close(); console.log(ko ? `\n${ko} échec(s)` : '\nTout passe.'); process.exit(ko ? 1 : 0);
})();

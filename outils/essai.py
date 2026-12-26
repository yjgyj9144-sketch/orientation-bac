#!/usr/bin/env python3
"""Fait livraison/site-essai.html : le même site avec quelques formations seulement, et une barre pour donner son avis.
Sert à approuver ou à proposer des modifications. Rien n'est envoyé : les avis restent sur l'appareil, puis se copient.
Usage : python3 outils/essai.py                     les 12 formations choisies ci-dessous
        python3 outils/essai.py ensa inba police    d'autres formations (colonne Identifiant de formations.csv)"""
import re, sys
from collections import Counter
import construire as C
from commun import FichierAbime, dire_et_sortir, lire

# des cas très différents : concours, dossier, accès ouvert, date non confirmée, aucune date
CHOIX = 'medecine ispits ifps ensa encg est ena licence-education cpge bts ofppt ump'.split()

def extrait(d, ids):
    """Garde seulement ces formations, et ce qui en dépend : domaines, sources et nombre de données."""
    d['F'] = {i: f for i, f in d['F'].items() if i in ids}
    dom = sorted({f['dom'] for f in d['F'].values()})
    d['DOM'] = [d['DOM'][n] for n in dom]
    for f in d['F'].values(): f['dom'] = dom.index(f['dom'])
    annexes = {'ispits': ('ispits-oriental.csv',), 'bts': ('bts-oriental.csv',), 'cpge': ('cpge-oriental.csv',), 'ofppt': ('ofppt-oriental.csv',), 'licence-education': ('licence-education-places.csv',)}
    tous = [*d['F'].values(), *d['aide'].values()]
    utiles = {v[3] for f in tous for l in f['f'].values() for v in l} | {x[3] for f in tous for x in f.get('pc', []) + f.get('pl', [])} | {g[1] for f in tous for g in f.get('co', {}).values()} | {'presse-reconnaissance', 'guide-2026'}
    if 'bts' in ids: utiles |= {b[7] for b in d['BT']}
    if 'cpge' in ids: utiles |= {c[7] for c in d['CP']}
    d['src'] = {s: v for s, v in d['src'].items() if s in utiles}
    garde = set(ids) | set(d['aide'])
    d['nf'] = sum(sum(l['Formation'] in garde for l in lire(f)) for f in ('faits.csv', 'pieces.csv', 'places.csv', 'coefficients.csv')) + sum(len(lire(f)) for i in ids for f in annexes.get(i, ()))
    return d

STYLE = """
html{scroll-padding-bottom:calc(var(--barre,120px) + 16px)}body{padding-bottom:var(--barre,120px)}
#essai{background:var(--encre);color:#fff;font-size:14.5px;line-height:1.45;padding:8px 18px;text-align:center}
#avis{position:fixed;inset-inline:0;bottom:0;z-index:5;background:#fff;border-top:3px solid var(--bleu);padding:4px 18px 10px;box-shadow:0 -3px 12px #14202e1f}
#avis>div{max-width:1200px;margin-inline:auto;display:grid;grid-template-columns:minmax(0,1fr);gap:4px}
#avis .avh{display:flex;justify-content:space-between;align-items:center;gap:12px;font-size:15px}#avis .avh>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.avr{display:flex;gap:8px;flex-wrap:wrap}
.av{min-height:44px;padding:0 11px;border:1px solid #7C8896;border-radius:3px;background:#fff;font-size:15px;font-weight:600}
.av[aria-pressed=true]{background:var(--encre);border-color:var(--encre);color:#fff}.av.avs{border-color:var(--bleu);color:var(--bleu);margin-inline-start:auto}.av.avf{background:var(--bleu);border-color:var(--bleu);color:#fff}
#avis textarea,#mes textarea{width:100%;min-height:64px;border:1px solid #7C8896;border-radius:3px;padding:8px 10px;font:inherit;font-size:16px;resize:vertical}
#avis .avl{flex:none;min-height:44px;padding:0 4px;border:0;background:none;color:var(--bleu);text-decoration:underline;text-underline-offset:4px;font-size:15px}
#mes{width:min(680px,calc(100vw - 24px));max-height:88vh;border:1px solid var(--encre);border-radius:3px;padding:18px;color:var(--encre)}#mes::backdrop{background:#14202e80}
#mes form{display:grid;gap:14px}#mes pre{margin:0;white-space:pre-wrap;overflow-wrap:anywhere;font:inherit;font-size:15.5px;background:var(--fond);padding:12px;max-height:34vh;overflow:auto}
@media print{#essai,#avis,#mes{display:none!important}}
"""

PROGRAMME = r"""
{ /* ---------- barre d'avis du site d'essai ---------- */
  const TOTAL = @TOTAL@, CLA = 'reperes-post-bac-avis', EX = @EXEMPLE@, U = {
    bandeau: ["Essai : {0} formations sur {1}. Les nombres ne comptent que ces {0}. Ne pas s'en servir pour candidater.", 'نسخة تجريبية: {0} من أصل {1} تكوينا. الأعداد تخص هذه {0} فقط. لا تُستعمل للترشيح.'],
    ecran: ['Votre avis :', 'رأيكم:'], ok: ["D'accord", 'موافق'], non: ['À modifier', 'يحتاج إلى تعديل'], suite: ['Suivant', 'التالي'], mes: ['Mes avis', 'آرائي'],
    quoi: ["Que faut-il changer ici ?", 'ما الذي يجب تغييره هنا؟'], exe: ['Trois formations ajoutées en exemple.', 'أضيفت ثلاثة تكوينات كمثال.'],
    gen: ['Remarque générale : école à ajouter, à retirer, autre idée', 'ملاحظة عامة: مدرسة يجب إضافتها أو حذفها، فكرة أخرى'], copier: ['Copier', 'نسخ'], fichier: ['Enregistrer', 'حفظ'], fermer: ['Fermer', 'إغلاق'],
    dit: ["Rien n'est envoyé. Copiez ce texte, puis collez-le dans votre réponse.", 'لا يُرسل أي شيء. انسخوا هذا النص ثم ألصقوه في جوابكم.'], fait: ['Texte copié.', 'تم نسخ النص.'], rate: ['Copie impossible ici : sélectionnez le texte ci-dessus.', 'تعذر النسخ هنا: حددوا النص أعلاه.'],
    titre: ["Avis sur le site d'essai, {0} formations, version du {1}", 'آراء حول الموقع التجريبي، {0} تكوينا، نسخة {1}'], sans: ['Sans avis', 'بدون رأي'], vide: ['(remarque à écrire)', '(الملاحظة لم تُكتب بعد)'] };
  const u = (c, ...a) => a.reduce((s, x, i) => s.split('{' + i + '}').join(x), U[c][k()]);
  let A = { v: {}, g: '' }; try { const m = JSON.parse(localStorage.getItem(CLA)); if (m && typeof m.v === 'object' && typeof m.g === 'string') A = m; } catch (e) { /* mémoire refusée : les avis durent le temps de la visite */ }
  const tenir = () => { try { localStorage.setItem(CLA, JSON.stringify(A)); } catch (e) { /* idem */ } };
  const ECRANS = ['', ...TOUTES.map(i => 'f-' + i), 'comparer', 'dossier', 'prive', 'methode'];
  const titre = h => h.startsWith('f-') ? nom(h.slice(2)) : t({ '': 'nCal', comparer: 'nComp', dossier: 'nDos', prive: 'prT', methode: 'nMet' }[h]);
  const bref = h => h.startsWith('f-') ? court(h.slice(2)) : titre(h);
  const donne = () => ECRANS.filter(h => A.v[h]), exemple = h => h === 'comparer' || h === 'dossier';
  const haut = document.createElement('aside'), bas = document.createElement('div'), mes = document.createElement('dialog');
  haut.id = 'essai'; bas.id = 'avis'; mes.id = 'mes'; bas.setAttribute('role', 'region'); document.body.prepend(haut); $('pied').after(bas); bas.after(mes);
  const texte = () => { const d = v => ECRANS.filter(h => (A.v[h] || {}).c === v), m = d('non'); return [u('titre', TOUTES.length, D.jour), '', `${u('ok')} (${d('ok').length}) : ${d('ok').map(titre).join(' ; ') || '0'}`, `${u('non')} (${m.length}) :${m.length ? '' : ' 0'}`, ...m.map((h, n) => `${n + 1}. ${titre(h)} : ${A.v[h].n || u('vide')}`), `${u('sans')} (${ECRANS.length - donne().length}) : ${ECRANS.filter(h => !A.v[h]).map(titre).join(' ; ') || '0'}`, ...(A.g ? ['', `${u('gen')} : ${A.g}`] : [])].join('\n'); };
  const barre = () => {
    const h = lieu, a = A.v[h] || {}, n = donne().length;
    haut.textContent = u('bandeau', TOUTES.length, TOTAL); bas.setAttribute('aria-label', u('ecran'));
    bas.innerHTML = `<div><div class="avh"><span>${u('ecran')} <b>${esc(bref(h))}</b></span><button type="button" class="avl" data-av="mes">${u('mes')} <span class="nd">${n} / ${ECRANS.length}</span></button></div><div class="avr"><button type="button" class="av" data-av="ok" aria-pressed="${a.c === 'ok'}">${u('ok')}</button><button type="button" class="av" data-av="non" aria-pressed="${a.c === 'non'}">${u('non')}</button>${n < ECRANS.length ? `<button type="button" class="av avs" data-av="suite">${u('suite')}</button>` : ''}</div>${a.c === 'non' ? `<label><span class="vh">${u('quoi')}</span><textarea data-avn rows="2" placeholder="${u('quoi')}">${esc(a.n || '')}</textarea></label>` : ''}${exemple(h) && A.x ? `<small>${u('exe')}</small>` : ''}</div>`;
    document.documentElement.style.setProperty('--barre', bas.offsetHeight + 'px');
  };
  const ouvrir = () => { mes.innerHTML = `<form method="dialog"><h2>${u('mes')}</h2><p>${u('dit')}</p><label>${u('gen')}<textarea data-avg rows="2">${esc(A.g)}</textarea></label><pre tabindex="0">${esc(texte())}</pre><p class="avr"><button type="button" class="av avf" data-av="copier">${u('copier')}</button><button type="button" class="av" data-av="fichier">${u('fichier')}</button><button type="submit" class="av">${u('fermer')}</button></p><p role="status" class="src"></p></form>`; if (!mes.open) mes.showModal(); };
  const suivant = () => { const n = ECRANS.indexOf(lieu), l = [...ECRANS.slice(n + 1), ...ECRANS.slice(0, n)], h = l.find(z => !A.v[z]); if (h === undefined) return ouvrir(); location.hash = h; };
  const etat = m => { mes.querySelector('[role=status]').textContent = u(m); };
  bas.addEventListener('click', e => { const b = e.target.closest('[data-av]'); if (!b) return; const v = b.dataset.av; if (v === 'suite') return suivant(); if (v === 'mes') return ouvrir(); const a = A.v[lieu]; if (a && a.c === v && !a.n) delete A.v[lieu]; else A.v[lieu] = { c: v, n: (a || {}).n || '' }; tenir(); barre(); (v === 'non' && bas.querySelector('textarea') || bas.querySelector(`[data-av=${v}]`)).focus({ preventScroll: true }); });
  bas.addEventListener('input', e => { if ('avn' in e.target.dataset) { A.v[lieu].n = e.target.value; tenir(); } });
  mes.addEventListener('input', e => { if ('avg' in e.target.dataset) { A.g = e.target.value; tenir(); mes.querySelector('pre').textContent = texte(); } });
  mes.addEventListener('submit', e => { e.stopPropagation(); }, true);
  mes.addEventListener('click', async e => { const b = e.target.closest('[data-av]'); if (!b) return; if (b.dataset.av === 'copier') { try { await navigator.clipboard.writeText(texte()); etat('fait'); } catch (z) { const g = document.createRange(); g.selectNodeContents(mes.querySelector('pre')); const s = getSelection(); s.removeAllRanges(); s.addRange(g); etat(document.execCommand('copy') ? 'fait' : 'rate'); } } else { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + texte()], { type: 'text/plain' })); a.download = 'mes-avis.txt'; mes.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); } });
  const voir0 = voir; voir = f => { let h = location.hash.slice(1); if (exemple(h) && !S.r.length && !A.x) { S.r = EX.slice(); A.x = 1; garder(); tenir(); } voir0(f); barre(); };
  voir();
}
"""

def principal():
    connues = {f['Identifiant'] for f in lire('formations.csv')}
    ids = sys.argv[1:] or CHOIX
    if inconnues := [i for i in ids if i not in connues]: dire_et_sortir('formation inconnue : ' + ', '.join(inconnues) + '. Voir la colonne Identifiant de formations.csv')
    if double := [i for i, n in Counter(ids).items() if n > 1]: dire_et_sortir('formation écrite deux fois : ' + ', '.join(double))
    app, css, page = ((C.SRC / n).read_text(encoding='utf8') for n in ('app.js', 'style.css', 'gabarit.html'))
    d, o = C.donnees(), C.objets()
    # la police est celle du site complet : ses lettres ne changent pas ici
    police = C.polices(C.json.dumps(d, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/') + C.json.dumps({k: v[1:] for k, v in o.items()}, ensure_ascii=False, separators=(',', ':')) + app + page)
    d = extrait(d, ids); o = {k: v for k, v in o.items() if k in {f['o'] for f in d['F'].values()} or f"'{k}'" in app}
    j = lambda x: C.json.dumps(x, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    assert app.count("CLE = 'reperes-post-bac'") == 1
    assert app.count('fst: DEUX(F.fst.pl.map(') == 1
    app = app.replace('fst: DEUX(F.fst.pl.map(', 'fst: DEUX(((F.fst || {}).pl || []).map(')  # la recherche par spécialité suppose les FST présentes
    app = app.replace('@AN', d['AN']).replace("CLE = 'reperes-post-bac'", "CLE = 'reperes-post-bac-essai'")
    app += PROGRAMME.replace('@TOTAL@', str(len(connues))).replace('@EXEMPLE@', j([i for i in ('medecine', 'ensa', 'encg') if i in ids] or ids[:3]))
    page = page.replace('<title>', '<title>Essai · ').replace('/*STYLE*/', police + css + STYLE).replace('/*APP*/', f'const D={j(d)};\nconst O={j(o)};\n' + app)
    s = C.R / 'livraison' / 'site-essai.html'; s.parent.mkdir(exist_ok=True); s.write_text(page, encoding='utf8')
    print(f"livraison/site-essai.html : {len(page.encode()) // 1024} Ko ; {len(d['F'])} formations sur {len(connues)}, {len(d['src'])} sources, {d['nf']} données")

if __name__ == '__main__':
    try: principal()
    except FichierAbime as e: dire_et_sortir(e)

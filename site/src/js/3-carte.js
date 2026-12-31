/* ---------- carte du Maroc ---------- */
function carte(l, { noms: N = false, lien = false } = {}) {
  const [w, h, d] = D.carte,
    pts = l.map(([v, n]) => ({ v, n, x: D.V[v][1], y: D.V[v][2] })),
    px = N ? 15 : 0,
    occ = pts.map(p => [p.x - 7, p.y - 7, p.x + 7, p.y + 7]);
  let e = '';
  if (N)
    for (const p of [...pts].sort((a, b) => (b.n || 0) - (a.n || 0))) {
      const s = k() ? D.V[p.v][0] : p.v,
        L = s.length * px * (k() ? 0.5 : 0.56) + 4;
      for (const [cx, cy] of [
        [p.x - L / 2 - 9, p.y],
        [p.x + L / 2 + 9, p.y],
        [p.x, p.y - 16],
        [p.x, p.y + 17],
        [p.x - L / 2 - 6, p.y - 12],
        [p.x + L / 2 + 6, p.y + 13],
        [p.x - L / 2 - 6, p.y + 13]
      ]) {
        const b = [cx - L / 2, cy - 9, cx + L / 2, cy + 9];
        if (b[0] < 2 || b[2] > w - 2 || occ.some(o => o[0] < b[2] && o[2] > b[0] && o[1] < b[3] && o[3] > b[1])) continue;
        occ.push(b);
        e += `<text x="${cx.toFixed(0)}" y="${(cy + 5).toFixed(0)}" text-anchor="middle">${esc(s)}</text>`;
        break;
      }
    }
  const m = p => `<circle cx="${p.x}" cy="${p.y}" r="${N ? 6.5 : 9}"/>`;
  return `<svg class="carte" viewBox="0 0 ${w} ${h}" aria-hidden="true" focusable="false"><path d="${d}"/>${pts.map(p => (lien ? `<a href="#/ville/${encodeURIComponent(p.v)}" tabindex="-1" data-v="${esc(p.v)}"><circle class="zone" cx="${p.x}" cy="${p.y}" r="13"/>${m(p)}</a>` : m(p))).join('')}${e}</svg>`;
}

/* ---------- carte en relief : l'élève la tourne avec le doigt ou la souris ----------
   Aucun moteur 3D : les 119 points du contour sont projetés à la main, le dessin reste net et léger.
   La feuille à imprimer garde la carte plate. */
let PAPIER = false,
  VUE3 = false;
const TERRE = D.carte[2].match(/-?\d+(?:\.\d+)? -?\d+(?:\.\d+)?/g).map(p => p.split(' ').map(Number));
const SENS = Math.sign(
  TERRE.reduce((a, p, i) => {
    const q = TERRE[(i + 1) % TERRE.length];
    return a + p[0] * q[1] - q[0] * p[1];
  }, 0)
);
function relief(l, { at = false, fen = false, noms = true } = {}) {
  if (PAPIER) return carte(l, { noms });
  const dessin = `<svg class="carte relief${l.length > 50 ? ' serre' : ''}" viewBox="0 0 400 350" aria-hidden="true" focusable="false"></svg>`;
  return `<div class="c3" data-l="${esc(JSON.stringify(l.map(([v, n]) => [v, at ? n : 0])))}"${at ? ' data-at' : ''}>${fen ? `<button type="button" class="carteB" data-f="carte" aria-haspopup="dialog" aria-label="${t('vCarte')}">${dessin}</button>` : dessin}<p class="c3a">${t('c3')}${at ? `<br>${t('c3h')}` : ''}</p></div>`;
}
function monter(zone) {
  zone.querySelectorAll('.c3:not([data-ok])').forEach(boite => {
    boite.dataset.ok = 1;
    const svg = boite.querySelector('.relief'),
      at = 'at' in boite.dataset,
      REPOS = [-10, 48],
      E = 24;
    const pts = JSON.parse(boite.dataset.l).map(([v, n]) => ({
      v,
      n,
      x: D.V[v][1],
      y: D.V[v][2],
      z: n ? 8 + 4 * n : 22,
      haut: n ? 8 + 4 * n : 22,
      off: false,
      nom: nomV(v)
    }));
    let [lacet, pente] = REPOS,
      prevu = 0,
      ordre = '',
      tetes = [],
      vise = -1;
    svg.innerHTML = `<path class="om"/><path class="mu"/><path class="m1"/><path class="m2"/><path class="so"/><g class="ep">${pts
      .map((p, i) => {
        const g = `<ellipse rx="4" ry="2.4"/><line/><circle class="zone" r="13"/><circle r="${pts.length > 50 ? 4.2 : pts.length > 20 ? 5 : 6.5}"/>`;
        return `<g data-i="${i}">${g}</g>`;
      })
      .join('')}</g><g class="no">${pts.map(p => `<text text-anchor="middle">${esc(p.nom)}</text>`).join('')}</g>`;
    const [om, mu, m1, m2, so] = svg.querySelectorAll('path'),
      ep = svg.querySelector('.ep'),
      no = [...svg.querySelectorAll('text')],
      G = pts.map((p, i) => ep.querySelector(`[data-i="${i}"]`));
    const att = (e, o) => {
      for (const c in o) e.setAttribute(c, o[c]);
    };
    const tracer = () => {
      prevu = 0;
      const a = (lacet * Math.PI) / 180,
        b = (pente * Math.PI) / 180,
        c = Math.cos(a),
        s = Math.sin(a),
        cb = Math.cos(b),
        sb = Math.sin(b);
      const brut = (x, y, z) => [(x - 200) * c - (y - 200) * s, ((x - 200) * s + (y - 200) * c) * cb - z * sb];
      const H = TERRE.map(p => brut(p[0], p[1], E)),
        B = TERRE.map(p => brut(p[0], p[1], 0)),
        T = pts.map(p => brut(p.x, p.y, E + p.z)),
        haut = pts.map(p => brut(p.x, p.y, E + p.haut));
      const X = [...H, ...B, ...haut].map(p => p[0]),
        Y = [...H, ...B, ...haut.map(p => [0, p[1] - 14])].map(p => p[1]),
        x0 = Math.min(...X),
        x1 = Math.max(...X),
        y0 = Math.min(...Y),
        y1 = Math.max(...Y);
      const k0 = Math.min(372 / (x1 - x0), 326 / (y1 - y0), 1.1),
        F = p => [200 + (p[0] - (x0 + x1) / 2) * k0, 173 + (p[1] - (y0 + y1) / 2) * k0],
        ch = p => p.map(q => q.map(z => z.toFixed(1)).join(' ')).join('L');
      const h = H.map(F),
        ba = B.map(F),
        murs = ['', '', ''];
      h.forEach((p, i) => {
        const j = (i + 1) % h.length,
          dx = h[j][0] - p[0],
          dy = (h[j][1] - p[1]) / cb,
          L = Math.hypot(dx, dy) || 1;
        if (dx * SENS >= 0) return;
        const m = 'M' + ch([p, h[j], ba[j], ba[i]]) + 'Z',
          lum = (dy * SENS) / L;
        murs[0] += m;
        if (lum < 0.35) murs[1] += m;
        if (lum < -0.45) murs[2] += m;
      });
      om.setAttribute('d', 'M' + ch(ba.map(p => [p[0] + 5, p[1] + 9])) + 'Z');
      mu.setAttribute('d', murs[0]);
      m1.setAttribute('d', murs[1]);
      m2.setAttribute('d', murs[2]);
      so.setAttribute('d', 'M' + ch(h) + 'Z');
      const P = pts.map((p, i) => ({ i, pied: F(brut(p.x, p.y, E)), tete: F(T[i]) }));
      /* deux têtes ne se cachent jamais : l'épingle penche un peu, son pied reste sur la ville */
      const V = P.filter(p => !pts[p.i].off),
        ec = pts.length > 50 ? 9.4 : pts.length > 20 ? 11 : 14;
      for (let n = 0, bou = true; n < 40 && bou; n++) {
        bou = false;
        for (let i = 1; i < V.length; i++)
          for (let j = 0; j < i; j++) {
            const p = V[i].tete,
              q = V[j].tete;
            let dx = p[0] - q[0],
              dy = p[1] - q[1],
              d = Math.hypot(dx, dy);
            if (d >= ec - 0.1) continue;
            if (d < 0.5) {
              dx = 1;
              dy = 0;
              d = 1;
            }
            const m = (ec - Math.min(d, ec)) / 2 / d || 0.5;
            p[0] += dx * m;
            p[1] += dy * m * 0.6;
            q[0] -= dx * m;
            q[1] -= dy * m * 0.6;
            bou = true;
          }
      }
      tetes = P.map(p => p.tete);
      P.forEach(({ i, pied, tete }) => {
        const [el, li, zo, ro] = G[i].children;
        att(el, { cx: pied[0].toFixed(1), cy: pied[1].toFixed(1) });
        att(li, { x1: pied[0].toFixed(1), y1: pied[1].toFixed(1), x2: tete[0].toFixed(1), y2: tete[1].toFixed(1) });
        [zo, ro].forEach(z => att(z, { cx: tete[0].toFixed(1), cy: tete[1].toFixed(1) }));
      });
      const suite = [...P].sort((p, q) => p.pied[1] - q.pied[1]).map(p => p.i);
      if (suite.join() !== ordre) {
        ordre = suite.join();
        suite.forEach(i => ep.appendChild(G[i]));
      }
      /* un nom s'affiche seulement s'il ne touche ni une épingle ni un autre nom */
      const vus = P.filter(p => !pts[p.i].off),
        fort = i => i === vise || (at && pts[i].v === AT.v);
      P.forEach(p => {
        if (pts[p.i].off) no[p.i].setAttribute('visibility', 'hidden');
        G[p.i].classList.toggle('vise', fort(p.i));
      });
      const occ = vus.map(({ tete: q }) => [q[0] - 7, q[1] - 7, q[0] + 7, q[1] + 7]);
      [...vus]
        .sort((p, q) => fort(q.i) - fort(p.i) || pts[q.i].n - pts[p.i].n || p.i - q.i)
        .forEach(({ i, tete: q }) => {
          const L = pts[i].nom.length * (k() ? 7.8 : 8.5) + 4,
            w = L / 2 + 9,
            l = [
              [q[0], q[1] - 17],
              [q[0] - w, q[1]],
              [q[0] + w, q[1]],
              [q[0] - w + 3, q[1] - 11],
              [q[0] + w - 3, q[1] - 11],
              [q[0] - w + 3, q[1] + 12],
              [q[0] + w - 3, q[1] + 12]
            ]
              .map(z => [z, [z[0] - L / 2, z[1] - 9, z[0] + L / 2, z[1] + 9]])
              .find(
                ([, r]) =>
                  r[0] > 1 &&
                  r[2] < 399 &&
                  r[1] > 0 &&
                  r[3] < 349 &&
                  (fort(i) || !occ.some(o => o[0] < r[2] && o[2] > r[0] && o[1] < r[3] && o[3] > r[1]))
              );
          no[i].classList.toggle('vise', fort(i));
          if (l) {
            occ.push(l[1]);
            att(no[i], { x: l[0][0].toFixed(1), y: (l[0][1] + 5).toFixed(1), visibility: 'visible' });
          } else no[i].setAttribute('visibility', 'hidden');
        });
    };
    const redessiner = () => {
        if (!prevu) prevu = requestAnimationFrame(tracer);
      },
      borne = (z, a, b) => Math.max(a, Math.min(b, z)),
      aller = (l, p) => {
        lacet = borne(l, -75, 75);
        pente = borne(p, 15, 66);
        redessiner();
      };
    const glisser = (de, vers, ms) => {
      const t0 = performance.now(),
        pas = u => {
          if (!svg.isConnected || pris) return;
          const z = Math.min(1, (u - t0) / ms);
          aller(de + (vers - de) * (1 - (1 - z) ** 3), pente);
          if (z < 1) requestAnimationFrame(pas);
        };
      requestAnimationFrame(pas);
    };
    const doux = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    let pris = null,
      bouge = false;
    svg.addEventListener('pointerdown', e => {
      if (e.button) return;
      bouge = false;
      pris = [e.clientX, e.clientY, lacet, pente];
    });
    svg.addEventListener('pointermove', e => {
      if (!pris) return;
      const dx = e.clientX - pris[0],
        dy = e.clientY - pris[1];
      if (!bouge && Math.hypot(dx, dy) < 5) return;
      if (!bouge) {
        bouge = true;
        svg.setPointerCapture(e.pointerId);
      }
      aller(pris[2] - dx * 0.35, e.pointerType === 'touch' ? pris[3] : pris[3] - dy * 0.25);
    });
    /* des villes voisines se touchent : le clic et le survol prennent l'épingle la plus proche, jamais celle du dessus */
    const proche = e => {
      const r = svg.getBoundingClientRect(),
        X = ((e.clientX - r.left) * 400) / r.width,
        Y = ((e.clientY - r.top) * 350) / r.height;
      let i = -1,
        m = 17;
      tetes.forEach((q, j) => {
        if (pts[j].off) return;
        const z = Math.hypot(q[0] - X, q[1] - Y);
        if (z < m) {
          m = z;
          i = j;
        }
      });
      return i;
    };
    svg.addEventListener('pointermove', e => {
      if (pris || e.pointerType === 'touch') return;
      const i = proche(e);
      if (i !== vise) {
        vise = i;
        redessiner();
      }
    });
    ['pointerup', 'pointercancel'].forEach(n =>
      svg.addEventListener(n, () => {
        pris = null;
      })
    );
    svg.addEventListener('dragstart', e => e.preventDefault());
    boite.addEventListener(
      'click',
      e => {
        if (bouge) {
          e.preventDefault();
          e.stopPropagation();
          bouge = false;
        } else if (at && svg.contains(e.target)) {
          const i = proche(e);
          if (i >= 0) atVille(pts[i].v, true);
        }
      },
      true
    );
    /* un domaine choisi : les épingles montent ou descendent jusqu'au nombre d'écoles de ce domaine */
    boite.regler = () => {
      const de = pts.map(p => p.z),
        vers = pts.map(p => {
          const n = dansAt(p.v).length;
          p.n = n;
          p.off = !n;
          return n ? 8 + 4 * n : 0;
        }),
        t0 = performance.now();
      vise = -1;
      G.forEach((g, i) => g.classList.toggle('rien', pts[i].off));
      const pas = u => {
        if (!svg.isConnected) return;
        const z = doux ? Math.max(0, Math.min(1, (u - t0) / 550)) : 1;
        pts.forEach((p, i) => {
          p.z = de[i] + (vers[i] - de[i]) * (1 - (1 - z) ** 3);
        });
        tracer();
        if (z < 1) requestAnimationFrame(pas);
      };
      requestAnimationFrame(pas);
    };
    if (at) {
      pts.forEach(p => {
        p.n = dansAt(p.v).length;
        p.off = !p.n;
        p.z = p.n ? 8 + 4 * p.n : 0;
      });
      G.forEach((g, i) => g.classList.toggle('rien', pts[i].off));
    }
    tracer();
    if (doux && !VUE3 && 'IntersectionObserver' in window) {
      const o = new IntersectionObserver(
        l => {
          if (l.some(z => z.isIntersecting)) {
            o.disconnect();
            VUE3 = true;
            glisser(38, REPOS[0], 1100);
          }
        },
        { threshold: 0.5 }
      );
      o.observe(svg);
    }
  });
}

// Saca una baldosa o un patrón de una foto, aunque esté torcida: el usuario arrastra las cuatro esquinas.
export function esquinas(org, alCambiar) {
  const W = org.width, H = org.height, k = Math.min(300 / W, 210 / H), el = document.createElement('div'), cv = document.createElement('canvas');
  cv.width = Math.round(W * k * 2); cv.height = Math.round(H * k * 2); cv.style.width = W * k + 'px'; el.className = 'esquinas'; el.append(cv);
  const P = [[0, 0], [1, 0], [1, 1], [0, 1]], c = cv.getContext('2d'); let tocado = false;
  const asas = P.map((p, i) => {
    const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', `Esquina ${i + 1}: arrástrala o usa las flechas`);
    const lleva = (x, y) => { p[0] = Math.min(1, Math.max(0, x)); p[1] = Math.min(1, Math.max(0, y)); tocado = true; pinta(); };
    b.addEventListener('pointerdown', (e) => { b.setPointerCapture(e.pointerId); e.preventDefault(); b.focus(); });
    b.addEventListener('pointermove', (e) => { if (!b.hasPointerCapture(e.pointerId)) return; const r = cv.getBoundingClientRect(); lleva((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); });
    b.addEventListener('pointerup', () => alCambiar());
    b.addEventListener('keydown', (e) => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!d) return; e.preventDefault(); lleva(p[0] + d[0] * .005, p[1] + d[1] * .005); alCambiar(); });
    el.append(b); return b;
  });
  function pinta() {
    const w = cv.width, h = cv.height; c.drawImage(org, 0, 0, w, h); c.fillStyle = 'rgba(27,36,48,.5)'; c.beginPath(); c.rect(0, 0, w, h); P.forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](x * w, y * h)); c.closePath(); c.fill('evenodd');
    c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); P.forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](x * w, y * h)); c.closePath(); c.stroke();
    asas.forEach((b, i) => { b.style.left = P[i][0] * 100 + '%'; b.style.top = P[i][1] * 100 + '%'; });
  }
  pinta(); return { el, saca: () => endereza(org, P.map(([x, y]) => [x * W, y * H]), tocado) };
}

// El papel que dibuja Claude (formas SVG en milímetros) a imagen. Se pinta también corrido a los ocho lados: lo que sale por un borde entra por el otro.
export async function pintaPapel({ medidas, fondo, svg }, max = 1400) {
  const [w, h] = medidas.map((v) => v * 1000), k = max / Math.max(w, h), W = Math.round(w * k), H = Math.round(h * k), dentro = svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, ''), copias = [];
  for (const y of [-1, 0, 1]) for (const x of [-1, 0, 1]) copias.push(`<use href="#papel-entero" x="${x * w}" y="${y * h}"/>`);
  const u = URL.createObjectURL(new Blob([`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><defs><g id="papel-entero">${dentro}</g></defs><rect width="${w}" height="${h}" fill="${fondo}"/>${copias.join('')}</svg>`], { type: 'image/svg+xml' })), i = new Image(); i.src = u;
  try { await i.decode(); } finally { setTimeout(() => URL.revokeObjectURL(u), 1000); }
  const c = document.createElement('canvas'); c.width = W; c.height = H; c.getContext('2d').drawImage(i, 0, 0, W, H); return c;
}

export function endereza(org, [a, b, c, d], tocado = true, max = 1024) {
  const L = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), w0 = (L(a, b) + L(d, c)) / 2, h0 = (L(b, c) + L(a, d)) / 2, k = Math.min(1, max / Math.max(w0, h0)), w = Math.max(4, Math.round(w0 * k)), h = Math.max(4, Math.round(h0 * k));
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const x = cv.getContext('2d'); x.imageSmoothingQuality = 'high'; if (!tocado) { x.drawImage(org, 0, 0, w, h); return cv; }
  // homografía del cuadrado unidad a las cuatro esquinas
  const sx = a[0] - b[0] + c[0] - d[0], sy = a[1] - b[1] + c[1] - d[1], x1 = b[0] - c[0], x2 = d[0] - c[0], y1 = b[1] - c[1], y2 = d[1] - c[1], D = x1 * y2 - x2 * y1 || 1e-9, g = (sx * y2 - x2 * sy) / D, e = (x1 * sy - sx * y1) / D;
  const A = b[0] - a[0] + g * b[0], B = d[0] - a[0] + e * d[0], E = b[1] - a[1] + g * b[1], F = d[1] - a[1] + e * d[1];
  const s = org.getContext('2d').getImageData(0, 0, org.width, org.height), o = x.createImageData(w, h), W = org.width, H = org.height;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const u = (i + .5) / w, v = (j + .5) / h, q = g * u + e * v + 1, X = Math.min(W - 1.001, Math.max(0, (A * u + B * v + a[0]) / q - .5)), Y = Math.min(H - 1.001, Math.max(0, (E * u + F * v + a[1]) / q - .5)), X0 = X | 0, Y0 = Y | 0, fx = X - X0, fy = Y - Y0, p = (Y0 * W + X0) * 4, r = p + W * 4, t = (j * w + i) * 4;
    for (let n = 0; n < 4; n++) o.data[t + n] = (s.data[p + n] * (1 - fx) + s.data[p + 4 + n] * fx) * (1 - fy) + (s.data[r + n] * (1 - fx) + s.data[r + 4 + n] * fx) * fy;
  }
  x.putImageData(o, 0, 0); return cv;
}

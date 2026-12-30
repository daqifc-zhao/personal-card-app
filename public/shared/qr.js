/* Zero-dependency Verified QR Code Generator (Versions 1-5, ECC Level L) */
(function (global) {
  const EXP = new Uint8Array(512);
  const LOG = new Uint8Array(256);
  let x = 1;
  for (let i = 0; i < 255; i++) {
    EXP[i] = x;
    LOG[x] = i;
    x <<= 1;
    if (x & 256) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];

  const mul = (a, b) => (a && b ? EXP[LOG[a] + LOG[b]] : 0);

  function rs(data, ecLen) {
    let gen = new Uint8Array([1]);
    for (let i = 0; i < ecLen; i++) {
      const next = new Uint8Array(gen.length + 1);
      for (let j = 0; j < gen.length; j++) {
        next[j] ^= gen[j];
        next[j + 1] ^= mul(gen[j], EXP[i]);
      }
      gen = next;
    }
    const rem = new Uint8Array(ecLen);
    for (const byte of data) {
      const f = byte ^ rem[0];
      rem.copyWithin(0, 1);
      rem[ecLen - 1] = 0;
      for (let j = 0; j < ecLen; j++) rem[j] ^= mul(gen[j + 1], f);
    }
    return rem;
  }

  const VERS = [
    null,
    { s: 21, d: 19, e: 7, a: [] },
    { s: 25, d: 34, e: 10, a: [6, 18] },
    { s: 29, d: 55, e: 15, a: [6, 22] },
    { s: 33, d: 80, e: 20, a: [6, 26] },
    { s: 37, d: 108, e: 26, a: [6, 30] },
  ];

  function encode(text) {
    const bytes = Array.from(new TextEncoder().encode(String(text || ''))).slice(0, 105);
    let v = 1;
    while (v < VERS.length - 1 && bytes.length + 2 > VERS[v].d) v++;
    const sp = VERS[v];
    const sz = sp.s;
    const bits = [];
    const push = (val, n) => {
      for (let i = n - 1; i >= 0; i--) bits.push((val >> i) & 1);
    };
    push(4, 4);
    push(bytes.length, 8);
    bytes.forEach((b) => push(b, 8));
    push(0, Math.min(4, sp.d * 8 - bits.length));
    while (bits.length % 8) bits.push(0);

    const data = new Uint8Array(sp.d);
    for (let i = 0; i < bits.length / 8; i++) {
      let b = 0;
      for (let k = 0; k < 8; k++) b = (b << 1) | bits[i * 8 + k];
      data[i] = b;
    }
    for (let i = bits.length / 8, p = 0; i < sp.d; i++, p ^= 1) data[i] = p ? 0x11 : 0xec;

    const ec = rs(data, sp.e);
    const all = new Uint8Array(data.length + ec.length);
    all.set(data, 0);
    all.set(ec, data.length);

    const g = Array.from({ length: sz }, () => new Int8Array(sz).fill(-1));
    const fn = Array.from({ length: sz }, () => new Uint8Array(sz));
    const set = (r, c, val, f = true) => {
      if (r >= 0 && r < sz && c >= 0 && c < sz) {
        g[r][c] = val ? 1 : 0;
        if (f) fn[r][c] = 1;
      }
    };

    const finder = (r0, c0) => {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const on =
            dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6 &&
            (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
          set(r0 + dr, c0 + dc, on);
        }
      }
    };
    finder(0, 0);
    finder(0, sz - 7);
    finder(sz - 7, 0);

    for (let i = 8; i < sz - 8; i++) {
      set(6, i, i % 2 === 0);
      set(i, 6, i % 2 === 0);
    }
    for (const r of sp.a) {
      for (const c of sp.a) {
        if ((r === 6 && c === 6) || (r === 6 && c === sz - 7) || (r === sz - 7 && c === 6)) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            set(r + dr, c + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1);
          }
        }
      }
    }
    set(sz - 8, 8, 1);
    for (let i = 0; i <= 8; i++) {
      if (i !== 6) {
        fn[8][i] = 1;
        fn[i][8] = 1;
      }
    }
    for (let i = sz - 8; i < sz; i++) {
      fn[8][i] = 1;
      fn[i][8] = 1;
    }

    let bi = 0;
    let up = true;
    for (let right = sz - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let vert = 0; vert < sz; vert++) {
        const r = up ? sz - 1 - vert : vert;
        for (let j = 0; j < 2; j++) {
          const c = right - j;
          if (fn[r][c]) continue;
          const bit = bi < all.length * 8 ? (all[bi >> 3] >> (7 - (bi & 7))) & 1 : 0;
          bi++;
          g[r][c] = bit ^ ((r + c) % 2 === 0 ? 1 : 0);
        }
      }
      up = !up;
    }

    // Format info for ECC Level L (01) + Mask 0 (000) -> 0x77c4
    const fmt = 0x77c4;
    for (let i = 0; i <= 5; i++) set(8, i, (fmt >> (14 - i)) & 1);
    set(8, 7, (fmt >> 8) & 1);
    set(8, 8, (fmt >> 7) & 1);
    set(7, 8, (fmt >> 6) & 1);
    for (let i = 9; i < 15; i++) set(14 - i, 8, (fmt >> (14 - i)) & 1);
    for (let i = 0; i < 8; i++) set(8, sz - 1 - i, (fmt >> i) & 1);
    for (let i = 8; i < 15; i++) set(sz - 15 + i, 8, (fmt >> i) & 1);

    return g;
  }

  function toSVG(text, px = 160, fg = '#181715', bg = '#FFFFFF') {
    const m = encode(text);
    const n = m.length;
    const q = 2;
    const t = n + q * 2;
    let d = '';
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (m[r][c] === 1) d += `M${c + q},${r + q}h1v1h-1z`;
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 ${t} ${t}" shape-rendering="crispEdges"><rect width="${t}" height="${t}" fill="${bg}"/><path d="${d}" fill="${fg}"/></svg>`;
  }

  function drawCanvas(ctx, text, x, y, sz, fg = '#181715', bg = '#FFFFFF') {
    const m = encode(text);
    const n = m.length;
    const q = 2;
    const cell = sz / (n + q * 2);
    ctx.fillStyle = bg;
    ctx.fillRect(x, y, sz, sz);
    ctx.fillStyle = fg;
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (m[r][c] === 1) {
          ctx.fillRect(x + (c + q) * cell, y + (r + q) * cell, Math.ceil(cell), Math.ceil(cell));
        }
      }
    }
  }

  global.MiniQR = { toSVG, drawCanvas };
})(window);

export default (module, exports, require) => {
  "use strict";

  require.d(exports, {
    U: () => p,
    _: () => f,
  });
  var i = require(3075),
    r = require(7754),
    a = require(9117),
    s = require(494),
    o = require(2498),
    l = require(7852),
    c = require(7781),
    h = require(7929),
    d = require(2600);
  function u(e, t) {
    let n = e;
    if (t.length - n < 1) return null;
    const i = t[n];
    if (((n += 1), !(i in l.A))) return null;
    if (t.length - n < 1) return null;
    const r = t[n];
    if (((n += 1), !Number.isSafeInteger(r) || r < 0 || r >= 180)) return null;
    const u = new a.A(i, new h.A(r));
    if (t.length - n < 9) return null;
    const f = t[n] | (t[n + 1] << 8) | (t[n + 2] << 16) | (t[n + 3] << 24);
    n += 4;
    const p = t[n] | (t[n + 1] << 8) | (t[n + 2] << 16) | (t[n + 3] << 24);
    n += 4;
    const g = t[n] | (t[n + 1] << 8) | (t[n + 2] << 16) | (t[n + 3] << 24);
    n += 4;
    const m = 3 & t[n],
      v = (t[n] >> 2) & 3,
      A = (t[n] >> 4) & 3;
    if (((n += 1), m < 1 || m > 4 || v < 1 || v > 4 || A < 1 || A > 4)) return null;
    for (; n < t.length;) {
      if (t.length - n < 1) return null;
      const e = t[n + 0];
      if (((n += 1), !(e in s.A))) return null;
      if (t.length - n < 4) return null;
      const i = t[n + 0] | (t[n + 1] << 8) | (t[n + 2] << 16) | (t[n + 3] << 24);
      n += 4;
      for (let r = 0; r < i; ++r) {
        if (t.length - n < m) return null;
        let i = 0;
        for (let e = 0; e < m; ++e) i |= t[n + e] << (8 * e);
        if (((i += f), (n += m), t.length - n < v)) return null;
        let r = 0;
        for (let e = 0; e < v; ++e) r |= t[n + e] << (8 * e);
        if (((r += p), (n += v), t.length - n < A)) return null;
        let a = 0;
        for (let e = 0; e < A; ++e) a |= t[n + e] << (8 * e);
        if (((a += g), (n += A), t.length - n < 1)) return null;
        const s = t[n];
        n += 1;
        const l = 3 & s;
        if (l < 0 || l > 3) return null;
        const h = (s >> 2) & 7;
        if (!(h in c.A)) return null;
        if (t.length - n < 1) return null;
        const y = t[n + 0];
        if (((n += 1), !(y in o.A))) return null;
        let b = null;
        if (d.bK.includes(e)) {
          if (t.length - n < 2) return null;
          ((b = t[n + 0] | (t[n + 1] << 8)), (n += 2));
        }
        let w = null;
        if (d.l1.includes(e)) {
          if (t.length - n < 4) return null;
          ((w = t[n + 0] | (t[n + 1] << 8) | (t[n + 2] << 16) | (t[n + 3] << 24)), (n += 4));
        }
        u.addPart(i, r, a, e, l, h, y, b, w);
      }
    }
    return u;
  }
  function f(e) {
    const t = r.D(e);
    if (null == t) return null;
    const n = new i.Ay.Inflate({
      to: "string",
    });
    if ((n.push(t, !0), n.err)) return null;
    const a = n.result;
    if ("string" != typeof a) return null;
    const s = r.D(a);
    if (null == s) return null;
    const o = new i.Ay.Inflate();
    if ((o.push(s, !0), o.err)) return null;
    const l = o.result;
    return l instanceof Uint8Array ? u(0, l) : null;
  }
  function p(e) {
    const t = "PolyTrack2";
    if (!e.startsWith(t)) return null;
    const n = r.D(e.substring(10));
    if (null == n) return null;
    const a = new i.Ay.Inflate({
      to: "string",
    });
    if ((a.push(n, !0), a.err)) return null;
    const s = a.result;
    if ("string" != typeof s) return null;
    const o = r.D(s);
    if (null == o) return null;
    const l = new i.Ay.Inflate();
    if ((l.push(o, !0), l.err)) return null;
    const c = l.result;
    if (!(c instanceof Uint8Array)) return null;
    let h = 0;
    if (c.length < h + 1) return null;
    const d = c[h];
    if (((h += 1), c.length < h + d)) return null;
    const f = new TextDecoder("utf-8").decode(c.subarray(h, h + d));
    if (((h += d), c.length < h + 1)) return null;
    const p = c[h];
    let g;
    if (((h += 1), p > 0)) {
      if (c.length < h + p) return null;
      ((g = new TextDecoder("utf-8").decode(c.subarray(h, h + p))), (h += p));
    } else g = null;
    if (c.length < h + 1) return null;
    const m = c[h];
    let v;
    if (((h += 1), 0 == m)) v = null;
    else {
      if (1 != m) return null;
      {
        if (c.length < h + 4) return null;
        const e = c[h + 0] | (c[h + 1] << 8) | (c[h + 2] << 16) | (c[h + 3] << 24);
        ((h += 4), (v = new Date(1e3 * e)));
      }
    }
    const A = u(h, c);
    return null == A
      ? null
      : {
          trackMetadata: {
            name: f,
            author: g,
            lastModified: v,
          },
          trackData: A,
        };
  }
};

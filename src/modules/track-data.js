export default (module, exports, require) => {
  "use strict";

  require.d(exports, {
    U: () => f,
    _: () => u,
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
  function u(e) {
    const t = r.D(e);
    if (null == t) return null;
    const n = new i.Ay.Inflate();
    if ((n.push(t, !0), n.err)) return null;
    const u = n.result;
    if (!(u instanceof Uint8Array)) return null;
    const f = new a.A(l.A.Summer, new h.A());
    let p = 0;
    for (; p < u.length;) {
      if (u.length - p < 2) return null;
      let e = u[p + 0] | (u[p + 1] << 8);
      p += 2;
      let t = null;
      if ((40 == e && ((e = s.A.Slope), (t = s.A.PillarTopSlope)), !(e in s.A))) return null;
      if (u.length - p < 4) return null;
      const n = u[p + 0] | (u[p + 1] << 8) | (u[p + 2] << 16) | (u[p + 3] << 24);
      p += 4;
      for (let i = 0; i < n; ++i) {
        if (u.length - p < 3) return null;
        const r = (u[p + 0] | (u[p + 1] << 8) | (u[p + 2] << 16)) - 2 ** 23;
        if (((p += 3), u.length - p < 3)) return null;
        const a = u[p + 0] | (u[p + 1] << 8) | (u[p + 2] << 16);
        if (((p += 3), u.length - p < 3)) return null;
        const s = (u[p + 0] | (u[p + 1] << 8) | (u[p + 2] << 16)) - 2 ** 23;
        if (((p += 3), u.length - p < 1)) return null;
        const l = u[p + 0];
        if (((p += 1), l < 0 || l > 3)) return null;
        let h = null;
        if (d.bK.includes(e)) {
          if (u.length - p < 2) return null;
          ((h = u[p + 0] | (u[p + 1] << 8)), (p += 2));
        }
        let g = null;
        (d.l1.includes(e) && (g = i == n - 1 ? 1 : 0),
          null != t && f.addPart(4 * r, a, 4 * s, t, l, c.A.YPositive, o.A.Default, null, null),
          f.addPart(4 * r, a, 4 * s, e, l, c.A.YPositive, o.A.Default, h, g));
      }
    }
    return f;
  }
  function f(e) {
    if (!e.startsWith("v2")) return null;
    const t = e.substring(2, 4),
      n = r.D(t);
    if (null == n) return null;
    if (1 != n.length) return null;
    const i = n[0],
      a = Math.ceil((i / 3) * 4),
      s = e.substring(4, 4 + a),
      o = r.D(s);
    if (null == o) return null;
    let l;
    try {
      l = new TextDecoder("utf-8").decode(o);
    } catch {
      return null;
    }
    const c = u(e.substring(4 + a));
    return null == c
      ? null
      : {
          trackMetadata: {
            name: l,
            author: null,
            lastModified: null,
          },
          trackData: c,
        };
  }
};

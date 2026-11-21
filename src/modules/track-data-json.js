export default (module, exports, require) => {
  "use strict";

  require.d(exports, {
    U: () => u,
    _: () => d,
  });
  var i = require(6551),
    r = require(7929),
    a = require(9117),
    s = require(7852),
    o = require(2498),
    l = require(494),
    c = require(7781),
    h = require(2600);
  function d(e) {
    const t = i.D(e);
    if (null == t) return null;
    const n = new a.A(s.A.Summer, new r.A());
    let d = 0;
    for (; d < t.length;) {
      if (t.length - d < 2) return null;
      let e = t[d + 0] | (t[d + 1] << 8);
      d += 2;
      let i = null;
      if ((40 == e && ((e = l.A.Slope), (i = l.A.PillarTopSlope)), !(e in l.A))) return null;
      if (t.length - d < 4) return null;
      const r = t[d + 0] | (t[d + 1] << 8) | (t[d + 2] << 16) | (t[d + 3] << 24);
      d += 4;
      for (let a = 0; a < r; ++a) {
        if (t.length - d < 3) return null;
        const s = (t[d + 0] | (t[d + 1] << 8) | (t[d + 2] << 16)) - 2 ** 23;
        if (((d += 3), t.length - d < 3)) return null;
        const l = t[d + 0] | (t[d + 1] << 8) | (t[d + 2] << 16);
        if (((d += 3), t.length - d < 3)) return null;
        const u = (t[d + 0] | (t[d + 1] << 8) | (t[d + 2] << 16)) - 2 ** 23;
        if (((d += 3), t.length - d < 1)) return null;
        const f = 3 & t[d + 0];
        if (((d += 1), f < 0 || f > 3)) return null;
        if (h.bK.includes(e)) return null;
        let p = null;
        (h.l1.includes(e) && (p = a == r - 1 ? 1 : 0),
          null != i && n.addPart(4 * s, l, 4 * u, i, f, c.A.YPositive, o.A.Default, null, null),
          n.addPart(4 * s, l, 4 * u, e, f, c.A.YPositive, o.A.Default, null, p));
      }
    }
    return n;
  }
  function u(e) {
    if (!e.startsWith("v1n")) return null;
    const t = e.substring(3, 5),
      n = i.D(t);
    if (null == n) return null;
    if (1 != n.length) return null;
    const r = n[0],
      a = e.substring(5, 5 + r);
    let s;
    try {
      s = decodeURIComponent(a);
    } catch (e) {
      return (console.warn(e), null);
    }
    const o = d(e.substring(5 + r));
    return null == o
      ? null
      : {
          trackMetadata: {
            name: s,
            author: null,
            lastModified: null,
          },
          trackData: o,
        };
  }
};

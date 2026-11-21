export default (module, exports, require) => {
  "use strict";

  require.d(exports, {
    U: () => d,
    _: () => h,
  });
  var i = require(7929),
    r = require(9117),
    a = require(7852),
    s = require(2498),
    o = require(494),
    l = require(7781),
    c = require(2600);
  function h(e) {
    if ("object" != typeof e || null == e) return null;
    if (!("parts" in e) || "object" != typeof e.parts || null == e.parts) return null;
    const t = e.parts,
      n = new r.A(a.A.Summer, new i.A()),
      h = Object.keys(t);
    for (const e of h) {
      const i = parseInt(e, 10);
      if (!(i in o.A)) return null;
      {
        const e = t[i];
        if (!Array.isArray(e)) return null;
        if (e.length % 4 != 0) return null;
        for (let t = 0; t < e.length; t += 4) {
          const r = e[t + 0],
            a = e[t + 1],
            o = e[t + 2],
            h = e[t + 3];
          if ("number" != typeof r || "number" != typeof a || "number" != typeof o || "number" != typeof h) return null;
          if (!(
            Number.isSafeInteger(r) &&
            Number.isSafeInteger(a) &&
            Number.isSafeInteger(o) &&
            Number.isSafeInteger(h)
          ))
            return null;
          if (!(h >= 0 && h <= 3 && Math.abs(r) <= 1e9 && a >= 0 && a <= 1e9 && Math.abs(o) <= 1e9)) return null;
          {
            if (c.bK.includes(i)) return null;
            let d = null;
            (c.l1.includes(i) && (d = t / 4 == e.length / 4 - 1 ? 1 : 0),
              n.addPart(4 * r, a, 4 * o, i, h, l.A.YPositive, s.A.Default, null, d));
          }
        }
      }
    }
    return n;
  }
  function d(e) {
    let t, n;
    try {
      t = JSON.parse(e);
    } catch (e) {
      return (console.warn(e), null);
    }
    if ("object" != typeof t || null == t) return null;
    if (!("name" in t) || "string" != typeof t.name) return null;
    if (!("track" in t) || "string" != typeof t.track) return null;
    try {
      n = JSON.parse(t.track);
    } catch (e) {
      return (console.warn(e), null);
    }
    const i = h(n);
    return null == i
      ? null
      : {
          trackMetadata: {
            name: t.name,
            author: null,
            lastModified: null,
          },
          trackData: i,
        };
  }
};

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
    const y = [];
    for (; n < t.length;) {
      if (t.length - n < 1) return null;
      let e = t[n + 0];
      n += 1;
      let i = null;
      if (
        (40 == e
          ? ((e = s.A.Slope), (i = s.A.PillarTopSlope))
          : 84 == e
            ? ((e = s.A.Slope), (i = s.A.PillarShortSlope))
            : 99 == e
              ? ((e = s.A.PlaneSlope), (i = s.A.PillarTopSlope))
              : 100 == e && ((e = s.A.PlaneSlope), (i = s.A.PillarShortSlope)),
        !(e in s.A))
      )
        return null;
      if (t.length - n < 4) return null;
      const r = t[n + 0] | (t[n + 1] << 8) | (t[n + 2] << 16) | (t[n + 3] << 24);
      n += 4;
      for (let a = 0; a < r; ++a) {
        if (t.length - n < m) return null;
        let r = 0;
        for (let e = 0; e < m; ++e) r |= t[n + e] << (8 * e);
        if (((r += f), (n += m), t.length - n < v)) return null;
        let a = 0;
        for (let e = 0; e < v; ++e) a |= t[n + e] << (8 * e);
        if (((a += p), (n += v), t.length - n < A)) return null;
        let s = 0;
        for (let e = 0; e < A; ++e) s |= t[n + e] << (8 * e);
        if (((s += g), (n += A), t.length - n < 1)) return null;
        const l = t[n + 0];
        if (((n += 1), l < 0 || l > 3)) return null;
        if (t.length - n < 1) return null;
        const h = t[n + 0];
        if (((n += 1), !(h in c.A))) return null;
        if (t.length - n < 1) return null;
        const u = t[n + 0];
        if (((n += 1), !(u in o.A))) return null;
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
        (null != i &&
          y.push({
            x: r,
            y: a,
            z: s,
            partId: i,
            rotation: l,
            rotationAxis: h,
            color: u,
            checkpointOrder: null,
            startOrder: null,
          }),
          y.push({
            x: r,
            y: a,
            z: s,
            partId: e,
            rotation: l,
            rotationAxis: h,
            color: u,
            checkpointOrder: b,
            startOrder: w,
          }));
      }
    }
    let b = null,
      w = null;
    for (let e = 0; e < y.length; ++e) {
      const t = y[e];
      null != t.startOrder && (null == w || t.startOrder >= w) && ((b = e), (w = t.startOrder));
    }
    for (let e = 0; e < y.length; ++e) {
      const t = y[e];
      let n = null;
      (null != t.startOrder && (n = e == b ? 1 : 0),
        u.addPart(t.x, t.y, t.z, t.partId, t.rotation, t.rotationAxis, t.color, t.checkpointOrder, n));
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
    const t = "PolyTrack1";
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
    const h = c[0];
    if (c.length < 1 + h) return null;
    const d = new TextDecoder("utf-8").decode(c.subarray(1, 1 + h)),
      f = c[1 + h];
    if (c.length < 1 + h + 1 + f) return null;
    let p;
    p = f > 0 ? new TextDecoder("utf-8").decode(c.subarray(1 + h + 1, 1 + h + 1 + f)) : null;
    const g = u(1 + h + 1 + f, c);
    return null == g
      ? null
      : {
          trackMetadata: {
            name: d,
            author: p,
            lastModified: null,
          },
          trackData: g,
        };
  }
};

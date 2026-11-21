export default (module, exports, require) => {
  "use strict";

  require.d(exports, {
    A: () => M,
  });
  var i,
    r,
    a,
    s,
    o,
    l,
    c,
    h,
    d = require(1635),
    u = require(3075),
    f = require(1312),
    p = require(4922),
    g = require(7754),
    m = require(7775),
    v = require(2849),
    A = require(1648),
    y = require(8063),
    b = require(11),
    w = require(6582),
    x = require(3080),
    k = require(6762),
    S = require(7852),
    T = require(2600),
    E = require(5494);
  ((r = new WeakMap()),
    (a = new WeakMap()),
    (s = new WeakMap()),
    (o = new WeakMap()),
    (l = new WeakMap()),
    (i = new WeakSet()),
    (c = function () {
      let e = -1 / 0,
        t = null;
      for (const n of (0, d.gn)(this, o, "f")) {
        const i = (0, d.gn)(this, l, "f").get(n);
        if (null == i) throw new Error("Part list does not exist");
        const r = (0, T.Hw)(n).startOffset;
        if (i.length > 0 && null != r)
          for (const n of i) {
            if (null == n.startOrder) throw new Error("Start part has no start order");
            n.startOrder >= e &&
              ((e = n.startOrder),
              (t = {
                part: n,
                startOffset: r,
              }));
          }
      }
      return null != t
        ? {
            x: t.part.x,
            y: t.part.y,
            z: t.part.z,
            rotation: t.part.rotation,
            rotationAxis: t.part.rotationAxis,
            startOffset: t.startOffset.clone(),
          }
        : null;
    }),
    (h = function () {
      const e = [];
      (e.push((0, d.gn)(this, a, "f")), e.push((0, d.gn)(this, s, "f").representation));
      let t = 1 / 0,
        n = 1 / 0,
        i = 1 / 0,
        r = -1 / 0,
        c = -1 / 0,
        h = -1 / 0;
      for (const [, e] of (0, d.gn)(this, l, "f"))
        for (const a of e)
          ((t = Math.min(a.x, t)),
            (n = Math.min(a.y, n)),
            (i = Math.min(a.z, i)),
            (r = Math.max(a.x, r)),
            (c = Math.max(a.y, c)),
            (h = Math.max(a.z, h)));
      (Number.isFinite(t) &&
        Number.isFinite(n) &&
        Number.isFinite(i) &&
        Number.isFinite(r) &&
        Number.isFinite(c) &&
        Number.isFinite(h)) ||
        ((t = 0), (n = 0), (i = 0), (r = 0), (c = 0), (h = 0));
      const u = r - t + 1,
        f = c - n + 1,
        p = h - i + 1,
        g = Math.max(1, Math.min(4, Math.ceil(Math.log2(u + 1) / 8))),
        m = Math.max(1, Math.min(4, Math.ceil(Math.log2(f + 1) / 8))),
        v = Math.max(1, Math.min(4, Math.ceil(Math.log2(p + 1) / 8)));
      e.push(
        255 & t,
        (t >>> 8) & 255,
        (t >>> 16) & 255,
        (t >>> 24) & 255,
        255 & n,
        (n >>> 8) & 255,
        (n >>> 16) & 255,
        (n >>> 24) & 255,
        255 & i,
        (i >>> 8) & 255,
        (i >>> 16) & 255,
        (i >>> 24) & 255,
        255 & (g | (m << 2) | (v << 4)),
      );
      for (const r of (0, d.gn)(this, o, "f")) {
        const a = (0, d.gn)(this, l, "f").get(r);
        if (null == a) throw new Error("Part list does not exist");
        if (r < 0 || r > 255) throw new Error("Part id is out of range");
        const s = a.length;
        e.push(255 & r, 255 & s, (s >>> 8) & 255, (s >>> 16) & 255, (s >>> 24) & 255);
        for (const s of a) {
          const a = s.x - t,
            o = s.y - n,
            l = s.z - i;
          if (
            (1 == g
              ? e.push(255 & a)
              : 2 == g
                ? e.push(255 & a, (a >>> 8) & 255)
                : 3 == g
                  ? e.push(255 & a, (a >>> 8) & 255, (a >>> 16) & 255)
                  : 4 == g && e.push(255 & a, (a >>> 8) & 255, (a >>> 16) & 255, (a >>> 24) & 255),
            1 == m
              ? e.push(255 & o)
              : 2 == m
                ? e.push(255 & o, (o >>> 8) & 255)
                : 3 == m
                  ? e.push(255 & o, (o >>> 8) & 255, (o >>> 16) & 255)
                  : 4 == m && e.push(255 & o, (o >>> 8) & 255, (o >>> 16) & 255, (o >>> 24) & 255),
            1 == v
              ? e.push(255 & l)
              : 2 == v
                ? e.push(255 & l, (l >>> 8) & 255)
                : 3 == v
                  ? e.push(255 & l, (l >>> 8) & 255, (l >>> 16) & 255)
                  : 4 == v && e.push(255 & l, (l >>> 8) & 255, (l >>> 16) & 255, (l >>> 24) & 255),
            e.push(255 & ((3 & s.rotation) | ((7 & s.rotationAxis) << 2)), 255 & s.color),
            T.bK.includes(r))
          ) {
            if (null == s.checkpointOrder) throw new Error("Checkpoint has no checkpoint order");
            e.push(255 & s.checkpointOrder, (s.checkpointOrder >>> 8) & 255);
          }
          if (T.l1.includes(r)) {
            if (null == s.startOrder) throw new Error("Start has no start order");
            e.push(
              255 & s.startOrder,
              (s.startOrder >>> 8) & 255,
              (s.startOrder >>> 16) & 255,
              (s.startOrder >>> 24) & 255,
            );
          }
        }
      }
      return new Uint8Array(e);
    }));
  const M = class {
    constructor(e, t) {
      (i.add(this),
        r.set(this, null),
        a.set(this, void 0),
        s.set(this, void 0),
        o.set(this, []),
        l.set(this, new Map()),
        (0, d.GG)(this, a, e, "f"),
        (0, d.GG)(this, s, t.clone(), "f"));
    }
    get environment() {
      return (0, d.gn)(this, a, "f");
    }
    set environment(e) {
      ((0, d.GG)(this, r, null, "f"), (0, d.GG)(this, a, e, "f"));
    }
    get sunDirection() {
      return (0, d.gn)(this, s, "f").clone();
    }
    set sunDirection(e) {
      ((0, d.GG)(this, r, null, "f"), (0, d.GG)(this, s, e.clone(), "f"));
    }
    get numberOfParts() {
      let e = 0;
      for (const t of (0, d.gn)(this, l, "f").values()) e += t.length;
      return e;
    }
    addPart(e, t, n, i, a, s, c, h, u) {
      (0, d.GG)(this, r, null, "f");
      const f = {
          x: e,
          y: t,
          z: n,
          rotation: a,
          rotationAxis: s,
          color: c,
          checkpointOrder: h,
          startOrder: u,
        },
        p = (0, d.gn)(this, l, "f").get(i);
      if (null != p) {
        let e = 0,
          t = p.length;
        for (; e < t;) {
          const n = (e + t) >>> 1,
            i = p[n];
          (f.x - i.x ||
            f.y - i.y ||
            f.z - i.z ||
            f.rotation - i.rotation ||
            f.rotationAxis - i.rotationAxis ||
            f.color - i.color ||
            (f.checkpointOrder ?? -1) - (i.checkpointOrder ?? -1) ||
            (f.startOrder ?? -1) - (i.startOrder ?? -1)) < 0
            ? (t = n)
            : (e = n + 1);
        }
        p.splice(e, 0, f);
      } else {
        (0, d.gn)(this, l, "f").set(i, [f]);
        let e = 0,
          t = (0, d.gn)(this, o, "f").length;
        for (; e < t;) {
          const n = (e + t) >>> 1;
          (0, d.gn)(this, o, "f")[n] < i ? (e = n + 1) : (t = n);
        }
        (0, d.gn)(this, o, "f").splice(e, 0, i);
      }
    }
    forEachPart(e) {
      for (const t of (0, d.gn)(this, o, "f")) {
        const n = (0, d.gn)(this, l, "f").get(t);
        if (null == n) throw new Error("Part list does not exist");
        for (const i of n) e(i.x, i.y, i.z, t, i.rotation, i.rotationAxis, i.color, i.checkpointOrder, i.startOrder);
      }
    }
    getId() {
      return (
        (0, d.GG)(this, r, (0, d.gn)(this, r, "f") ?? (0, f.sha256)((0, d.gn)(this, i, "m", h).call(this)), "f"),
        (0, d.gn)(this, r, "f")
      );
    }
    getBounds() {
      let e = 1 / 0,
        t = 1 / 0,
        n = -1 / 0,
        i = -1 / 0;
      return (
        this.forEachPart((r, a, s) => {
          ((e = Math.min(r, e)), (t = Math.min(s, t)), (n = Math.max(r, n)), (i = Math.max(s, i)));
        }),
        Number.isFinite(e) && Number.isFinite(t) && Number.isFinite(n) && Number.isFinite(i)
          ? {
              min: new p.I9Y(e, t),
              max: new p.I9Y(n, i),
            }
          : {
              min: new p.I9Y(),
              max: new p.I9Y(),
            }
      );
    }
    hasStartingPoint() {
      return null != (0, d.gn)(this, i, "m", c).call(this);
    }
    getStartTransform() {
      const e = (0, d.gn)(this, i, "m", c).call(this);
      if (null != e) {
        const t = E.hT(e.rotation, e.rotationAxis).multiply(new p.PTz().setFromEuler(new p.O9p(0, Math.PI, 0))),
          n = e.startOffset;
        return (
          n.applyQuaternion(t),
          {
            position: new p.Pq0(e.x * k.A.partSize + n.x, e.y * k.A.partSize + n.y, e.z * k.A.partSize + n.z),
            quaternion: t,
          }
        );
      }
      return null;
    }
    toSaveString() {
      const e = (0, d.gn)(this, i, "m", h).call(this),
        t = new u.Ay.Deflate({
          level: 9,
          windowBits: 9,
          memLevel: 9,
        });
      t.push(e, !0);
      const n = g.l(t.result),
        r = new u.Ay.Deflate({
          level: 9,
          windowBits: 15,
          memLevel: 9,
        });
      return (r.push(n, !0), g.l(r.result));
    }
    toExportString(e) {
      const t = new TextEncoder().encode(e.name);
      let n, r;
      null != e.author ? ((r = new TextEncoder().encode(e.author)), (n = r.length)) : ((r = null), (n = 0));
      const a = [];
      if (null == e.lastModified) a.push(0);
      else {
        a.push(1);
        const t = Math.floor(e.lastModified.getTime() / 1e3);
        a.push(255 & t, (t >>> 8) & 255, (t >>> 16) & 255, (t >>> 24) & 255);
      }
      const s = new Uint8Array(1 + t.length + 1 + n + a.length);
      ((s[0] = t.length),
        s.set(t, 1),
        (s[1 + t.length] = n),
        null != r && s.set(r, 1 + t.length + 1),
        s.set(a, 1 + t.length + 1 + n));
      const o = (0, d.gn)(this, i, "m", h).call(this),
        l = new u.Ay.Deflate({
          level: 9,
          windowBits: 9,
          memLevel: 9,
        });
      (l.push(s, !1), l.push(o, !0));
      const c = g.l(l.result),
        f = new u.Ay.Deflate({
          level: 9,
          windowBits: 15,
          memLevel: 9,
        });
      return (f.push(c, !0), "PolyTrack2" + g.l(f.result));
    }
    static fromSaveString(e) {
      const t = w._(e);
      if (null != t) return t;
      const n = b._(e);
      if (null != n) return n;
      const i = y._(e);
      if (null != i) return i;
      const r = A._(e);
      if (null != r) return r;
      const a = v._(e);
      if (null != a) return a;
      const s = m._(e);
      return null != s ? s : null;
    }
    static fromExportString(e) {
      const t = e.replace(/\s+/g, ""),
        n = w.U(t);
      if (null != n) return n;
      const i = b.U(t);
      if (null != i) return i;
      const r = y.U(t);
      if (null != r) return r;
      const a = A.U(t);
      if (null != a) return a;
      const s = v.U(t);
      if (null != s) return s;
      const o = m.U(e);
      return null != o ? o : null;
    }
    createThumbnail() {
      let e = 1 / 0,
        t = 1 / 0,
        n = -1 / 0,
        i = -1 / 0;
      (this.forEachPart((r, a, s, o, l, c) => {
        (0, T.Hw)(o)
          .tiles.rotated(l, c)
          .forEach((a, o, l) => {
            ((e = Math.min(e, Math.floor((r + a - 2) / 4))),
              (t = Math.min(t, Math.floor((s + l - 2) / 4))),
              (n = Math.max(n, Math.floor((r + a - 2) / 4))),
              (i = Math.max(i, Math.floor((s + l - 2) / 4))));
          });
      }),
        (Number.isFinite(e) && Number.isFinite(t) && Number.isFinite(n) && Number.isFinite(i)) ||
          ((e = 0), (t = 0), (n = 0), (i = 0)));
      const r = 10,
        a = n - e + 1;
      a <= r && ((n += Math.ceil((r - a) / 2)), (e -= Math.ceil((r - a) / 2)));
      const s = i - t + 1;
      s <= r && ((i += Math.ceil((r - s) / 2)), (t -= Math.ceil((r - s) / 2)));
      const o = document.createElement("canvas");
      ((o.width = Math.min(1024, n - e + 1)), (o.height = Math.min(1024, i - t + 1)));
      const l = o.getContext("2d");
      if (null == l) throw new Error("Failed to get canvas context");
      const c = l.createImageData(o.width, o.height),
        h = [],
        d = [],
        u = [];
      let f, p, g;
      switch (this.environment) {
        case S.A.Summer:
          ((f = 255), (p = 255), (g = 255));
          break;
        case S.A.Winter:
          ((f = 190), (p = 216), (g = 247));
          break;
        case S.A.Desert:
          ((f = 237), (p = 226), (g = 175));
      }
      this.forEachPart((n, i, r, a, s, l) => {
        const m = (0, T.Hw)(a);
        m.tiles.rotated(s, l).forEach((i, a, s) => {
          const l = Math.floor((n + i - 2) / 4) - e,
            v = Math.floor((r + s - 2) / 4) - t,
            A = 4 * (l + v * o.width);
          ((c.data[A + 0] = f),
            (c.data[A + 1] = p),
            (c.data[A + 2] = g),
            (c.data[A + 3] = 255),
            null != m.startOffset
              ? d.push([l, v])
              : null != m.detector && m.detector.type == x.A.Checkpoint
                ? h.push([l, v])
                : null != m.detector && m.detector.type == x.A.Finish && u.push([l, v]));
        });
      });
      for (const [e, t] of h)
        ((c.data[4 * (e + t * o.width) + 0] = 226),
          (c.data[4 * (e + t * o.width) + 1] = 192),
          (c.data[4 * (e + t * o.width) + 2] = 38),
          (c.data[4 * (e + t * o.width) + 3] = 255));
      for (const [e, t] of d)
        ((c.data[4 * (e + t * o.width) + 0] = 51),
          (c.data[4 * (e + t * o.width) + 1] = 140),
          (c.data[4 * (e + t * o.width) + 2] = 224),
          (c.data[4 * (e + t * o.width) + 3] = 255));
      for (const [e, t] of u)
        ((c.data[4 * (e + t * o.width) + 0] = 209),
          (c.data[4 * (e + t * o.width) + 1] = 41),
          (c.data[4 * (e + t * o.width) + 2] = 41),
          (c.data[4 * (e + t * o.width) + 3] = 255));
      return (l.putImageData(c, 0, 0), o);
    }
  };
};

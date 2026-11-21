export default (module, exports, require) => {
  "use strict";

  require.d(exports, {
    A: () => A,
  });
  var i,
    r,
    a,
    s,
    o,
    l,
    c,
    h,
    d,
    u,
    f,
    p = require(1635),
    g = require(3075),
    m = require(6551);
  class v {
    constructor(e) {
      (i.add(this),
        a.set(this, []),
        s.set(this, []),
        o.set(this, []),
        l.set(this, []),
        c.set(this, []),
        h.set(this, null),
        null != e &&
          ((0, p.GG)(this, a, e.up, "f"),
          (0, p.GG)(this, s, e.right, "f"),
          (0, p.GG)(this, o, e.down, "f"),
          (0, p.GG)(this, l, e.left, "f"),
          (0, p.GG)(this, c, e.reset, "f")));
    }
    recordFrame(e, t) {
      if (e > r.maxFrames) throw new Error("Frame number exceeds maximum frame count.");
      if (null != (0, p.gn)(this, h, "f") && e <= (0, p.gn)(this, h, "f"))
        throw new Error("Frame number must be greater than the previous recorded frame.");
      (0, p.GG)(this, h, e, "f");
      const n = (0, p.gn)(this, a, "f").length % 2 != 0,
        i = (0, p.gn)(this, s, "f").length % 2 != 0,
        d = (0, p.gn)(this, o, "f").length % 2 != 0,
        u = (0, p.gn)(this, l, "f").length % 2 != 0,
        f = (0, p.gn)(this, c, "f").length % 2 != 0;
      (t.up != n && (0, p.gn)(this, a, "f").push(e),
        t.right != i && (0, p.gn)(this, s, "f").push(e),
        t.down != d && (0, p.gn)(this, o, "f").push(e),
        t.left != u && (0, p.gn)(this, l, "f").push(e),
        t.reset != f && (0, p.gn)(this, c, "f").push(e));
    }
    getFrame(e) {
      return {
        up: ((0, p.gn)(this, i, "m", d).call(this, e, (0, p.gn)(this, a, "f")) + 1) % 2 != 0,
        right: ((0, p.gn)(this, i, "m", d).call(this, e, (0, p.gn)(this, s, "f")) + 1) % 2 != 0,
        down: ((0, p.gn)(this, i, "m", d).call(this, e, (0, p.gn)(this, o, "f")) + 1) % 2 != 0,
        left: ((0, p.gn)(this, i, "m", d).call(this, e, (0, p.gn)(this, l, "f")) + 1) % 2 != 0,
        reset: ((0, p.gn)(this, i, "m", d).call(this, e, (0, p.gn)(this, c, "f")) + 1) % 2 != 0,
      };
    }
    serialize() {
      const e = new Uint8Array(
        3 +
          3 * (0, p.gn)(this, a, "f").length +
          3 +
          3 * (0, p.gn)(this, s, "f").length +
          3 +
          3 * (0, p.gn)(this, o, "f").length +
          3 +
          3 * (0, p.gn)(this, l, "f").length +
          3 +
          3 * (0, p.gn)(this, c, "f").length,
      );
      ((0, p.gn)(this, i, "m", u).call(
        this,
        (0, p.gn)(this, a, "f"),
        e.subarray(0, 3 + 3 * (0, p.gn)(this, a, "f").length),
      ),
        (0, p.gn)(this, i, "m", u).call(
          this,
          (0, p.gn)(this, s, "f"),
          e.subarray(
            3 + 3 * (0, p.gn)(this, a, "f").length,
            3 + 3 * (0, p.gn)(this, a, "f").length + 3 + 3 * (0, p.gn)(this, s, "f").length,
          ),
        ),
        (0, p.gn)(this, i, "m", u).call(
          this,
          (0, p.gn)(this, o, "f"),
          e.subarray(
            3 + 3 * (0, p.gn)(this, a, "f").length + 3 + 3 * (0, p.gn)(this, s, "f").length,
            3 +
              3 * (0, p.gn)(this, a, "f").length +
              3 +
              3 * (0, p.gn)(this, s, "f").length +
              3 +
              3 * (0, p.gn)(this, o, "f").length,
          ),
        ),
        (0, p.gn)(this, i, "m", u).call(
          this,
          (0, p.gn)(this, l, "f"),
          e.subarray(
            3 +
              3 * (0, p.gn)(this, a, "f").length +
              3 +
              3 * (0, p.gn)(this, s, "f").length +
              3 +
              3 * (0, p.gn)(this, o, "f").length,
            3 +
              3 * (0, p.gn)(this, a, "f").length +
              3 +
              3 * (0, p.gn)(this, s, "f").length +
              3 +
              3 * (0, p.gn)(this, o, "f").length +
              3 +
              3 * (0, p.gn)(this, l, "f").length,
          ),
        ),
        (0, p.gn)(this, i, "m", u).call(
          this,
          (0, p.gn)(this, c, "f"),
          e.subarray(
            3 +
              3 * (0, p.gn)(this, a, "f").length +
              3 +
              3 * (0, p.gn)(this, s, "f").length +
              3 +
              3 * (0, p.gn)(this, o, "f").length +
              3 +
              3 * (0, p.gn)(this, l, "f").length,
            3 +
              3 * (0, p.gn)(this, a, "f").length +
              3 +
              3 * (0, p.gn)(this, s, "f").length +
              3 +
              3 * (0, p.gn)(this, o, "f").length +
              3 +
              3 * (0, p.gn)(this, l, "f").length +
              3 +
              3 * (0, p.gn)(this, c, "f").length,
          ),
        ));
      const t = new g.Ay.Deflate({
        level: 9,
      });
      return (t.push(new Uint8Array(e), !0), m.l(t.result));
    }
    static deserialize(e) {
      const t = m.D(e);
      if (null == t) return null;
      const n = new g.Ay.Inflate();
      if ((n.push(t, !0), n.err)) return null;
      const i = n.result;
      if (!(i instanceof Uint8Array)) return null;
      const a = (0, p.gn)(r, r, "m", f).call(r, i);
      if (null == a) return null;
      const s = (0, p.gn)(r, r, "m", f).call(r, i.subarray(3 + 3 * a.length));
      if (null == s) return null;
      const o = (0, p.gn)(r, r, "m", f).call(r, i.subarray(3 + 3 * a.length + 3 + 3 * s.length));
      if (null == o) return null;
      const l = (0, p.gn)(r, r, "m", f).call(r, i.subarray(3 + 3 * a.length + 3 + 3 * s.length + 3 + 3 * o.length));
      if (null == l) return null;
      const c = (0, p.gn)(r, r, "m", f).call(
        r,
        i.subarray(3 + 3 * a.length + 3 + 3 * s.length + 3 + 3 * o.length + 3 + 3 * l.length),
      );
      return null == c
        ? null
        : new r({
            up: a,
            right: s,
            down: o,
            left: l,
            reset: c,
          });
    }
  }
  ((r = v),
    (a = new WeakMap()),
    (s = new WeakMap()),
    (o = new WeakMap()),
    (l = new WeakMap()),
    (c = new WeakMap()),
    (h = new WeakMap()),
    (i = new WeakSet()),
    (d = function (e, t) {
      let n = -1;
      for (let i = 0; i < t.length; ++i) {
        const r = t[i];
        if (r == e) {
          n = i;
          break;
        }
        if (r > e) break;
        n = i;
      }
      return n;
    }),
    (u = function (e, t) {
      ((t[0] = 255 & e.length), (t[1] = (e.length >>> 8) & 255), (t[2] = (e.length >>> 16) & 255));
      for (let n = 0; n < e.length; ++n) {
        let i;
        ((i = 0 == n ? e[n] : e[n] - e[n - 1]),
          (t[3 + 3 * n] = 255 & i),
          (t[3 + 3 * n + 1] = (i >>> 8) & 255),
          (t[3 + 3 * n + 2] = (i >>> 16) & 255));
      }
    }),
    (f = function (e) {
      if (e.length < 3) return null;
      const t = e[0] | (e[1] << 8) | (e[2] << 16);
      if (e.length < 3 + 3 * t) return null;
      const n = [];
      for (let i = 0; i < t; ++i) {
        const t = e[3 + 3 * i] | (e[3 + 3 * i + 1] << 8) | (e[3 + 3 * i + 2] << 16);
        0 == i ? n.push(t) : n.push(n[i - 1] + t);
      }
      return n;
    }),
    (v.maxFrames = 5999999));
  const A = v;
};

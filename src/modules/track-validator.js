export default (module, exports, require) => {
  "use strict";

  require.d(exports, {
    A: () => R,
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
    p,
    g,
    m,
    v,
    A = require(1635),
    y = require(4922),
    b = require(9117),
    w = require(3080),
    x = require(2498),
    k = require(7852),
    S = require(7929),
    T = require(5494),
    E = require(5287),
    M = require(8482);
  class _ {
    constructor(e, t, n, i, r, a, s, o, l, c) {
      if (
        ((this.checkpointOrder = null),
        (this.startOrder = null),
        (this.x = e),
        (this.y = t),
        (this.z = n),
        (this.rotation = i),
        (this.rotationAxis = r),
        (this.color = a),
        (this.trackPartData = s),
        (this.matrix = o),
        (this.checkpointOrder = l),
        (this.startOrder = c),
        null != s.configuration.detector && s.configuration.detector.type == w.A.Checkpoint)
      ) {
        if (null == l) throw new Error("Checkpoint has no checkpoint order");
      } else if (null != l) throw new Error("Non-checkpoint has checkpoint order");
      if (null != s.configuration.startOffset && null == c) throw new Error("Start part has no start order");
      if (null == s.configuration.startOffset && null != c) throw new Error("Non-start part has start order");
    }
  }
  class C {
    constructor(e, t, n) {
      (i.add(this),
        r.set(this, void 0),
        a.set(this, void 0),
        s.set(this, void 0),
        (this.environment = k.A.Summer),
        o.set(this, new S.A()),
        l.set(this, []),
        c.set(this, new Map()),
        h.set(this, new Map()),
        d.set(this, {
          min: new y.I9Y(0, 0),
          max: new y.I9Y(0, 0),
        }),
        u.set(this, new Map()),
        f.set(this, null),
        p.set(this, []),
        (0, A.GG)(this, r, e, "f"),
        (0, A.GG)(this, a, t, "f"),
        (0, A.GG)(this, s, n, "f"));
    }
    get sunDirection() {
      return (0, A.gn)(this, o, "f");
    }
    set sunDirection(e) {
      (0, A.GG)(this, o, e.clone(), "f");
    }
    clear() {
      (((0, A.gn)(this, l, "f").length = 0), (0, A.gn)(this, c, "f").clear(), (0, A.gn)(this, h, "f").clear());
      for (const { mesh: e } of (0, A.gn)(this, p, "f")) (e.dispose(), (0, A.gn)(this, r, "f").scene.remove(e));
      (0, A.gn)(this, p, "f").length = 0;
    }
    getPartsWithin(e, t, n, i, r, a) {
      return (0, A.gn)(this, l, "f")
        .filter((s) =>
          s.trackPartData.configuration.tiles.rotated(s.rotation, s.rotationAxis).some((o, l, c) => {
            const h = s.x + o,
              d = s.y + l,
              u = s.z + c;
            return h >= e && h <= i && d >= t && d <= r && u >= n && u <= a;
          }),
        )
        .map((e) => ({
          id: e.trackPartData.configuration.id,
          x: e.x,
          y: e.y,
          z: e.z,
          rotation: e.rotation,
          rotationAxis: e.rotationAxis,
          color: e.color,
          checkpointOrder: e.checkpointOrder,
          startOrder: e.startOrder,
        }));
    }
    getPartsAt(e, t, n) {
      const i = (0, A.gn)(this, c, "f").get(e.toString() + "|" + t.toString() + "|" + n.toString());
      return null == i
        ? []
        : i.map((e) => ({
            id: e.trackPartData.configuration.id,
            x: e.x,
            y: e.y,
            z: e.z,
            rotation: e.rotation,
            rotationAxis: e.rotationAxis,
            color: e.color,
            checkpointOrder: e.checkpointOrder,
            startOrder: e.startOrder,
          }));
    }
    setPart(e, t, n, i, r, a, o, d, f) {
      const p = (0, A.gn)(this, s, "f").getPart(i);
      if (o != x.A.Default && !p.colors.has(o)) throw new Error("Track part color does not exist");
      const g = T.hT(r, a),
        m = new y.Pq0(e * C.partSize, t * C.partSize, n * C.partSize),
        v = new y.kn4().compose(m, g, new y.Pq0(1, 1, 1)),
        b = new _(e, t, n, r, a, o, p, v, d, f);
      (0, A.gn)(this, l, "f").push(b);
      p.configuration.tiles.rotated(r, a).forEach((i, r, a) => {
        const s = (e + i).toString() + "|" + (t + r).toString() + "|" + (n + a).toString();
        if (t + r < 0) throw new Error("Track part below ground");
        {
          const e = (0, A.gn)(this, c, "f").get(s);
          null == e ? (0, A.gn)(this, c, "f").set(s, [b]) : e.push(b);
        }
      });
      const w = (0, A.gn)(this, h, "f").get(i);
      null == w ? (0, A.gn)(this, h, "f").set(i, [b]) : w.push(b);
      const k = (0, A.gn)(this, u, "f").get(i);
      null == k ? (0, A.gn)(this, u, "f").set(i, new Set([o])) : k.add(o);
    }
    deletePartsAt(e, t, n) {
      const r = [],
        a = (0, A.gn)(this, c, "f").get(e.toString() + "|" + t.toString() + "|" + n.toString());
      if (null != a)
        for (let e = 0; e < a.length; ++e) {
          const t = a[e];
          (r.push({
            id: t.trackPartData.configuration.id,
            x: t.x,
            y: t.y,
            z: t.z,
            rotation: t.rotation,
            rotationAxis: t.rotationAxis,
            color: t.color,
            checkpointOrder: t.checkpointOrder,
            startOrder: t.startOrder,
          }),
            (0, A.gn)(this, i, "m", g).call(this, (0, A.gn)(this, l, "f").indexOf(t)),
            --e);
        }
      return r;
    }
    deletePartsWithin(e, t, n, r, a, s) {
      const o = [];
      for (let c = 0; c < (0, A.gn)(this, l, "f").length; ++c) {
        const h = (0, A.gn)(this, l, "f")[c];
        h.trackPartData.configuration.tiles.rotated(h.rotation, h.rotationAxis).some((i, o, l) => {
          const c = h.x + i,
            d = h.y + o,
            u = h.z + l;
          return c >= e && c <= r && d >= t && d <= a && u >= n && u <= s;
        }) &&
          (o.push({
            id: h.trackPartData.configuration.id,
            x: h.x,
            y: h.y,
            z: h.z,
            rotation: h.rotation,
            rotationAxis: h.rotationAxis,
            color: h.color,
            checkpointOrder: h.checkpointOrder,
            startOrder: h.startOrder,
          }),
          (0, A.gn)(this, i, "m", g).call(this, c),
          --c);
      }
      return o;
    }
    deleteSpecificPart(e, t, n, r, a, s) {
      for (let o = 0; o < (0, A.gn)(this, l, "f").length; ++o) {
        const c = (0, A.gn)(this, l, "f")[o];
        if (
          c.trackPartData.configuration.id == e &&
          c.x == t &&
          c.y == n &&
          c.z == r &&
          c.rotation == a &&
          c.rotationAxis == s
        )
          return (
            (0, A.gn)(this, i, "m", g).call(this, o),
            {
              id: c.trackPartData.configuration.id,
              x: c.x,
              y: c.y,
              z: c.z,
              rotation: c.rotation,
              rotationAxis: c.rotationAxis,
              color: c.color,
              checkpointOrder: c.checkpointOrder,
              startOrder: c.startOrder,
            }
          );
      }
      return null;
    }
    getBounds() {
      return (0, A.gn)(this, d, "f");
    }
    refreshMeshes() {
      const e = null != (0, A.gn)(this, f, "f") && (0, A.gn)(this, f, "f") != this.environment;
      let t;
      switch (((0, A.GG)(this, f, this.environment, "f"), this.environment)) {
        case k.A.Summer:
          t = x.A.Summer;
          break;
        case k.A.Winter:
          t = x.A.Winter;
          break;
        case k.A.Desert:
          t = x.A.Desert;
      }
      for (let n = 0; n < (0, A.gn)(this, p, "f").length; ++n) {
        const { trackPartId: i, color: a, mesh: s } = (0, A.gn)(this, p, "f")[n],
          o = (0, A.gn)(this, u, "f").get(i);
        (e || o?.has(a) || (a == t && o?.has(x.A.Default))) &&
          (s.dispose(), (0, A.gn)(this, r, "f").scene.remove(s), (0, A.gn)(this, p, "f").splice(n, 1), --n);
      }
      const n = (0, A.gn)(this, o, "f").getSunPosition(),
        l = new y.IUQ(n.x, n.y, n.z, 0);
      let c = null;
      if (2 == (0, A.gn)(this, a, "f").getSettingInteger(E.A.ShadowQuality))
        switch (this.environment) {
          case k.A.Summer:
            c = new y.Q1f(2511171);
            break;
          case k.A.Winter:
            c = new y.Q1f(7904713);
            break;
          case k.A.Desert:
            c = new y.Q1f(7958351);
        }
      const h = (0, A.gn)(this, r, "f").isTrackShadowsEnabled();
      if (e)
        for (const e of (0, A.gn)(this, s, "f").getAllParts())
          for (const n of e.colors.keys()) (0, A.gn)(this, i, "m", v).call(this, e, n, t, h, c, l);
      else
        for (const [e, n] of (0, A.gn)(this, u, "f").entries()) {
          const r = (0, A.gn)(this, s, "f").getPart(e);
          for (const e of r.colors.keys())
            (n.has(e) || (e == t && n.has(x.A.Default))) && (0, A.gn)(this, i, "m", v).call(this, r, e, t, h, c, l);
        }
      ((0, A.gn)(this, i, "m", m).call(this), (0, A.gn)(this, u, "f").clear());
    }
    getCheckpoints() {
      let e = [];
      const t = (0, A.gn)(this, s, "f").getPartTypesWithDetector(w.A.Checkpoint);
      for (const n of t) {
        const t = (0, A.gn)(this, h, "f").get(n);
        null != t && (e = e.concat(t));
      }
      return e.map((e) => {
        if (null == e.checkpointOrder) throw new Error("Checkpoint has no checkpoint order");
        if (null == e.trackPartData.configuration.detector) throw new Error("Checkpoint has no detector");
        return {
          x: e.x,
          y: e.y,
          z: e.z,
          rotation: e.rotation,
          rotationAxis: e.rotationAxis,
          type: e.trackPartData.configuration.id,
          checkpointOrder: e.checkpointOrder,
          detector: e.trackPartData.configuration.detector,
        };
      });
    }
    getCheckpointOrders() {
      let e = [];
      const t = (0, A.gn)(this, s, "f").getPartTypesWithDetector(w.A.Checkpoint);
      for (const n of t) {
        const t = (0, A.gn)(this, h, "f").get(n);
        null != t && (e = e.concat(t));
      }
      return e.map((e) => {
        if (null == e.checkpointOrder) throw new Error("Checkpoint has no checkpoint order");
        if (null == e.trackPartData.configuration.detector) throw new Error("Checkpoint has no detector");
        return e.checkpointOrder;
      });
    }
    getTotalNumberOfCheckpointIndices() {
      let e = [];
      const t = (0, A.gn)(this, s, "f").getPartTypesWithDetector(w.A.Checkpoint);
      for (const n of t) {
        const t = (0, A.gn)(this, h, "f").get(n);
        null != t && (e = e.concat(t));
      }
      return e.map((e) => e.checkpointOrder).filter((e, t, n) => n.indexOf(e) == t).length;
    }
    getFinishes() {
      let e = [];
      const t = (0, A.gn)(this, s, "f").getPartTypesWithDetector(w.A.Finish);
      for (const n of t) {
        const t = (0, A.gn)(this, h, "f").get(n);
        null != t && (e = e.concat(t));
      }
      return e.map((e) => {
        if (null == e.trackPartData.configuration.detector) throw new Error("Finish has no detector");
        return {
          x: e.x,
          y: e.y,
          z: e.z,
          rotation: e.rotation,
          rotationAxis: e.rotationAxis,
          type: e.trackPartData.configuration.id,
          detector: e.trackPartData.configuration.detector,
        };
      });
    }
    getStart() {
      let e = -1 / 0,
        t = null;
      for (const [n, i] of (0, A.gn)(this, h, "f")) {
        const r = (0, A.gn)(this, s, "f").getPartStartOffset(n);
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
            startOffset: t.startOffset,
          }
        : null;
    }
    getStartTransform() {
      const e = this.getStart();
      if (null != e) {
        const t = T.hT(e.rotation, e.rotationAxis).multiply(new y.PTz().setFromEuler(new y.O9p(0, Math.PI, 0))),
          n = e.startOffset;
        return (
          n.applyQuaternion(t),
          {
            position: new y.Pq0(e.x * C.partSize + n.x, e.y * C.partSize + n.y, e.z * C.partSize + n.z),
            quaternion: t,
          }
        );
      }
      return null;
    }
    getNextStartOrder() {
      let e = 0;
      for (const [t, n] of (0, A.gn)(this, h, "f")) {
        const i = (0, A.gn)(this, s, "f").getPartStartOffset(t);
        if (n.length > 0 && null != i)
          for (const t of n) {
            if (null == t.startOrder) throw new Error("Start part has no start order");
            e = Math.max(e, t.startOrder + 1);
          }
      }
      return e;
    }
    getTrackData() {
      const e = new b.A(this.environment, (0, A.gn)(this, o, "f"));
      for (const t of (0, A.gn)(this, l, "f"))
        e.addPart(
          t.x,
          t.y,
          t.z,
          t.trackPartData.configuration.id,
          t.rotation,
          t.rotationAxis,
          t.color,
          t.checkpointOrder,
          t.startOrder,
        );
      return e;
    }
    loadTrackData(e) {
      return (
        this.clear(),
        (this.environment = e.environment),
        (this.sunDirection = e.sunDirection.clone()),
        e.forEachPart((e, t, n, i, r, a, s, o, l) => {
          this.setPart(e, t, n, i, r, a, s, o, l);
        }),
        !0
      );
    }
  }
  ((r = new WeakMap()),
    (a = new WeakMap()),
    (s = new WeakMap()),
    (o = new WeakMap()),
    (l = new WeakMap()),
    (c = new WeakMap()),
    (h = new WeakMap()),
    (d = new WeakMap()),
    (u = new WeakMap()),
    (f = new WeakMap()),
    (p = new WeakMap()),
    (i = new WeakSet()),
    (g = function (e) {
      if (e < 0 || e >= (0, A.gn)(this, l, "f").length) throw new Error("Track part index out of bounds");
      const t = (0, A.gn)(this, l, "f")[e];
      (0, A.gn)(this, l, "f").splice(e, 1);
      t.trackPartData.configuration.tiles.rotated(t.rotation, t.rotationAxis).forEach((e, n, i) => {
        const r = (t.x + e).toString() + "|" + (t.y + n).toString() + "|" + (t.z + i).toString(),
          a = (0, A.gn)(this, c, "f").get(r);
        if (null == a) throw new Error("Track part section missing");
        {
          const e = a.indexOf(t);
          if (!(e >= 0)) throw new Error("Track part missing from parts by position map");
          (a.splice(e, 1), 0 == a.length && (0, A.gn)(this, c, "f").delete(r));
        }
      });
      const n = (0, A.gn)(this, h, "f").get(t.trackPartData.configuration.id);
      if (null == n) throw new Error("Track part type is missing from parts by type map");
      for (let e = 0; e < n.length; ++e) {
        if (n[e] == t) {
          n.splice(e, 1);
          break;
        }
        if (e == n.length - 1) throw new Error("Track part is missing from parts by type map");
      }
      const i = (0, A.gn)(this, u, "f").get(t.trackPartData.configuration.id);
      null == i ? (0, A.gn)(this, u, "f").set(t.trackPartData.configuration.id, new Set([t.color])) : i.add(t.color);
    }),
    (m = function () {
      let e = 1 / 0,
        t = 1 / 0,
        n = -1 / 0,
        i = -1 / 0;
      for (const r of (0, A.gn)(this, l, "f"))
        ((e = Math.min(r.x, e)), (t = Math.min(r.z, t)), (n = Math.max(r.x, n)), (i = Math.max(r.z, i)));
      Number.isFinite(e) && Number.isFinite(t) && Number.isFinite(n) && Number.isFinite(i)
        ? (0, A.GG)(
            this,
            d,
            {
              min: new y.I9Y(e, t),
              max: new y.I9Y(n, i),
            },
            "f",
          )
        : (0, A.GG)(
            this,
            d,
            {
              min: new y.I9Y(),
              max: new y.I9Y(),
            },
            "f",
          );
    }),
    (v = function (e, t, n, i, a, s) {
      const o = [];
      for (const i of (0, A.gn)(this, l, "f")) {
        let r = i.color;
        (r == x.A.Default && (r = n), i.trackPartData == e && r == t && o.push(i));
      }
      if (o.length > 0) {
        const n = e.colors.get(t);
        if (null == n) throw new Error("Mesh is not loaded");
        const l = new y.ZLX(n.geometry, n.material, o.length);
        ((l.matrixAutoUpdate = !1),
          (l.matrixWorldAutoUpdate = !1),
          (l.frustumCulled = !1),
          (l.castShadow = i),
          (l.receiveShadow = !0));
        for (let e = 0; e < o.length; ++e) l.setMatrixAt(e, o[e].matrix);
        if (
          ((0, A.gn)(this, r, "f").scene.add(l),
          (0, A.gn)(this, p, "f").push({
            trackPartId: e.configuration.id,
            color: t,
            mesh: l,
          }),
          null != a)
        ) {
          const n = new M.t(l, a);
          (n.update(new y.Zcv(new y.Pq0(0, 1, 0), 0), s),
            (0, A.gn)(this, r, "f").scene.add(n),
            (0, A.gn)(this, p, "f").push({
              trackPartId: e.configuration.id,
              color: t,
              mesh: n,
            }));
        }
      }
    }),
    (C.partSize = 5));
  const R = C;
};

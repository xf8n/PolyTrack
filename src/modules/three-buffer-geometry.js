export default (module, exports, require) => {
  "use strict";

  require.d(exports, {
    _c: () => o,
    ec: () => s,
    pP: () => r,
  });
  var i = require(4922);
  function r(e, t = !1) {
    const n = null !== e[0].index,
      r = new Set(Object.keys(e[0].attributes)),
      s = new Set(Object.keys(e[0].morphAttributes)),
      o = {},
      l = {},
      c = e[0].morphTargetsRelative,
      h = new i.LoY();
    let d = 0;
    for (let i = 0; i < e.length; ++i) {
      const a = e[i];
      let u = 0;
      if (n !== (null !== a.index))
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              i +
              ". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.",
          ),
          null
        );
      for (const e in a.attributes) {
        if (!r.has(e))
          return (
            console.error(
              "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
                i +
                '. All geometries must have compatible attributes; make sure "' +
                e +
                '" attribute exists among all geometries, or in none of them.',
            ),
            null
          );
        (void 0 === o[e] && (o[e] = []), o[e].push(a.attributes[e]), u++);
      }
      if (u !== r.size)
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              i +
              ". Make sure all geometries have the same number of attributes.",
          ),
          null
        );
      if (c !== a.morphTargetsRelative)
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              i +
              ". .morphTargetsRelative must be consistent throughout all geometries.",
          ),
          null
        );
      for (const e in a.morphAttributes) {
        if (!s.has(e))
          return (
            console.error(
              "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
                i +
                ".  .morphAttributes must be consistent throughout all geometries.",
            ),
            null
          );
        (void 0 === l[e] && (l[e] = []), l[e].push(a.morphAttributes[e]));
      }
      if (t) {
        let e;
        if (n) e = a.index.count;
        else {
          if (void 0 === a.attributes.position)
            return (
              console.error(
                "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
                  i +
                  ". The geometry must have either an index or a position attribute",
              ),
              null
            );
          e = a.attributes.position.count;
        }
        (h.addGroup(d, e, i), (d += e));
      }
    }
    if (n) {
      let t = 0;
      const n = [];
      for (let i = 0; i < e.length; ++i) {
        const r = e[i].index;
        for (let e = 0; e < r.count; ++e) n.push(r.getX(e) + t);
        t += e[i].attributes.position.count;
      }
      h.setIndex(n);
    }
    for (const e in o) {
      const t = a(o[e]);
      if (!t)
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + e + " attribute.",
          ),
          null
        );
      h.setAttribute(e, t);
    }
    for (const e in l) {
      const t = l[e][0].length;
      if (0 === t) break;
      ((h.morphAttributes = h.morphAttributes || {}), (h.morphAttributes[e] = []));
      for (let n = 0; n < t; ++n) {
        const t = [];
        for (let i = 0; i < l[e].length; ++i) t.push(l[e][i][n]);
        const i = a(t);
        if (!i)
          return (
            console.error(
              "THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " +
                e +
                " morphAttribute.",
            ),
            null
          );
        h.morphAttributes[e].push(i);
      }
    }
    return h;
  }
  function a(e) {
    let t,
      n,
      r,
      a = -1,
      s = 0;
    for (let i = 0; i < e.length; ++i) {
      const o = e[i];
      if ((void 0 === t && (t = o.array.constructor), t !== o.array.constructor))
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.",
          ),
          null
        );
      if ((void 0 === n && (n = o.itemSize), n !== o.itemSize))
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.",
          ),
          null
        );
      if ((void 0 === r && (r = o.normalized), r !== o.normalized))
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.",
          ),
          null
        );
      if ((-1 === a && (a = o.gpuType), a !== o.gpuType))
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.",
          ),
          null
        );
      s += o.count * n;
    }
    const o = new t(s),
      l = new i.THS(o, n, r);
    let c = 0;
    for (let t = 0; t < e.length; ++t) {
      const i = e[t];
      if (i.isInterleavedBufferAttribute) {
        const e = c / n;
        for (let t = 0, r = i.count; t < r; t++)
          for (let r = 0; r < n; r++) {
            const n = i.getComponent(t, r);
            l.setComponent(t + e, r, n);
          }
      } else o.set(i.array, c);
      c += i.count * n;
    }
    return (void 0 !== a && (l.gpuType = a), l);
  }
  function s(e, t = 1e-4) {
    t = Math.max(t, Number.EPSILON);
    const n = {},
      i = e.getIndex(),
      r = e.getAttribute("position"),
      a = i ? i.count : r.count;
    let s = 0;
    const o = Object.keys(e.attributes),
      l = {},
      c = {},
      h = [],
      d = ["getX", "getY", "getZ", "getW"],
      u = ["setX", "setY", "setZ", "setW"];
    for (let t = 0, n = o.length; t < n; t++) {
      const n = o[t],
        i = e.attributes[n];
      l[n] = new i.constructor(new i.array.constructor(i.count * i.itemSize), i.itemSize, i.normalized);
      const r = e.morphAttributes[n];
      r &&
        (c[n] || (c[n] = []),
        r.forEach((e, t) => {
          const i = new e.array.constructor(e.count * e.itemSize);
          c[n][t] = new e.constructor(i, e.itemSize, e.normalized);
        }));
    }
    const f = 0.5 * t,
      p = Math.log10(1 / t),
      g = Math.pow(10, p),
      m = f * g;
    for (let t = 0; t < a; t++) {
      const r = i ? i.getX(t) : t;
      let a = "";
      for (let t = 0, n = o.length; t < n; t++) {
        const n = o[t],
          i = e.getAttribute(n),
          s = i.itemSize;
        for (let e = 0; e < s; e++) a += ~~(i[d[e]](r) * g + m) + ",";
      }
      if (a in n) h.push(n[a]);
      else {
        for (let t = 0, n = o.length; t < n; t++) {
          const n = o[t],
            i = e.getAttribute(n),
            a = e.morphAttributes[n],
            h = i.itemSize,
            f = l[n],
            p = c[n];
          for (let e = 0; e < h; e++) {
            const t = d[e],
              n = u[e];
            if ((f[n](s, i[t](r)), a)) for (let e = 0, i = a.length; e < i; e++) p[e][n](s, a[e][t](r));
          }
        }
        ((n[a] = s), h.push(s), s++);
      }
    }
    const v = e.clone();
    for (const t in e.attributes) {
      const e = l[t];
      if ((v.setAttribute(t, new e.constructor(e.array.slice(0, s * e.itemSize), e.itemSize, e.normalized)), t in c))
        for (let e = 0; e < c[t].length; e++) {
          const n = c[t][e];
          v.morphAttributes[t][e] = new n.constructor(n.array.slice(0, s * n.itemSize), n.itemSize, n.normalized);
        }
    }
    return (v.setIndex(h), v);
  }
  function o(e, t) {
    if (t === i.RJ4)
      return (
        console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),
        e
      );
    if (t === i.rYR || t === i.O49) {
      let n = e.getIndex();
      if (null === n) {
        const t = [],
          i = e.getAttribute("position");
        if (void 0 === i)
          return (
            console.error(
              "THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.",
            ),
            e
          );
        for (let e = 0; e < i.count; e++) t.push(e);
        (e.setIndex(t), (n = e.getIndex()));
      }
      const r = n.count - 2,
        a = [];
      if (t === i.rYR) for (let e = 1; e <= r; e++) (a.push(n.getX(0)), a.push(n.getX(e)), a.push(n.getX(e + 1)));
      else
        for (let e = 0; e < r; e++)
          e % 2 == 0
            ? (a.push(n.getX(e)), a.push(n.getX(e + 1)), a.push(n.getX(e + 2)))
            : (a.push(n.getX(e + 2)), a.push(n.getX(e + 1)), a.push(n.getX(e)));
      a.length / 3 !== r &&
        console.error(
          "THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.",
        );
      const s = e.clone();
      return (s.setIndex(a), s.clearGroups(), s);
    }
    return (console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:", t), e);
  }
};

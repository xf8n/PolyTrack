export default (module, exports, require) => {
  "use strict";

  require.d(exports, {
    A: () => o,
  });
  var i,
    r = require(1635),
    a = require(5494);
  class s {
    constructor(e) {
      i.set(this, void 0);
      const t = [];
      for (const [n, i, r] of e) t.push([n, i, r]);
      (0, r.GG)(this, i, t, "f");
    }
    rotated(e, t) {
      return new s((0, r.gn)(this, i, "f").map(([n, i, r]) => a.sR(n, i, r, e, t)));
    }
    forEach(e) {
      for (let t = 0; t < (0, r.gn)(this, i, "f").length; t++) {
        const [n, a, s] = (0, r.gn)(this, i, "f")[t];
        e(n, a, s, t);
      }
    }
    some(e) {
      for (let t = 0; t < (0, r.gn)(this, i, "f").length; t++) {
        const [n, a, s] = (0, r.gn)(this, i, "f")[t];
        if (e(n, a, s, t)) return !0;
      }
      return !1;
    }
    get length() {
      return (0, r.gn)(this, i, "f").length;
    }
  }
  i = new WeakMap();
  const o = s;
};

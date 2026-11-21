export default (module, exports, require) => {
  "use strict";

  require.d(exports, {
    A: () => o,
  });
  var i,
    r = require(1635),
    a = require(4922);
  class s {
    constructor(e = 28) {
      if ((i.set(this, void 0), !(Number.isSafeInteger(e) && e >= 0 && e < 180)))
        throw new Error("Representation is not a safe integer or is out of range");
      (0, r.GG)(this, i, e, "f");
    }
    clone() {
      return new s((0, r.gn)(this, i, "f"));
    }
    toDegrees() {
      return 2 * (0, r.gn)(this, i, "f");
    }
    static fromDegrees(e) {
      const t = Math.round((e / 2) % 180);
      return new s(t);
    }
    getSunPosition() {
      const e = 2 * (0, r.gn)(this, i, "f") * (Math.PI / 180),
        t = Math.cos(e),
        n = Math.sin(e);
      return new a.Pq0(t, 0.78, n).normalize();
    }
    get representation() {
      return (0, r.gn)(this, i, "f");
    }
  }
  i = new WeakMap();
  const o = s;
};

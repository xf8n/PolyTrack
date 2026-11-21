export default (module, exports, require) => {
  "use strict";

  require.d(exports, {
    A: () => s,
  });
  var i,
    r,
    a = require(1635);
  ((i = new WeakMap()), (r = new WeakMap()));
  const s = class {
    constructor() {
      (i.set(this, !1), r.set(this, []));
    }
    cancel() {
      if (!(0, a.gn)(this, i, "f")) {
        (0, a.GG)(this, i, !0, "f");
        for (const e of (0, a.gn)(this, r, "f")) e();
      }
    }
    get isCancelled() {
      return (0, a.gn)(this, i, "f");
    }
    addCancelCallback(e) {
      ((0, a.gn)(this, r, "f").push(e), (0, a.gn)(this, i, "f") && e());
    }
    throwIfCancelled() {
      if ((0, a.gn)(this, i, "f")) throw new Error("Operation cancelled");
    }
  };
};

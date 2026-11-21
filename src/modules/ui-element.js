export default (module, exports, require) => {
  "use strict";

  require.d(exports, {
    A: () => b,
  });
  var i = require(1635),
    r = require(5072),
    a = require.n(r),
    s = require(7825),
    o = require.n(s),
    l = require(7659),
    c = require.n(l),
    h = require(5056),
    d = require.n(h),
    u = require(540),
    f = require.n(u),
    p = require(1113),
    g = require.n(p),
    m = require(4464),
    v = {};
  ((v.styleTagTransform = g()),
    (v.setAttributes = d()),
    (v.insert = c().bind(null, "head")),
    (v.domAPI = o()),
    (v.insertStyleElement = f()));
  a()(m.A, v);
  m.A && m.A.locals && m.A.locals;
  var A, y;
  ((A = new WeakMap()), (y = new WeakMap()));
  const b = class {
    constructor(e) {
      (A.set(this, void 0), y.set(this, void 0));
      const t = document.getElementById("ui");
      if (null == t) throw new Error("UI element not found");
      ((0, i.GG)(this, A, t, "f"),
        (0, i.GG)(this, y, document.createElement("div"), "f"),
        ((0, i.gn)(this, y, "f").className = "loading-screen-ui"),
        e && (0, i.gn)(this, y, "f").classList.add("background"),
        (0, i.gn)(this, A, "f").appendChild((0, i.gn)(this, y, "f")));
      const n = document.createElement("div");
      ((n.className = "loading-spinner-container"), (0, i.gn)(this, y, "f").appendChild(n));
      const r = document.createElement("div");
      ((r.className = "loading-spinner-ui"), n.appendChild(r));
    }
    dispose() {
      (0, i.gn)(this, A, "f").removeChild((0, i.gn)(this, y, "f"));
    }
  };
};

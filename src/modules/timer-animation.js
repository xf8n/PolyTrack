export default (module, exports, require) => {
  "use strict";

  require.d(exports, {
    A: () => D,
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
    m = require(9178),
    v = {};
  ((v.styleTagTransform = g()),
    (v.setAttributes = d()),
    (v.insert = c().bind(null, "head")),
    (v.domAPI = o()),
    (v.insertStyleElement = f()));
  a()(m.A, v);
  m.A && m.A.locals && m.A.locals;
  var A,
    y,
    b,
    w,
    x,
    k,
    S,
    T,
    E,
    M,
    _,
    C,
    R,
    P,
    I,
    L,
    z,
    U = require(5287);
  class N {
    constructor(e, t, n, r = !1) {
      if (
        (A.set(this, void 0),
        y.set(this, void 0),
        b.set(this, void 0),
        w.set(this, void 0),
        x.set(this, null),
        k.set(this, void 0),
        S.set(this, null),
        T.set(this, null),
        E.set(this, void 0),
        M.set(this, null),
        _.set(this, []),
        C.set(this, void 0),
        R.set(this, void 0),
        P.set(this, void 0),
        I.set(this, null),
        L.set(this, null),
        z.set(this, null),
        (this.record = null),
        (0, i.GG)(this, A, e, "f"),
        (0, i.GG)(this, y, t, "f"),
        (0, i.GG)(this, b, n, "f"),
        (0, i.GG)(this, w, document.createElement("div"), "f"),
        "off" == n.getSetting(U.A.Timer)
          ? ((0, i.gn)(this, w, "f").className = "timer-ui hidden")
          : "top" == n.getSetting(U.A.Timer)
            ? ((0, i.gn)(this, w, "f").className = "timer-ui up")
            : ((0, i.gn)(this, w, "f").className = "timer-ui"),
        r)
      )
        (0, i.GG)(this, C, null, "f");
      else {
        const e = document.createElement("div");
        ((e.className = "left"), (0, i.gn)(this, w, "f").appendChild(e));
        const n = document.createElement("div");
        ((n.className = "title-container"),
          e.appendChild(n),
          (0, i.GG)(this, x, document.createElement("h2"), "f"),
          ((0, i.gn)(this, x, "f").className = "title"),
          ((0, i.gn)(this, x, "f").textContent = t.get("Record")),
          n.appendChild((0, i.gn)(this, x, "f")),
          (0, i.GG)(this, T, document.createElement("h2"), "f"),
          ((0, i.gn)(this, T, "f").className = "checkpoint-time"),
          n.appendChild((0, i.gn)(this, T, "f")));
        const r = document.createElement("div");
        ((r.className = "time"),
          e.appendChild(r),
          (0, i.GG)(this, C, document.createElement("p"), "f"),
          ((0, i.gn)(this, C, "f").className = "small"),
          ((0, i.gn)(this, C, "f").textContent = "- - -"),
          r.appendChild((0, i.gn)(this, C, "f")));
      }
      const a = document.createElement("div");
      ((a.className = "center"), (0, i.gn)(this, w, "f").appendChild(a));
      const s = document.createElement("div");
      ((s.className = "title-container"),
        a.appendChild(s),
        (0, i.GG)(this, k, document.createElement("h2"), "f"),
        ((0, i.gn)(this, k, "f").className = "title"),
        ((0, i.gn)(this, k, "f").textContent = t.get("Current")),
        s.appendChild((0, i.gn)(this, k, "f")),
        (0, i.GG)(this, E, document.createElement("h2"), "f"),
        ((0, i.gn)(this, E, "f").className = "checkpoint-time"),
        s.appendChild((0, i.gn)(this, E, "f")));
      const o = document.createElement("div");
      if (
        ((o.className = "time"),
        a.appendChild(o),
        (0, i.GG)(this, R, document.createElement("p"), "f"),
        ((0, i.gn)(this, R, "f").textContent = "- - -"),
        o.appendChild((0, i.gn)(this, R, "f")),
        r)
      )
        (0, i.GG)(this, P, null, "f");
      else {
        const e = document.createElement("div");
        ((e.className = "right"), (0, i.gn)(this, w, "f").appendChild(e));
        const n = document.createElement("div");
        ((n.className = "title-container"),
          e.appendChild(n),
          (0, i.GG)(this, S, document.createElement("h2"), "f"),
          ((0, i.gn)(this, S, "f").className = "title"),
          ((0, i.gn)(this, S, "f").textContent = t.get("Difference")),
          n.appendChild((0, i.gn)(this, S, "f")),
          (0, i.GG)(this, M, document.createElement("h2"), "f"),
          ((0, i.gn)(this, M, "f").className = "checkpoint-time"),
          n.appendChild((0, i.gn)(this, M, "f")));
        const r = document.createElement("div");
        ((r.className = "time"),
          e.appendChild(r),
          (0, i.GG)(this, P, document.createElement("p"), "f"),
          ((0, i.gn)(this, P, "f").className = "small"),
          ((0, i.gn)(this, P, "f").textContent = "- - -"),
          r.appendChild((0, i.gn)(this, P, "f")));
      }
      (0, i.gn)(this, A, "f").appendChild((0, i.gn)(this, w, "f"));
    }
    dispose() {
      (0, i.gn)(this, w, "f").parentElement == (0, i.gn)(this, A, "f") &&
        (0, i.gn)(this, A, "f").removeChild((0, i.gn)(this, w, "f"));
    }
    setOverridePosition(e) {
      const t = (0, i.gn)(this, b, "f").getSetting(U.A.Timer);
      (0, i.gn)(this, w, "f").className =
        "off" == t ? "timer-ui hidden" : (e ?? "top" == t) ? "timer-ui up" : "timer-ui";
    }
    setBottomOffset(e) {
      (0, i.gn)(this, w, "f").style.bottom = e.toString() + "px";
    }
    hideCheckpointTime() {
      for (const e of (0, i.gn)(this, _, "f")) e.cancel();
      (0, i.gn)(this, _, "f").length = 0;
    }
    showCheckpointTime(e, t) {
      if (
        (this.hideCheckpointTime(),
        null != (0, i.gn)(this, T, "f") &&
          null != t &&
          (((0, i.gn)(this, T, "f").textContent = N.formatTimeString(t, !1)),
          (0, i.gn)(this, _, "f").push(
            (0, i.gn)(this, T, "f").animate(
              [
                {
                  opacity: 0,
                  transform: "translateX(20px)",
                  offset: 0,
                  easing: "ease-in-out",
                },
                {
                  opacity: 1,
                  transform: "translateX(0)",
                  offset: 1 / 28,
                  easing: "ease-in-out",
                },
                {
                  opacity: 1,
                  transform: "translateX(0)",
                  offset: 27 / 28,
                  easing: "ease-in-out",
                },
                {
                  opacity: 0,
                  transform: "translateX(-10px)",
                  offset: 1,
                  easing: "ease-in-out",
                },
              ],
              {
                duration: 3500,
              },
            ),
          )),
        ((0, i.gn)(this, E, "f").textContent = N.formatTimeString(e, !1)),
        (0, i.gn)(this, _, "f").push(
          (0, i.gn)(this, E, "f").animate(
            [
              {
                opacity: 0,
                transform: "translateX(20px)",
                offset: 0,
                easing: "ease-in-out",
              },
              {
                opacity: 1,
                transform: "translateX(0)",
                offset: 1 / 28,
                easing: "ease-in-out",
              },
              {
                opacity: 1,
                transform: "translateX(0)",
                offset: 27 / 28,
                easing: "ease-in-out",
              },
              {
                opacity: 0,
                transform: "translateX(-10px)",
                offset: 1,
                easing: "ease-in-out",
              },
            ],
            {
              duration: 3500,
            },
          ),
        ),
        null != (0, i.gn)(this, M, "f") && null != t)
      ) {
        const n = e.difference(t);
        (((0, i.gn)(this, M, "f").textContent = N.formatTimeString(n, !0)),
          n.isNegative()
            ? ((0, i.gn)(this, M, "f").classList.remove("red"), (0, i.gn)(this, M, "f").classList.add("green"))
            : ((0, i.gn)(this, M, "f").classList.add("red"), (0, i.gn)(this, M, "f").classList.remove("green")),
          (0, i.gn)(this, _, "f").push(
            (0, i.gn)(this, M, "f").animate(
              [
                {
                  opacity: 0,
                  transform: "translateX(20px)",
                  offset: 0,
                  easing: "ease-in-out",
                },
                {
                  opacity: 1,
                  transform: "translateX(0)",
                  offset: 1 / 28,
                  easing: "ease-in-out",
                },
                {
                  opacity: 1,
                  transform: "translateX(0)",
                  offset: 27 / 28,
                  easing: "ease-in-out",
                },
                {
                  opacity: 0,
                  transform: "translateX(-10px)",
                  offset: 1,
                  easing: "ease-in-out",
                },
              ],
              {
                duration: 3500,
              },
            ),
          ));
      }
      (null != (0, i.gn)(this, x, "f") &&
        null != t &&
        (0, i.gn)(this, _, "f").push(
          (0, i.gn)(this, x, "f").animate(
            [
              {
                opacity: 1,
                offset: 0,
                easing: "ease-in-out",
              },
              {
                opacity: 0,
                offset: 1 / 28,
                easing: "ease-in-out",
              },
              {
                opacity: 0,
                offset: 27 / 28,
                easing: "ease-in-out",
              },
              {
                opacity: 1,
                offset: 1,
                easing: "ease-in-out",
              },
            ],
            {
              duration: 3500,
            },
          ),
        ),
        (0, i.gn)(this, _, "f").push(
          (0, i.gn)(this, k, "f").animate(
            [
              {
                opacity: 1,
                offset: 0,
                easing: "ease-in-out",
              },
              {
                opacity: 0,
                offset: 1 / 28,
                easing: "ease-in-out",
              },
              {
                opacity: 0,
                offset: 27 / 28,
                easing: "ease-in-out",
              },
              {
                opacity: 1,
                offset: 1,
                easing: "ease-in-out",
              },
            ],
            {
              duration: 3500,
            },
          ),
        ),
        null != (0, i.gn)(this, S, "f") &&
          null != t &&
          (0, i.gn)(this, _, "f").push(
            (0, i.gn)(this, S, "f").animate(
              [
                {
                  opacity: 1,
                  offset: 0,
                  easing: "ease-in-out",
                },
                {
                  opacity: 0,
                  offset: 1 / 28,
                  easing: "ease-in-out",
                },
                {
                  opacity: 0,
                  offset: 27 / 28,
                  easing: "ease-in-out",
                },
                {
                  opacity: 1,
                  offset: 1,
                  easing: "ease-in-out",
                },
              ],
              {
                duration: 3500,
              },
            ),
          ));
    }
    static formatTimeString(e, t = !1) {
      if (null == e) return "---";
      {
        const n = Math.abs(e.numberOfFrames),
          i = Math.floor(n / 6e4),
          r = Math.floor((n - 6e4 * i) / 1e3),
          a = n - 6e4 * i - 1e3 * r;
        let s;
        return (
          (s = t ? (e.isNegative() ? "-" : "+") : ""),
          s + i.toString().padStart(2, "0") + ":" + r.toString().padStart(2, "0") + "." + a.toString().padStart(3, "0")
        );
      }
    }
    update(e) {
      const t = e.getFinishTime() ?? e.getTime();
      let n;
      if (((n = null != this.record ? t.difference(this.record) : null), null != (0, i.gn)(this, C, "f"))) {
        const e = N.formatTimeString(this.record, !1);
        if (e != (0, i.gn)(this, I, "f")) {
          (0, i.gn)(this, C, "f").innerHTML = "";
          for (const t of e) {
            const e = document.createElement("span");
            ((e.textContent = t), (0, i.gn)(this, C, "f").appendChild(e));
          }
          (0, i.GG)(this, I, e, "f");
        }
        null == this.record
          ? "small center" != (0, i.gn)(this, C, "f").className && ((0, i.gn)(this, C, "f").className = "small center")
          : "small" != (0, i.gn)(this, C, "f").className && ((0, i.gn)(this, C, "f").className = "small");
      }
      const r = N.formatTimeString(t, !1);
      if (r != (0, i.gn)(this, L, "f")) {
        (0, i.gn)(this, R, "f").innerHTML = "";
        for (const e of r) {
          const t = document.createElement("span");
          ((t.textContent = e), (0, i.gn)(this, R, "f").appendChild(t));
        }
        (0, i.GG)(this, L, r, "f");
      }
      if (null != (0, i.gn)(this, P, "f")) {
        const e = N.formatTimeString(n, !0);
        if (e != (0, i.gn)(this, z, "f")) {
          (0, i.gn)(this, P, "f").innerHTML = "";
          for (let t = 0; t < e.length; ++t) {
            const r = document.createElement("span");
            (0 == t && Number.isFinite(n) && (r.className = "sign"),
              (r.textContent = e[t]),
              (0, i.gn)(this, P, "f").appendChild(r));
          }
          (0, i.GG)(this, z, e, "f");
        }
        null == n
          ? "small center" != (0, i.gn)(this, P, "f").className && ((0, i.gn)(this, P, "f").className = "small center")
          : n.isNegative()
            ? "small green" != (0, i.gn)(this, P, "f").className && ((0, i.gn)(this, P, "f").className = "small green")
            : "small red" != (0, i.gn)(this, P, "f").className && ((0, i.gn)(this, P, "f").className = "small red");
      }
    }
    set nickname(e) {
      null != (0, i.gn)(this, x, "f")
        ? ((0, i.gn)(this, x, "f").textContent = null != e ? '"' + e + '"' : (0, i.gn)(this, y, "f").get("Record"))
        : ((0, i.gn)(this, k, "f").textContent = null != e ? '"' + e + '"' : (0, i.gn)(this, y, "f").get("Current"));
    }
  }
  ((A = new WeakMap()),
    (y = new WeakMap()),
    (b = new WeakMap()),
    (w = new WeakMap()),
    (x = new WeakMap()),
    (k = new WeakMap()),
    (S = new WeakMap()),
    (T = new WeakMap()),
    (E = new WeakMap()),
    (M = new WeakMap()),
    (_ = new WeakMap()),
    (C = new WeakMap()),
    (R = new WeakMap()),
    (P = new WeakMap()),
    (I = new WeakMap()),
    (L = new WeakMap()),
    (z = new WeakMap()));
  const D = N;
};

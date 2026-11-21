export default (module, exports, require) => {
  "use strict";

  require.d(exports, {
    A: () => M,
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
    m = require(7687),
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
    T = require(9117),
    E = require(9643);
  ((A = new WeakMap()),
    (y = new WeakMap()),
    (b = new WeakMap()),
    (w = new WeakMap()),
    (x = new WeakMap()),
    (k = new WeakMap()),
    (S = new WeakMap()));
  const M = class {
    constructor(e, t, n, r, a, s, o, l) {
      (A.set(this, void 0),
        y.set(this, void 0),
        b.set(this, void 0),
        w.set(this, void 0),
        x.set(this, void 0),
        k.set(this, void 0),
        S.set(this, void 0),
        (0, i.GG)(this, A, r, "f"));
      const c = document.getElementById("ui");
      if (null == c) throw new Error("UI element not found");
      ((0, i.GG)(this, y, c, "f"),
        (0, i.GG)(this, b, document.createElement("div"), "f"),
        ((0, i.gn)(this, b, "f").className = "track-export-ui"),
        (0, i.gn)(this, y, "f").appendChild((0, i.gn)(this, b, "f")));
      const h = document.createElement("div");
      ((h.className = "background"), (0, i.gn)(this, b, "f").appendChild(h));
      const d = document.createElement("div");
      ((d.className = "box"), (0, i.gn)(this, b, "f").appendChild(d));
      const u = document.createElement("div");
      ((u.className = "bar"), d.appendChild(u));
      const f = document.createElement("button");
      ((f.className = "button"),
        (f.innerHTML = '<img class="button-icon" src="images/back.svg"> '),
        f.append(document.createTextNode(r.get("Back"))),
        f.addEventListener("click", () => {
          (a.playUIClick(), t());
        }),
        u.appendChild(f),
        null == n
          ? ((0, i.GG)(this, x, new E.A(a, r, () => (0, i.gn)(this, w, "f").value), "f"),
            (0, i.gn)(this, x, "f").element.classList.add("right"),
            u.appendChild((0, i.gn)(this, x, "f").element),
            (0, i.GG)(this, k, null, "f"))
          : ((0, i.GG)(this, x, null, "f"),
            (0, i.GG)(this, k, document.createElement("button"), "f"),
            ((0, i.gn)(this, k, "f").className = "button right"),
            ((0, i.gn)(this, k, "f").innerHTML = '<img class="button-icon" src="images/import.svg"> '),
            (0, i.gn)(this, k, "f").append(document.createTextNode(r.get("Import"))),
            (0, i.gn)(this, k, "f").addEventListener("click", () => {
              a.playUIClick();
              const e = (0, i.gn)(this, w, "f")
                  .value.split(/\s+/)
                  .map((e) => e.trim())
                  .filter((e) => e.length > 0),
                t = e.length > 1,
                c = (e) => {
                  ((0, i.gn)(this, b, "f").classList.add("hidden"),
                    o.show(e, r.get("Ok"), () => {
                      (0, i.gn)(this, b, "f").classList.remove("hidden");
                    }));
                },
                h = (t) => {
                  1 == e.length
                    ? c(r.get("Failed to save track"))
                    : c(r.get("Failed to save track {0}", [(t + 1).toString()]));
                };
              (async () => {
                const i = [];
                for (let t = 0; t < e.length; t++)
                  await new Promise((n) => {
                    const a = e[t],
                      l = T.A.fromExportString(a);
                    if (null == l)
                      ((d = t),
                        1 == e.length
                          ? c(r.get("Invalid track code"))
                          : c(r.get("Invalid track code for track {0}", [(d + 1).toString()])),
                        n());
                    else {
                      const { trackMetadata: e, trackData: a } = l,
                        c = a.getId(),
                        d = a.createThumbnail();
                      s.checkCustomTrackNameExists(e.name)
                        ? o.showConfirm(
                            r.get('The track "{0}" already exists. Do you wish to overwrite it?', [e.name]),
                            r.get("Cancel"),
                            r.get("Overwrite"),
                            () => {
                              n();
                            },
                            () => {
                              (s.saveCustomTrack(e, a)
                                ? i.push({
                                    trackMetadata: e,
                                    trackData: a,
                                    trackId: c,
                                    trackThumbnail: d,
                                  })
                                : h(t),
                                n());
                            },
                          )
                        : (s.saveCustomTrack(e, a)
                            ? i.push({
                                trackMetadata: e,
                                trackData: a,
                                trackId: c,
                                trackThumbnail: d,
                              })
                            : h(t),
                          n());
                    }
                    var d;
                  });
                i.length > 0 && (l.tryActivatePersistentStorage(), n(i, t));
              })();
            }),
            u.appendChild((0, i.gn)(this, k, "f"))),
        (0, i.GG)(this, w, document.createElement("textarea"), "f"),
        ((0, i.gn)(this, w, "f").spellcheck = !1),
        d.appendChild((0, i.gn)(this, w, "f")),
        null != n && ((0, i.gn)(this, w, "f").placeholder = (0, i.gn)(this, A, "f").get("Paste track data here...")),
        ((0, i.gn)(this, w, "f").value = e),
        ((0, i.gn)(this, w, "f").readOnly = null == n),
        window.addEventListener(
          "keydown",
          (0, i.GG)(
            this,
            S,
            (e) => {
              "Escape" != e.code || o.isOpen || (t(), e.preventDefault());
            },
            "f",
          ),
        ));
    }
    dispose() {
      ((0, i.gn)(this, y, "f").removeChild((0, i.gn)(this, b, "f")),
        window.removeEventListener("keydown", (0, i.gn)(this, S, "f")));
    }
  };
};

export default (module, exports, require) => {
  "use strict";

  require.d(exports, {
    A: () => ye,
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
    m = require(8353),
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
    U,
    N,
    D,
    B,
    G,
    F,
    W,
    O,
    V,
    H,
    j,
    K,
    q,
    Q,
    J,
    X,
    Y,
    Z,
    $,
    ee,
    te,
    ne,
    ie,
    re,
    ae,
    se,
    oe,
    le = require(6789),
    ce = require(9117),
    he = require(7100),
    de = require(7852),
    ue = require(7480),
    fe = require(270);
  let pe = null,
    ge = 0,
    me = 0,
    ve = 0,
    Ae = null;
  ((y = new WeakMap()),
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
    (z = new WeakMap()),
    (U = new WeakMap()),
    (N = new WeakMap()),
    (D = new WeakMap()),
    (B = new WeakMap()),
    (G = new WeakMap()),
    (F = new WeakMap()),
    (W = new WeakMap()),
    (O = new WeakMap()),
    (V = new WeakMap()),
    (H = new WeakMap()),
    (j = new WeakMap()),
    (K = new WeakMap()),
    (q = new WeakMap()),
    (Q = new WeakMap()),
    (J = new WeakMap()),
    (X = new WeakMap()),
    (Y = new WeakMap()),
    (Z = new WeakMap()),
    ($ = new WeakMap()),
    (A = new WeakSet()),
    (ee = function (e, t, n, r, a, s, o, l, c, h = null) {
      let d;
      if (null == t) d = n;
      else {
        let e = r.get(t);
        if (null == e)
          if (((e = document.createElement("div")), r.set(t, e), "string" == typeof t)) {
            n.appendChild(e);
            const i = document.createElement("div");
            ((i.className = "group-title"), (i.textContent = t), e.appendChild(i));
          } else {
            switch (t) {
              case de.A.Summer:
                n.prepend(e);
                break;
              case de.A.Winter: {
                const t = r.get(de.A.Desert);
                null != t ? n.insertBefore(e, t) : n.appendChild(e);
                break;
              }
              case de.A.Desert:
                n.appendChild(e);
            }
            let a, o, l;
            switch (s) {
              case de.A.Summer:
                ((a = ""), (o = (0, i.gn)(this, b, "f").get("Summer")), (l = "images/summer.svg"));
                break;
              case de.A.Winter:
                ((a = "winter"), (o = (0, i.gn)(this, b, "f").get("Winter")), (l = "images/winter_colored.svg"));
                break;
              case de.A.Desert:
                ((a = "desert"), (o = (0, i.gn)(this, b, "f").get("Desert")), (l = "images/desert_colored.svg"));
            }
            const c = document.createElement("div");
            ((c.className = "group-title " + a), (c.textContent = o), e.appendChild(c));
            const h = document.createElement("img");
            ((h.src = l), c.prepend(h));
          }
        d = e;
      }
      d.appendChild((0, i.gn)(this, A, "m", te).call(this, e, t, a, s, o, l, c, h));
    }),
    (te = function (e, t, n, r, a, s, o, l = null) {
      const c = document.createElement("div");
      c.className = "track";
      const h = document.createElement("button");
      ((h.className = "button"),
        h.addEventListener("click", () => {
          ((0, i.gn)(this, w, "f").playUIClick(), (0, i.gn)(this, _, "f").call(this, n, r, a, e, s, o));
        }),
        c.appendChild(h));
      const d = document.createElement("div");
      ((d.className = "track-title"), h.appendChild(d));
      const u = document.createElement("p");
      if (((u.textContent = n.name), d.appendChild(u), o instanceof HTMLCanvasElement))
        ((o.className = "thumbnail"), h.appendChild(o));
      else {
        const e = document.createElement("img");
        ((e.loading = "lazy"),
          (e.className = "thumbnail loading"),
          e.addEventListener("load", () => {
            e.classList.remove("loading");
          }),
          (e.src = o),
          h.appendChild(e));
      }
      let f;
      switch (r) {
        case de.A.Summer:
          f = "images/summer.svg";
          break;
        case de.A.Winter:
          f = "images/winter.svg";
          break;
        case de.A.Desert:
          f = "images/desert.svg";
      }
      const p = document.createElement("img");
      ((p.className = "environment"), (p.src = f), h.appendChild(p));
      const g = (0, i.gn)(this, k, "f").getRecordTime((0, i.gn)(this, T, "f").profileSlot, s),
        m = document.createElement("div");
      if (
        ((m.className = "record"),
        (m.textContent = null != g ? le.A.formatTimeString(g) : (0, i.gn)(this, b, "f").get("No record")),
        h.appendChild(m),
        null != l)
      ) {
        const e = document.createElement("button");
        ((e.className = "delete-button"),
          (e.innerHTML = '<img src="images/delete.svg">'),
          e.addEventListener("click", () => {
            ((0, i.gn)(this, w, "f").playUIClick(), l());
          }),
          c.appendChild(e));
      }
      return (
        (0, i.gn)(this, H, "f").push({
          category: e,
          group: t,
          trackMetadata: n,
          trackEnvironment: r,
          trackData: a,
          buttonContainer: c,
        }),
        c
      );
    }),
    (ne = function e(t) {
      t.innerHTML = "";
      const n = document.createElement("div");
      (0, i.GG)(this, F, n, "f");
      const r = document.createElement("div");
      ((r.className = "group-title"),
        (r.textContent = (0, i.gn)(this, b, "f").get("Track of the Week")),
        t.appendChild(r),
        null != (0, i.gn)(this, W, "f") && (clearInterval((0, i.gn)(this, W, "f")), (0, i.GG)(this, W, null, "f")));
      const a = document.createElement("div");
      ((a.className = "track-of-the-week-loading"), t.appendChild(a));
      const s = document.createElement("div");
      ((s.className = "loading-spinner-ui"),
        a.appendChild(s),
        (0, i.gn)(this, A, "m", ie)
          .call(this)
          .then(({ current: r }) => {
            if ((0, i.gn)(this, F, "f") == n)
              if (null == r) {
                const e = document.createElement("div");
                ((e.className = "track-of-the-week-no-track"),
                  (e.textContent =
                    (0, i.gn)(this, b, "f").get("There is currently no Track of the Week.") +
                    "\n" +
                    (0, i.gn)(this, b, "f").get("Please check again later.")),
                  t.appendChild(e));
              } else {
                ((0, i.gn)(this, M, "f").saveTrackOfTheWeekId(r.trackId),
                  (n.className = "track track-of-the-week"),
                  t.appendChild(n),
                  (0, i.gn)(this, A, "m", re).call(this));
                const a = document.createElement("button");
                if (
                  ((a.className = "button"),
                  a.addEventListener("click", () => {
                    ((0, i.gn)(this, w, "f").playUIClick(),
                      (0, i.gn)(this, _, "f").call(
                        this,
                        r.trackMetadata,
                        r.environment,
                        async () => {
                          let e;
                          try {
                            e = await (0, i.gn)(this, x, "f").loadTrackCodeFromUrl(r.trackUrl);
                          } catch (e) {
                            throw (console.error(e), new ue.A());
                          }
                          const t = ce.A.fromExportString(e);
                          if (null == t) throw new ue.A();
                          return t.trackData;
                        },
                        "community",
                        r.trackId,
                        r.thumbnailUrl,
                      ));
                  }),
                  n.appendChild(a),
                  null != r.coverUrl)
                ) {
                  const e = document.createElement("img");
                  ((e.crossOrigin = "anonymous"),
                    (e.loading = "lazy"),
                    (e.className = "cover loading"),
                    e.addEventListener("load", () => {
                      e.classList.remove("loading");
                    }),
                    (e.src = r.coverUrl),
                    a.appendChild(e));
                } else {
                  const e = document.createElement("div");
                  ((e.className = "thumbnail-background"), a.appendChild(e));
                  const t = document.createElement("img");
                  ((t.crossOrigin = "anonymous"),
                    (t.loading = "lazy"),
                    (t.className = "thumbnail loading"),
                    t.addEventListener("load", () => {
                      t.classList.remove("loading");
                    }),
                    (t.src = r.thumbnailUrl),
                    a.appendChild(t));
                }
                const s = document.createElement("div");
                ((s.className = "track-of-the-week-info"), a.appendChild(s));
                const o = document.createElement("div");
                if (
                  ((o.className = "title"),
                  (o.textContent = r.trackMetadata.name),
                  s.appendChild(o),
                  null != r.trackMetadata.author)
                ) {
                  const e = document.createElement("div");
                  ((e.className = "author"),
                    (e.textContent = (0, i.gn)(this, b, "f").get("By {0}", [r.trackMetadata.author])),
                    s.appendChild(e));
                }
                const l = document.createElement("div");
                ((l.className = "time-remaining"), s.appendChild(l));
                const c = () => {
                  const n = r.clientEndTime.getTime() - Date.now();
                  n <= -(0, i.gn)(this, V, "f") &&
                    (0, i.gn)(this, O, "f") &&
                    ((0, i.GG)(this, O, !1, "f"), (Ae = null), (0, i.gn)(this, A, "m", e).call(this, t));
                  const a = Math.max(0, Math.floor(n / 1e3));
                  a <= 21600 && l.classList.add("ending-soon");
                  const s = Math.floor(a / 86400),
                    o = Math.floor((a - 24 * s * 60 * 60) / 3600),
                    c = Math.floor((a - 24 * s * 60 * 60 - 60 * o * 60) / 60),
                    h = a - 24 * s * 60 * 60 - 60 * o * 60 - 60 * c;
                  let d;
                  ((d =
                    s > 0
                      ? `${s.toString()}d ${o.toString()}h ${c.toString()}m ${h.toString()}s`
                      : o > 0
                        ? `${o.toString()}h ${c.toString()}m ${h.toString()}s`
                        : c > 0
                          ? `${c.toString()}m ${h.toString()}s`
                          : `${h.toString()}s`),
                    (l.textContent = d));
                };
                (c(), (0, i.GG)(this, W, setInterval(c, 1e3), "f"));
                const h = document.createElement("div");
                ((h.className = "date-range"),
                  (h.textContent =
                    new Date(r.endTime.getTime() - 6048e5).toLocaleDateString(void 0, {
                      month: "short",
                      day: "numeric",
                    }) +
                    " - " +
                    r.endTime.toLocaleDateString(void 0, {
                      month: "short",
                      day: "numeric",
                    }) +
                    " " +
                    r.endTime.toLocaleTimeString(void 0, {
                      hour: "numeric",
                      minute: "2-digit",
                    })),
                  s.appendChild(h));
                const d = document.createElement("div");
                ((d.className = "personal-best"), s.appendChild(d));
                const u = (0, i.gn)(this, k, "f").getRecordTime((0, i.gn)(this, T, "f").profileSlot, r.trackId),
                  f = document.createElement("div");
                f.innerHTML = '<img src="images/timer.svg">';
                const p = document.createElement("span");
                (null == u && (p.className = "faded"),
                  (p.textContent = le.A.formatTimeString(u)),
                  f.appendChild(p),
                  d.appendChild(f));
              }
          })
          .catch((r) => {
            if ((console.error(r), (0, i.gn)(this, F, "f") != n)) return;
            (0, i.GG)(this, F, null, "f");
            const a = document.createElement("div");
            ((a.className = "track-of-the-week-error"),
              (a.textContent = (0, i.gn)(this, b, "f").get("Error: Failed to load Track of the Week")),
              (a.textContent +=
                "\n" + (0, i.gn)(this, b, "f").get("Please check your internet connection and try again")),
              t.appendChild(a));
            const s = document.createElement("button");
            ((s.className = "button"),
              s.append(document.createTextNode((0, i.gn)(this, b, "f").get("Retry"))),
              s.addEventListener("click", () => {
                (0, i.gn)(this, A, "m", e).call(this, t);
              }),
              a.appendChild(s),
              (Ae = null));
          })
          .finally(() => {
            a.remove();
          }));
    }),
    (ie = function () {
      return Ae ?? (Ae = (0, i.gn)(this, x, "f").getTrackOfTheWeek());
    }),
    (re = function () {
      if (null != (0, i.gn)(this, F, "f") && null != (0, i.gn)(this, F, "f").parentElement) {
        const e = 236,
          t = Math.floor((0, i.gn)(this, F, "f").parentElement.clientWidth / e);
        (0, i.gn)(this, F, "f").style.width = (t * e).toString() + "px";
      }
    }),
    (ae = function (e) {
      ((pe = e),
        (0, i.gn)(this, M, "f").saveTrackSelectionTab(pe),
        "official" == e
          ? ((0, i.gn)(this, R, "f").classList.add("selected"),
            (0, i.gn)(this, P, "f").classList.remove("selected"),
            (0, i.gn)(this, I, "f").classList.remove("selected"),
            (0, i.gn)(this, L, "f").classList.add("open"),
            (0, i.gn)(this, z, "f").classList.remove("open"),
            (0, i.gn)(this, U, "f").classList.remove("open"))
          : "community" == e
            ? ((0, i.gn)(this, R, "f").classList.remove("selected"),
              (0, i.gn)(this, P, "f").classList.add("selected"),
              (0, i.gn)(this, I, "f").classList.remove("selected"),
              (0, i.gn)(this, L, "f").classList.remove("open"),
              (0, i.gn)(this, z, "f").classList.add("open"),
              (0, i.gn)(this, U, "f").classList.remove("open"),
              (0, i.gn)(this, A, "m", re).call(this))
            : ((0, i.gn)(this, R, "f").classList.remove("selected"),
              (0, i.gn)(this, P, "f").classList.remove("selected"),
              (0, i.gn)(this, I, "f").classList.add("selected"),
              (0, i.gn)(this, L, "f").classList.remove("open"),
              (0, i.gn)(this, z, "f").classList.remove("open"),
              (0, i.gn)(this, U, "f").classList.add("open")));
    }),
    (se = function (e) {
      (0, i.GG)(this, N, e, "f");
      for (const e of (0, i.gn)(this, B, "f").values())
        (e.button.classList.remove("selected"), e.container.classList.add("hidden"));
      const t = (0, i.gn)(this, B, "f").get(e);
      null != t && (t.button.classList.add("selected"), t.container.classList.remove("hidden"));
    }),
    (oe = function () {
      const e = (0, i.gn)(this, j, "f").value.trim().toLowerCase();
      for (const t of (0, i.gn)(this, H, "f"))
        t.trackMetadata.name.toLowerCase().includes(e) || t.trackMetadata.author?.toLowerCase().includes(e)
          ? (t.buttonContainer.style.display = "")
          : (t.buttonContainer.style.display = "none");
      for (const e of ["official", "custom"]) {
        let t;
        switch (e) {
          case "official":
            t = (0, i.gn)(this, D, "f");
            break;
          case "custom":
            t = (0, i.gn)(this, G, "f");
        }
        for (const [n, r] of t.entries())
          (0, i.gn)(this, H, "f").some(
            (t) => t.category == e && t.group == n && "none" != t.buttonContainer.style.display,
          )
            ? (r.style.display = "")
            : (r.style.display = "none");
      }
      if (
        (0, i.gn)(this, H, "f")
          .filter((e) => "community" == e.category && e.group == (0, i.gn)(this, N, "f"))
          .every((e) => "none" == e.buttonContainer.style.display)
      )
        for (const e of (0, i.gn)(this, B, "f").keys())
          if (
            (0, i.gn)(this, H, "f").some(
              (t) => "community" == t.category && t.group == e && "none" != t.buttonContainer.style.display,
            )
          ) {
            (0, i.gn)(this, A, "m", se).call(this, e);
            break;
          }
      if (
        (pe ?? (pe = (0, i.gn)(this, M, "f").loadTrackSelectionTab()),
        (0, i.gn)(this, H, "f")
          .filter((e) => e.category == pe)
          .every((e) => "none" == e.buttonContainer.style.display))
      )
        for (const e of ["official", "community", "custom"])
          if ((0, i.gn)(this, H, "f").some((t) => t.category == e && "none" != t.buttonContainer.style.display)) {
            (0, i.gn)(this, A, "m", ae).call(this, e);
            break;
          }
    }));
  const ye = class {
    constructor(e, t, n, r, a, s, o, l, c, h, d, u, f) {
      if (
        (A.add(this),
        y.set(this, void 0),
        b.set(this, void 0),
        w.set(this, void 0),
        x.set(this, void 0),
        k.set(this, void 0),
        S.set(this, void 0),
        T.set(this, void 0),
        E.set(this, void 0),
        M.set(this, void 0),
        _.set(this, void 0),
        C.set(this, void 0),
        R.set(this, void 0),
        P.set(this, void 0),
        I.set(this, void 0),
        L.set(this, void 0),
        z.set(this, void 0),
        U.set(this, void 0),
        N.set(this, null),
        D.set(this, new Map()),
        B.set(this, new Map()),
        G.set(this, new Map()),
        F.set(this, null),
        W.set(this, null),
        O.set(this, !0),
        V.set(this, 500 + Math.floor(500 * Math.random())),
        H.set(this, []),
        j.set(this, void 0),
        K.set(this, null),
        q.set(this, !1),
        Q.set(this, !1),
        J.set(this, void 0),
        X.set(this, void 0),
        Y.set(this, void 0),
        Z.set(this, void 0),
        $.set(this, void 0),
        null == e)
      ) {
        const t = document.getElementById("ui");
        if (null == t) throw new Error("UI element not found");
        e = t;
      }
      ((0, i.GG)(this, y, e, "f"),
        (0, i.GG)(this, b, t, "f"),
        (0, i.GG)(this, w, n, "f"),
        (0, i.GG)(this, x, r, "f"),
        (0, i.GG)(this, k, a, "f"),
        (0, i.GG)(this, S, s, "f"),
        (0, i.GG)(this, T, o, "f"),
        (0, i.GG)(this, E, l, "f"),
        (0, i.GG)(this, M, c, "f"),
        (0, i.GG)(this, _, f, "f"),
        (0, i.GG)(this, C, document.createElement("div"), "f"),
        ((0, i.gn)(this, C, "f").className = d
          ? "track-selection-ui with-background hidden"
          : "track-selection-ui hidden"),
        e.appendChild((0, i.gn)(this, C, "f")));
      const p = document.createElement("div");
      ((p.className = "safe-area-left"), (0, i.gn)(this, C, "f").appendChild(p));
      const g = document.createElement("div");
      ((g.className = "safe-area-right"), (0, i.gn)(this, C, "f").appendChild(g));
      const m = document.createElement("div");
      ((m.className = "bar"), (0, i.gn)(this, C, "f").appendChild(m));
      const v = document.createElement("div");
      ((v.className = "image-button-container"),
        (0, i.gn)(this, C, "f").appendChild(v),
        (0, i.GG)(this, R, document.createElement("button"), "f"),
        ((0, i.gn)(this, R, "f").className = "button selected"),
        ((0, i.gn)(this, R, "f").style = "--image-url: url('images/official_tracks.jpg');"),
        (0, i.gn)(this, R, "f").append(document.createTextNode((0, i.gn)(this, b, "f").get("Official tracks"))),
        (0, i.gn)(this, R, "f").addEventListener("click", () => {
          ((0, i.gn)(this, w, "f").playUIClick(), (0, i.gn)(this, A, "m", ae).call(this, "official"));
        }),
        v.appendChild((0, i.gn)(this, R, "f")));
      const ee = document.createElement("div");
      ((ee.className = "cover"),
        (0, i.gn)(this, R, "f").prepend(ee),
        (0, i.GG)(this, P, document.createElement("button"), "f"),
        ((0, i.gn)(this, P, "f").className = "button"),
        ((0, i.gn)(this, P, "f").style = "--image-url: url('images/community_tracks.jpg');"),
        (0, i.gn)(this, P, "f").append(document.createTextNode((0, i.gn)(this, b, "f").get("Community tracks"))),
        (0, i.gn)(this, P, "f").addEventListener("click", () => {
          ((0, i.gn)(this, w, "f").playUIClick(), (0, i.gn)(this, A, "m", ae).call(this, "community"));
        }),
        v.appendChild((0, i.gn)(this, P, "f")));
      const te = document.createElement("div");
      ((te.className = "cover"),
        (0, i.gn)(this, P, "f").prepend(te),
        (0, i.GG)(this, I, document.createElement("button"), "f"),
        ((0, i.gn)(this, I, "f").className = "button"),
        ((0, i.gn)(this, I, "f").style = "--image-url: url('images/custom_tracks.jpg');"),
        (0, i.gn)(this, I, "f").append(document.createTextNode((0, i.gn)(this, b, "f").get("Custom tracks"))),
        (0, i.gn)(this, I, "f").addEventListener("click", () => {
          ((0, i.gn)(this, w, "f").playUIClick(), (0, i.gn)(this, A, "m", ae).call(this, "custom"));
        }),
        v.appendChild((0, i.gn)(this, I, "f")));
      const ne = document.createElement("div");
      ((ne.className = "cover"),
        (0, i.gn)(this, I, "f").prepend(ne),
        (0, i.GG)(this, L, document.createElement("div"), "f"),
        ((0, i.gn)(this, L, "f").className = "tracks-container open"),
        (0, i.gn)(this, C, "f").appendChild((0, i.gn)(this, L, "f")),
        (0, i.GG)(this, z, document.createElement("div"), "f"),
        ((0, i.gn)(this, z, "f").className = "tracks-container"),
        (0, i.gn)(this, C, "f").appendChild((0, i.gn)(this, z, "f")),
        (0, i.GG)(this, U, document.createElement("div"), "f"),
        ((0, i.gn)(this, U, "f").className = "tracks-container no-group-containers"),
        (0, i.gn)(this, C, "f").appendChild((0, i.gn)(this, U, "f")));
      let ie = null;
      const se = (e) => {
          ie =
            1 == e.touches.length
              ? {
                  x: e.touches[0].clientX,
                  y: e.touches[0].clientY,
                  time: Date.now(),
                }
              : null;
        },
        le = (e) => {
          if (null != ie && 1 == e.changedTouches.length) {
            const t = e.changedTouches[0].clientX - ie.x,
              n = e.changedTouches[0].clientY - ie.y;
            Date.now() - ie.time < 500 &&
              Math.abs(t) > 75 &&
              Math.abs(n) < Math.abs(t) &&
              (t > 0
                ? "community" == pe
                  ? (0, i.gn)(this, A, "m", ae).call(this, "official")
                  : "custom" == pe && (0, i.gn)(this, A, "m", ae).call(this, "community")
                : "official" == pe
                  ? (0, i.gn)(this, A, "m", ae).call(this, "community")
                  : "community" == pe && (0, i.gn)(this, A, "m", ae).call(this, "custom"));
          }
          ie = null;
        };
      ((0, i.gn)(this, L, "f").addEventListener("touchstart", se, {
        passive: !0,
      }),
        (0, i.gn)(this, z, "f").addEventListener("touchstart", se, {
          passive: !0,
        }),
        (0, i.gn)(this, U, "f").addEventListener("touchstart", se, {
          passive: !0,
        }),
        (0, i.gn)(this, L, "f").addEventListener("touchend", le, {
          passive: !0,
        }),
        (0, i.gn)(this, z, "f").addEventListener("touchend", le, {
          passive: !0,
        }),
        (0, i.gn)(this, U, "f").addEventListener("touchend", le, {
          passive: !0,
        }));
      const ce = document.createElement("button");
      ((ce.className = "button"),
        "cancel" == h
          ? ((ce.innerHTML = '<img class="button-icon" src="images/erase.svg"> '),
            ce.append(document.createTextNode((0, i.gn)(this, b, "f").get("Cancel"))))
          : ((ce.innerHTML = '<img class="button-icon" src="images/back.svg"> '),
            ce.append(document.createTextNode((0, i.gn)(this, b, "f").get("Back")))),
        ce.addEventListener("click", () => {
          ((0, i.gn)(this, w, "f").playUIClick(), u());
        }),
        m.appendChild(ce));
      const de = document.createElement("div");
      ((de.className = "search-bar-container"),
        m.appendChild(de),
        (0, i.GG)(this, j, document.createElement("input"), "f"),
        ((0, i.gn)(this, j, "f").type = "text"),
        ((0, i.gn)(this, j, "f").spellcheck = !1),
        ((0, i.gn)(this, j, "f").autocomplete = "off"),
        ((0, i.gn)(this, j, "f").autocapitalize = "off"),
        ((0, i.gn)(this, j, "f").enterKeyHint = "search"),
        ((0, i.gn)(this, j, "f").placeholder = (0, i.gn)(this, b, "f").get("Search by track or author...")),
        (0, i.gn)(this, j, "f").addEventListener("input", () => {
          (0, i.gn)(this, A, "m", oe).call(this);
        }),
        de.appendChild((0, i.gn)(this, j, "f")));
      const ue = document.createElement("img");
      ((ue.src = "images/search.svg"), de.appendChild(ue));
      const fe = document.createElement("button");
      ((fe.className = "button"),
        (fe.innerHTML = '<img class="button-icon" src="images/import.svg"> '),
        fe.append(document.createTextNode((0, i.gn)(this, b, "f").get("Import"))),
        fe.addEventListener("click", () => {
          ((0, i.gn)(this, w, "f").playUIClick(),
            this.hide(),
            (0, i.GG)(
              this,
              K,
              new he.A(
                "",
                () => {
                  (this.show(), (0, i.gn)(this, K, "f")?.dispose(), (0, i.GG)(this, K, null, "f"));
                },
                (e, t) => {
                  if (
                    ((0, i.gn)(this, K, "f")?.dispose(),
                    (0, i.GG)(this, K, null, "f"),
                    (0, i.gn)(this, A, "m", ae).call(this, "custom"),
                    t || 1 != e.length)
                  )
                    this.show();
                  else {
                    const { trackMetadata: t, trackData: n, trackId: r, trackThumbnail: a } = e[0];
                    (0, i.gn)(this, _, "f").call(this, t, n.environment, () => Promise.resolve(n), "custom", r, a);
                  }
                },
                t,
                n,
                s,
                l,
                c,
              ),
              "f",
            ));
        }),
        m.appendChild(fe),
        window.addEventListener(
          "keydown",
          (0, i.GG)(
            this,
            J,
            (e) => {
              ((0, i.gn)(this, q, "f") && "Escape" == e.code && (u(), e.preventDefault()),
                ("ShiftLeft" != e.code && "ShiftRight" != e.code) || (0, i.GG)(this, Q, !0, "f"));
            },
            "f",
          ),
        ),
        window.addEventListener(
          "keyup",
          (0, i.GG)(
            this,
            X,
            (e) => {
              ("ShiftLeft" != e.code && "ShiftRight" != e.code) || (0, i.GG)(this, Q, !1, "f");
            },
            "f",
          ),
        ),
        window.addEventListener(
          "resize",
          (0, i.GG)(
            this,
            Y,
            () => {
              (0, i.gn)(this, A, "m", re).call(this);
            },
            "f",
          ),
        ),
        (0, i.gn)(this, S, "f").addCustomTracksChangedListener(
          (0, i.GG)(
            this,
            Z,
            () => {
              this.refresh();
            },
            "f",
          ),
        ),
        (0, i.gn)(this, L, "f").addEventListener(
          "scroll",
          () => {
            ge = (0, i.gn)(this, L, "f").scrollTop;
          },
          {
            passive: !0,
          },
        ),
        (0, i.gn)(this, z, "f").addEventListener(
          "scroll",
          () => {
            me = (0, i.gn)(this, z, "f").scrollTop;
          },
          {
            passive: !0,
          },
        ),
        (0, i.gn)(this, U, "f").addEventListener(
          "scroll",
          () => {
            ve = (0, i.gn)(this, U, "f").scrollTop;
          },
          {
            passive: !0,
          },
        ),
        (0, i.gn)(this, k, "f").addRecordChangedCallback(
          (0, i.GG)(
            this,
            $,
            () => {
              this.refresh();
            },
            "f",
          ),
        ));
    }
    dispose() {
      ((0, i.gn)(this, y, "f").removeChild((0, i.gn)(this, C, "f")),
        window.removeEventListener("keydown", (0, i.gn)(this, J, "f")),
        window.removeEventListener("keyup", (0, i.gn)(this, X, "f")),
        window.removeEventListener("resize", (0, i.gn)(this, Y, "f")),
        (0, i.gn)(this, K, "f")?.dispose(),
        (0, i.GG)(this, K, null, "f"),
        (0, i.gn)(this, S, "f").removeCustomTracksChangedListener((0, i.gn)(this, Z, "f")),
        (0, i.gn)(this, k, "f").removeRecordChangedCallback((0, i.gn)(this, $, "f")),
        null != (0, i.gn)(this, W, "f") && (clearInterval((0, i.gn)(this, W, "f")), (0, i.GG)(this, W, null, "f")));
    }
    hide() {
      ((0, i.gn)(this, K, "f")?.dispose(),
        (0, i.GG)(this, K, null, "f"),
        (0, i.gn)(this, C, "f").classList.add("hidden"),
        (0, i.GG)(this, q, !1, "f"));
    }
    show() {
      ((0, i.gn)(this, C, "f").classList.remove("hidden"),
        (0, i.GG)(this, q, !0, "f"),
        this.refresh(),
        pe ?? (pe = (0, i.gn)(this, M, "f").loadTrackSelectionTab()),
        "official" == pe
          ? ((0, i.gn)(this, R, "f").classList.add("selected"),
            (0, i.gn)(this, P, "f").classList.remove("selected"),
            (0, i.gn)(this, I, "f").classList.remove("selected"),
            (0, i.gn)(this, L, "f").classList.add("open"),
            (0, i.gn)(this, z, "f").classList.remove("open"),
            (0, i.gn)(this, U, "f").classList.remove("open"),
            ((0, i.gn)(this, L, "f").scrollTop = ge))
          : "community" == pe
            ? ((0, i.gn)(this, R, "f").classList.remove("selected"),
              (0, i.gn)(this, P, "f").classList.add("selected"),
              (0, i.gn)(this, I, "f").classList.remove("selected"),
              (0, i.gn)(this, L, "f").classList.remove("open"),
              (0, i.gn)(this, z, "f").classList.add("open"),
              (0, i.gn)(this, U, "f").classList.remove("open"),
              ((0, i.gn)(this, z, "f").scrollTop = me))
            : ((0, i.gn)(this, R, "f").classList.remove("selected"),
              (0, i.gn)(this, P, "f").classList.remove("selected"),
              (0, i.gn)(this, I, "f").classList.add("selected"),
              (0, i.gn)(this, L, "f").classList.remove("open"),
              (0, i.gn)(this, z, "f").classList.remove("open"),
              (0, i.gn)(this, U, "f").classList.add("open"),
              ((0, i.gn)(this, U, "f").scrollTop = ve)));
    }
    get isOpen() {
      return (0, i.gn)(this, q, "f") || null != (0, i.gn)(this, K, "f");
    }
    refresh() {
      ((0, i.GG)(this, O, !0, "f"),
        (0, i.GG)(this, H, [], "f"),
        ((0, i.gn)(this, L, "f").innerHTML = ""),
        ((0, i.gn)(this, z, "f").innerHTML = ""),
        ((0, i.gn)(this, U, "f").innerHTML = ""),
        (0, i.gn)(this, D, "f").clear(),
        (0, i.gn)(this, B, "f").clear(),
        (0, i.gn)(this, G, "f").clear());
      const e = document.createElement("div");
      ((e.className = "wrapper"), (0, i.gn)(this, L, "f").appendChild(e));
      const t = document.createElement("div");
      ((t.className = "wrapper"), (0, i.gn)(this, z, "f").appendChild(t));
      const n = document.createElement("div");
      ((n.className = "wrapper"),
        (0, i.gn)(this, U, "f").appendChild(n),
        (0, i.gn)(this, S, "f").forEachOfficialTrack((t, n, r, a, s, o) => {
          (0, i.gn)(this, A, "m", ee).call(
            this,
            "official",
            n,
            e,
            (0, i.gn)(this, D, "f"),
            r,
            a,
            () => s().then(({ trackData: e }) => e),
            t,
            o,
          );
        }));
      const r = document.createElement("div");
      (t.appendChild(r), (0, i.gn)(this, A, "m", ne).call(this, r));
      const a = document.createElement("div");
      if (
        ((a.className = "image-button-container community-track-versions"),
        t.appendChild(a),
        (0, i.gn)(this, S, "f").forEachCommunityTrack((e, n, r, s, o, l) => {
          if ("string" != typeof n) throw new Error("Community track group must be a string");
          let c = (0, i.gn)(this, B, "f").get(n);
          if (null == c) {
            null == (0, i.gn)(this, N, "f") && (0, i.GG)(this, N, n, "f");
            const e = (0, i.gn)(this, N, "f") == n,
              r = document.createElement("button");
            ((r.className = "button"),
              e && r.classList.add("selected"),
              (r.style = "--image-url: url('images/community_tracks_" + n + ".jpg');"),
              r.append(document.createTextNode(n)),
              r.addEventListener("click", () => {
                ((0, i.gn)(this, w, "f").playUIClick(), (0, i.gn)(this, A, "m", se).call(this, n));
              }),
              a.appendChild(r));
            const s = document.createElement("div");
            ((s.className = "cover"), r.prepend(s));
            const o = document.createElement("div");
            ((o.className = "community-track-group"),
              e || o.classList.add("hidden"),
              t.appendChild(o),
              (c = {
                button: r,
                container: o,
              }),
              (0, i.gn)(this, B, "f").set(n, c));
          }
          c.container.appendChild(
            (0, i.gn)(this, A, "m", te).call(this, "community", n, r, s, () => o().then(({ trackData: e }) => e), e, l),
          );
        }),
        (0, i.gn)(this, S, "f").isCustomTracksEmpty())
      ) {
        const e = document.createElement("div");
        e.className = "empty";
        const t = document.createElement("div");
        ((t.className = "title"), (t.textContent = (0, i.gn)(this, b, "f").get("No custom tracks")), e.appendChild(t));
        const n = document.createElement("div");
        ((n.className = "description"),
          (n.textContent = (0, i.gn)(this, b, "f").get("Create a track using the editor or import a track code")),
          e.appendChild(n),
          (0, i.gn)(this, U, "f").appendChild(e));
      } else
        (0, i.gn)(this, S, "f").forEachCustomTrack((e, t, r, a) => {
          (0, i.gn)(this, A, "m", ee).call(
            this,
            "custom",
            null,
            n,
            (0, i.gn)(this, G, "f"),
            t,
            r.environment,
            () => Promise.resolve(r),
            e,
            a,
            () => {
              (0, i.gn)(this, Q, "f")
                ? (0, i.gn)(this, S, "f").deleteCustomTrack(t.name)
                : (this.hide(),
                  (0, i.gn)(this, E, "f").showConfirm(
                    (0, i.gn)(this, b, "f").get('Are you sure you want to delete "{0}"?', [t.name]),
                    (0, i.gn)(this, b, "f").get("Cancel"),
                    (0, i.gn)(this, b, "f").get("Delete"),
                    () => {
                      this.show();
                    },
                    () => {
                      ((0, i.gn)(this, S, "f").deleteCustomTrack(t.name), this.show());
                    },
                  ));
            },
          );
        });
      (0, i.gn)(this, A, "m", oe).call(this);
    }
  };
};

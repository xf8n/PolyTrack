import bundledModules from "./modules/index.js";
var moduleCache = {};
function require(id) {
  var o = moduleCache[id];
  if (void 0 !== o) return o.exports;
  var a = (moduleCache[id] = {
    id: id,
    exports: {},
  });
  return (bundledModules[id](a, a.exports, require), a.exports);
}
((require.n = (e) => {
  var t = e && e.__esModule ? () => e.default : () => e;
  return (
    require.d(t, {
      a: t,
    }),
    t
  );
}),
  (require.d = (e, t) => {
    for (var r in t)
      require.o(t, r) &&
        !require.o(e, r) &&
        Object.defineProperty(e, r, {
          enumerable: !0,
          get: t[r],
        });
  }),
  (require.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
  (require.nc = void 0));
var r = require(5072),
  o = require.n(r),
  a = require(7825),
  c = require.n(a),
  i = require(7659),
  s = require.n(i),
  l = require(5056),
  d = require.n(l),
  u = require(540),
  p = require.n(u),
  f = require(1113),
  m = require.n(f),
  v = require(4503),
  h = {};
((h.styleTagTransform = m()),
  (h.setAttributes = d()),
  (h.insert = s().bind(null, "head")),
  (h.domAPI = c()),
  (h.insertStyleElement = p()));
o()(v.A, h);
v.A && v.A.locals && v.A.locals;
const y = (() => {
    let e = "polytrack_v5_";
    return ((e += "prod_"), e);
  })(),
  x = {
    migrationFinishedKey: y + "migrated",
    startupInfoKey: y + "startup_info",
    recordKeyPrefix: y + "record_",
    trackKeyPrefix: y + "track_",
    trackOfTheWeekIdKey: y + "totw_id",
    userProfileSlotKey: y + "user_slot",
    userProfileKeyPrefix: y + "user_",
    isMusicEnabledKey: y + "is_music_enabled",
    settingsKey: y + "settings",
    keyBindingsKey: y + "key_bindings",
    trackSelectionTabKey: y + "selected_track_tab",
    unlockedCarStylesKey: y + "unlocked_car_styles",
  };
Object.freeze(x);
const g = x;
let b = null,
  C = !1;
function w(e) {
  if (!C) {
    if (null == b) {
      const e = document.createElement("div");
      ((e.id = "error-screen"), document.body.appendChild(e));
      const t = document.createElement("div");
      ((t.className = "title"),
        (t.textContent = "Oh no! PolyTrack encountered an unexpected error!"),
        e.appendChild(t));
      const n = document.createElement("div");
      ((n.className = "version"),
        (n.textContent = "Version: 0.6.3"),
        null != window.polytrackModConfiguration?.modName && (n.textContent += " (Modded)"),
        e.appendChild(n));
      const r = document.createElement("div");
      ((r.className = "platform"),
        (r.textContent = "Platform: kodub"),
        window.location.hostname.length > 0 && (r.textContent += " (" + window.location.hostname + ")"),
        e.appendChild(r));
      const o = document.createElement("div");
      ((o.className = "user-agent"), (o.textContent = "User Agent: " + navigator.userAgent), e.appendChild(o));
      const a = document.createElement("textarea");
      ((a.readOnly = !0), e.appendChild(a));
      const c = document.createElement("div");
      ((c.className = "button-container"), e.appendChild(c));
      {
        const e = document.createElement("button");
        ((e.className = "button"),
          (e.textContent = "Reload"),
          e.addEventListener("click", () => {
            window.location.reload();
          }),
          c.appendChild(e));
      }
      const i = document.createElement("button");
      ((i.className = "button"),
        (i.textContent = "Close"),
        i.addEventListener("click", () => {
          (document.body.removeChild(e), (b = null), (C = !0));
        }),
        c.appendChild(i));
      {
        const e = document.createElement("button");
        ((e.className = "button"),
          (e.textContent = "Reset Settings"),
          e.addEventListener("click", () => {
            try {
              (window.localStorage.removeItem(g.settingsKey), (e.disabled = !0));
            } catch (e) {
              console.error("Failed to reset settings:", e);
            }
          }),
          c.appendChild(e));
      }
      b = {
        element: e,
        textArea: a,
      };
    }
    b.textArea.value = e + "\n" + b.textArea.value;
  }
}
(window.addEventListener("error", (e) => {
  w(`${e.message}\nSource: ${e.filename}\nLine: ${e.lineno.toString()}\nColumn: ${e.colno.toString()}\n`);
}),
  window.addEventListener("unhandledrejection", (e) => {
    let t;
    (e.reason instanceof Error
      ? ((t = `Unhandled Rejection:\n${e.reason.message}`),
        null != e.reason.stack && (t += `\nStack:\n${e.reason.stack}`))
      : (t = `Unhandled Rejection:\n${String(e.reason)}`),
      w(t));
  }));

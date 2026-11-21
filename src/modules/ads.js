export default (module, exports, require) => {
  "use strict";

  require.d(exports, {
    w9: () => u,
    tU: () => v,
    bQ: () => A,
    r9: () => d,
    Bi: () => x,
    TO: () => h,
    TK: () => C,
    mm: () => P,
    XZ: () => S,
    R_: () => w,
    n_: () => c,
    Xx: () => E,
    ip: () => M,
    g_: () => _,
    qb: () => p,
    B1: () => m,
    k0: () => i,
    pS: () => y,
    PM: () => b,
    BK: () => R,
    c2: () => I,
    XG: () => f,
    RN: () => k,
    $L: () => T,
    FP: () => g,
  });
  require(1635);
  (new WeakMap(), new WeakMap(), new WeakMap(), new WeakMap());
  (new WeakMap(), new WeakMap(), new WeakMap(), new WeakMap(), new WeakMap());
  (new WeakMap(), new WeakMap(), new WeakMap(), new WeakMap(), new WeakMap(), new WeakMap(), new WeakSet());
  (new WeakMap(), new WeakMap());
  function i(e, t = []) {
    return new Promise((n, i) => {
      const r = document.createElement("script");
      (r.addEventListener("load", () => {
        n();
      }),
        r.addEventListener("error", (e) => {
          i(new Error(e.error));
        }));
      for (const [e, n] of t) r.setAttribute(e, n);
      ((r.src = e), document.body.appendChild(r));
    });
  }
  var r;
  !(function (e) {
    ((e[(e.Loading = 0)] = "Loading"), (e[(e.Error = 1)] = "Error"), (e[(e.Ready = 2)] = "Ready"));
  })(r || (r = {}));
  let a = r.Loading,
    s = !1,
    o = !1,
    l = null;
  async function c() {
    try {
      ("kodub", await l?.initialize(), (a = r.Ready));
    } catch (e) {
      ((a = r.Error), console.error(e));
    }
  }
  async function h() {
    if (a != r.Ready) return null;
    try {
      return (await l?.getUsername()) ?? null;
    } catch (e) {
      return (console.error(e), null);
    }
  }
  function d() {
    if (a != r.Ready) return null;
    try {
      return l?.getMultiplayerInviteCode() ?? null;
    } catch (e) {
      return (console.error(e), null);
    }
  }
  function u(e) {
    try {
      l?.addMultiplayerJoinListener(e);
    } catch (e) {
      console.error(e);
    }
  }
  function f(e) {
    try {
      l?.removeMultiplayerJoinListener(e);
    } catch (e) {
      console.error(e);
    }
  }
  function p() {
    if (a != r.Ready) return !1;
    try {
      return l?.isInstantMultiplayer() ?? !1;
    } catch (e) {
      return (console.error(e), !1);
    }
  }
  function g(e, t) {
    if (a == r.Ready)
      try {
        l?.updateMultiplayerRoom(e, t);
      } catch (e) {
        console.error(e);
      }
  }
  function m() {
    if (a == r.Ready)
      try {
        l?.leftMultiplayerRoom();
      } catch (e) {
        console.error(e);
      }
  }
  function v() {
    if (a == r.Ready && !s)
      try {
        (l?.gameStart(), (s = !0));
      } catch (e) {
        console.error(e);
      }
  }
  function A() {
    if (a == r.Ready && s)
      try {
        (l?.gameStop(), (s = !1));
      } catch (e) {
        console.error(e);
      }
  }
  function y() {
    if (a == r.Ready && !o)
      try {
        (l?.loadingStart(), (o = !0));
      } catch (e) {
        console.error(e);
      }
  }
  function b() {
    if (a == r.Ready && o)
      try {
        (l?.loadingStop(), (o = !1));
      } catch (e) {
        console.error(e);
      }
  }
  function w() {
    if (a == r.Ready)
      try {
        l?.initialLoadingStop();
      } catch (e) {
        console.error(e);
      }
  }
  function x() {
    if (a != r.Ready) return 10;
    try {
      return l?.getResetInterstitialMinimumSeconds?.() ?? 10;
    } catch (e) {
      return (console.error(e), 10);
    }
  }
  async function k(e, t) {
    if (a == r.Ready)
      try {
        await l?.requestAd(e, t);
      } catch (e) {
        console.error(e);
      }
  }
  function S() {
    return a == r.Ready && (l?.hasRewardedAds() ?? !1);
  }
  async function T(e, t) {
    if (a != r.Ready)
      return {
        success: !1,
        error: null,
      };
    try {
      if (null == l) throw new Error("Called requestRewardedAd on unsupported platform");
      return await l.requestRewardedAd(e, t);
    } catch (e) {
      return (
        console.error(e),
        {
          success: !1,
          error: null,
        }
      );
    }
  }
  function E() {
    return a == r.Ready && (l?.isAdLoadingOrPlaying() ?? !1);
  }
  function M() {
    return a == r.Ready && (l?.isAdPlaying() ?? !1);
  }
  function _() {
    return a == r.Ready && (l?.isGameMuted() ?? !1);
  }
  function C() {
    return l?.hasConsentFlow() ?? !1;
  }
  async function R() {
    if (a != r.Ready) return !1;
    try {
      return (await l?.openConsentFlow(), !0);
    } catch (e) {
      return (console.error(e), !1);
    }
  }
  function P() {
    return l?.hasDebugger() ?? !1;
  }
  function I() {
    if (a == r.Ready)
      try {
        l?.openDebugger();
      } catch (e) {
        console.error(e);
      }
  }
};

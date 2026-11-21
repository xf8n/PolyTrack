export default (module, exports, require) => {
  "use strict";

  function i() {
    return null != r();
  }
  function r() {
    if (
      null != window.polytrackModConfiguration &&
      (null != window.polytrackModConfiguration.modName || null != window.polytrackModConfiguration.author)
    ) {
      const e = window.polytrackModConfiguration.modName;
      if ("string" != typeof e) throw new Error("Invalid modName in polytrackModConfiguration");
      const t = window.polytrackModConfiguration.author;
      if ("string" != typeof t) throw new Error("Invalid author in polytrackModConfiguration");
      return {
        modName: e,
        author: t,
      };
    }
    return null;
  }
  function a() {
    return !1;
  }
  function s() {
    return !0 !== window.polytrackModConfiguration?.unblocked && o();
  }
  function o() {
    let e;
    return ((e = [/\.kodub\.com$/]), !e.some((e) => e.test(location.hostname)));
  }
  require.d(exports, {
    HW: () => o,
    Us: () => r,
    lT: () => s,
    s1: () => i,
    xD: () => a,
  });
};

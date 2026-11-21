export default (module, exports, require) => {
  "use strict";

  function i(e, t, n) {
    const i = Math.floor((n.getTime() - t.getTime()) / 864e5);
    if (0 == i) return e.get("Today");
    if (1 == i) return e.get("{0} day ago", [i.toString()]);
    {
      const t = Math.floor(i / 30);
      if (0 == t) return e.get("{0} days ago", [i.toString()]);
      if (1 == t) return e.get("{0} month ago", [t.toString()]);
      {
        const n = Math.floor(t / 12);
        return 0 == n
          ? e.get("{0} months ago", [t.toString()])
          : 1 == n
            ? e.get("{0} year ago", [n.toString()])
            : e.get("{0} years ago", [n.toString()]);
      }
    }
  }
  require.d(exports, {
    u: () => i,
  });
};

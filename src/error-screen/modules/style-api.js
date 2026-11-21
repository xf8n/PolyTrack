export default (module) => {
  var t = [];
  function n(e) {
    for (var n = -1, r = 0; r < t.length; r++)
      if (t[r].identifier === e) {
        n = r;
        break;
      }
    return n;
  }
  function r(e, r) {
    for (var a = {}, c = [], i = 0; i < e.length; i++) {
      var s = e[i],
        l = r.base ? s[0] + r.base : s[0],
        d = a[l] || 0,
        u = "".concat(l, " ").concat(d);
      a[l] = d + 1;
      var p = n(u),
        f = {
          css: s[1],
          media: s[2],
          sourceMap: s[3],
          supports: s[4],
          layer: s[5],
        };
      if (-1 !== p) (t[p].references++, t[p].updater(f));
      else {
        var m = o(f, r);
        ((r.byIndex = i),
          t.splice(i, 0, {
            identifier: u,
            updater: m,
            references: 1,
          }));
      }
      c.push(u);
    }
    return c;
  }
  function o(e, t) {
    var n = t.domAPI(t);
    n.update(e);
    return function (t) {
      if (t) {
        if (
          t.css === e.css &&
          t.media === e.media &&
          t.sourceMap === e.sourceMap &&
          t.supports === e.supports &&
          t.layer === e.layer
        )
          return;
        n.update((e = t));
      } else n.remove();
    };
  }
  module.exports = function (e, o) {
    var a = r((e = e || []), (o = o || {}));
    return function (e) {
      e = e || [];
      for (var c = 0; c < a.length; c++) {
        var i = n(a[c]);
        t[i].references--;
      }
      for (var s = r(e, o), l = 0; l < a.length; l++) {
        var d = n(a[l]);
        0 === t[d].references && (t[d].updater(), t.splice(d, 1));
      }
      a = s;
    };
  };
};

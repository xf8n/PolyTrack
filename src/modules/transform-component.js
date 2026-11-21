export default (module, exports, require) => {
  "use strict";

  require.d(exports, {
    F: () => u,
  });
  var i = require(4922),
    r = require(641),
    a = require(1507),
    s = require(7929);
  let o = null,
    l = null,
    c = null,
    h = null,
    d = null;
  async function u(e, t, n) {
    for (; null != d;) await d;
    const u = (function (e, t, n) {
      return new Promise((d) => {
        const u = setTimeout(() => {
          ((null != o && null != l && null != c && null != h) ||
            ((l = document.createElement("canvas")),
            (l.width = 200),
            (l.height = 200),
            (c = new a.A(l, null, !1)),
            (h = new i.qUd(-1, 1, 1, -1, 0.1, 1e4)),
            c.scene.add(h),
            c.setCamera(h),
            (o = new r.A(
              null,
              {
                position: new i.Pq0(),
                quaternion: new i.PTz(),
              },
              null,
              null,
              c,
              null,
              null,
              null,
              null,
              null,
              null,
            )),
            o.update(0)),
            h.position.copy(n?.position ?? new i.Pq0(1000.1, 1000.3, 1e3)),
            h.lookAt(n?.look ?? new i.Pq0(0.1, 0.3, 0)),
            (h.zoom = n?.zoom ?? 0.5),
            h.updateProjectionMatrix(),
            o.setCarStyle(e),
            c.update(new s.A()),
            d(l.toDataURL()));
        }, 25);
        t.addCancelCallback(() => {
          (clearTimeout(u), d(""));
        });
      });
    })(e, t, n);
    let f;
    d = u;
    try {
      f = await u;
    } finally {
      d = null;
    }
    return f;
  }
};

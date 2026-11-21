export default (module, exports, require) => {
  "use strict";

  require.d(exports, {
    U: () => f,
    _: () => u,
  });
  var i = require(3075),
    r = require(7754),
    a = require(9117),
    s = require(494),
    o = require(2498),
    l = require(7852),
    c = require(7781),
    h = require(7929),
    d = require(2600);
  function u(e) {
    const t = r.D(e);
    if (null == t) return null;
    const n = new i.Ay.Inflate();
    if ((n.push(t, !0), n.err)) return null;
    const u = n.result;
    if (!(u instanceof Uint8Array)) return null;
    const f = new a.A(l.A.Summer, new h.A());
    let p = 0;
    for (; p < u.length;) {
      if (u.length - p < 2) return null;
      let e = u[p + 0] | (u[p + 1] << 8);
      p += 2;
      let t = o.A.Default;
      if (e >= 134 && e <= 178)
        switch (e) {
          case 134:
            ((e = s.A.Block), (t = o.A.Custom1));
            break;
          case 135:
            ((e = s.A.HalfBlock), (t = o.A.Custom1));
            break;
          case 136:
            ((e = s.A.QuarterBlock), (t = o.A.Custom1));
            break;
          case 137:
            ((e = s.A.BlockSlopedDown), (t = o.A.Custom1));
            break;
          case 138:
            ((e = s.A.BlockSlopedDownInnerCorner), (t = o.A.Custom1));
            break;
          case 139:
            ((e = s.A.BlockSlopedDownOuterCorner), (t = o.A.Custom1));
            break;
          case 140:
            ((e = s.A.BlockSlopedUp), (t = o.A.Custom1));
            break;
          case 141:
            ((e = s.A.BlockSlopedUpInnerCorner), (t = o.A.Custom1));
            break;
          case 142:
            ((e = s.A.BlockSlopedUpOuterCorner), (t = o.A.Custom1));
            break;
          case 143:
            ((e = s.A.BlockSlopeDown), (t = o.A.Custom1));
            break;
          case 144:
            ((e = s.A.BlockSlopeUp), (t = o.A.Custom1));
            break;
          case 145:
            ((e = s.A.BlockBridge), (t = o.A.Custom1));
            break;
          case 146:
            ((e = s.A.BlockBridgeCorner), (t = o.A.Custom1));
            break;
          case 147:
            ((e = s.A.BlockBridgeIntersectionT), (t = o.A.Custom1));
            break;
          case 148:
            ((e = s.A.BlockBridgeIntersectionCross), (t = o.A.Custom1));
            break;
          case 149:
            ((e = s.A.Block), (t = o.A.Custom6));
            break;
          case 150:
            ((e = s.A.HalfBlock), (t = o.A.Custom6));
            break;
          case 151:
            ((e = s.A.QuarterBlock), (t = o.A.Custom6));
            break;
          case 152:
            ((e = s.A.BlockSlopedDown), (t = o.A.Custom6));
            break;
          case 153:
            ((e = s.A.BlockSlopedDownInnerCorner), (t = o.A.Custom6));
            break;
          case 154:
            ((e = s.A.BlockSlopedDownOuterCorner), (t = o.A.Custom6));
            break;
          case 155:
            ((e = s.A.BlockSlopedUp), (t = o.A.Custom6));
            break;
          case 156:
            ((e = s.A.BlockSlopedUpInnerCorner), (t = o.A.Custom6));
            break;
          case 157:
            ((e = s.A.BlockSlopedUpOuterCorner), (t = o.A.Custom6));
            break;
          case 158:
            ((e = s.A.BlockSlopeDown), (t = o.A.Custom6));
            break;
          case 159:
            ((e = s.A.BlockSlopeUp), (t = o.A.Custom6));
            break;
          case 160:
            ((e = s.A.BlockBridge), (t = o.A.Custom6));
            break;
          case 161:
            ((e = s.A.BlockBridgeCorner), (t = o.A.Custom6));
            break;
          case 162:
            ((e = s.A.BlockBridgeIntersectionT), (t = o.A.Custom6));
            break;
          case 163:
            ((e = s.A.BlockBridgeIntersectionCross), (t = o.A.Custom6));
            break;
          case 164:
            ((e = s.A.Block), (t = o.A.Custom0));
            break;
          case 165:
            ((e = s.A.HalfBlock), (t = o.A.Custom0));
            break;
          case 166:
            ((e = s.A.QuarterBlock), (t = o.A.Custom0));
            break;
          case 167:
            ((e = s.A.BlockSlopedDown), (t = o.A.Custom0));
            break;
          case 168:
            ((e = s.A.BlockSlopedDownInnerCorner), (t = o.A.Custom0));
            break;
          case 169:
            ((e = s.A.BlockSlopedDownOuterCorner), (t = o.A.Custom0));
            break;
          case 170:
            ((e = s.A.BlockSlopedUp), (t = o.A.Custom0));
            break;
          case 171:
            ((e = s.A.BlockSlopedUpInnerCorner), (t = o.A.Custom0));
            break;
          case 172:
            ((e = s.A.BlockSlopedUpOuterCorner), (t = o.A.Custom0));
            break;
          case 173:
            ((e = s.A.BlockSlopeDown), (t = o.A.Custom0));
            break;
          case 174:
            ((e = s.A.BlockSlopeUp), (t = o.A.Custom0));
            break;
          case 175:
            ((e = s.A.BlockBridge), (t = o.A.Custom0));
            break;
          case 176:
            ((e = s.A.BlockBridgeCorner), (t = o.A.Custom0));
            break;
          case 177:
            ((e = s.A.BlockBridgeIntersectionT), (t = o.A.Custom0));
            break;
          case 178:
            ((e = s.A.BlockBridgeIntersectionCross), (t = o.A.Custom0));
        }
      let n = null,
        i = {
          x: 0,
          y: 0,
          z: 0,
        };
      if (79 == e) n = s.A.WallTrackFloorPlaneCorner;
      else if (81 == e)
        ((n = s.A.WallTrackCeilingPlaneCorner),
          (i = {
            x: 0,
            y: 3,
            z: 0,
          }));
      else if (e >= 87 && e <= 98)
        switch (e) {
          case 87:
            ((e = s.A.Slope), (n = s.A.BlockSlopedUp));
            break;
          case 88:
            ((e = s.A.SlopeUp), (n = s.A.BlockSlopeUp));
            break;
          case 89:
            ((e = s.A.SlopeDown), (n = s.A.BlockSlopeDown));
            break;
          case 90:
            ((e = s.A.SlopeUpLeftWide), (n = s.A.BlockSlopeUp));
            break;
          case 91:
            ((e = s.A.SlopeUpRightWide), (n = s.A.BlockSlopeUp));
            break;
          case 92:
            ((e = s.A.SlopeDownLeftWide), (n = s.A.BlockSlopeDown));
            break;
          case 93:
            ((e = s.A.SlopeDownRightWide), (n = s.A.BlockSlopeDown));
            break;
          case 94:
            ((e = s.A.SlopeLeftWide), (n = s.A.BlockSlopedUp));
            break;
          case 95:
            ((e = s.A.SlopeRightWide), (n = s.A.BlockSlopedUp));
            break;
          case 96:
            ((e = s.A.PlaneSlopeUp), (n = s.A.BlockSlopeUp));
            break;
          case 97:
            ((e = s.A.PlaneSlopeDown), (n = s.A.BlockSlopeDown));
            break;
          case 98:
            ((e = s.A.PlaneSlope), (n = s.A.BlockSlopedUp));
            break;
          default:
            throw new Error("Invalid track part id");
        }
      else
        40 == e
          ? ((e = s.A.Slope), (n = s.A.PillarTopSlope))
          : 84 == e
            ? ((e = s.A.Slope), (n = s.A.PillarShortSlope))
            : 99 == e
              ? ((e = s.A.PlaneSlope), (n = s.A.PillarTopSlope))
              : 100 == e && ((e = s.A.PlaneSlope), (n = s.A.PillarShortSlope));
      if (!(e in s.A)) return null;
      if (u.length - p < 4) return null;
      const r = u[p + 0] | (u[p + 1] << 8) | (u[p + 2] << 16) | (u[p + 3] << 24);
      p += 4;
      for (let a = 0; a < r; ++a) {
        if (u.length - p < 3) return null;
        const s = (u[p + 0] | (u[p + 1] << 8) | (u[p + 2] << 16)) - 2 ** 23;
        if (((p += 3), u.length - p < 3)) return null;
        const l = u[p + 0] | (u[p + 1] << 8) | (u[p + 2] << 16);
        if (((p += 3), u.length - p < 3)) return null;
        const h = (u[p + 0] | (u[p + 1] << 8) | (u[p + 2] << 16)) - 2 ** 23;
        if (((p += 3), u.length - p < 1)) return null;
        const g = u[p + 0];
        if (((p += 1), g < 0 || g > 3)) return null;
        let m = null;
        if (d.bK.includes(e)) {
          if (u.length - p < 2) return null;
          ((m = u[p + 0] | (u[p + 1] << 8)), (p += 2));
        }
        let v = null;
        (d.l1.includes(e) && (v = a == r - 1 ? 1 : 0),
          null != n && f.addPart(4 * s + i.x, l + i.y, 4 * h + i.z, n, g, c.A.YPositive, o.A.Default, null, null),
          f.addPart(4 * s, l, 4 * h, e, g, c.A.YPositive, t, m, v));
      }
    }
    return f;
  }
  function f(e) {
    if (!e.startsWith("v3")) return null;
    const t = e.substring(2, 4),
      n = r.D(t);
    if (null == n) return null;
    if (1 != n.length) return null;
    const i = n[0],
      a = e.substring(4, 4 + i),
      s = r.D(a);
    if (null == s) return null;
    let o;
    try {
      o = new TextDecoder("utf-8").decode(s);
    } catch {
      return null;
    }
    const l = u(e.substring(4 + i));
    return null == l
      ? null
      : {
          trackMetadata: {
            name: o,
            author: null,
            lastModified: null,
          },
          trackData: l,
        };
  }
};

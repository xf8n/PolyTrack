export default (module, exports, require) => {
  "use strict";

  require.d(exports, {
    VO: () => r,
    _c: () => i,
  });
  function i(e) {
    let t = 0;
    ((t += 3),
      (t += 4),
      (t += 1),
      null != e.finishFrames && (t += 3),
      (t += 2),
      (t += 12),
      (t += 16),
      (t += 1 + 4 * e.collisionImpulses.length));
    for (const n of e.wheelContact) null != n && (t += 24);
    ((t += 16), (t += 16), (t += 16), (t += 16), (t += 4), (t += 1));
    let n = 0;
    const i = new Uint8Array(t);
    (i.set(new Uint8Array(new Uint32Array([e.frames]).buffer).subarray(0, 3), n),
      (n += 3),
      i.set(new Uint8Array(new Float32Array([e.speedKmh]).buffer), n),
      (n += 4),
      (i[n] =
        (e.hasStarted ? 1 : 0) |
        ((null != e.finishFrames ? 1 : 0) << 1) |
        ((e.hasCheckpointToRespawnAt ? 1 : 0) << 2) |
        ((null != e.wheelContact[0] ? 1 : 0) << 3) |
        ((null != e.wheelContact[1] ? 1 : 0) << 4) |
        ((null != e.wheelContact[2] ? 1 : 0) << 5) |
        ((null != e.wheelContact[3] ? 1 : 0) << 6)),
      (n += 1),
      null != e.finishFrames &&
        (i.set(new Uint8Array(new Uint32Array([e.finishFrames]).buffer).subarray(0, 3), n), (n += 3)),
      i.set(new Uint8Array(new Uint16Array([e.nextCheckpointIndex]).buffer), n),
      (n += 2),
      i.set(new Uint8Array(new Float32Array([e.position.x, e.position.y, e.position.z]).buffer), n),
      (n += 12),
      i.set(
        new Uint8Array(new Float32Array([e.quaternion.x, e.quaternion.y, e.quaternion.z, e.quaternion.w]).buffer),
        n,
      ),
      (n += 16),
      (i[n + 0] = 255 & e.collisionImpulses.length),
      (n += 1),
      i.set(new Uint8Array(new Float32Array(e.collisionImpulses).buffer), n),
      (n += 4 * e.collisionImpulses.length));
    for (const t of e.wheelContact)
      null != t &&
        (i.set(new Uint8Array(new Float32Array([t.position.x, t.position.y, t.position.z]).buffer), n),
        (n += 12),
        i.set(new Uint8Array(new Float32Array([t.normal.x, t.normal.y, t.normal.z]).buffer), n),
        (n += 12));
    return (
      i.set(new Uint8Array(new Float32Array(e.wheelSuspensionLength).buffer), n),
      (n += 16),
      i.set(new Uint8Array(new Float32Array(e.wheelSuspensionVelocity).buffer), n),
      (n += 16),
      i.set(new Uint8Array(new Float32Array(e.wheelDeltaRotation).buffer), n),
      (n += 16),
      i.set(new Uint8Array(new Float32Array(e.wheelSkidInfo).buffer), n),
      (n += 16),
      i.set(new Uint8Array(new Float32Array([e.steering]).buffer), n),
      (n += 4),
      (i[n] =
        (e.controls.up ? 1 : 0) |
        ((e.controls.right ? 1 : 0) << 1) |
        ((e.controls.down ? 1 : 0) << 2) |
        ((e.controls.left ? 1 : 0) << 3) |
        ((e.controls.reset ? 1 : 0) << 4) |
        ((e.brakeLightEnabled ? 1 : 0) << 5)),
      (n += 1),
      i
    );
  }
  function r(e) {
    const t = "CarState data is too short",
      n = new DataView(e.buffer, e.byteOffset, e.byteLength);
    let i = 0;
    if (e.length < i + 3) throw new Error(t);
    const r = e[i] | (e[i + 1] << 8) | (e[i + 2] << 16);
    if (((i += 3), e.length < i + 4)) throw new Error(t);
    const a = n.getFloat32(i, !0);
    if (((i += 4), e.length < i + 1)) throw new Error(t);
    const s = !!(1 & e[i]),
      o = !!(2 & e[i]),
      l = !!(4 & e[i]),
      c = [!!(8 & e[i]), !!(16 & e[i]), !!(32 & e[i]), !!(64 & e[i])];
    if (((i += 1), e.length < i + 1)) throw new Error(t);
    let h;
    if (o) {
      if (e.length < i + 3) throw new Error(t);
      ((h = e[i] | (e[i + 1] << 8) | (e[i + 2] << 16)), (i += 3));
    } else h = null;
    if (e.length < i + 2) throw new Error(t);
    const d = n.getUint16(i, !0);
    if (((i += 2), e.length < i + 12)) throw new Error(t);
    const u = {
      x: n.getFloat32(i, !0),
      y: n.getFloat32(i + 4, !0),
      z: n.getFloat32(i + 8, !0),
    };
    if (((i += 12), e.length < i + 16)) throw new Error(t);
    const f = {
      x: n.getFloat32(i, !0),
      y: n.getFloat32(i + 4, !0),
      z: n.getFloat32(i + 8, !0),
      w: n.getFloat32(i + 12, !0),
    };
    if (((i += 16), e.length < i + 1)) throw new Error(t);
    const p = n.getUint8(i);
    if (((i += 1), p > 4)) throw new Error("Number of collision impulses exceeds maximum allowed");
    const g = [];
    for (let r = 0; r < p; r++) {
      if (e.length < i + 4) throw new Error(t);
      (g.push(n.getFloat32(i, !0)), (i += 4));
    }
    const m = [null, null, null, null];
    for (let r = 0; r < 4; r++)
      if (c[r]) {
        if (e.length < i + 24) throw new Error(t);
        const a = {
          x: n.getFloat32(i, !0),
          y: n.getFloat32(i + 4, !0),
          z: n.getFloat32(i + 8, !0),
        };
        i += 12;
        const s = {
          x: n.getFloat32(i, !0),
          y: n.getFloat32(i + 4, !0),
          z: n.getFloat32(i + 8, !0),
        };
        ((i += 12),
          (m[r] = {
            position: a,
            normal: s,
          }));
      }
    const v = [0, 0, 0, 0];
    for (let r = 0; r < 4; r++) {
      if (e.length < i + 4) throw new Error(t);
      ((v[r] = n.getFloat32(i, !0)), (i += 4));
    }
    const A = [0, 0, 0, 0];
    for (let r = 0; r < 4; r++) {
      if (e.length < i + 4) throw new Error(t);
      ((A[r] = n.getFloat32(i, !0)), (i += 4));
    }
    const y = [0, 0, 0, 0];
    for (let r = 0; r < 4; r++) {
      if (e.length < i + 4) throw new Error(t);
      ((y[r] = n.getFloat32(i, !0)), (i += 4));
    }
    const b = [0, 0, 0, 0];
    for (let r = 0; r < 4; r++) {
      if (e.length < i + 4) throw new Error(t);
      ((b[r] = n.getFloat32(i, !0)), (i += 4));
    }
    if (e.length < i + 4) throw new Error(t);
    const w = n.getFloat32(i, !0);
    if (((i += 4), e.length < i + 1)) throw new Error(t);
    const x = {
        up: !!(1 & e[i]),
        right: !!(2 & e[i]),
        down: !!(4 & e[i]),
        left: !!(8 & e[i]),
        reset: !!(16 & e[i]),
      },
      k = !!(32 & e[i]);
    return (
      (i += 1),
      {
        numberOfBytes: i,
        carState: {
          frames: r,
          speedKmh: a,
          hasStarted: s,
          finishFrames: h,
          nextCheckpointIndex: d,
          hasCheckpointToRespawnAt: l,
          position: u,
          quaternion: f,
          collisionImpulses: g,
          wheelContact: m,
          wheelSuspensionLength: v,
          wheelSuspensionVelocity: A,
          wheelDeltaRotation: y,
          wheelSkidInfo: b,
          steering: w,
          brakeLightEnabled: k,
          controls: x,
        },
      }
    );
  }
};

export default (module, exports, require) => {
  "use strict";

  require.d(exports, {
    N: () => w,
  });
  var i = require(4922);
  const r = {
      type: "change",
    },
    a = {
      type: "start",
    },
    s = {
      type: "end",
    },
    o = new i.RlV(),
    l = new i.Zcv(),
    c = Math.cos(70 * i.cj9.DEG2RAD),
    h = new i.Pq0(),
    d = 2 * Math.PI,
    u = -1,
    f = 0,
    p = 1,
    g = 2,
    m = 3,
    v = 4,
    A = 5,
    y = 6,
    b = 1e-6;
  class w extends i.H2z {
    constructor(e, t = null) {
      (super(e, t),
        (this.state = u),
        (this.target = new i.Pq0()),
        (this.cursor = new i.Pq0()),
        (this.minDistance = 0),
        (this.maxDistance = 1 / 0),
        (this.minZoom = 0),
        (this.maxZoom = 1 / 0),
        (this.minTargetRadius = 0),
        (this.maxTargetRadius = 1 / 0),
        (this.minPolarAngle = 0),
        (this.maxPolarAngle = Math.PI),
        (this.minAzimuthAngle = -1 / 0),
        (this.maxAzimuthAngle = 1 / 0),
        (this.enableDamping = !1),
        (this.dampingFactor = 0.05),
        (this.enableZoom = !0),
        (this.zoomSpeed = 1),
        (this.enableRotate = !0),
        (this.rotateSpeed = 1),
        (this.keyRotateSpeed = 1),
        (this.enablePan = !0),
        (this.panSpeed = 1),
        (this.screenSpacePanning = !0),
        (this.keyPanSpeed = 7),
        (this.zoomToCursor = !1),
        (this.autoRotate = !1),
        (this.autoRotateSpeed = 2),
        (this.keys = {
          LEFT: "ArrowLeft",
          UP: "ArrowUp",
          RIGHT: "ArrowRight",
          BOTTOM: "ArrowDown",
        }),
        (this.mouseButtons = {
          LEFT: i.kBv.ROTATE,
          MIDDLE: i.kBv.DOLLY,
          RIGHT: i.kBv.PAN,
        }),
        (this.touches = {
          ONE: i.wtR.ROTATE,
          TWO: i.wtR.DOLLY_PAN,
        }),
        (this.target0 = this.target.clone()),
        (this.position0 = this.object.position.clone()),
        (this.zoom0 = this.object.zoom),
        (this._domElementKeyEvents = null),
        (this._lastPosition = new i.Pq0()),
        (this._lastQuaternion = new i.PTz()),
        (this._lastTargetPosition = new i.Pq0()),
        (this._quat = new i.PTz().setFromUnitVectors(e.up, new i.Pq0(0, 1, 0))),
        (this._quatInverse = this._quat.clone().invert()),
        (this._spherical = new i.YHV()),
        (this._sphericalDelta = new i.YHV()),
        (this._scale = 1),
        (this._panOffset = new i.Pq0()),
        (this._rotateStart = new i.I9Y()),
        (this._rotateEnd = new i.I9Y()),
        (this._rotateDelta = new i.I9Y()),
        (this._panStart = new i.I9Y()),
        (this._panEnd = new i.I9Y()),
        (this._panDelta = new i.I9Y()),
        (this._dollyStart = new i.I9Y()),
        (this._dollyEnd = new i.I9Y()),
        (this._dollyDelta = new i.I9Y()),
        (this._dollyDirection = new i.Pq0()),
        (this._mouse = new i.I9Y()),
        (this._performCursorZoom = !1),
        (this._pointers = []),
        (this._pointerPositions = {}),
        (this._controlActive = !1),
        (this._onPointerMove = k.bind(this)),
        (this._onPointerDown = x.bind(this)),
        (this._onPointerUp = S.bind(this)),
        (this._onContextMenu = P.bind(this)),
        (this._onMouseWheel = M.bind(this)),
        (this._onKeyDown = _.bind(this)),
        (this._onTouchStart = C.bind(this)),
        (this._onTouchMove = R.bind(this)),
        (this._onMouseDown = T.bind(this)),
        (this._onMouseMove = E.bind(this)),
        (this._interceptControlDown = I.bind(this)),
        (this._interceptControlUp = L.bind(this)),
        null !== this.domElement && this.connect(this.domElement),
        this.update());
    }
    connect(e) {
      (super.connect(e),
        this.domElement.addEventListener("pointerdown", this._onPointerDown),
        this.domElement.addEventListener("pointercancel", this._onPointerUp),
        this.domElement.addEventListener("contextmenu", this._onContextMenu),
        this.domElement.addEventListener("wheel", this._onMouseWheel, {
          passive: !1,
        }));
      (this.domElement.getRootNode().addEventListener("keydown", this._interceptControlDown, {
        passive: !0,
        capture: !0,
      }),
        (this.domElement.style.touchAction = "none"));
    }
    disconnect() {
      (this.domElement.removeEventListener("pointerdown", this._onPointerDown),
        this.domElement.removeEventListener("pointermove", this._onPointerMove),
        this.domElement.removeEventListener("pointerup", this._onPointerUp),
        this.domElement.removeEventListener("pointercancel", this._onPointerUp),
        this.domElement.removeEventListener("wheel", this._onMouseWheel),
        this.domElement.removeEventListener("contextmenu", this._onContextMenu),
        this.stopListenToKeyEvents());
      (this.domElement.getRootNode().removeEventListener("keydown", this._interceptControlDown, {
        capture: !0,
      }),
        (this.domElement.style.touchAction = "auto"));
    }
    dispose() {
      this.disconnect();
    }
    getPolarAngle() {
      return this._spherical.phi;
    }
    getAzimuthalAngle() {
      return this._spherical.theta;
    }
    getDistance() {
      return this.object.position.distanceTo(this.target);
    }
    listenToKeyEvents(e) {
      (e.addEventListener("keydown", this._onKeyDown), (this._domElementKeyEvents = e));
    }
    stopListenToKeyEvents() {
      null !== this._domElementKeyEvents &&
        (this._domElementKeyEvents.removeEventListener("keydown", this._onKeyDown), (this._domElementKeyEvents = null));
    }
    saveState() {
      (this.target0.copy(this.target), this.position0.copy(this.object.position), (this.zoom0 = this.object.zoom));
    }
    reset() {
      (this.target.copy(this.target0),
        this.object.position.copy(this.position0),
        (this.object.zoom = this.zoom0),
        this.object.updateProjectionMatrix(),
        this.dispatchEvent(r),
        this.update(),
        (this.state = u));
    }
    update(e = null) {
      const t = this.object.position;
      (h.copy(t).sub(this.target),
        h.applyQuaternion(this._quat),
        this._spherical.setFromVector3(h),
        this.autoRotate && this.state === u && this._rotateLeft(this._getAutoRotationAngle(e)),
        this.enableDamping
          ? ((this._spherical.theta += this._sphericalDelta.theta * this.dampingFactor),
            (this._spherical.phi += this._sphericalDelta.phi * this.dampingFactor))
          : ((this._spherical.theta += this._sphericalDelta.theta), (this._spherical.phi += this._sphericalDelta.phi)));
      let n = this.minAzimuthAngle,
        a = this.maxAzimuthAngle;
      (isFinite(n) &&
        isFinite(a) &&
        (n < -Math.PI ? (n += d) : n > Math.PI && (n -= d),
        a < -Math.PI ? (a += d) : a > Math.PI && (a -= d),
        (this._spherical.theta =
          n <= a
            ? Math.max(n, Math.min(a, this._spherical.theta))
            : this._spherical.theta > (n + a) / 2
              ? Math.max(n, this._spherical.theta)
              : Math.min(a, this._spherical.theta))),
        (this._spherical.phi = Math.max(this.minPolarAngle, Math.min(this.maxPolarAngle, this._spherical.phi))),
        this._spherical.makeSafe(),
        !0 === this.enableDamping
          ? this.target.addScaledVector(this._panOffset, this.dampingFactor)
          : this.target.add(this._panOffset),
        this.target.sub(this.cursor),
        this.target.clampLength(this.minTargetRadius, this.maxTargetRadius),
        this.target.add(this.cursor));
      let s = !1;
      if ((this.zoomToCursor && this._performCursorZoom) || this.object.isOrthographicCamera)
        this._spherical.radius = this._clampDistance(this._spherical.radius);
      else {
        const e = this._spherical.radius;
        ((this._spherical.radius = this._clampDistance(this._spherical.radius * this._scale)),
          (s = e != this._spherical.radius));
      }
      if (
        (h.setFromSpherical(this._spherical),
        h.applyQuaternion(this._quatInverse),
        t.copy(this.target).add(h),
        this.object.lookAt(this.target),
        !0 === this.enableDamping
          ? ((this._sphericalDelta.theta *= 1 - this.dampingFactor),
            (this._sphericalDelta.phi *= 1 - this.dampingFactor),
            this._panOffset.multiplyScalar(1 - this.dampingFactor))
          : (this._sphericalDelta.set(0, 0, 0), this._panOffset.set(0, 0, 0)),
        this.zoomToCursor && this._performCursorZoom)
      ) {
        let e = null;
        if (this.object.isPerspectiveCamera) {
          const t = h.length();
          e = this._clampDistance(t * this._scale);
          const n = t - e;
          (this.object.position.addScaledVector(this._dollyDirection, n), this.object.updateMatrixWorld(), (s = !!n));
        } else if (this.object.isOrthographicCamera) {
          const t = new i.Pq0(this._mouse.x, this._mouse.y, 0);
          t.unproject(this.object);
          const n = this.object.zoom;
          ((this.object.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.object.zoom / this._scale))),
            this.object.updateProjectionMatrix(),
            (s = n !== this.object.zoom));
          const r = new i.Pq0(this._mouse.x, this._mouse.y, 0);
          (r.unproject(this.object),
            this.object.position.sub(r).add(t),
            this.object.updateMatrixWorld(),
            (e = h.length()));
        } else
          (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),
            (this.zoomToCursor = !1));
        null !== e &&
          (this.screenSpacePanning
            ? this.target
                .set(0, 0, -1)
                .transformDirection(this.object.matrix)
                .multiplyScalar(e)
                .add(this.object.position)
            : (o.origin.copy(this.object.position),
              o.direction.set(0, 0, -1).transformDirection(this.object.matrix),
              Math.abs(this.object.up.dot(o.direction)) < c
                ? this.object.lookAt(this.target)
                : (l.setFromNormalAndCoplanarPoint(this.object.up, this.target), o.intersectPlane(l, this.target))));
      } else if (this.object.isOrthographicCamera) {
        const e = this.object.zoom;
        ((this.object.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.object.zoom / this._scale))),
          e !== this.object.zoom && (this.object.updateProjectionMatrix(), (s = !0)));
      }
      return (
        (this._scale = 1),
        (this._performCursorZoom = !1),
        !!(
          s ||
          this._lastPosition.distanceToSquared(this.object.position) > b ||
          8 * (1 - this._lastQuaternion.dot(this.object.quaternion)) > b ||
          this._lastTargetPosition.distanceToSquared(this.target) > b
        ) &&
          (this.dispatchEvent(r),
          this._lastPosition.copy(this.object.position),
          this._lastQuaternion.copy(this.object.quaternion),
          this._lastTargetPosition.copy(this.target),
          !0)
      );
    }
    _getAutoRotationAngle(e) {
      return null !== e ? (d / 60) * this.autoRotateSpeed * e : (d / 60 / 60) * this.autoRotateSpeed;
    }
    _getZoomScale(e) {
      const t = Math.abs(0.01 * e);
      return Math.pow(0.95, this.zoomSpeed * t);
    }
    _rotateLeft(e) {
      this._sphericalDelta.theta -= e;
    }
    _rotateUp(e) {
      this._sphericalDelta.phi -= e;
    }
    _panLeft(e, t) {
      (h.setFromMatrixColumn(t, 0), h.multiplyScalar(-e), this._panOffset.add(h));
    }
    _panUp(e, t) {
      (!0 === this.screenSpacePanning
        ? h.setFromMatrixColumn(t, 1)
        : (h.setFromMatrixColumn(t, 0), h.crossVectors(this.object.up, h)),
        h.multiplyScalar(e),
        this._panOffset.add(h));
    }
    _pan(e, t) {
      const n = this.domElement;
      if (this.object.isPerspectiveCamera) {
        const i = this.object.position;
        h.copy(i).sub(this.target);
        let r = h.length();
        ((r *= Math.tan(((this.object.fov / 2) * Math.PI) / 180)),
          this._panLeft((2 * e * r) / n.clientHeight, this.object.matrix),
          this._panUp((2 * t * r) / n.clientHeight, this.object.matrix));
      } else
        this.object.isOrthographicCamera
          ? (this._panLeft(
              (e * (this.object.right - this.object.left)) / this.object.zoom / n.clientWidth,
              this.object.matrix,
            ),
            this._panUp(
              (t * (this.object.top - this.object.bottom)) / this.object.zoom / n.clientHeight,
              this.object.matrix,
            ))
          : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),
            (this.enablePan = !1));
    }
    _dollyOut(e) {
      this.object.isPerspectiveCamera || this.object.isOrthographicCamera
        ? (this._scale /= e)
        : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),
          (this.enableZoom = !1));
    }
    _dollyIn(e) {
      this.object.isPerspectiveCamera || this.object.isOrthographicCamera
        ? (this._scale *= e)
        : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),
          (this.enableZoom = !1));
    }
    _updateZoomParameters(e, t) {
      if (!this.zoomToCursor) return;
      this._performCursorZoom = !0;
      const n = this.domElement.getBoundingClientRect(),
        i = e - n.left,
        r = t - n.top,
        a = n.width,
        s = n.height;
      ((this._mouse.x = (i / a) * 2 - 1),
        (this._mouse.y = (-r / s) * 2 + 1),
        this._dollyDirection
          .set(this._mouse.x, this._mouse.y, 1)
          .unproject(this.object)
          .sub(this.object.position)
          .normalize());
    }
    _clampDistance(e) {
      return Math.max(this.minDistance, Math.min(this.maxDistance, e));
    }
    _handleMouseDownRotate(e) {
      this._rotateStart.set(e.clientX, e.clientY);
    }
    _handleMouseDownDolly(e) {
      (this._updateZoomParameters(e.clientX, e.clientX), this._dollyStart.set(e.clientX, e.clientY));
    }
    _handleMouseDownPan(e) {
      this._panStart.set(e.clientX, e.clientY);
    }
    _handleMouseMoveRotate(e) {
      (this._rotateEnd.set(e.clientX, e.clientY),
        this._rotateDelta.subVectors(this._rotateEnd, this._rotateStart).multiplyScalar(this.rotateSpeed));
      const t = this.domElement;
      (this._rotateLeft((d * this._rotateDelta.x) / t.clientHeight),
        this._rotateUp((d * this._rotateDelta.y) / t.clientHeight),
        this._rotateStart.copy(this._rotateEnd),
        this.update());
    }
    _handleMouseMoveDolly(e) {
      (this._dollyEnd.set(e.clientX, e.clientY),
        this._dollyDelta.subVectors(this._dollyEnd, this._dollyStart),
        this._dollyDelta.y > 0
          ? this._dollyOut(this._getZoomScale(this._dollyDelta.y))
          : this._dollyDelta.y < 0 && this._dollyIn(this._getZoomScale(this._dollyDelta.y)),
        this._dollyStart.copy(this._dollyEnd),
        this.update());
    }
    _handleMouseMovePan(e) {
      (this._panEnd.set(e.clientX, e.clientY),
        this._panDelta.subVectors(this._panEnd, this._panStart).multiplyScalar(this.panSpeed),
        this._pan(this._panDelta.x, this._panDelta.y),
        this._panStart.copy(this._panEnd),
        this.update());
    }
    _handleMouseWheel(e) {
      (this._updateZoomParameters(e.clientX, e.clientY),
        e.deltaY < 0
          ? this._dollyIn(this._getZoomScale(e.deltaY))
          : e.deltaY > 0 && this._dollyOut(this._getZoomScale(e.deltaY)),
        this.update());
    }
    _handleKeyDown(e) {
      let t = !1;
      switch (e.code) {
        case this.keys.UP:
          (e.ctrlKey || e.metaKey || e.shiftKey
            ? this.enableRotate && this._rotateUp((d * this.keyRotateSpeed) / this.domElement.clientHeight)
            : this.enablePan && this._pan(0, this.keyPanSpeed),
            (t = !0));
          break;
        case this.keys.BOTTOM:
          (e.ctrlKey || e.metaKey || e.shiftKey
            ? this.enableRotate && this._rotateUp((-d * this.keyRotateSpeed) / this.domElement.clientHeight)
            : this.enablePan && this._pan(0, -this.keyPanSpeed),
            (t = !0));
          break;
        case this.keys.LEFT:
          (e.ctrlKey || e.metaKey || e.shiftKey
            ? this.enableRotate && this._rotateLeft((d * this.keyRotateSpeed) / this.domElement.clientHeight)
            : this.enablePan && this._pan(this.keyPanSpeed, 0),
            (t = !0));
          break;
        case this.keys.RIGHT:
          (e.ctrlKey || e.metaKey || e.shiftKey
            ? this.enableRotate && this._rotateLeft((-d * this.keyRotateSpeed) / this.domElement.clientHeight)
            : this.enablePan && this._pan(-this.keyPanSpeed, 0),
            (t = !0));
      }
      t && (e.preventDefault(), this.update());
    }
    _handleTouchStartRotate(e) {
      if (1 === this._pointers.length) this._rotateStart.set(e.pageX, e.pageY);
      else {
        const t = this._getSecondPointerPosition(e),
          n = 0.5 * (e.pageX + t.x),
          i = 0.5 * (e.pageY + t.y);
        this._rotateStart.set(n, i);
      }
    }
    _handleTouchStartPan(e) {
      if (1 === this._pointers.length) this._panStart.set(e.pageX, e.pageY);
      else {
        const t = this._getSecondPointerPosition(e),
          n = 0.5 * (e.pageX + t.x),
          i = 0.5 * (e.pageY + t.y);
        this._panStart.set(n, i);
      }
    }
    _handleTouchStartDolly(e) {
      const t = this._getSecondPointerPosition(e),
        n = e.pageX - t.x,
        i = e.pageY - t.y,
        r = Math.sqrt(n * n + i * i);
      this._dollyStart.set(0, r);
    }
    _handleTouchStartDollyPan(e) {
      (this.enableZoom && this._handleTouchStartDolly(e), this.enablePan && this._handleTouchStartPan(e));
    }
    _handleTouchStartDollyRotate(e) {
      (this.enableZoom && this._handleTouchStartDolly(e), this.enableRotate && this._handleTouchStartRotate(e));
    }
    _handleTouchMoveRotate(e) {
      if (1 == this._pointers.length) this._rotateEnd.set(e.pageX, e.pageY);
      else {
        const t = this._getSecondPointerPosition(e),
          n = 0.5 * (e.pageX + t.x),
          i = 0.5 * (e.pageY + t.y);
        this._rotateEnd.set(n, i);
      }
      this._rotateDelta.subVectors(this._rotateEnd, this._rotateStart).multiplyScalar(this.rotateSpeed);
      const t = this.domElement;
      (this._rotateLeft((d * this._rotateDelta.x) / t.clientHeight),
        this._rotateUp((d * this._rotateDelta.y) / t.clientHeight),
        this._rotateStart.copy(this._rotateEnd));
    }
    _handleTouchMovePan(e) {
      if (1 === this._pointers.length) this._panEnd.set(e.pageX, e.pageY);
      else {
        const t = this._getSecondPointerPosition(e),
          n = 0.5 * (e.pageX + t.x),
          i = 0.5 * (e.pageY + t.y);
        this._panEnd.set(n, i);
      }
      (this._panDelta.subVectors(this._panEnd, this._panStart).multiplyScalar(this.panSpeed),
        this._pan(this._panDelta.x, this._panDelta.y),
        this._panStart.copy(this._panEnd));
    }
    _handleTouchMoveDolly(e) {
      const t = this._getSecondPointerPosition(e),
        n = e.pageX - t.x,
        i = e.pageY - t.y,
        r = Math.sqrt(n * n + i * i);
      (this._dollyEnd.set(0, r),
        this._dollyDelta.set(0, Math.pow(this._dollyEnd.y / this._dollyStart.y, this.zoomSpeed)),
        this._dollyOut(this._dollyDelta.y),
        this._dollyStart.copy(this._dollyEnd));
      const a = 0.5 * (e.pageX + t.x),
        s = 0.5 * (e.pageY + t.y);
      this._updateZoomParameters(a, s);
    }
    _handleTouchMoveDollyPan(e) {
      (this.enableZoom && this._handleTouchMoveDolly(e), this.enablePan && this._handleTouchMovePan(e));
    }
    _handleTouchMoveDollyRotate(e) {
      (this.enableZoom && this._handleTouchMoveDolly(e), this.enableRotate && this._handleTouchMoveRotate(e));
    }
    _addPointer(e) {
      this._pointers.push(e.pointerId);
    }
    _removePointer(e) {
      delete this._pointerPositions[e.pointerId];
      for (let t = 0; t < this._pointers.length; t++)
        if (this._pointers[t] == e.pointerId) return void this._pointers.splice(t, 1);
    }
    _isTrackingPointer(e) {
      for (let t = 0; t < this._pointers.length; t++) if (this._pointers[t] == e.pointerId) return !0;
      return !1;
    }
    _trackPointer(e) {
      let t = this._pointerPositions[e.pointerId];
      (void 0 === t && ((t = new i.I9Y()), (this._pointerPositions[e.pointerId] = t)), t.set(e.pageX, e.pageY));
    }
    _getSecondPointerPosition(e) {
      const t = e.pointerId === this._pointers[0] ? this._pointers[1] : this._pointers[0];
      return this._pointerPositions[t];
    }
    _customWheelEvent(e) {
      const t = e.deltaMode,
        n = {
          clientX: e.clientX,
          clientY: e.clientY,
          deltaY: e.deltaY,
        };
      switch (t) {
        case 1:
          n.deltaY *= 16;
          break;
        case 2:
          n.deltaY *= 100;
      }
      return (e.ctrlKey && !this._controlActive && (n.deltaY *= 10), n);
    }
  }
  function x(e) {
    !1 !== this.enabled &&
      (0 === this._pointers.length &&
        (this.domElement.setPointerCapture(e.pointerId),
        this.domElement.addEventListener("pointermove", this._onPointerMove),
        this.domElement.addEventListener("pointerup", this._onPointerUp)),
      this._isTrackingPointer(e) ||
        (this._addPointer(e), "touch" === e.pointerType ? this._onTouchStart(e) : this._onMouseDown(e)));
  }
  function k(e) {
    !1 !== this.enabled && ("touch" === e.pointerType ? this._onTouchMove(e) : this._onMouseMove(e));
  }
  function S(e) {
    switch ((this._removePointer(e), this._pointers.length)) {
      case 0:
        (this.domElement.releasePointerCapture(e.pointerId),
          this.domElement.removeEventListener("pointermove", this._onPointerMove),
          this.domElement.removeEventListener("pointerup", this._onPointerUp),
          this.dispatchEvent(s),
          (this.state = u));
        break;
      case 1:
        const t = this._pointers[0],
          n = this._pointerPositions[t];
        this._onTouchStart({
          pointerId: t,
          pageX: n.x,
          pageY: n.y,
        });
    }
  }
  function T(e) {
    let t;
    switch (e.button) {
      case 0:
        t = this.mouseButtons.LEFT;
        break;
      case 1:
        t = this.mouseButtons.MIDDLE;
        break;
      case 2:
        t = this.mouseButtons.RIGHT;
        break;
      default:
        t = -1;
    }
    switch (t) {
      case i.kBv.DOLLY:
        if (!1 === this.enableZoom) return;
        (this._handleMouseDownDolly(e), (this.state = p));
        break;
      case i.kBv.ROTATE:
        if (e.ctrlKey || e.metaKey || e.shiftKey) {
          if (!1 === this.enablePan) return;
          (this._handleMouseDownPan(e), (this.state = g));
        } else {
          if (!1 === this.enableRotate) return;
          (this._handleMouseDownRotate(e), (this.state = f));
        }
        break;
      case i.kBv.PAN:
        if (e.ctrlKey || e.metaKey || e.shiftKey) {
          if (!1 === this.enableRotate) return;
          (this._handleMouseDownRotate(e), (this.state = f));
        } else {
          if (!1 === this.enablePan) return;
          (this._handleMouseDownPan(e), (this.state = g));
        }
        break;
      default:
        this.state = u;
    }
    this.state !== u && this.dispatchEvent(a);
  }
  function E(e) {
    switch (this.state) {
      case f:
        if (!1 === this.enableRotate) return;
        this._handleMouseMoveRotate(e);
        break;
      case p:
        if (!1 === this.enableZoom) return;
        this._handleMouseMoveDolly(e);
        break;
      case g:
        if (!1 === this.enablePan) return;
        this._handleMouseMovePan(e);
    }
  }
  function M(e) {
    !1 !== this.enabled &&
      !1 !== this.enableZoom &&
      this.state === u &&
      (e.preventDefault(),
      this.dispatchEvent(a),
      this._handleMouseWheel(this._customWheelEvent(e)),
      this.dispatchEvent(s));
  }
  function _(e) {
    !1 !== this.enabled && this._handleKeyDown(e);
  }
  function C(e) {
    switch ((this._trackPointer(e), this._pointers.length)) {
      case 1:
        switch (this.touches.ONE) {
          case i.wtR.ROTATE:
            if (!1 === this.enableRotate) return;
            (this._handleTouchStartRotate(e), (this.state = m));
            break;
          case i.wtR.PAN:
            if (!1 === this.enablePan) return;
            (this._handleTouchStartPan(e), (this.state = v));
            break;
          default:
            this.state = u;
        }
        break;
      case 2:
        switch (this.touches.TWO) {
          case i.wtR.DOLLY_PAN:
            if (!1 === this.enableZoom && !1 === this.enablePan) return;
            (this._handleTouchStartDollyPan(e), (this.state = A));
            break;
          case i.wtR.DOLLY_ROTATE:
            if (!1 === this.enableZoom && !1 === this.enableRotate) return;
            (this._handleTouchStartDollyRotate(e), (this.state = y));
            break;
          default:
            this.state = u;
        }
        break;
      default:
        this.state = u;
    }
    this.state !== u && this.dispatchEvent(a);
  }
  function R(e) {
    switch ((this._trackPointer(e), this.state)) {
      case m:
        if (!1 === this.enableRotate) return;
        (this._handleTouchMoveRotate(e), this.update());
        break;
      case v:
        if (!1 === this.enablePan) return;
        (this._handleTouchMovePan(e), this.update());
        break;
      case A:
        if (!1 === this.enableZoom && !1 === this.enablePan) return;
        (this._handleTouchMoveDollyPan(e), this.update());
        break;
      case y:
        if (!1 === this.enableZoom && !1 === this.enableRotate) return;
        (this._handleTouchMoveDollyRotate(e), this.update());
        break;
      default:
        this.state = u;
    }
  }
  function P(e) {
    !1 !== this.enabled && e.preventDefault();
  }
  function I(e) {
    if ("Control" === e.key) {
      this._controlActive = !0;
      this.domElement.getRootNode().addEventListener("keyup", this._interceptControlUp, {
        passive: !0,
        capture: !0,
      });
    }
  }
  function L(e) {
    if ("Control" === e.key) {
      this._controlActive = !1;
      this.domElement.getRootNode().removeEventListener("keyup", this._interceptControlUp, {
        passive: !0,
        capture: !0,
      });
    }
  }
};

export default (module, exports, require) => {
  "use strict";

  require.d(exports, {
    Z: () => a,
  });
  var i = require(4922);
  const r = new WeakMap();
  class a extends i.aHM {
    constructor(e) {
      (super(e),
        (this.decoderPath = ""),
        (this.decoderConfig = {}),
        (this.decoderBinary = null),
        (this.decoderPending = null),
        (this.workerLimit = 4),
        (this.workerPool = []),
        (this.workerNextTaskID = 1),
        (this.workerSourceURL = ""),
        (this.defaultAttributeIDs = {
          position: "POSITION",
          normal: "NORMAL",
          color: "COLOR",
          uv: "TEX_COORD",
        }),
        (this.defaultAttributeTypes = {
          position: "Float32Array",
          normal: "Float32Array",
          color: "Float32Array",
          uv: "Float32Array",
        }));
    }
    setDecoderPath(e) {
      return ((this.decoderPath = e), this);
    }
    setDecoderConfig(e) {
      return ((this.decoderConfig = e), this);
    }
    setWorkerLimit(e) {
      return ((this.workerLimit = e), this);
    }
    load(e, t, n, r) {
      const a = new i.Y9S(this.manager);
      (a.setPath(this.path),
        a.setResponseType("arraybuffer"),
        a.setRequestHeader(this.requestHeader),
        a.setWithCredentials(this.withCredentials),
        a.load(
          e,
          (e) => {
            this.parse(e, t, r);
          },
          n,
          r,
        ));
    }
    parse(e, t, n = () => {}) {
      this.decodeDracoFile(e, t, null, null, i.er$, n).catch(n);
    }
    decodeDracoFile(e, t, n, r, a = i.Zr2, s = () => {}) {
      const o = {
        attributeIDs: n || this.defaultAttributeIDs,
        attributeTypes: r || this.defaultAttributeTypes,
        useUniqueIDs: !!n,
        vertexColorSpace: a,
      };
      return this.decodeGeometry(e, o).then(t).catch(s);
    }
    decodeGeometry(e, t) {
      const n = JSON.stringify(t);
      if (r.has(e)) {
        const t = r.get(e);
        if (t.key === n) return t.promise;
        if (0 === e.byteLength)
          throw new Error(
            "THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.",
          );
      }
      let i;
      const a = this.workerNextTaskID++,
        s = e.byteLength,
        o = this._getWorker(a, s)
          .then(
            (n) => (
              (i = n),
              new Promise((n, r) => {
                ((i._callbacks[a] = {
                  resolve: n,
                  reject: r,
                }),
                  i.postMessage(
                    {
                      type: "decode",
                      id: a,
                      taskConfig: t,
                      buffer: e,
                    },
                    [e],
                  ));
              })
            ),
          )
          .then((e) => this._createGeometry(e.geometry));
      return (
        o
          .catch(() => !0)
          .then(() => {
            i && a && this._releaseTask(i, a);
          }),
        r.set(e, {
          key: n,
          promise: o,
        }),
        o
      );
    }
    _createGeometry(e) {
      const t = new i.LoY();
      e.index && t.setIndex(new i.THS(e.index.array, 1));
      for (let n = 0; n < e.attributes.length; n++) {
        const { name: r, array: a, itemSize: s, stride: o, vertexColorSpace: l } = e.attributes[n];
        let c;
        if (s === o) c = new i.THS(a, s);
        else {
          const e = new i.eB$(a, o);
          c = new i.eHs(e, s, 0);
        }
        ("color" === r && (this._assignVertexColorSpace(c, l), (c.normalized = a instanceof Float32Array == !1)),
          t.setAttribute(r, c));
      }
      return t;
    }
    _assignVertexColorSpace(e, t) {
      if (t !== i.er$) return;
      const n = new i.Q1f();
      for (let t = 0, r = e.count; t < r; t++)
        (n.fromBufferAttribute(e, t), i.ppV.colorSpaceToWorking(n, i.er$), e.setXYZ(t, n.r, n.g, n.b));
    }
    _loadLibrary(e, t) {
      const n = new i.Y9S(this.manager);
      return (
        n.setPath(this.decoderPath),
        n.setResponseType(t),
        n.setWithCredentials(this.withCredentials),
        new Promise((t, i) => {
          n.load(e, t, void 0, i);
        })
      );
    }
    preload() {
      return (this._initDecoder(), this);
    }
    _initDecoder() {
      if (this.decoderPending) return this.decoderPending;
      const e = "object" != typeof WebAssembly || "js" === this.decoderConfig.type,
        t = [];
      return (
        e
          ? t.push(this._loadLibrary("draco_decoder.js", "text"))
          : (t.push(this._loadLibrary("draco_wasm_wrapper.js", "text")),
            t.push(this._loadLibrary("draco_decoder.wasm", "arraybuffer"))),
        (this.decoderPending = Promise.all(t).then((t) => {
          const n = t[0];
          e || (this.decoderConfig.wasmBinary = t[1]);
          const i = s.toString(),
            r = [
              "/* draco decoder */",
              n,
              "",
              "/* worker */",
              i.substring(i.indexOf("{") + 1, i.lastIndexOf("}")),
            ].join("\n");
          this.workerSourceURL = URL.createObjectURL(new Blob([r]));
        })),
        this.decoderPending
      );
    }
    _getWorker(e, t) {
      return this._initDecoder().then(() => {
        if (this.workerPool.length < this.workerLimit) {
          const e = new Worker(this.workerSourceURL);
          ((e._callbacks = {}),
            (e._taskCosts = {}),
            (e._taskLoad = 0),
            e.postMessage({
              type: "init",
              decoderConfig: this.decoderConfig,
            }),
            (e.onmessage = function (t) {
              const n = t.data;
              switch (n.type) {
                case "decode":
                  e._callbacks[n.id].resolve(n);
                  break;
                case "error":
                  e._callbacks[n.id].reject(n);
                  break;
                default:
                  console.error('THREE.DRACOLoader: Unexpected message, "' + n.type + '"');
              }
            }),
            this.workerPool.push(e));
        } else
          this.workerPool.sort(function (e, t) {
            return e._taskLoad > t._taskLoad ? -1 : 1;
          });
        const n = this.workerPool[this.workerPool.length - 1];
        return ((n._taskCosts[e] = t), (n._taskLoad += t), n);
      });
    }
    _releaseTask(e, t) {
      ((e._taskLoad -= e._taskCosts[t]), delete e._callbacks[t], delete e._taskCosts[t]);
    }
    debug() {
      console.log(
        "Task load: ",
        this.workerPool.map((e) => e._taskLoad),
      );
    }
    dispose() {
      for (let e = 0; e < this.workerPool.length; ++e) this.workerPool[e].terminate();
      return (
        (this.workerPool.length = 0),
        "" !== this.workerSourceURL && URL.revokeObjectURL(this.workerSourceURL),
        this
      );
    }
  }
  function s() {
    let e, t;
    function n(e, t, n, i, r, a) {
      const s = n.num_points(),
        o = a.num_components(),
        l = (function (e, t) {
          switch (t) {
            case Float32Array:
              return e.DT_FLOAT32;
            case Int8Array:
              return e.DT_INT8;
            case Int16Array:
              return e.DT_INT16;
            case Int32Array:
              return e.DT_INT32;
            case Uint8Array:
              return e.DT_UINT8;
            case Uint16Array:
              return e.DT_UINT16;
            case Uint32Array:
              return e.DT_UINT32;
          }
        })(e, r),
        c = o * r.BYTES_PER_ELEMENT,
        h = 4 * Math.ceil(c / 4),
        d = h / r.BYTES_PER_ELEMENT,
        u = s * c,
        f = s * h,
        p = e._malloc(u);
      t.GetAttributeDataArrayForAllPoints(n, a, l, u, p);
      const g = new r(e.HEAPF32.buffer, p, u / r.BYTES_PER_ELEMENT);
      let m;
      if (c === h) m = g.slice();
      else {
        m = new r(f / r.BYTES_PER_ELEMENT);
        let e = 0;
        for (let t = 0, n = g.length; t < n; t++) {
          for (let n = 0; n < o; n++) m[e + n] = g[t * o + n];
          e += d;
        }
      }
      return (
        e._free(p),
        {
          name: i,
          count: s,
          itemSize: o,
          array: m,
          stride: d,
        }
      );
    }
    onmessage = function (i) {
      const r = i.data;
      switch (r.type) {
        case "init":
          ((e = r.decoderConfig),
            (t = new Promise(function (t) {
              ((e.onModuleLoaded = function (e) {
                t({
                  draco: e,
                });
              }),
                DracoDecoderModule(e));
            })));
          break;
        case "decode":
          const i = r.buffer,
            a = r.taskConfig;
          t.then((e) => {
            const t = e.draco,
              s = new t.Decoder();
            try {
              const e = (function (e, t, i, r) {
                  const a = r.attributeIDs,
                    s = r.attributeTypes;
                  let o, l;
                  const c = t.GetEncodedGeometryType(i);
                  if (c === e.TRIANGULAR_MESH) ((o = new e.Mesh()), (l = t.DecodeArrayToMesh(i, i.byteLength, o)));
                  else {
                    if (c !== e.POINT_CLOUD) throw new Error("THREE.DRACOLoader: Unexpected geometry type.");
                    ((o = new e.PointCloud()), (l = t.DecodeArrayToPointCloud(i, i.byteLength, o)));
                  }
                  if (!l.ok() || 0 === o.ptr) throw new Error("THREE.DRACOLoader: Decoding failed: " + l.error_msg());
                  const h = {
                    index: null,
                    attributes: [],
                  };
                  for (const i in a) {
                    const l = self[s[i]];
                    let c, d;
                    if (r.useUniqueIDs) ((d = a[i]), (c = t.GetAttributeByUniqueId(o, d)));
                    else {
                      if (((d = t.GetAttributeId(o, e[a[i]])), -1 === d)) continue;
                      c = t.GetAttribute(o, d);
                    }
                    const u = n(e, t, o, i, l, c);
                    ("color" === i && (u.vertexColorSpace = r.vertexColorSpace), h.attributes.push(u));
                  }
                  c === e.TRIANGULAR_MESH &&
                    (h.index = (function (e, t, n) {
                      const i = n.num_faces(),
                        r = 3 * i,
                        a = 4 * r,
                        s = e._malloc(a);
                      t.GetTrianglesUInt32Array(n, a, s);
                      const o = new Uint32Array(e.HEAPF32.buffer, s, r).slice();
                      return (
                        e._free(s),
                        {
                          array: o,
                          itemSize: 1,
                        }
                      );
                    })(e, t, o));
                  return (e.destroy(o), h);
                })(t, s, new Int8Array(i), a),
                o = e.attributes.map((e) => e.array.buffer);
              (e.index && o.push(e.index.array.buffer),
                self.postMessage(
                  {
                    type: "decode",
                    id: r.id,
                    geometry: e,
                  },
                  o,
                ));
            } catch (e) {
              (console.error(e),
                self.postMessage({
                  type: "error",
                  id: r.id,
                  error: e.message,
                }));
            } finally {
              t.destroy(s);
            }
          });
      }
    };
  }
};

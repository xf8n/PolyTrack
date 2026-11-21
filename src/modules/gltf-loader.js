export default (module, exports, require) => {
  "use strict";

  require.d(exports, {
    B: () => a,
  });
  var i = require(4922),
    r = require(1566);
  class a extends i.aHM {
    constructor(e) {
      (super(e),
        (this.dracoLoader = null),
        (this.ktx2Loader = null),
        (this.meshoptDecoder = null),
        (this.pluginCallbacks = []),
        this.register(function (e) {
          return new d(e);
        }),
        this.register(function (e) {
          return new u(e);
        }),
        this.register(function (e) {
          return new w(e);
        }),
        this.register(function (e) {
          return new x(e);
        }),
        this.register(function (e) {
          return new k(e);
        }),
        this.register(function (e) {
          return new p(e);
        }),
        this.register(function (e) {
          return new g(e);
        }),
        this.register(function (e) {
          return new m(e);
        }),
        this.register(function (e) {
          return new v(e);
        }),
        this.register(function (e) {
          return new h(e);
        }),
        this.register(function (e) {
          return new A(e);
        }),
        this.register(function (e) {
          return new f(e);
        }),
        this.register(function (e) {
          return new b(e);
        }),
        this.register(function (e) {
          return new y(e);
        }),
        this.register(function (e) {
          return new l(e);
        }),
        this.register(function (e) {
          return new S(e);
        }),
        this.register(function (e) {
          return new T(e);
        }));
    }
    load(e, t, n, r) {
      const a = this;
      let s;
      if ("" !== this.resourcePath) s = this.resourcePath;
      else if ("" !== this.path) {
        const t = i.r6x.extractUrlBase(e);
        s = i.r6x.resolveURL(t, this.path);
      } else s = i.r6x.extractUrlBase(e);
      this.manager.itemStart(e);
      const o = function (t) {
          (r ? r(t) : console.error(t), a.manager.itemError(e), a.manager.itemEnd(e));
        },
        l = new i.Y9S(this.manager);
      (l.setPath(this.path),
        l.setResponseType("arraybuffer"),
        l.setRequestHeader(this.requestHeader),
        l.setWithCredentials(this.withCredentials),
        l.load(
          e,
          function (n) {
            try {
              a.parse(
                n,
                s,
                function (n) {
                  (t(n), a.manager.itemEnd(e));
                },
                o,
              );
            } catch (e) {
              o(e);
            }
          },
          n,
          o,
        ));
    }
    setDRACOLoader(e) {
      return ((this.dracoLoader = e), this);
    }
    setKTX2Loader(e) {
      return ((this.ktx2Loader = e), this);
    }
    setMeshoptDecoder(e) {
      return ((this.meshoptDecoder = e), this);
    }
    register(e) {
      return (-1 === this.pluginCallbacks.indexOf(e) && this.pluginCallbacks.push(e), this);
    }
    unregister(e) {
      return (
        -1 !== this.pluginCallbacks.indexOf(e) && this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e), 1),
        this
      );
    }
    parse(e, t, n, i) {
      let r;
      const a = {},
        s = {},
        l = new TextDecoder();
      if ("string" == typeof e) r = JSON.parse(e);
      else if (e instanceof ArrayBuffer) {
        if (l.decode(new Uint8Array(e, 0, 4)) === E) {
          try {
            a[o.KHR_BINARY_GLTF] = new C(e);
          } catch (e) {
            return void (i && i(e));
          }
          r = JSON.parse(a[o.KHR_BINARY_GLTF].content);
        } else r = JSON.parse(l.decode(e));
      } else r = e;
      if (void 0 === r.asset || r.asset.version[0] < 2)
        return void (i && i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.")));
      const h = new ee(r, {
        path: t || this.resourcePath || "",
        crossOrigin: this.crossOrigin,
        requestHeader: this.requestHeader,
        manager: this.manager,
        ktx2Loader: this.ktx2Loader,
        meshoptDecoder: this.meshoptDecoder,
      });
      h.fileLoader.setRequestHeader(this.requestHeader);
      for (let e = 0; e < this.pluginCallbacks.length; e++) {
        const t = this.pluginCallbacks[e](h);
        (t.name || console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),
          (s[t.name] = t),
          (a[t.name] = !0));
      }
      if (r.extensionsUsed)
        for (let e = 0; e < r.extensionsUsed.length; ++e) {
          const t = r.extensionsUsed[e],
            n = r.extensionsRequired || [];
          switch (t) {
            case o.KHR_MATERIALS_UNLIT:
              a[t] = new c();
              break;
            case o.KHR_DRACO_MESH_COMPRESSION:
              a[t] = new R(r, this.dracoLoader);
              break;
            case o.KHR_TEXTURE_TRANSFORM:
              a[t] = new P();
              break;
            case o.KHR_MESH_QUANTIZATION:
              a[t] = new I();
              break;
            default:
              n.indexOf(t) >= 0 && void 0 === s[t] && console.warn('THREE.GLTFLoader: Unknown extension "' + t + '".');
          }
        }
      (h.setExtensions(a), h.setPlugins(s), h.parse(n, i));
    }
    parseAsync(e, t) {
      const n = this;
      return new Promise(function (i, r) {
        n.parse(e, t, i, r);
      });
    }
  }
  function s() {
    let e = {};
    return {
      get: function (t) {
        return e[t];
      },
      add: function (t, n) {
        e[t] = n;
      },
      remove: function (t) {
        delete e[t];
      },
      removeAll: function () {
        e = {};
      },
    };
  }
  const o = {
    KHR_BINARY_GLTF: "KHR_binary_glTF",
    KHR_DRACO_MESH_COMPRESSION: "KHR_draco_mesh_compression",
    KHR_LIGHTS_PUNCTUAL: "KHR_lights_punctual",
    KHR_MATERIALS_CLEARCOAT: "KHR_materials_clearcoat",
    KHR_MATERIALS_DISPERSION: "KHR_materials_dispersion",
    KHR_MATERIALS_IOR: "KHR_materials_ior",
    KHR_MATERIALS_SHEEN: "KHR_materials_sheen",
    KHR_MATERIALS_SPECULAR: "KHR_materials_specular",
    KHR_MATERIALS_TRANSMISSION: "KHR_materials_transmission",
    KHR_MATERIALS_IRIDESCENCE: "KHR_materials_iridescence",
    KHR_MATERIALS_ANISOTROPY: "KHR_materials_anisotropy",
    KHR_MATERIALS_UNLIT: "KHR_materials_unlit",
    KHR_MATERIALS_VOLUME: "KHR_materials_volume",
    KHR_TEXTURE_BASISU: "KHR_texture_basisu",
    KHR_TEXTURE_TRANSFORM: "KHR_texture_transform",
    KHR_MESH_QUANTIZATION: "KHR_mesh_quantization",
    KHR_MATERIALS_EMISSIVE_STRENGTH: "KHR_materials_emissive_strength",
    EXT_MATERIALS_BUMP: "EXT_materials_bump",
    EXT_TEXTURE_WEBP: "EXT_texture_webp",
    EXT_TEXTURE_AVIF: "EXT_texture_avif",
    EXT_MESHOPT_COMPRESSION: "EXT_meshopt_compression",
    EXT_MESH_GPU_INSTANCING: "EXT_mesh_gpu_instancing",
  };
  class l {
    constructor(e) {
      ((this.parser = e),
        (this.name = o.KHR_LIGHTS_PUNCTUAL),
        (this.cache = {
          refs: {},
          uses: {},
        }));
    }
    _markDefs() {
      const e = this.parser,
        t = this.parser.json.nodes || [];
      for (let n = 0, i = t.length; n < i; n++) {
        const i = t[n];
        i.extensions &&
          i.extensions[this.name] &&
          void 0 !== i.extensions[this.name].light &&
          e._addNodeRef(this.cache, i.extensions[this.name].light);
      }
    }
    _loadLight(e) {
      const t = this.parser,
        n = "light:" + e;
      let r = t.cache.get(n);
      if (r) return r;
      const a = t.json,
        s = (((a.extensions && a.extensions[this.name]) || {}).lights || [])[e];
      let o;
      const l = new i.Q1f(16777215);
      void 0 !== s.color && l.setRGB(s.color[0], s.color[1], s.color[2], i.Zr2);
      const c = void 0 !== s.range ? s.range : 0;
      switch (s.type) {
        case "directional":
          ((o = new i.ZyN(l)), o.target.position.set(0, 0, -1), o.add(o.target));
          break;
        case "point":
          ((o = new i.HiM(l)), (o.distance = c));
          break;
        case "spot":
          ((o = new i.nCl(l)),
            (o.distance = c),
            (s.spot = s.spot || {}),
            (s.spot.innerConeAngle = void 0 !== s.spot.innerConeAngle ? s.spot.innerConeAngle : 0),
            (s.spot.outerConeAngle = void 0 !== s.spot.outerConeAngle ? s.spot.outerConeAngle : Math.PI / 4),
            (o.angle = s.spot.outerConeAngle),
            (o.penumbra = 1 - s.spot.innerConeAngle / s.spot.outerConeAngle),
            o.target.position.set(0, 0, -1),
            o.add(o.target));
          break;
        default:
          throw new Error("THREE.GLTFLoader: Unexpected light type: " + s.type);
      }
      return (
        o.position.set(0, 0, 0),
        Q(o, s),
        void 0 !== s.intensity && (o.intensity = s.intensity),
        (o.name = t.createUniqueName(s.name || "light_" + e)),
        (r = Promise.resolve(o)),
        t.cache.add(n, r),
        r
      );
    }
    getDependency(e, t) {
      if ("light" === e) return this._loadLight(t);
    }
    createNodeAttachment(e) {
      const t = this,
        n = this.parser,
        i = n.json.nodes[e],
        r = ((i.extensions && i.extensions[this.name]) || {}).light;
      return void 0 === r
        ? null
        : this._loadLight(r).then(function (e) {
            return n._getNodeRef(t.cache, r, e);
          });
    }
  }
  class c {
    constructor() {
      this.name = o.KHR_MATERIALS_UNLIT;
    }
    getMaterialType() {
      return i.V9B;
    }
    extendParams(e, t, n) {
      const r = [];
      ((e.color = new i.Q1f(1, 1, 1)), (e.opacity = 1));
      const a = t.pbrMetallicRoughness;
      if (a) {
        if (Array.isArray(a.baseColorFactor)) {
          const t = a.baseColorFactor;
          (e.color.setRGB(t[0], t[1], t[2], i.Zr2), (e.opacity = t[3]));
        }
        void 0 !== a.baseColorTexture && r.push(n.assignTexture(e, "map", a.baseColorTexture, i.er$));
      }
      return Promise.all(r);
    }
  }
  class h {
    constructor(e) {
      ((this.parser = e), (this.name = o.KHR_MATERIALS_EMISSIVE_STRENGTH));
    }
    extendMaterialParams(e, t) {
      const n = this.parser.json.materials[e];
      if (!n.extensions || !n.extensions[this.name]) return Promise.resolve();
      const i = n.extensions[this.name].emissiveStrength;
      return (void 0 !== i && (t.emissiveIntensity = i), Promise.resolve());
    }
  }
  class d {
    constructor(e) {
      ((this.parser = e), (this.name = o.KHR_MATERIALS_CLEARCOAT));
    }
    getMaterialType(e) {
      const t = this.parser.json.materials[e];
      return t.extensions && t.extensions[this.name] ? i.uSd : null;
    }
    extendMaterialParams(e, t) {
      const n = this.parser,
        r = n.json.materials[e];
      if (!r.extensions || !r.extensions[this.name]) return Promise.resolve();
      const a = [],
        s = r.extensions[this.name];
      if (
        (void 0 !== s.clearcoatFactor && (t.clearcoat = s.clearcoatFactor),
        void 0 !== s.clearcoatTexture && a.push(n.assignTexture(t, "clearcoatMap", s.clearcoatTexture)),
        void 0 !== s.clearcoatRoughnessFactor && (t.clearcoatRoughness = s.clearcoatRoughnessFactor),
        void 0 !== s.clearcoatRoughnessTexture &&
          a.push(n.assignTexture(t, "clearcoatRoughnessMap", s.clearcoatRoughnessTexture)),
        void 0 !== s.clearcoatNormalTexture &&
          (a.push(n.assignTexture(t, "clearcoatNormalMap", s.clearcoatNormalTexture)),
          void 0 !== s.clearcoatNormalTexture.scale))
      ) {
        const e = s.clearcoatNormalTexture.scale;
        t.clearcoatNormalScale = new i.I9Y(e, e);
      }
      return Promise.all(a);
    }
  }
  class u {
    constructor(e) {
      ((this.parser = e), (this.name = o.KHR_MATERIALS_DISPERSION));
    }
    getMaterialType(e) {
      const t = this.parser.json.materials[e];
      return t.extensions && t.extensions[this.name] ? i.uSd : null;
    }
    extendMaterialParams(e, t) {
      const n = this.parser.json.materials[e];
      if (!n.extensions || !n.extensions[this.name]) return Promise.resolve();
      const i = n.extensions[this.name];
      return ((t.dispersion = void 0 !== i.dispersion ? i.dispersion : 0), Promise.resolve());
    }
  }
  class f {
    constructor(e) {
      ((this.parser = e), (this.name = o.KHR_MATERIALS_IRIDESCENCE));
    }
    getMaterialType(e) {
      const t = this.parser.json.materials[e];
      return t.extensions && t.extensions[this.name] ? i.uSd : null;
    }
    extendMaterialParams(e, t) {
      const n = this.parser,
        i = n.json.materials[e];
      if (!i.extensions || !i.extensions[this.name]) return Promise.resolve();
      const r = [],
        a = i.extensions[this.name];
      return (
        void 0 !== a.iridescenceFactor && (t.iridescence = a.iridescenceFactor),
        void 0 !== a.iridescenceTexture && r.push(n.assignTexture(t, "iridescenceMap", a.iridescenceTexture)),
        void 0 !== a.iridescenceIor && (t.iridescenceIOR = a.iridescenceIor),
        void 0 === t.iridescenceThicknessRange && (t.iridescenceThicknessRange = [100, 400]),
        void 0 !== a.iridescenceThicknessMinimum && (t.iridescenceThicknessRange[0] = a.iridescenceThicknessMinimum),
        void 0 !== a.iridescenceThicknessMaximum && (t.iridescenceThicknessRange[1] = a.iridescenceThicknessMaximum),
        void 0 !== a.iridescenceThicknessTexture &&
          r.push(n.assignTexture(t, "iridescenceThicknessMap", a.iridescenceThicknessTexture)),
        Promise.all(r)
      );
    }
  }
  class p {
    constructor(e) {
      ((this.parser = e), (this.name = o.KHR_MATERIALS_SHEEN));
    }
    getMaterialType(e) {
      const t = this.parser.json.materials[e];
      return t.extensions && t.extensions[this.name] ? i.uSd : null;
    }
    extendMaterialParams(e, t) {
      const n = this.parser,
        r = n.json.materials[e];
      if (!r.extensions || !r.extensions[this.name]) return Promise.resolve();
      const a = [];
      ((t.sheenColor = new i.Q1f(0, 0, 0)), (t.sheenRoughness = 0), (t.sheen = 1));
      const s = r.extensions[this.name];
      if (void 0 !== s.sheenColorFactor) {
        const e = s.sheenColorFactor;
        t.sheenColor.setRGB(e[0], e[1], e[2], i.Zr2);
      }
      return (
        void 0 !== s.sheenRoughnessFactor && (t.sheenRoughness = s.sheenRoughnessFactor),
        void 0 !== s.sheenColorTexture && a.push(n.assignTexture(t, "sheenColorMap", s.sheenColorTexture, i.er$)),
        void 0 !== s.sheenRoughnessTexture && a.push(n.assignTexture(t, "sheenRoughnessMap", s.sheenRoughnessTexture)),
        Promise.all(a)
      );
    }
  }
  class g {
    constructor(e) {
      ((this.parser = e), (this.name = o.KHR_MATERIALS_TRANSMISSION));
    }
    getMaterialType(e) {
      const t = this.parser.json.materials[e];
      return t.extensions && t.extensions[this.name] ? i.uSd : null;
    }
    extendMaterialParams(e, t) {
      const n = this.parser,
        i = n.json.materials[e];
      if (!i.extensions || !i.extensions[this.name]) return Promise.resolve();
      const r = [],
        a = i.extensions[this.name];
      return (
        void 0 !== a.transmissionFactor && (t.transmission = a.transmissionFactor),
        void 0 !== a.transmissionTexture && r.push(n.assignTexture(t, "transmissionMap", a.transmissionTexture)),
        Promise.all(r)
      );
    }
  }
  class m {
    constructor(e) {
      ((this.parser = e), (this.name = o.KHR_MATERIALS_VOLUME));
    }
    getMaterialType(e) {
      const t = this.parser.json.materials[e];
      return t.extensions && t.extensions[this.name] ? i.uSd : null;
    }
    extendMaterialParams(e, t) {
      const n = this.parser,
        r = n.json.materials[e];
      if (!r.extensions || !r.extensions[this.name]) return Promise.resolve();
      const a = [],
        s = r.extensions[this.name];
      ((t.thickness = void 0 !== s.thicknessFactor ? s.thicknessFactor : 0),
        void 0 !== s.thicknessTexture && a.push(n.assignTexture(t, "thicknessMap", s.thicknessTexture)),
        (t.attenuationDistance = s.attenuationDistance || 1 / 0));
      const o = s.attenuationColor || [1, 1, 1];
      return ((t.attenuationColor = new i.Q1f().setRGB(o[0], o[1], o[2], i.Zr2)), Promise.all(a));
    }
  }
  class v {
    constructor(e) {
      ((this.parser = e), (this.name = o.KHR_MATERIALS_IOR));
    }
    getMaterialType(e) {
      const t = this.parser.json.materials[e];
      return t.extensions && t.extensions[this.name] ? i.uSd : null;
    }
    extendMaterialParams(e, t) {
      const n = this.parser.json.materials[e];
      if (!n.extensions || !n.extensions[this.name]) return Promise.resolve();
      const i = n.extensions[this.name];
      return ((t.ior = void 0 !== i.ior ? i.ior : 1.5), Promise.resolve());
    }
  }
  class A {
    constructor(e) {
      ((this.parser = e), (this.name = o.KHR_MATERIALS_SPECULAR));
    }
    getMaterialType(e) {
      const t = this.parser.json.materials[e];
      return t.extensions && t.extensions[this.name] ? i.uSd : null;
    }
    extendMaterialParams(e, t) {
      const n = this.parser,
        r = n.json.materials[e];
      if (!r.extensions || !r.extensions[this.name]) return Promise.resolve();
      const a = [],
        s = r.extensions[this.name];
      ((t.specularIntensity = void 0 !== s.specularFactor ? s.specularFactor : 1),
        void 0 !== s.specularTexture && a.push(n.assignTexture(t, "specularIntensityMap", s.specularTexture)));
      const o = s.specularColorFactor || [1, 1, 1];
      return (
        (t.specularColor = new i.Q1f().setRGB(o[0], o[1], o[2], i.Zr2)),
        void 0 !== s.specularColorTexture &&
          a.push(n.assignTexture(t, "specularColorMap", s.specularColorTexture, i.er$)),
        Promise.all(a)
      );
    }
  }
  class y {
    constructor(e) {
      ((this.parser = e), (this.name = o.EXT_MATERIALS_BUMP));
    }
    getMaterialType(e) {
      const t = this.parser.json.materials[e];
      return t.extensions && t.extensions[this.name] ? i.uSd : null;
    }
    extendMaterialParams(e, t) {
      const n = this.parser,
        i = n.json.materials[e];
      if (!i.extensions || !i.extensions[this.name]) return Promise.resolve();
      const r = [],
        a = i.extensions[this.name];
      return (
        (t.bumpScale = void 0 !== a.bumpFactor ? a.bumpFactor : 1),
        void 0 !== a.bumpTexture && r.push(n.assignTexture(t, "bumpMap", a.bumpTexture)),
        Promise.all(r)
      );
    }
  }
  class b {
    constructor(e) {
      ((this.parser = e), (this.name = o.KHR_MATERIALS_ANISOTROPY));
    }
    getMaterialType(e) {
      const t = this.parser.json.materials[e];
      return t.extensions && t.extensions[this.name] ? i.uSd : null;
    }
    extendMaterialParams(e, t) {
      const n = this.parser,
        i = n.json.materials[e];
      if (!i.extensions || !i.extensions[this.name]) return Promise.resolve();
      const r = [],
        a = i.extensions[this.name];
      return (
        void 0 !== a.anisotropyStrength && (t.anisotropy = a.anisotropyStrength),
        void 0 !== a.anisotropyRotation && (t.anisotropyRotation = a.anisotropyRotation),
        void 0 !== a.anisotropyTexture && r.push(n.assignTexture(t, "anisotropyMap", a.anisotropyTexture)),
        Promise.all(r)
      );
    }
  }
  class w {
    constructor(e) {
      ((this.parser = e), (this.name = o.KHR_TEXTURE_BASISU));
    }
    loadTexture(e) {
      const t = this.parser,
        n = t.json,
        i = n.textures[e];
      if (!i.extensions || !i.extensions[this.name]) return null;
      const r = i.extensions[this.name],
        a = t.options.ktx2Loader;
      if (!a) {
        if (n.extensionsRequired && n.extensionsRequired.indexOf(this.name) >= 0)
          throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");
        return null;
      }
      return t.loadTextureImage(e, r.source, a);
    }
  }
  class x {
    constructor(e) {
      ((this.parser = e), (this.name = o.EXT_TEXTURE_WEBP));
    }
    loadTexture(e) {
      const t = this.name,
        n = this.parser,
        i = n.json,
        r = i.textures[e];
      if (!r.extensions || !r.extensions[t]) return null;
      const a = r.extensions[t],
        s = i.images[a.source];
      let o = n.textureLoader;
      if (s.uri) {
        const e = n.options.manager.getHandler(s.uri);
        null !== e && (o = e);
      }
      return n.loadTextureImage(e, a.source, o);
    }
  }
  class k {
    constructor(e) {
      ((this.parser = e), (this.name = o.EXT_TEXTURE_AVIF));
    }
    loadTexture(e) {
      const t = this.name,
        n = this.parser,
        i = n.json,
        r = i.textures[e];
      if (!r.extensions || !r.extensions[t]) return null;
      const a = r.extensions[t],
        s = i.images[a.source];
      let o = n.textureLoader;
      if (s.uri) {
        const e = n.options.manager.getHandler(s.uri);
        null !== e && (o = e);
      }
      return n.loadTextureImage(e, a.source, o);
    }
  }
  class S {
    constructor(e) {
      ((this.name = o.EXT_MESHOPT_COMPRESSION), (this.parser = e));
    }
    loadBufferView(e) {
      const t = this.parser.json,
        n = t.bufferViews[e];
      if (n.extensions && n.extensions[this.name]) {
        const e = n.extensions[this.name],
          i = this.parser.getDependency("buffer", e.buffer),
          r = this.parser.options.meshoptDecoder;
        if (!r || !r.supported) {
          if (t.extensionsRequired && t.extensionsRequired.indexOf(this.name) >= 0)
            throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");
          return null;
        }
        return i.then(function (t) {
          const n = e.byteOffset || 0,
            i = e.byteLength || 0,
            a = e.count,
            s = e.byteStride,
            o = new Uint8Array(t, n, i);
          return r.decodeGltfBufferAsync
            ? r.decodeGltfBufferAsync(a, s, o, e.mode, e.filter).then(function (e) {
                return e.buffer;
              })
            : r.ready.then(function () {
                const t = new ArrayBuffer(a * s);
                return (r.decodeGltfBuffer(new Uint8Array(t), a, s, o, e.mode, e.filter), t);
              });
        });
      }
      return null;
    }
  }
  class T {
    constructor(e) {
      ((this.name = o.EXT_MESH_GPU_INSTANCING), (this.parser = e));
    }
    createNodeMesh(e) {
      const t = this.parser.json,
        n = t.nodes[e];
      if (!n.extensions || !n.extensions[this.name] || void 0 === n.mesh) return null;
      const r = t.meshes[n.mesh];
      for (const e of r.primitives)
        if (e.mode !== N.TRIANGLES && e.mode !== N.TRIANGLE_STRIP && e.mode !== N.TRIANGLE_FAN && void 0 !== e.mode)
          return null;
      const a = n.extensions[this.name].attributes,
        s = [],
        o = {};
      for (const e in a) s.push(this.parser.getDependency("accessor", a[e]).then((t) => ((o[e] = t), o[e])));
      return s.length < 1
        ? null
        : (s.push(this.parser.createNodeMesh(e)),
          Promise.all(s).then((e) => {
            const t = e.pop(),
              n = t.isGroup ? t.children : [t],
              r = e[0].count,
              a = [];
            for (const e of n) {
              const t = new i.kn4(),
                n = new i.Pq0(),
                s = new i.PTz(),
                l = new i.Pq0(1, 1, 1),
                c = new i.ZLX(e.geometry, e.material, r);
              for (let e = 0; e < r; e++)
                (o.TRANSLATION && n.fromBufferAttribute(o.TRANSLATION, e),
                  o.ROTATION && s.fromBufferAttribute(o.ROTATION, e),
                  o.SCALE && l.fromBufferAttribute(o.SCALE, e),
                  c.setMatrixAt(e, t.compose(n, s, l)));
              for (const t in o)
                if ("_COLOR_0" === t) {
                  const e = o[t];
                  c.instanceColor = new i.uWO(e.array, e.itemSize, e.normalized);
                } else "TRANSLATION" !== t && "ROTATION" !== t && "SCALE" !== t && e.geometry.setAttribute(t, o[t]);
              (i.B69.prototype.copy.call(c, e), this.parser.assignFinalMaterial(c), a.push(c));
            }
            return t.isGroup ? (t.clear(), t.add(...a), t) : a[0];
          }));
    }
  }
  const E = "glTF",
    M = 1313821514,
    _ = 5130562;
  class C {
    constructor(e) {
      ((this.name = o.KHR_BINARY_GLTF), (this.content = null), (this.body = null));
      const t = new DataView(e, 0, 12),
        n = new TextDecoder();
      if (
        ((this.header = {
          magic: n.decode(new Uint8Array(e.slice(0, 4))),
          version: t.getUint32(4, !0),
          length: t.getUint32(8, !0),
        }),
        this.header.magic !== E)
      )
        throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");
      if (this.header.version < 2) throw new Error("THREE.GLTFLoader: Legacy binary file detected.");
      const i = this.header.length - 12,
        r = new DataView(e, 12);
      let a = 0;
      for (; a < i;) {
        const t = r.getUint32(a, !0);
        a += 4;
        const i = r.getUint32(a, !0);
        if (((a += 4), i === M)) {
          const i = new Uint8Array(e, 12 + a, t);
          this.content = n.decode(i);
        } else if (i === _) {
          const n = 12 + a;
          this.body = e.slice(n, n + t);
        }
        a += t;
      }
      if (null === this.content) throw new Error("THREE.GLTFLoader: JSON content not found.");
    }
  }
  class R {
    constructor(e, t) {
      if (!t) throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");
      ((this.name = o.KHR_DRACO_MESH_COMPRESSION), (this.json = e), (this.dracoLoader = t), this.dracoLoader.preload());
    }
    decodePrimitive(e, t) {
      const n = this.json,
        r = this.dracoLoader,
        a = e.extensions[this.name].bufferView,
        s = e.extensions[this.name].attributes,
        o = {},
        l = {},
        c = {};
      for (const e in s) {
        const t = W[e] || e.toLowerCase();
        o[t] = s[e];
      }
      for (const t in e.attributes) {
        const i = W[t] || t.toLowerCase();
        if (void 0 !== s[t]) {
          const r = n.accessors[e.attributes[t]],
            a = D[r.componentType];
          ((c[i] = a.name), (l[i] = !0 === r.normalized));
        }
      }
      return t.getDependency("bufferView", a).then(function (e) {
        return new Promise(function (t, n) {
          r.decodeDracoFile(
            e,
            function (e) {
              for (const t in e.attributes) {
                const n = e.attributes[t],
                  i = l[t];
                void 0 !== i && (n.normalized = i);
              }
              t(e);
            },
            o,
            c,
            i.Zr2,
            n,
          );
        });
      });
    }
  }
  class P {
    constructor() {
      this.name = o.KHR_TEXTURE_TRANSFORM;
    }
    extendTexture(e, t) {
      return (void 0 !== t.texCoord && t.texCoord !== e.channel) ||
        void 0 !== t.offset ||
        void 0 !== t.rotation ||
        void 0 !== t.scale
        ? ((e = e.clone()),
          void 0 !== t.texCoord && (e.channel = t.texCoord),
          void 0 !== t.offset && e.offset.fromArray(t.offset),
          void 0 !== t.rotation && (e.rotation = t.rotation),
          void 0 !== t.scale && e.repeat.fromArray(t.scale),
          (e.needsUpdate = !0),
          e)
        : e;
    }
  }
  class I {
    constructor() {
      this.name = o.KHR_MESH_QUANTIZATION;
    }
  }
  class L extends i.lGw {
    constructor(e, t, n, i) {
      super(e, t, n, i);
    }
    copySampleValue_(e) {
      const t = this.resultBuffer,
        n = this.sampleValues,
        i = this.valueSize,
        r = e * i * 3 + i;
      for (let e = 0; e !== i; e++) t[e] = n[r + e];
      return t;
    }
    interpolate_(e, t, n, i) {
      const r = this.resultBuffer,
        a = this.sampleValues,
        s = this.valueSize,
        o = 2 * s,
        l = 3 * s,
        c = i - t,
        h = (n - t) / c,
        d = h * h,
        u = d * h,
        f = e * l,
        p = f - l,
        g = -2 * u + 3 * d,
        m = u - d,
        v = 1 - g,
        A = m - d + h;
      for (let e = 0; e !== s; e++) {
        const t = a[p + e + s],
          n = a[p + e + o] * c,
          i = a[f + e + s],
          l = a[f + e] * c;
        r[e] = v * t + A * n + g * i + m * l;
      }
      return r;
    }
  }
  const z = new i.PTz();
  class U extends L {
    interpolate_(e, t, n, i) {
      const r = super.interpolate_(e, t, n, i);
      return (z.fromArray(r).normalize().toArray(r), r);
    }
  }
  const N = {
      FLOAT: 5126,
      FLOAT_MAT3: 35675,
      FLOAT_MAT4: 35676,
      FLOAT_VEC2: 35664,
      FLOAT_VEC3: 35665,
      FLOAT_VEC4: 35666,
      LINEAR: 9729,
      REPEAT: 10497,
      SAMPLER_2D: 35678,
      POINTS: 0,
      LINES: 1,
      LINE_LOOP: 2,
      LINE_STRIP: 3,
      TRIANGLES: 4,
      TRIANGLE_STRIP: 5,
      TRIANGLE_FAN: 6,
      UNSIGNED_BYTE: 5121,
      UNSIGNED_SHORT: 5123,
    },
    D = {
      5120: Int8Array,
      5121: Uint8Array,
      5122: Int16Array,
      5123: Uint16Array,
      5125: Uint32Array,
      5126: Float32Array,
    },
    B = {
      9728: i.hxR,
      9729: i.k6q,
      9984: i.pHI,
      9985: i.kRr,
      9986: i.Cfg,
      9987: i.$_I,
    },
    G = {
      33071: i.ghU,
      33648: i.kTW,
      10497: i.GJx,
    },
    F = {
      SCALAR: 1,
      VEC2: 2,
      VEC3: 3,
      VEC4: 4,
      MAT2: 4,
      MAT3: 9,
      MAT4: 16,
    },
    W = {
      POSITION: "position",
      NORMAL: "normal",
      TANGENT: "tangent",
      TEXCOORD_0: "uv",
      TEXCOORD_1: "uv1",
      TEXCOORD_2: "uv2",
      TEXCOORD_3: "uv3",
      COLOR_0: "color",
      WEIGHTS_0: "skinWeight",
      JOINTS_0: "skinIndex",
    },
    O = {
      scale: "scale",
      translation: "position",
      rotation: "quaternion",
      weights: "morphTargetInfluences",
    },
    V = {
      CUBICSPLINE: void 0,
      LINEAR: i.PJ3,
      STEP: i.ljd,
    },
    H = "OPAQUE",
    j = "MASK",
    K = "BLEND";
  function q(e, t, n) {
    for (const i in n.extensions)
      void 0 === e[i] &&
        ((t.userData.gltfExtensions = t.userData.gltfExtensions || {}),
        (t.userData.gltfExtensions[i] = n.extensions[i]));
  }
  function Q(e, t) {
    void 0 !== t.extras &&
      ("object" == typeof t.extras
        ? Object.assign(e.userData, t.extras)
        : console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, " + t.extras));
  }
  function J(e, t) {
    if ((e.updateMorphTargets(), void 0 !== t.weights))
      for (let n = 0, i = t.weights.length; n < i; n++) e.morphTargetInfluences[n] = t.weights[n];
    if (t.extras && Array.isArray(t.extras.targetNames)) {
      const n = t.extras.targetNames;
      if (e.morphTargetInfluences.length === n.length) {
        e.morphTargetDictionary = {};
        for (let t = 0, i = n.length; t < i; t++) e.morphTargetDictionary[n[t]] = t;
      } else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.");
    }
  }
  function X(e) {
    let t;
    const n = e.extensions && e.extensions[o.KHR_DRACO_MESH_COMPRESSION];
    if (
      ((t = n
        ? "draco:" + n.bufferView + ":" + n.indices + ":" + Y(n.attributes)
        : e.indices + ":" + Y(e.attributes) + ":" + e.mode),
      void 0 !== e.targets)
    )
      for (let n = 0, i = e.targets.length; n < i; n++) t += ":" + Y(e.targets[n]);
    return t;
  }
  function Y(e) {
    let t = "";
    const n = Object.keys(e).sort();
    for (let i = 0, r = n.length; i < r; i++) t += n[i] + ":" + e[n[i]] + ";";
    return t;
  }
  function Z(e) {
    switch (e) {
      case Int8Array:
        return 1 / 127;
      case Uint8Array:
        return 1 / 255;
      case Int16Array:
        return 1 / 32767;
      case Uint16Array:
        return 1 / 65535;
      default:
        throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.");
    }
  }
  const $ = new i.kn4();
  class ee {
    constructor(e = {}, t = {}) {
      ((this.json = e),
        (this.extensions = {}),
        (this.plugins = {}),
        (this.options = t),
        (this.cache = new s()),
        (this.associations = new Map()),
        (this.primitiveCache = {}),
        (this.nodeCache = {}),
        (this.meshCache = {
          refs: {},
          uses: {},
        }),
        (this.cameraCache = {
          refs: {},
          uses: {},
        }),
        (this.lightCache = {
          refs: {},
          uses: {},
        }),
        (this.sourceCache = {}),
        (this.textureCache = {}),
        (this.nodeNamesUsed = {}));
      let n = !1,
        r = -1,
        a = !1,
        o = -1;
      if ("undefined" != typeof navigator) {
        const e = navigator.userAgent;
        n = !0 === /^((?!chrome|android).)*safari/i.test(e);
        const t = e.match(/Version\/(\d+)/);
        ((r = n && t ? parseInt(t[1], 10) : -1),
          (a = e.indexOf("Firefox") > -1),
          (o = a ? e.match(/Firefox\/([0-9]+)\./)[1] : -1));
      }
      ("undefined" == typeof createImageBitmap || (n && r < 17) || (a && o < 98)
        ? (this.textureLoader = new i.Tap(this.options.manager))
        : (this.textureLoader = new i.Kzg(this.options.manager)),
        this.textureLoader.setCrossOrigin(this.options.crossOrigin),
        this.textureLoader.setRequestHeader(this.options.requestHeader),
        (this.fileLoader = new i.Y9S(this.options.manager)),
        this.fileLoader.setResponseType("arraybuffer"),
        "use-credentials" === this.options.crossOrigin && this.fileLoader.setWithCredentials(!0));
    }
    setExtensions(e) {
      this.extensions = e;
    }
    setPlugins(e) {
      this.plugins = e;
    }
    parse(e, t) {
      const n = this,
        i = this.json,
        r = this.extensions;
      (this.cache.removeAll(),
        (this.nodeCache = {}),
        this._invokeAll(function (e) {
          return e._markDefs && e._markDefs();
        }),
        Promise.all(
          this._invokeAll(function (e) {
            return e.beforeRoot && e.beforeRoot();
          }),
        )
          .then(function () {
            return Promise.all([
              n.getDependencies("scene"),
              n.getDependencies("animation"),
              n.getDependencies("camera"),
            ]);
          })
          .then(function (t) {
            const a = {
              scene: t[0][i.scene || 0],
              scenes: t[0],
              animations: t[1],
              cameras: t[2],
              asset: i.asset,
              parser: n,
              userData: {},
            };
            return (
              q(r, a, i),
              Q(a, i),
              Promise.all(
                n._invokeAll(function (e) {
                  return e.afterRoot && e.afterRoot(a);
                }),
              ).then(function () {
                for (const e of a.scenes) e.updateMatrixWorld();
                e(a);
              })
            );
          })
          .catch(t));
    }
    _markDefs() {
      const e = this.json.nodes || [],
        t = this.json.skins || [],
        n = this.json.meshes || [];
      for (let n = 0, i = t.length; n < i; n++) {
        const i = t[n].joints;
        for (let t = 0, n = i.length; t < n; t++) e[i[t]].isBone = !0;
      }
      for (let t = 0, i = e.length; t < i; t++) {
        const i = e[t];
        (void 0 !== i.mesh &&
          (this._addNodeRef(this.meshCache, i.mesh), void 0 !== i.skin && (n[i.mesh].isSkinnedMesh = !0)),
          void 0 !== i.camera && this._addNodeRef(this.cameraCache, i.camera));
      }
    }
    _addNodeRef(e, t) {
      void 0 !== t && (void 0 === e.refs[t] && (e.refs[t] = e.uses[t] = 0), e.refs[t]++);
    }
    _getNodeRef(e, t, n) {
      if (e.refs[t] <= 1) return n;
      const i = n.clone(),
        r = (e, t) => {
          const n = this.associations.get(e);
          null != n && this.associations.set(t, n);
          for (const [n, i] of e.children.entries()) r(i, t.children[n]);
        };
      return (r(n, i), (i.name += "_instance_" + e.uses[t]++), i);
    }
    _invokeOne(e) {
      const t = Object.values(this.plugins);
      t.push(this);
      for (let n = 0; n < t.length; n++) {
        const i = e(t[n]);
        if (i) return i;
      }
      return null;
    }
    _invokeAll(e) {
      const t = Object.values(this.plugins);
      t.unshift(this);
      const n = [];
      for (let i = 0; i < t.length; i++) {
        const r = e(t[i]);
        r && n.push(r);
      }
      return n;
    }
    getDependency(e, t) {
      const n = e + ":" + t;
      let i = this.cache.get(n);
      if (!i) {
        switch (e) {
          case "scene":
            i = this.loadScene(t);
            break;
          case "node":
            i = this._invokeOne(function (e) {
              return e.loadNode && e.loadNode(t);
            });
            break;
          case "mesh":
            i = this._invokeOne(function (e) {
              return e.loadMesh && e.loadMesh(t);
            });
            break;
          case "accessor":
            i = this.loadAccessor(t);
            break;
          case "bufferView":
            i = this._invokeOne(function (e) {
              return e.loadBufferView && e.loadBufferView(t);
            });
            break;
          case "buffer":
            i = this.loadBuffer(t);
            break;
          case "material":
            i = this._invokeOne(function (e) {
              return e.loadMaterial && e.loadMaterial(t);
            });
            break;
          case "texture":
            i = this._invokeOne(function (e) {
              return e.loadTexture && e.loadTexture(t);
            });
            break;
          case "skin":
            i = this.loadSkin(t);
            break;
          case "animation":
            i = this._invokeOne(function (e) {
              return e.loadAnimation && e.loadAnimation(t);
            });
            break;
          case "camera":
            i = this.loadCamera(t);
            break;
          default:
            if (
              ((i = this._invokeOne(function (n) {
                return n != this && n.getDependency && n.getDependency(e, t);
              })),
              !i)
            )
              throw new Error("Unknown type: " + e);
        }
        this.cache.add(n, i);
      }
      return i;
    }
    getDependencies(e) {
      let t = this.cache.get(e);
      if (!t) {
        const n = this,
          i = this.json[e + ("mesh" === e ? "es" : "s")] || [];
        ((t = Promise.all(
          i.map(function (t, i) {
            return n.getDependency(e, i);
          }),
        )),
          this.cache.add(e, t));
      }
      return t;
    }
    loadBuffer(e) {
      const t = this.json.buffers[e],
        n = this.fileLoader;
      if (t.type && "arraybuffer" !== t.type)
        throw new Error("THREE.GLTFLoader: " + t.type + " buffer type is not supported.");
      if (void 0 === t.uri && 0 === e) return Promise.resolve(this.extensions[o.KHR_BINARY_GLTF].body);
      const r = this.options;
      return new Promise(function (e, a) {
        n.load(i.r6x.resolveURL(t.uri, r.path), e, void 0, function () {
          a(new Error('THREE.GLTFLoader: Failed to load buffer "' + t.uri + '".'));
        });
      });
    }
    loadBufferView(e) {
      const t = this.json.bufferViews[e];
      return this.getDependency("buffer", t.buffer).then(function (e) {
        const n = t.byteLength || 0,
          i = t.byteOffset || 0;
        return e.slice(i, i + n);
      });
    }
    loadAccessor(e) {
      const t = this,
        n = this.json,
        r = this.json.accessors[e];
      if (void 0 === r.bufferView && void 0 === r.sparse) {
        const e = F[r.type],
          t = D[r.componentType],
          n = !0 === r.normalized,
          a = new t(r.count * e);
        return Promise.resolve(new i.THS(a, e, n));
      }
      const a = [];
      return (
        void 0 !== r.bufferView ? a.push(this.getDependency("bufferView", r.bufferView)) : a.push(null),
        void 0 !== r.sparse &&
          (a.push(this.getDependency("bufferView", r.sparse.indices.bufferView)),
          a.push(this.getDependency("bufferView", r.sparse.values.bufferView))),
        Promise.all(a).then(function (e) {
          const a = e[0],
            s = F[r.type],
            o = D[r.componentType],
            l = o.BYTES_PER_ELEMENT,
            c = l * s,
            h = r.byteOffset || 0,
            d = void 0 !== r.bufferView ? n.bufferViews[r.bufferView].byteStride : void 0,
            u = !0 === r.normalized;
          let f, p;
          if (d && d !== c) {
            const e = Math.floor(h / d),
              n = "InterleavedBuffer:" + r.bufferView + ":" + r.componentType + ":" + e + ":" + r.count;
            let c = t.cache.get(n);
            (c || ((f = new o(a, e * d, (r.count * d) / l)), (c = new i.eB$(f, d / l)), t.cache.add(n, c)),
              (p = new i.eHs(c, s, (h % d) / l, u)));
          } else ((f = null === a ? new o(r.count * s) : new o(a, h, r.count * s)), (p = new i.THS(f, s, u)));
          if (void 0 !== r.sparse) {
            const t = F.SCALAR,
              n = D[r.sparse.indices.componentType],
              l = r.sparse.indices.byteOffset || 0,
              c = r.sparse.values.byteOffset || 0,
              h = new n(e[1], l, r.sparse.count * t),
              d = new o(e[2], c, r.sparse.count * s);
            (null !== a && (p = new i.THS(p.array.slice(), p.itemSize, p.normalized)), (p.normalized = !1));
            for (let e = 0, t = h.length; e < t; e++) {
              const t = h[e];
              if (
                (p.setX(t, d[e * s]),
                s >= 2 && p.setY(t, d[e * s + 1]),
                s >= 3 && p.setZ(t, d[e * s + 2]),
                s >= 4 && p.setW(t, d[e * s + 3]),
                s >= 5)
              )
                throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.");
            }
            p.normalized = u;
          }
          return p;
        })
      );
    }
    loadTexture(e) {
      const t = this.json,
        n = this.options,
        i = t.textures[e].source,
        r = t.images[i];
      let a = this.textureLoader;
      if (r.uri) {
        const e = n.manager.getHandler(r.uri);
        null !== e && (a = e);
      }
      return this.loadTextureImage(e, i, a);
    }
    loadTextureImage(e, t, n) {
      const r = this,
        a = this.json,
        s = a.textures[e],
        o = a.images[t],
        l = (o.uri || o.bufferView) + ":" + s.sampler;
      if (this.textureCache[l]) return this.textureCache[l];
      const c = this.loadImageSource(t, n)
        .then(function (t) {
          ((t.flipY = !1),
            (t.name = s.name || o.name || ""),
            "" === t.name && "string" == typeof o.uri && !1 === o.uri.startsWith("data:image/") && (t.name = o.uri));
          const n = (a.samplers || {})[s.sampler] || {};
          return (
            (t.magFilter = B[n.magFilter] || i.k6q),
            (t.minFilter = B[n.minFilter] || i.$_I),
            (t.wrapS = G[n.wrapS] || i.GJx),
            (t.wrapT = G[n.wrapT] || i.GJx),
            (t.generateMipmaps = !t.isCompressedTexture && t.minFilter !== i.hxR && t.minFilter !== i.k6q),
            r.associations.set(t, {
              textures: e,
            }),
            t
          );
        })
        .catch(function () {
          return null;
        });
      return ((this.textureCache[l] = c), c);
    }
    loadImageSource(e, t) {
      const n = this,
        r = this.json,
        a = this.options;
      if (void 0 !== this.sourceCache[e]) return this.sourceCache[e].then((e) => e.clone());
      const s = r.images[e],
        o = self.URL || self.webkitURL;
      let l = s.uri || "",
        c = !1;
      if (void 0 !== s.bufferView)
        l = n.getDependency("bufferView", s.bufferView).then(function (e) {
          c = !0;
          const t = new Blob([e], {
            type: s.mimeType,
          });
          return ((l = o.createObjectURL(t)), l);
        });
      else if (void 0 === s.uri) throw new Error("THREE.GLTFLoader: Image " + e + " is missing URI and bufferView");
      const h = Promise.resolve(l)
        .then(function (e) {
          return new Promise(function (n, r) {
            let s = n;
            (!0 === t.isImageBitmapLoader &&
              (s = function (e) {
                const t = new i.gPd(e);
                ((t.needsUpdate = !0), n(t));
              }),
              t.load(i.r6x.resolveURL(e, a.path), s, void 0, r));
          });
        })
        .then(function (e) {
          var t;
          return (
            !0 === c && o.revokeObjectURL(l),
            Q(e, s),
            (e.userData.mimeType =
              s.mimeType ||
              ((t = s.uri).search(/\.jpe?g($|\?)/i) > 0 || 0 === t.search(/^data\:image\/jpeg/)
                ? "image/jpeg"
                : t.search(/\.webp($|\?)/i) > 0 || 0 === t.search(/^data\:image\/webp/)
                  ? "image/webp"
                  : t.search(/\.ktx2($|\?)/i) > 0 || 0 === t.search(/^data\:image\/ktx2/)
                    ? "image/ktx2"
                    : "image/png")),
            e
          );
        })
        .catch(function (e) {
          throw (console.error("THREE.GLTFLoader: Couldn't load texture", l), e);
        });
      return ((this.sourceCache[e] = h), h);
    }
    assignTexture(e, t, n, i) {
      const r = this;
      return this.getDependency("texture", n.index).then(function (a) {
        if (!a) return null;
        if (
          (void 0 !== n.texCoord && n.texCoord > 0 && ((a = a.clone()).channel = n.texCoord),
          r.extensions[o.KHR_TEXTURE_TRANSFORM])
        ) {
          const e = void 0 !== n.extensions ? n.extensions[o.KHR_TEXTURE_TRANSFORM] : void 0;
          if (e) {
            const t = r.associations.get(a);
            ((a = r.extensions[o.KHR_TEXTURE_TRANSFORM].extendTexture(a, e)), r.associations.set(a, t));
          }
        }
        return (void 0 !== i && (a.colorSpace = i), (e[t] = a), a);
      });
    }
    assignFinalMaterial(e) {
      const t = e.geometry;
      let n = e.material;
      const r = void 0 === t.attributes.tangent,
        a = void 0 !== t.attributes.color,
        s = void 0 === t.attributes.normal;
      if (e.isPoints) {
        const e = "PointsMaterial:" + n.uuid;
        let t = this.cache.get(e);
        (t ||
          ((t = new i.BH$()),
          i.imn.prototype.copy.call(t, n),
          t.color.copy(n.color),
          (t.map = n.map),
          (t.sizeAttenuation = !1),
          this.cache.add(e, t)),
          (n = t));
      } else if (e.isLine) {
        const e = "LineBasicMaterial:" + n.uuid;
        let t = this.cache.get(e);
        (t ||
          ((t = new i.mrM()),
          i.imn.prototype.copy.call(t, n),
          t.color.copy(n.color),
          (t.map = n.map),
          this.cache.add(e, t)),
          (n = t));
      }
      if (r || a || s) {
        let e = "ClonedMaterial:" + n.uuid + ":";
        (r && (e += "derivative-tangents:"), a && (e += "vertex-colors:"), s && (e += "flat-shading:"));
        let t = this.cache.get(e);
        (t ||
          ((t = n.clone()),
          a && (t.vertexColors = !0),
          s && (t.flatShading = !0),
          r && (t.normalScale && (t.normalScale.y *= -1), t.clearcoatNormalScale && (t.clearcoatNormalScale.y *= -1)),
          this.cache.add(e, t),
          this.associations.set(t, this.associations.get(n))),
          (n = t));
      }
      e.material = n;
    }
    getMaterialType() {
      return i._4j;
    }
    loadMaterial(e) {
      const t = this,
        n = this.json,
        r = this.extensions,
        a = n.materials[e];
      let s;
      const l = {},
        c = [];
      if ((a.extensions || {})[o.KHR_MATERIALS_UNLIT]) {
        const e = r[o.KHR_MATERIALS_UNLIT];
        ((s = e.getMaterialType()), c.push(e.extendParams(l, a, t)));
      } else {
        const n = a.pbrMetallicRoughness || {};
        if (((l.color = new i.Q1f(1, 1, 1)), (l.opacity = 1), Array.isArray(n.baseColorFactor))) {
          const e = n.baseColorFactor;
          (l.color.setRGB(e[0], e[1], e[2], i.Zr2), (l.opacity = e[3]));
        }
        (void 0 !== n.baseColorTexture && c.push(t.assignTexture(l, "map", n.baseColorTexture, i.er$)),
          (l.metalness = void 0 !== n.metallicFactor ? n.metallicFactor : 1),
          (l.roughness = void 0 !== n.roughnessFactor ? n.roughnessFactor : 1),
          void 0 !== n.metallicRoughnessTexture &&
            (c.push(t.assignTexture(l, "metalnessMap", n.metallicRoughnessTexture)),
            c.push(t.assignTexture(l, "roughnessMap", n.metallicRoughnessTexture))),
          (s = this._invokeOne(function (t) {
            return t.getMaterialType && t.getMaterialType(e);
          })),
          c.push(
            Promise.all(
              this._invokeAll(function (t) {
                return t.extendMaterialParams && t.extendMaterialParams(e, l);
              }),
            ),
          ));
      }
      !0 === a.doubleSided && (l.side = i.$EB);
      const h = a.alphaMode || H;
      if (
        (h === K
          ? ((l.transparent = !0), (l.depthWrite = !1))
          : ((l.transparent = !1), h === j && (l.alphaTest = void 0 !== a.alphaCutoff ? a.alphaCutoff : 0.5)),
        void 0 !== a.normalTexture &&
          s !== i.V9B &&
          (c.push(t.assignTexture(l, "normalMap", a.normalTexture)),
          (l.normalScale = new i.I9Y(1, 1)),
          void 0 !== a.normalTexture.scale))
      ) {
        const e = a.normalTexture.scale;
        l.normalScale.set(e, e);
      }
      if (
        (void 0 !== a.occlusionTexture &&
          s !== i.V9B &&
          (c.push(t.assignTexture(l, "aoMap", a.occlusionTexture)),
          void 0 !== a.occlusionTexture.strength && (l.aoMapIntensity = a.occlusionTexture.strength)),
        void 0 !== a.emissiveFactor && s !== i.V9B)
      ) {
        const e = a.emissiveFactor;
        l.emissive = new i.Q1f().setRGB(e[0], e[1], e[2], i.Zr2);
      }
      return (
        void 0 !== a.emissiveTexture &&
          s !== i.V9B &&
          c.push(t.assignTexture(l, "emissiveMap", a.emissiveTexture, i.er$)),
        Promise.all(c).then(function () {
          const n = new s(l);
          return (
            a.name && (n.name = a.name),
            Q(n, a),
            t.associations.set(n, {
              materials: e,
            }),
            a.extensions && q(r, n, a),
            n
          );
        })
      );
    }
    createUniqueName(e) {
      const t = i.Nwf.sanitizeNodeName(e || "");
      return t in this.nodeNamesUsed ? t + "_" + ++this.nodeNamesUsed[t] : ((this.nodeNamesUsed[t] = 0), t);
    }
    loadGeometries(e) {
      const t = this,
        n = this.extensions,
        r = this.primitiveCache;
      function a(e) {
        return n[o.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e, t).then(function (n) {
          return te(n, e, t);
        });
      }
      const s = [];
      for (let n = 0, l = e.length; n < l; n++) {
        const l = e[n],
          c = X(l),
          h = r[c];
        if (h) s.push(h.promise);
        else {
          let e;
          ((e = l.extensions && l.extensions[o.KHR_DRACO_MESH_COMPRESSION] ? a(l) : te(new i.LoY(), l, t)),
            (r[c] = {
              primitive: l,
              promise: e,
            }),
            s.push(e));
        }
      }
      return Promise.all(s);
    }
    loadMesh(e) {
      const t = this,
        n = this.json,
        a = this.extensions,
        s = n.meshes[e],
        o = s.primitives,
        l = [];
      for (let e = 0, t = o.length; e < t; e++) {
        const t =
          void 0 === o[e].material
            ? (void 0 === (c = this.cache).DefaultMaterial &&
                (c.DefaultMaterial = new i._4j({
                  color: 16777215,
                  emissive: 0,
                  metalness: 1,
                  roughness: 1,
                  transparent: !1,
                  depthTest: !0,
                  side: i.hB5,
                })),
              c.DefaultMaterial)
            : this.getDependency("material", o[e].material);
        l.push(t);
      }
      var c;
      return (
        l.push(t.loadGeometries(o)),
        Promise.all(l).then(function (n) {
          const l = n.slice(0, n.length - 1),
            c = n[n.length - 1],
            h = [];
          for (let n = 0, d = c.length; n < d; n++) {
            const d = c[n],
              u = o[n];
            let f;
            const p = l[n];
            if (u.mode === N.TRIANGLES || u.mode === N.TRIANGLE_STRIP || u.mode === N.TRIANGLE_FAN || void 0 === u.mode)
              ((f = !0 === s.isSkinnedMesh ? new i.I46(d, p) : new i.eaF(d, p)),
                !0 === f.isSkinnedMesh && f.normalizeSkinWeights(),
                u.mode === N.TRIANGLE_STRIP
                  ? (f.geometry = (0, r._c)(f.geometry, i.O49))
                  : u.mode === N.TRIANGLE_FAN && (f.geometry = (0, r._c)(f.geometry, i.rYR)));
            else if (u.mode === N.LINES) f = new i.DXC(d, p);
            else if (u.mode === N.LINE_STRIP) f = new i.N1A(d, p);
            else if (u.mode === N.LINE_LOOP) f = new i.FCc(d, p);
            else {
              if (u.mode !== N.POINTS) throw new Error("THREE.GLTFLoader: Primitive mode unsupported: " + u.mode);
              f = new i.ONl(d, p);
            }
            (Object.keys(f.geometry.morphAttributes).length > 0 && J(f, s),
              (f.name = t.createUniqueName(s.name || "mesh_" + e)),
              Q(f, s),
              u.extensions && q(a, f, u),
              t.assignFinalMaterial(f),
              h.push(f));
          }
          for (let n = 0, i = h.length; n < i; n++)
            t.associations.set(h[n], {
              meshes: e,
              primitives: n,
            });
          if (1 === h.length) return (s.extensions && q(a, h[0], s), h[0]);
          const d = new i.YJl();
          (s.extensions && q(a, d, s),
            t.associations.set(d, {
              meshes: e,
            }));
          for (let e = 0, t = h.length; e < t; e++) d.add(h[e]);
          return d;
        })
      );
    }
    loadCamera(e) {
      let t;
      const n = this.json.cameras[e],
        r = n[n.type];
      if (r)
        return (
          "perspective" === n.type
            ? (t = new i.ubm(i.cj9.radToDeg(r.yfov), r.aspectRatio || 1, r.znear || 1, r.zfar || 2e6))
            : "orthographic" === n.type && (t = new i.qUd(-r.xmag, r.xmag, r.ymag, -r.ymag, r.znear, r.zfar)),
          n.name && (t.name = this.createUniqueName(n.name)),
          Q(t, n),
          Promise.resolve(t)
        );
      console.warn("THREE.GLTFLoader: Missing camera parameters.");
    }
    loadSkin(e) {
      const t = this.json.skins[e],
        n = [];
      for (let e = 0, i = t.joints.length; e < i; e++) n.push(this._loadNodeShallow(t.joints[e]));
      return (
        void 0 !== t.inverseBindMatrices ? n.push(this.getDependency("accessor", t.inverseBindMatrices)) : n.push(null),
        Promise.all(n).then(function (e) {
          const n = e.pop(),
            r = e,
            a = [],
            s = [];
          for (let e = 0, o = r.length; e < o; e++) {
            const o = r[e];
            if (o) {
              a.push(o);
              const t = new i.kn4();
              (null !== n && t.fromArray(n.array, 16 * e), s.push(t));
            } else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.', t.joints[e]);
          }
          return new i.EAD(a, s);
        })
      );
    }
    loadAnimation(e) {
      const t = this.json,
        n = this,
        r = t.animations[e],
        a = r.name ? r.name : "animation_" + e,
        s = [],
        o = [],
        l = [],
        c = [],
        h = [];
      for (let e = 0, t = r.channels.length; e < t; e++) {
        const t = r.channels[e],
          n = r.samplers[t.sampler],
          i = t.target,
          a = i.node,
          d = void 0 !== r.parameters ? r.parameters[n.input] : n.input,
          u = void 0 !== r.parameters ? r.parameters[n.output] : n.output;
        void 0 !== i.node &&
          (s.push(this.getDependency("node", a)),
          o.push(this.getDependency("accessor", d)),
          l.push(this.getDependency("accessor", u)),
          c.push(n),
          h.push(i));
      }
      return Promise.all([Promise.all(s), Promise.all(o), Promise.all(l), Promise.all(c), Promise.all(h)]).then(
        function (e) {
          const t = e[0],
            s = e[1],
            o = e[2],
            l = e[3],
            c = e[4],
            h = [];
          for (let e = 0, i = t.length; e < i; e++) {
            const i = t[e],
              r = s[e],
              a = o[e],
              d = l[e],
              u = c[e];
            if (void 0 === i) continue;
            i.updateMatrix && i.updateMatrix();
            const f = n._createAnimationTracks(i, r, a, d, u);
            if (f) for (let e = 0; e < f.length; e++) h.push(f[e]);
          }
          const d = new i.tz3(a, void 0, h);
          return (Q(d, r), d);
        },
      );
    }
    createNodeMesh(e) {
      const t = this.json,
        n = this,
        i = t.nodes[e];
      return void 0 === i.mesh
        ? null
        : n.getDependency("mesh", i.mesh).then(function (e) {
            const t = n._getNodeRef(n.meshCache, i.mesh, e);
            return (
              void 0 !== i.weights &&
                t.traverse(function (e) {
                  if (e.isMesh)
                    for (let t = 0, n = i.weights.length; t < n; t++) e.morphTargetInfluences[t] = i.weights[t];
                }),
              t
            );
          });
    }
    loadNode(e) {
      const t = this,
        n = this.json.nodes[e],
        i = t._loadNodeShallow(e),
        r = [],
        a = n.children || [];
      for (let e = 0, n = a.length; e < n; e++) r.push(t.getDependency("node", a[e]));
      const s = void 0 === n.skin ? Promise.resolve(null) : t.getDependency("skin", n.skin);
      return Promise.all([i, Promise.all(r), s]).then(function (e) {
        const t = e[0],
          n = e[1],
          i = e[2];
        null !== i &&
          t.traverse(function (e) {
            e.isSkinnedMesh && e.bind(i, $);
          });
        for (let e = 0, i = n.length; e < i; e++) t.add(n[e]);
        return t;
      });
    }
    _loadNodeShallow(e) {
      const t = this.json,
        n = this.extensions,
        r = this;
      if (void 0 !== this.nodeCache[e]) return this.nodeCache[e];
      const a = t.nodes[e],
        s = a.name ? r.createUniqueName(a.name) : "",
        o = [],
        l = r._invokeOne(function (t) {
          return t.createNodeMesh && t.createNodeMesh(e);
        });
      return (
        l && o.push(l),
        void 0 !== a.camera &&
          o.push(
            r.getDependency("camera", a.camera).then(function (e) {
              return r._getNodeRef(r.cameraCache, a.camera, e);
            }),
          ),
        r
          ._invokeAll(function (t) {
            return t.createNodeAttachment && t.createNodeAttachment(e);
          })
          .forEach(function (e) {
            o.push(e);
          }),
        (this.nodeCache[e] = Promise.all(o).then(function (t) {
          let o;
          if (
            ((o = !0 === a.isBone ? new i.$Kf() : t.length > 1 ? new i.YJl() : 1 === t.length ? t[0] : new i.B69()),
            o !== t[0])
          )
            for (let e = 0, n = t.length; e < n; e++) o.add(t[e]);
          if (
            (a.name && ((o.userData.name = a.name), (o.name = s)),
            Q(o, a),
            a.extensions && q(n, o, a),
            void 0 !== a.matrix)
          ) {
            const e = new i.kn4();
            (e.fromArray(a.matrix), o.applyMatrix4(e));
          } else
            (void 0 !== a.translation && o.position.fromArray(a.translation),
              void 0 !== a.rotation && o.quaternion.fromArray(a.rotation),
              void 0 !== a.scale && o.scale.fromArray(a.scale));
          if (r.associations.has(o)) {
            if (void 0 !== a.mesh && r.meshCache.refs[a.mesh] > 1) {
              const e = r.associations.get(o);
              r.associations.set(o, {
                ...e,
              });
            }
          } else r.associations.set(o, {});
          return ((r.associations.get(o).nodes = e), o);
        })),
        this.nodeCache[e]
      );
    }
    loadScene(e) {
      const t = this.extensions,
        n = this.json.scenes[e],
        r = this,
        a = new i.YJl();
      (n.name && (a.name = r.createUniqueName(n.name)), Q(a, n), n.extensions && q(t, a, n));
      const s = n.nodes || [],
        o = [];
      for (let e = 0, t = s.length; e < t; e++) o.push(r.getDependency("node", s[e]));
      return Promise.all(o).then(function (e) {
        for (let t = 0, n = e.length; t < n; t++) a.add(e[t]);
        return (
          (r.associations = ((e) => {
            const t = new Map();
            for (const [e, n] of r.associations) (e instanceof i.imn || e instanceof i.gPd) && t.set(e, n);
            return (
              e.traverse((e) => {
                const n = r.associations.get(e);
                null != n && t.set(e, n);
              }),
              t
            );
          })(a)),
          a
        );
      });
    }
    _createAnimationTracks(e, t, n, r, a) {
      const s = [],
        o = e.name ? e.name : e.uuid,
        l = [];
      let c;
      switch (
        (O[a.path] === O.weights
          ? e.traverse(function (e) {
              e.morphTargetInfluences && l.push(e.name ? e.name : e.uuid);
            })
          : l.push(o),
        O[a.path])
      ) {
        case O.weights:
          c = i.Hit;
          break;
        case O.rotation:
          c = i.MBL;
          break;
        case O.translation:
        case O.scale:
          c = i.RiT;
          break;
        default:
          if (1 === n.itemSize) c = i.Hit;
          else c = i.RiT;
      }
      const h = void 0 !== r.interpolation ? V[r.interpolation] : i.PJ3,
        d = this._getArrayFromAccessor(n);
      for (let e = 0, n = l.length; e < n; e++) {
        const n = new c(l[e] + "." + O[a.path], t.array, d, h);
        ("CUBICSPLINE" === r.interpolation && this._createCubicSplineTrackInterpolant(n), s.push(n));
      }
      return s;
    }
    _getArrayFromAccessor(e) {
      let t = e.array;
      if (e.normalized) {
        const e = Z(t.constructor),
          n = new Float32Array(t.length);
        for (let i = 0, r = t.length; i < r; i++) n[i] = t[i] * e;
        t = n;
      }
      return t;
    }
    _createCubicSplineTrackInterpolant(e) {
      ((e.createInterpolant = function (e) {
        return new (this instanceof i.MBL ? U : L)(this.times, this.values, this.getValueSize() / 3, e);
      }),
        (e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline = !0));
    }
  }
  function te(e, t, n) {
    const r = t.attributes,
      a = [];
    function s(t, i) {
      return n.getDependency("accessor", t).then(function (t) {
        e.setAttribute(i, t);
      });
    }
    for (const t in r) {
      const n = W[t] || t.toLowerCase();
      n in e.attributes || a.push(s(r[t], n));
    }
    if (void 0 !== t.indices && !e.index) {
      const i = n.getDependency("accessor", t.indices).then(function (t) {
        e.setIndex(t);
      });
      a.push(i);
    }
    return (
      i.ppV.workingColorSpace !== i.Zr2 &&
        "COLOR_0" in r &&
        console.warn(
          `THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${i.ppV.workingColorSpace}" not supported.`,
        ),
      Q(e, t),
      (function (e, t, n) {
        const r = t.attributes,
          a = new i.NRn();
        if (void 0 === r.POSITION) return;
        {
          const e = n.json.accessors[r.POSITION],
            t = e.min,
            s = e.max;
          if (void 0 === t || void 0 === s)
            return void console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");
          if ((a.set(new i.Pq0(t[0], t[1], t[2]), new i.Pq0(s[0], s[1], s[2])), e.normalized)) {
            const t = Z(D[e.componentType]);
            (a.min.multiplyScalar(t), a.max.multiplyScalar(t));
          }
        }
        const s = t.targets;
        if (void 0 !== s) {
          const e = new i.Pq0(),
            t = new i.Pq0();
          for (let i = 0, r = s.length; i < r; i++) {
            const r = s[i];
            if (void 0 !== r.POSITION) {
              const i = n.json.accessors[r.POSITION],
                a = i.min,
                s = i.max;
              if (void 0 !== a && void 0 !== s) {
                if (
                  (t.setX(Math.max(Math.abs(a[0]), Math.abs(s[0]))),
                  t.setY(Math.max(Math.abs(a[1]), Math.abs(s[1]))),
                  t.setZ(Math.max(Math.abs(a[2]), Math.abs(s[2]))),
                  i.normalized)
                ) {
                  const e = Z(D[i.componentType]);
                  t.multiplyScalar(e);
                }
                e.max(t);
              } else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");
            }
          }
          a.expandByVector(e);
        }
        e.boundingBox = a;
        const o = new i.iyt();
        (a.getCenter(o.center), (o.radius = a.min.distanceTo(a.max) / 2), (e.boundingSphere = o));
      })(e, t, n),
      Promise.all(a).then(function () {
        return void 0 !== t.targets
          ? (function (e, t, n) {
              let i = !1,
                r = !1,
                a = !1;
              for (let e = 0, n = t.length; e < n; e++) {
                const n = t[e];
                if (
                  (void 0 !== n.POSITION && (i = !0),
                  void 0 !== n.NORMAL && (r = !0),
                  void 0 !== n.COLOR_0 && (a = !0),
                  i && r && a)
                )
                  break;
              }
              if (!i && !r && !a) return Promise.resolve(e);
              const s = [],
                o = [],
                l = [];
              for (let c = 0, h = t.length; c < h; c++) {
                const h = t[c];
                if (i) {
                  const t = void 0 !== h.POSITION ? n.getDependency("accessor", h.POSITION) : e.attributes.position;
                  s.push(t);
                }
                if (r) {
                  const t = void 0 !== h.NORMAL ? n.getDependency("accessor", h.NORMAL) : e.attributes.normal;
                  o.push(t);
                }
                if (a) {
                  const t = void 0 !== h.COLOR_0 ? n.getDependency("accessor", h.COLOR_0) : e.attributes.color;
                  l.push(t);
                }
              }
              return Promise.all([Promise.all(s), Promise.all(o), Promise.all(l)]).then(function (t) {
                const n = t[0],
                  s = t[1],
                  o = t[2];
                return (
                  i && (e.morphAttributes.position = n),
                  r && (e.morphAttributes.normal = s),
                  a && (e.morphAttributes.color = o),
                  (e.morphTargetsRelative = !0),
                  e
                );
              });
            })(e, t.targets, n)
          : e;
      })
    );
  }
};

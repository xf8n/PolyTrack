export default (module, exports, require) => {
  "use strict";

  require.d(exports, {
    Ay: () => bn,
  });
  function i(e) {
    let t = e.length;
    for (; --t >= 0;) e[t] = 0;
  }
  const r = 256,
    a = 286,
    s = 30,
    o = 15,
    l = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0]),
    c = new Uint8Array([
      0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13,
    ]),
    h = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7]),
    d = new Uint8Array([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
    u = new Array(576);
  i(u);
  const f = new Array(60);
  i(f);
  const p = new Array(512);
  i(p);
  const g = new Array(256);
  i(g);
  const m = new Array(29);
  i(m);
  const v = new Array(s);
  function A(e, t, n, i, r) {
    ((this.static_tree = e),
      (this.extra_bits = t),
      (this.extra_base = n),
      (this.elems = i),
      (this.max_length = r),
      (this.has_stree = e && e.length));
  }
  let y, b, w;
  function x(e, t) {
    ((this.dyn_tree = e), (this.max_code = 0), (this.stat_desc = t));
  }
  i(v);
  const k = (e) => (e < 256 ? p[e] : p[256 + (e >>> 7)]),
    S = (e, t) => {
      ((e.pending_buf[e.pending++] = 255 & t), (e.pending_buf[e.pending++] = (t >>> 8) & 255));
    },
    T = (e, t, n) => {
      e.bi_valid > 16 - n
        ? ((e.bi_buf |= (t << e.bi_valid) & 65535),
          S(e, e.bi_buf),
          (e.bi_buf = t >> (16 - e.bi_valid)),
          (e.bi_valid += n - 16))
        : ((e.bi_buf |= (t << e.bi_valid) & 65535), (e.bi_valid += n));
    },
    E = (e, t, n) => {
      T(e, n[2 * t], n[2 * t + 1]);
    },
    M = (e, t) => {
      let n = 0;
      do {
        ((n |= 1 & e), (e >>>= 1), (n <<= 1));
      } while (--t > 0);
      return n >>> 1;
    },
    _ = (e, t, n) => {
      const i = new Array(16);
      let r,
        a,
        s = 0;
      for (r = 1; r <= o; r++) ((s = (s + n[r - 1]) << 1), (i[r] = s));
      for (a = 0; a <= t; a++) {
        let t = e[2 * a + 1];
        0 !== t && (e[2 * a] = M(i[t]++, t));
      }
    },
    C = (e) => {
      let t;
      for (t = 0; t < a; t++) e.dyn_ltree[2 * t] = 0;
      for (t = 0; t < s; t++) e.dyn_dtree[2 * t] = 0;
      for (t = 0; t < 19; t++) e.bl_tree[2 * t] = 0;
      ((e.dyn_ltree[512] = 1), (e.opt_len = e.static_len = 0), (e.sym_next = e.matches = 0));
    },
    R = (e) => {
      (e.bi_valid > 8 ? S(e, e.bi_buf) : e.bi_valid > 0 && (e.pending_buf[e.pending++] = e.bi_buf),
        (e.bi_buf = 0),
        (e.bi_valid = 0));
    },
    P = (e, t, n, i) => {
      const r = 2 * t,
        a = 2 * n;
      return e[r] < e[a] || (e[r] === e[a] && i[t] <= i[n]);
    },
    I = (e, t, n) => {
      const i = e.heap[n];
      let r = n << 1;
      for (
        ;
        r <= e.heap_len &&
        (r < e.heap_len && P(t, e.heap[r + 1], e.heap[r], e.depth) && r++, !P(t, i, e.heap[r], e.depth));
      )
        ((e.heap[n] = e.heap[r]), (n = r), (r <<= 1));
      e.heap[n] = i;
    },
    L = (e, t, n) => {
      let i,
        a,
        s,
        o,
        h = 0;
      if (0 !== e.sym_next)
        do {
          ((i = 255 & e.pending_buf[e.sym_buf + h++]),
            (i += (255 & e.pending_buf[e.sym_buf + h++]) << 8),
            (a = e.pending_buf[e.sym_buf + h++]),
            0 === i
              ? E(e, a, t)
              : ((s = g[a]),
                E(e, s + r + 1, t),
                (o = l[s]),
                0 !== o && ((a -= m[s]), T(e, a, o)),
                i--,
                (s = k(i)),
                E(e, s, n),
                (o = c[s]),
                0 !== o && ((i -= v[s]), T(e, i, o))));
        } while (h < e.sym_next);
      E(e, 256, t);
    },
    z = (e, t) => {
      const n = t.dyn_tree,
        i = t.stat_desc.static_tree,
        r = t.stat_desc.has_stree,
        a = t.stat_desc.elems;
      let s,
        l,
        c,
        h = -1;
      for (e.heap_len = 0, e.heap_max = 573, s = 0; s < a; s++)
        0 !== n[2 * s] ? ((e.heap[++e.heap_len] = h = s), (e.depth[s] = 0)) : (n[2 * s + 1] = 0);
      for (; e.heap_len < 2;)
        ((c = e.heap[++e.heap_len] = h < 2 ? ++h : 0),
          (n[2 * c] = 1),
          (e.depth[c] = 0),
          e.opt_len--,
          r && (e.static_len -= i[2 * c + 1]));
      for (t.max_code = h, s = e.heap_len >> 1; s >= 1; s--) I(e, n, s);
      c = a;
      do {
        ((s = e.heap[1]),
          (e.heap[1] = e.heap[e.heap_len--]),
          I(e, n, 1),
          (l = e.heap[1]),
          (e.heap[--e.heap_max] = s),
          (e.heap[--e.heap_max] = l),
          (n[2 * c] = n[2 * s] + n[2 * l]),
          (e.depth[c] = (e.depth[s] >= e.depth[l] ? e.depth[s] : e.depth[l]) + 1),
          (n[2 * s + 1] = n[2 * l + 1] = c),
          (e.heap[1] = c++),
          I(e, n, 1));
      } while (e.heap_len >= 2);
      ((e.heap[--e.heap_max] = e.heap[1]),
        ((e, t) => {
          const n = t.dyn_tree,
            i = t.max_code,
            r = t.stat_desc.static_tree,
            a = t.stat_desc.has_stree,
            s = t.stat_desc.extra_bits,
            l = t.stat_desc.extra_base,
            c = t.stat_desc.max_length;
          let h,
            d,
            u,
            f,
            p,
            g,
            m = 0;
          for (f = 0; f <= o; f++) e.bl_count[f] = 0;
          for (n[2 * e.heap[e.heap_max] + 1] = 0, h = e.heap_max + 1; h < 573; h++)
            ((d = e.heap[h]),
              (f = n[2 * n[2 * d + 1] + 1] + 1),
              f > c && ((f = c), m++),
              (n[2 * d + 1] = f),
              d > i ||
                (e.bl_count[f]++,
                (p = 0),
                d >= l && (p = s[d - l]),
                (g = n[2 * d]),
                (e.opt_len += g * (f + p)),
                a && (e.static_len += g * (r[2 * d + 1] + p))));
          if (0 !== m) {
            do {
              for (f = c - 1; 0 === e.bl_count[f];) f--;
              (e.bl_count[f]--, (e.bl_count[f + 1] += 2), e.bl_count[c]--, (m -= 2));
            } while (m > 0);
            for (f = c; 0 !== f; f--)
              for (d = e.bl_count[f]; 0 !== d;)
                ((u = e.heap[--h]),
                  u > i ||
                    (n[2 * u + 1] !== f && ((e.opt_len += (f - n[2 * u + 1]) * n[2 * u]), (n[2 * u + 1] = f)), d--));
          }
        })(e, t),
        _(n, h, e.bl_count));
    },
    U = (e, t, n) => {
      let i,
        r,
        a = -1,
        s = t[1],
        o = 0,
        l = 7,
        c = 4;
      for (0 === s && ((l = 138), (c = 3)), t[2 * (n + 1) + 1] = 65535, i = 0; i <= n; i++)
        ((r = s),
          (s = t[2 * (i + 1) + 1]),
          (++o < l && r === s) ||
            (o < c
              ? (e.bl_tree[2 * r] += o)
              : 0 !== r
                ? (r !== a && e.bl_tree[2 * r]++, e.bl_tree[32]++)
                : o <= 10
                  ? e.bl_tree[34]++
                  : e.bl_tree[36]++,
            (o = 0),
            (a = r),
            0 === s ? ((l = 138), (c = 3)) : r === s ? ((l = 6), (c = 3)) : ((l = 7), (c = 4))));
    },
    N = (e, t, n) => {
      let i,
        r,
        a = -1,
        s = t[1],
        o = 0,
        l = 7,
        c = 4;
      for (0 === s && ((l = 138), (c = 3)), i = 0; i <= n; i++)
        if (((r = s), (s = t[2 * (i + 1) + 1]), !(++o < l && r === s))) {
          if (o < c)
            do {
              E(e, r, e.bl_tree);
            } while (0 != --o);
          else
            0 !== r
              ? (r !== a && (E(e, r, e.bl_tree), o--), E(e, 16, e.bl_tree), T(e, o - 3, 2))
              : o <= 10
                ? (E(e, 17, e.bl_tree), T(e, o - 3, 3))
                : (E(e, 18, e.bl_tree), T(e, o - 11, 7));
          ((o = 0), (a = r), 0 === s ? ((l = 138), (c = 3)) : r === s ? ((l = 6), (c = 3)) : ((l = 7), (c = 4)));
        }
    };
  let D = !1;
  const B = (e, t, n, i) => {
    (T(e, 0 + (i ? 1 : 0), 3),
      R(e),
      S(e, n),
      S(e, ~n),
      n && e.pending_buf.set(e.window.subarray(t, t + n), e.pending),
      (e.pending += n));
  };
  var G = (e, t, n, i) => {
      let a,
        s,
        o = 0;
      (e.level > 0
        ? (2 === e.strm.data_type &&
            (e.strm.data_type = ((e) => {
              let t,
                n = 4093624447;
              for (t = 0; t <= 31; t++, n >>>= 1) if (1 & n && 0 !== e.dyn_ltree[2 * t]) return 0;
              if (0 !== e.dyn_ltree[18] || 0 !== e.dyn_ltree[20] || 0 !== e.dyn_ltree[26]) return 1;
              for (t = 32; t < r; t++) if (0 !== e.dyn_ltree[2 * t]) return 1;
              return 0;
            })(e)),
          z(e, e.l_desc),
          z(e, e.d_desc),
          (o = ((e) => {
            let t;
            for (
              U(e, e.dyn_ltree, e.l_desc.max_code), U(e, e.dyn_dtree, e.d_desc.max_code), z(e, e.bl_desc), t = 18;
              t >= 3 && 0 === e.bl_tree[2 * d[t] + 1];
              t--
            );
            return ((e.opt_len += 3 * (t + 1) + 5 + 5 + 4), t);
          })(e)),
          (a = (e.opt_len + 3 + 7) >>> 3),
          (s = (e.static_len + 3 + 7) >>> 3),
          s <= a && (a = s))
        : (a = s = n + 5),
        n + 4 <= a && -1 !== t
          ? B(e, t, n, i)
          : 4 === e.strategy || s === a
            ? (T(e, 2 + (i ? 1 : 0), 3), L(e, u, f))
            : (T(e, 4 + (i ? 1 : 0), 3),
              ((e, t, n, i) => {
                let r;
                for (T(e, t - 257, 5), T(e, n - 1, 5), T(e, i - 4, 4), r = 0; r < i; r++)
                  T(e, e.bl_tree[2 * d[r] + 1], 3);
                (N(e, e.dyn_ltree, t - 1), N(e, e.dyn_dtree, n - 1));
              })(e, e.l_desc.max_code + 1, e.d_desc.max_code + 1, o + 1),
              L(e, e.dyn_ltree, e.dyn_dtree)),
        C(e),
        i && R(e));
    },
    F = {
      _tr_init: (e) => {
        (D ||
          ((() => {
            let e, t, n, i, r;
            const d = new Array(16);
            for (n = 0, i = 0; i < 28; i++) for (m[i] = n, e = 0; e < 1 << l[i]; e++) g[n++] = i;
            for (g[n - 1] = i, r = 0, i = 0; i < 16; i++) for (v[i] = r, e = 0; e < 1 << c[i]; e++) p[r++] = i;
            for (r >>= 7; i < s; i++) for (v[i] = r << 7, e = 0; e < 1 << (c[i] - 7); e++) p[256 + r++] = i;
            for (t = 0; t <= o; t++) d[t] = 0;
            for (e = 0; e <= 143;) ((u[2 * e + 1] = 8), e++, d[8]++);
            for (; e <= 255;) ((u[2 * e + 1] = 9), e++, d[9]++);
            for (; e <= 279;) ((u[2 * e + 1] = 7), e++, d[7]++);
            for (; e <= 287;) ((u[2 * e + 1] = 8), e++, d[8]++);
            for (_(u, 287, d), e = 0; e < s; e++) ((f[2 * e + 1] = 5), (f[2 * e] = M(e, 5)));
            ((y = new A(u, l, 257, a, o)), (b = new A(f, c, 0, s, o)), (w = new A(new Array(0), h, 0, 19, 7)));
          })(),
          (D = !0)),
          (e.l_desc = new x(e.dyn_ltree, y)),
          (e.d_desc = new x(e.dyn_dtree, b)),
          (e.bl_desc = new x(e.bl_tree, w)),
          (e.bi_buf = 0),
          (e.bi_valid = 0),
          C(e));
      },
      _tr_stored_block: B,
      _tr_flush_block: G,
      _tr_tally: (e, t, n) => (
        (e.pending_buf[e.sym_buf + e.sym_next++] = t),
        (e.pending_buf[e.sym_buf + e.sym_next++] = t >> 8),
        (e.pending_buf[e.sym_buf + e.sym_next++] = n),
        0 === t ? e.dyn_ltree[2 * n]++ : (e.matches++, t--, e.dyn_ltree[2 * (g[n] + r + 1)]++, e.dyn_dtree[2 * k(t)]++),
        e.sym_next === e.sym_end
      ),
      _tr_align: (e) => {
        (T(e, 2, 3),
          E(e, 256, u),
          ((e) => {
            16 === e.bi_valid
              ? (S(e, e.bi_buf), (e.bi_buf = 0), (e.bi_valid = 0))
              : e.bi_valid >= 8 && ((e.pending_buf[e.pending++] = 255 & e.bi_buf), (e.bi_buf >>= 8), (e.bi_valid -= 8));
          })(e));
      },
    };
  var W = (e, t, n, i) => {
    let r = 65535 & e,
      a = (e >>> 16) & 65535,
      s = 0;
    for (; 0 !== n;) {
      ((s = n > 2e3 ? 2e3 : n), (n -= s));
      do {
        ((r = (r + t[i++]) | 0), (a = (a + r) | 0));
      } while (--s);
      ((r %= 65521), (a %= 65521));
    }
    return r | (a << 16);
  };
  const O = new Uint32Array(
    (() => {
      let e,
        t = [];
      for (var n = 0; n < 256; n++) {
        e = n;
        for (var i = 0; i < 8; i++) e = 1 & e ? 3988292384 ^ (e >>> 1) : e >>> 1;
        t[n] = e;
      }
      return t;
    })(),
  );
  var V = (e, t, n, i) => {
      const r = O,
        a = i + n;
      e ^= -1;
      for (let n = i; n < a; n++) e = (e >>> 8) ^ r[255 & (e ^ t[n])];
      return ~e;
    },
    H = {
      2: "need dictionary",
      1: "stream end",
      0: "",
      "-1": "file error",
      "-2": "stream error",
      "-3": "data error",
      "-4": "insufficient memory",
      "-5": "buffer error",
      "-6": "incompatible version",
    },
    j = {
      Z_NO_FLUSH: 0,
      Z_PARTIAL_FLUSH: 1,
      Z_SYNC_FLUSH: 2,
      Z_FULL_FLUSH: 3,
      Z_FINISH: 4,
      Z_BLOCK: 5,
      Z_TREES: 6,
      Z_OK: 0,
      Z_STREAM_END: 1,
      Z_NEED_DICT: 2,
      Z_ERRNO: -1,
      Z_STREAM_ERROR: -2,
      Z_DATA_ERROR: -3,
      Z_MEM_ERROR: -4,
      Z_BUF_ERROR: -5,
      Z_NO_COMPRESSION: 0,
      Z_BEST_SPEED: 1,
      Z_BEST_COMPRESSION: 9,
      Z_DEFAULT_COMPRESSION: -1,
      Z_FILTERED: 1,
      Z_HUFFMAN_ONLY: 2,
      Z_RLE: 3,
      Z_FIXED: 4,
      Z_DEFAULT_STRATEGY: 0,
      Z_BINARY: 0,
      Z_TEXT: 1,
      Z_UNKNOWN: 2,
      Z_DEFLATED: 8,
    };
  const { _tr_init: K, _tr_stored_block: q, _tr_flush_block: Q, _tr_tally: J, _tr_align: X } = F,
    {
      Z_NO_FLUSH: Y,
      Z_PARTIAL_FLUSH: Z,
      Z_FULL_FLUSH: $,
      Z_FINISH: ee,
      Z_BLOCK: te,
      Z_OK: ne,
      Z_STREAM_END: ie,
      Z_STREAM_ERROR: re,
      Z_DATA_ERROR: ae,
      Z_BUF_ERROR: se,
      Z_DEFAULT_COMPRESSION: oe,
      Z_FILTERED: le,
      Z_HUFFMAN_ONLY: ce,
      Z_RLE: he,
      Z_FIXED: de,
      Z_DEFAULT_STRATEGY: ue,
      Z_UNKNOWN: fe,
      Z_DEFLATED: pe,
    } = j,
    ge = 258,
    me = 262,
    ve = 42,
    Ae = 113,
    ye = 666,
    be = (e, t) => ((e.msg = H[t]), t),
    we = (e) => 2 * e - (e > 4 ? 9 : 0),
    xe = (e) => {
      let t = e.length;
      for (; --t >= 0;) e[t] = 0;
    },
    ke = (e) => {
      let t,
        n,
        i,
        r = e.w_size;
      ((t = e.hash_size), (i = t));
      do {
        ((n = e.head[--i]), (e.head[i] = n >= r ? n - r : 0));
      } while (--t);
      ((t = r), (i = t));
      do {
        ((n = e.prev[--i]), (e.prev[i] = n >= r ? n - r : 0));
      } while (--t);
    };
  let Se = (e, t, n) => ((t << e.hash_shift) ^ n) & e.hash_mask;
  const Te = (e) => {
      const t = e.state;
      let n = t.pending;
      (n > e.avail_out && (n = e.avail_out),
        0 !== n &&
          (e.output.set(t.pending_buf.subarray(t.pending_out, t.pending_out + n), e.next_out),
          (e.next_out += n),
          (t.pending_out += n),
          (e.total_out += n),
          (e.avail_out -= n),
          (t.pending -= n),
          0 === t.pending && (t.pending_out = 0)));
    },
    Ee = (e, t) => {
      (Q(e, e.block_start >= 0 ? e.block_start : -1, e.strstart - e.block_start, t),
        (e.block_start = e.strstart),
        Te(e.strm));
    },
    Me = (e, t) => {
      e.pending_buf[e.pending++] = t;
    },
    _e = (e, t) => {
      ((e.pending_buf[e.pending++] = (t >>> 8) & 255), (e.pending_buf[e.pending++] = 255 & t));
    },
    Ce = (e, t, n, i) => {
      let r = e.avail_in;
      return (
        r > i && (r = i),
        0 === r
          ? 0
          : ((e.avail_in -= r),
            t.set(e.input.subarray(e.next_in, e.next_in + r), n),
            1 === e.state.wrap
              ? (e.adler = W(e.adler, t, r, n))
              : 2 === e.state.wrap && (e.adler = V(e.adler, t, r, n)),
            (e.next_in += r),
            (e.total_in += r),
            r)
      );
    },
    Re = (e, t) => {
      let n,
        i,
        r = e.max_chain_length,
        a = e.strstart,
        s = e.prev_length,
        o = e.nice_match;
      const l = e.strstart > e.w_size - me ? e.strstart - (e.w_size - me) : 0,
        c = e.window,
        h = e.w_mask,
        d = e.prev,
        u = e.strstart + ge;
      let f = c[a + s - 1],
        p = c[a + s];
      (e.prev_length >= e.good_match && (r >>= 2), o > e.lookahead && (o = e.lookahead));
      do {
        if (((n = t), c[n + s] === p && c[n + s - 1] === f && c[n] === c[a] && c[++n] === c[a + 1])) {
          ((a += 2), n++);
          do {} while (
            c[++a] === c[++n] &&
            c[++a] === c[++n] &&
            c[++a] === c[++n] &&
            c[++a] === c[++n] &&
            c[++a] === c[++n] &&
            c[++a] === c[++n] &&
            c[++a] === c[++n] &&
            c[++a] === c[++n] &&
            a < u
          );
          if (((i = ge - (u - a)), (a = u - ge), i > s)) {
            if (((e.match_start = t), (s = i), i >= o)) break;
            ((f = c[a + s - 1]), (p = c[a + s]));
          }
        }
      } while ((t = d[t & h]) > l && 0 != --r);
      return s <= e.lookahead ? s : e.lookahead;
    },
    Pe = (e) => {
      const t = e.w_size;
      let n, i, r;
      do {
        if (
          ((i = e.window_size - e.lookahead - e.strstart),
          e.strstart >= t + (t - me) &&
            (e.window.set(e.window.subarray(t, t + t - i), 0),
            (e.match_start -= t),
            (e.strstart -= t),
            (e.block_start -= t),
            e.insert > e.strstart && (e.insert = e.strstart),
            ke(e),
            (i += t)),
          0 === e.strm.avail_in)
        )
          break;
        if (((n = Ce(e.strm, e.window, e.strstart + e.lookahead, i)), (e.lookahead += n), e.lookahead + e.insert >= 3))
          for (
            r = e.strstart - e.insert, e.ins_h = e.window[r], e.ins_h = Se(e, e.ins_h, e.window[r + 1]);
            e.insert &&
            ((e.ins_h = Se(e, e.ins_h, e.window[r + 3 - 1])),
            (e.prev[r & e.w_mask] = e.head[e.ins_h]),
            (e.head[e.ins_h] = r),
            r++,
            e.insert--,
            !(e.lookahead + e.insert < 3));
          );
      } while (e.lookahead < me && 0 !== e.strm.avail_in);
    },
    Ie = (e, t) => {
      let n,
        i,
        r,
        a = e.pending_buf_size - 5 > e.w_size ? e.w_size : e.pending_buf_size - 5,
        s = 0,
        o = e.strm.avail_in;
      do {
        if (((n = 65535), (r = (e.bi_valid + 42) >> 3), e.strm.avail_out < r)) break;
        if (
          ((r = e.strm.avail_out - r),
          (i = e.strstart - e.block_start),
          n > i + e.strm.avail_in && (n = i + e.strm.avail_in),
          n > r && (n = r),
          n < a && ((0 === n && t !== ee) || t === Y || n !== i + e.strm.avail_in))
        )
          break;
        ((s = t === ee && n === i + e.strm.avail_in ? 1 : 0),
          q(e, 0, 0, s),
          (e.pending_buf[e.pending - 4] = n),
          (e.pending_buf[e.pending - 3] = n >> 8),
          (e.pending_buf[e.pending - 2] = ~n),
          (e.pending_buf[e.pending - 1] = ~n >> 8),
          Te(e.strm),
          i &&
            (i > n && (i = n),
            e.strm.output.set(e.window.subarray(e.block_start, e.block_start + i), e.strm.next_out),
            (e.strm.next_out += i),
            (e.strm.avail_out -= i),
            (e.strm.total_out += i),
            (e.block_start += i),
            (n -= i)),
          n &&
            (Ce(e.strm, e.strm.output, e.strm.next_out, n),
            (e.strm.next_out += n),
            (e.strm.avail_out -= n),
            (e.strm.total_out += n)));
      } while (0 === s);
      return (
        (o -= e.strm.avail_in),
        o &&
          (o >= e.w_size
            ? ((e.matches = 2),
              e.window.set(e.strm.input.subarray(e.strm.next_in - e.w_size, e.strm.next_in), 0),
              (e.strstart = e.w_size),
              (e.insert = e.strstart))
            : (e.window_size - e.strstart <= o &&
                ((e.strstart -= e.w_size),
                e.window.set(e.window.subarray(e.w_size, e.w_size + e.strstart), 0),
                e.matches < 2 && e.matches++,
                e.insert > e.strstart && (e.insert = e.strstart)),
              e.window.set(e.strm.input.subarray(e.strm.next_in - o, e.strm.next_in), e.strstart),
              (e.strstart += o),
              (e.insert += o > e.w_size - e.insert ? e.w_size - e.insert : o)),
          (e.block_start = e.strstart)),
        e.high_water < e.strstart && (e.high_water = e.strstart),
        s
          ? 4
          : t !== Y && t !== ee && 0 === e.strm.avail_in && e.strstart === e.block_start
            ? 2
            : ((r = e.window_size - e.strstart),
              e.strm.avail_in > r &&
                e.block_start >= e.w_size &&
                ((e.block_start -= e.w_size),
                (e.strstart -= e.w_size),
                e.window.set(e.window.subarray(e.w_size, e.w_size + e.strstart), 0),
                e.matches < 2 && e.matches++,
                (r += e.w_size),
                e.insert > e.strstart && (e.insert = e.strstart)),
              r > e.strm.avail_in && (r = e.strm.avail_in),
              r &&
                (Ce(e.strm, e.window, e.strstart, r),
                (e.strstart += r),
                (e.insert += r > e.w_size - e.insert ? e.w_size - e.insert : r)),
              e.high_water < e.strstart && (e.high_water = e.strstart),
              (r = (e.bi_valid + 42) >> 3),
              (r = e.pending_buf_size - r > 65535 ? 65535 : e.pending_buf_size - r),
              (a = r > e.w_size ? e.w_size : r),
              (i = e.strstart - e.block_start),
              (i >= a || ((i || t === ee) && t !== Y && 0 === e.strm.avail_in && i <= r)) &&
                ((n = i > r ? r : i),
                (s = t === ee && 0 === e.strm.avail_in && n === i ? 1 : 0),
                q(e, e.block_start, n, s),
                (e.block_start += n),
                Te(e.strm)),
              s ? 3 : 1)
      );
    },
    Le = (e, t) => {
      let n, i;
      for (;;) {
        if (e.lookahead < me) {
          if ((Pe(e), e.lookahead < me && t === Y)) return 1;
          if (0 === e.lookahead) break;
        }
        if (
          ((n = 0),
          e.lookahead >= 3 &&
            ((e.ins_h = Se(e, e.ins_h, e.window[e.strstart + 3 - 1])),
            (n = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h]),
            (e.head[e.ins_h] = e.strstart)),
          0 !== n && e.strstart - n <= e.w_size - me && (e.match_length = Re(e, n)),
          e.match_length >= 3)
        ) {
          if (
            ((i = J(e, e.strstart - e.match_start, e.match_length - 3)),
            (e.lookahead -= e.match_length),
            e.match_length <= e.max_lazy_match && e.lookahead >= 3)
          ) {
            e.match_length--;
            do {
              (e.strstart++,
                (e.ins_h = Se(e, e.ins_h, e.window[e.strstart + 3 - 1])),
                (n = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h]),
                (e.head[e.ins_h] = e.strstart));
            } while (0 != --e.match_length);
            e.strstart++;
          } else
            ((e.strstart += e.match_length),
              (e.match_length = 0),
              (e.ins_h = e.window[e.strstart]),
              (e.ins_h = Se(e, e.ins_h, e.window[e.strstart + 1])));
        } else ((i = J(e, 0, e.window[e.strstart])), e.lookahead--, e.strstart++);
        if (i && (Ee(e, !1), 0 === e.strm.avail_out)) return 1;
      }
      return (
        (e.insert = e.strstart < 2 ? e.strstart : 2),
        t === ee
          ? (Ee(e, !0), 0 === e.strm.avail_out ? 3 : 4)
          : e.sym_next && (Ee(e, !1), 0 === e.strm.avail_out)
            ? 1
            : 2
      );
    },
    ze = (e, t) => {
      let n, i, r;
      for (;;) {
        if (e.lookahead < me) {
          if ((Pe(e), e.lookahead < me && t === Y)) return 1;
          if (0 === e.lookahead) break;
        }
        if (
          ((n = 0),
          e.lookahead >= 3 &&
            ((e.ins_h = Se(e, e.ins_h, e.window[e.strstart + 3 - 1])),
            (n = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h]),
            (e.head[e.ins_h] = e.strstart)),
          (e.prev_length = e.match_length),
          (e.prev_match = e.match_start),
          (e.match_length = 2),
          0 !== n &&
            e.prev_length < e.max_lazy_match &&
            e.strstart - n <= e.w_size - me &&
            ((e.match_length = Re(e, n)),
            e.match_length <= 5 &&
              (e.strategy === le || (3 === e.match_length && e.strstart - e.match_start > 4096)) &&
              (e.match_length = 2)),
          e.prev_length >= 3 && e.match_length <= e.prev_length)
        ) {
          ((r = e.strstart + e.lookahead - 3),
            (i = J(e, e.strstart - 1 - e.prev_match, e.prev_length - 3)),
            (e.lookahead -= e.prev_length - 1),
            (e.prev_length -= 2));
          do {
            ++e.strstart <= r &&
              ((e.ins_h = Se(e, e.ins_h, e.window[e.strstart + 3 - 1])),
              (n = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h]),
              (e.head[e.ins_h] = e.strstart));
          } while (0 != --e.prev_length);
          if (((e.match_available = 0), (e.match_length = 2), e.strstart++, i && (Ee(e, !1), 0 === e.strm.avail_out)))
            return 1;
        } else if (e.match_available) {
          if (
            ((i = J(e, 0, e.window[e.strstart - 1])),
            i && Ee(e, !1),
            e.strstart++,
            e.lookahead--,
            0 === e.strm.avail_out)
          )
            return 1;
        } else ((e.match_available = 1), e.strstart++, e.lookahead--);
      }
      return (
        e.match_available && ((i = J(e, 0, e.window[e.strstart - 1])), (e.match_available = 0)),
        (e.insert = e.strstart < 2 ? e.strstart : 2),
        t === ee
          ? (Ee(e, !0), 0 === e.strm.avail_out ? 3 : 4)
          : e.sym_next && (Ee(e, !1), 0 === e.strm.avail_out)
            ? 1
            : 2
      );
    };
  function Ue(e, t, n, i, r) {
    ((this.good_length = e), (this.max_lazy = t), (this.nice_length = n), (this.max_chain = i), (this.func = r));
  }
  const Ne = [
    new Ue(0, 0, 0, 0, Ie),
    new Ue(4, 4, 8, 4, Le),
    new Ue(4, 5, 16, 8, Le),
    new Ue(4, 6, 32, 32, Le),
    new Ue(4, 4, 16, 16, ze),
    new Ue(8, 16, 32, 32, ze),
    new Ue(8, 16, 128, 128, ze),
    new Ue(8, 32, 128, 256, ze),
    new Ue(32, 128, 258, 1024, ze),
    new Ue(32, 258, 258, 4096, ze),
  ];
  function De() {
    ((this.strm = null),
      (this.status = 0),
      (this.pending_buf = null),
      (this.pending_buf_size = 0),
      (this.pending_out = 0),
      (this.pending = 0),
      (this.wrap = 0),
      (this.gzhead = null),
      (this.gzindex = 0),
      (this.method = pe),
      (this.last_flush = -1),
      (this.w_size = 0),
      (this.w_bits = 0),
      (this.w_mask = 0),
      (this.window = null),
      (this.window_size = 0),
      (this.prev = null),
      (this.head = null),
      (this.ins_h = 0),
      (this.hash_size = 0),
      (this.hash_bits = 0),
      (this.hash_mask = 0),
      (this.hash_shift = 0),
      (this.block_start = 0),
      (this.match_length = 0),
      (this.prev_match = 0),
      (this.match_available = 0),
      (this.strstart = 0),
      (this.match_start = 0),
      (this.lookahead = 0),
      (this.prev_length = 0),
      (this.max_chain_length = 0),
      (this.max_lazy_match = 0),
      (this.level = 0),
      (this.strategy = 0),
      (this.good_match = 0),
      (this.nice_match = 0),
      (this.dyn_ltree = new Uint16Array(1146)),
      (this.dyn_dtree = new Uint16Array(122)),
      (this.bl_tree = new Uint16Array(78)),
      xe(this.dyn_ltree),
      xe(this.dyn_dtree),
      xe(this.bl_tree),
      (this.l_desc = null),
      (this.d_desc = null),
      (this.bl_desc = null),
      (this.bl_count = new Uint16Array(16)),
      (this.heap = new Uint16Array(573)),
      xe(this.heap),
      (this.heap_len = 0),
      (this.heap_max = 0),
      (this.depth = new Uint16Array(573)),
      xe(this.depth),
      (this.sym_buf = 0),
      (this.lit_bufsize = 0),
      (this.sym_next = 0),
      (this.sym_end = 0),
      (this.opt_len = 0),
      (this.static_len = 0),
      (this.matches = 0),
      (this.insert = 0),
      (this.bi_buf = 0),
      (this.bi_valid = 0));
  }
  const Be = (e) => {
      if (!e) return 1;
      const t = e.state;
      return !t ||
        t.strm !== e ||
        (t.status !== ve &&
          57 !== t.status &&
          69 !== t.status &&
          73 !== t.status &&
          91 !== t.status &&
          103 !== t.status &&
          t.status !== Ae &&
          t.status !== ye)
        ? 1
        : 0;
    },
    Ge = (e) => {
      if (Be(e)) return be(e, re);
      ((e.total_in = e.total_out = 0), (e.data_type = fe));
      const t = e.state;
      return (
        (t.pending = 0),
        (t.pending_out = 0),
        t.wrap < 0 && (t.wrap = -t.wrap),
        (t.status = 2 === t.wrap ? 57 : t.wrap ? ve : Ae),
        (e.adler = 2 === t.wrap ? 0 : 1),
        (t.last_flush = -2),
        K(t),
        ne
      );
    },
    Fe = (e) => {
      const t = Ge(e);
      var n;
      return (
        t === ne &&
          (((n = e.state).window_size = 2 * n.w_size),
          xe(n.head),
          (n.max_lazy_match = Ne[n.level].max_lazy),
          (n.good_match = Ne[n.level].good_length),
          (n.nice_match = Ne[n.level].nice_length),
          (n.max_chain_length = Ne[n.level].max_chain),
          (n.strstart = 0),
          (n.block_start = 0),
          (n.lookahead = 0),
          (n.insert = 0),
          (n.match_length = n.prev_length = 2),
          (n.match_available = 0),
          (n.ins_h = 0)),
        t
      );
    },
    We = (e, t, n, i, r, a) => {
      if (!e) return re;
      let s = 1;
      if (
        (t === oe && (t = 6),
        i < 0 ? ((s = 0), (i = -i)) : i > 15 && ((s = 2), (i -= 16)),
        r < 1 || r > 9 || n !== pe || i < 8 || i > 15 || t < 0 || t > 9 || a < 0 || a > de || (8 === i && 1 !== s))
      )
        return be(e, re);
      8 === i && (i = 9);
      const o = new De();
      return (
        (e.state = o),
        (o.strm = e),
        (o.status = ve),
        (o.wrap = s),
        (o.gzhead = null),
        (o.w_bits = i),
        (o.w_size = 1 << o.w_bits),
        (o.w_mask = o.w_size - 1),
        (o.hash_bits = r + 7),
        (o.hash_size = 1 << o.hash_bits),
        (o.hash_mask = o.hash_size - 1),
        (o.hash_shift = ~~((o.hash_bits + 3 - 1) / 3)),
        (o.window = new Uint8Array(2 * o.w_size)),
        (o.head = new Uint16Array(o.hash_size)),
        (o.prev = new Uint16Array(o.w_size)),
        (o.lit_bufsize = 1 << (r + 6)),
        (o.pending_buf_size = 4 * o.lit_bufsize),
        (o.pending_buf = new Uint8Array(o.pending_buf_size)),
        (o.sym_buf = o.lit_bufsize),
        (o.sym_end = 3 * (o.lit_bufsize - 1)),
        (o.level = t),
        (o.strategy = a),
        (o.method = n),
        Fe(e)
      );
    };
  var Oe = {
    deflateInit: (e, t) => We(e, t, pe, 15, 8, ue),
    deflateInit2: We,
    deflateReset: Fe,
    deflateResetKeep: Ge,
    deflateSetHeader: (e, t) => (Be(e) || 2 !== e.state.wrap ? re : ((e.state.gzhead = t), ne)),
    deflate: (e, t) => {
      if (Be(e) || t > te || t < 0) return e ? be(e, re) : re;
      const n = e.state;
      if (!e.output || (0 !== e.avail_in && !e.input) || (n.status === ye && t !== ee))
        return be(e, 0 === e.avail_out ? se : re);
      const i = n.last_flush;
      if (((n.last_flush = t), 0 !== n.pending)) {
        if ((Te(e), 0 === e.avail_out)) return ((n.last_flush = -1), ne);
      } else if (0 === e.avail_in && we(t) <= we(i) && t !== ee) return be(e, se);
      if (n.status === ye && 0 !== e.avail_in) return be(e, se);
      if ((n.status === ve && 0 === n.wrap && (n.status = Ae), n.status === ve)) {
        let t = (pe + ((n.w_bits - 8) << 4)) << 8,
          i = -1;
        if (
          ((i = n.strategy >= ce || n.level < 2 ? 0 : n.level < 6 ? 1 : 6 === n.level ? 2 : 3),
          (t |= i << 6),
          0 !== n.strstart && (t |= 32),
          (t += 31 - (t % 31)),
          _e(n, t),
          0 !== n.strstart && (_e(n, e.adler >>> 16), _e(n, 65535 & e.adler)),
          (e.adler = 1),
          (n.status = Ae),
          Te(e),
          0 !== n.pending)
        )
          return ((n.last_flush = -1), ne);
      }
      if (57 === n.status)
        if (((e.adler = 0), Me(n, 31), Me(n, 139), Me(n, 8), n.gzhead))
          (Me(
            n,
            (n.gzhead.text ? 1 : 0) +
              (n.gzhead.hcrc ? 2 : 0) +
              (n.gzhead.extra ? 4 : 0) +
              (n.gzhead.name ? 8 : 0) +
              (n.gzhead.comment ? 16 : 0),
          ),
            Me(n, 255 & n.gzhead.time),
            Me(n, (n.gzhead.time >> 8) & 255),
            Me(n, (n.gzhead.time >> 16) & 255),
            Me(n, (n.gzhead.time >> 24) & 255),
            Me(n, 9 === n.level ? 2 : n.strategy >= ce || n.level < 2 ? 4 : 0),
            Me(n, 255 & n.gzhead.os),
            n.gzhead.extra &&
              n.gzhead.extra.length &&
              (Me(n, 255 & n.gzhead.extra.length), Me(n, (n.gzhead.extra.length >> 8) & 255)),
            n.gzhead.hcrc && (e.adler = V(e.adler, n.pending_buf, n.pending, 0)),
            (n.gzindex = 0),
            (n.status = 69));
        else if (
          (Me(n, 0),
          Me(n, 0),
          Me(n, 0),
          Me(n, 0),
          Me(n, 0),
          Me(n, 9 === n.level ? 2 : n.strategy >= ce || n.level < 2 ? 4 : 0),
          Me(n, 3),
          (n.status = Ae),
          Te(e),
          0 !== n.pending)
        )
          return ((n.last_flush = -1), ne);
      if (69 === n.status) {
        if (n.gzhead.extra) {
          let t = n.pending,
            i = (65535 & n.gzhead.extra.length) - n.gzindex;
          for (; n.pending + i > n.pending_buf_size;) {
            let r = n.pending_buf_size - n.pending;
            if (
              (n.pending_buf.set(n.gzhead.extra.subarray(n.gzindex, n.gzindex + r), n.pending),
              (n.pending = n.pending_buf_size),
              n.gzhead.hcrc && n.pending > t && (e.adler = V(e.adler, n.pending_buf, n.pending - t, t)),
              (n.gzindex += r),
              Te(e),
              0 !== n.pending)
            )
              return ((n.last_flush = -1), ne);
            ((t = 0), (i -= r));
          }
          let r = new Uint8Array(n.gzhead.extra);
          (n.pending_buf.set(r.subarray(n.gzindex, n.gzindex + i), n.pending),
            (n.pending += i),
            n.gzhead.hcrc && n.pending > t && (e.adler = V(e.adler, n.pending_buf, n.pending - t, t)),
            (n.gzindex = 0));
        }
        n.status = 73;
      }
      if (73 === n.status) {
        if (n.gzhead.name) {
          let t,
            i = n.pending;
          do {
            if (n.pending === n.pending_buf_size) {
              if (
                (n.gzhead.hcrc && n.pending > i && (e.adler = V(e.adler, n.pending_buf, n.pending - i, i)),
                Te(e),
                0 !== n.pending)
              )
                return ((n.last_flush = -1), ne);
              i = 0;
            }
            ((t = n.gzindex < n.gzhead.name.length ? 255 & n.gzhead.name.charCodeAt(n.gzindex++) : 0), Me(n, t));
          } while (0 !== t);
          (n.gzhead.hcrc && n.pending > i && (e.adler = V(e.adler, n.pending_buf, n.pending - i, i)), (n.gzindex = 0));
        }
        n.status = 91;
      }
      if (91 === n.status) {
        if (n.gzhead.comment) {
          let t,
            i = n.pending;
          do {
            if (n.pending === n.pending_buf_size) {
              if (
                (n.gzhead.hcrc && n.pending > i && (e.adler = V(e.adler, n.pending_buf, n.pending - i, i)),
                Te(e),
                0 !== n.pending)
              )
                return ((n.last_flush = -1), ne);
              i = 0;
            }
            ((t = n.gzindex < n.gzhead.comment.length ? 255 & n.gzhead.comment.charCodeAt(n.gzindex++) : 0), Me(n, t));
          } while (0 !== t);
          n.gzhead.hcrc && n.pending > i && (e.adler = V(e.adler, n.pending_buf, n.pending - i, i));
        }
        n.status = 103;
      }
      if (103 === n.status) {
        if (n.gzhead.hcrc) {
          if (n.pending + 2 > n.pending_buf_size && (Te(e), 0 !== n.pending)) return ((n.last_flush = -1), ne);
          (Me(n, 255 & e.adler), Me(n, (e.adler >> 8) & 255), (e.adler = 0));
        }
        if (((n.status = Ae), Te(e), 0 !== n.pending)) return ((n.last_flush = -1), ne);
      }
      if (0 !== e.avail_in || 0 !== n.lookahead || (t !== Y && n.status !== ye)) {
        let i =
          0 === n.level
            ? Ie(n, t)
            : n.strategy === ce
              ? ((e, t) => {
                  let n;
                  for (;;) {
                    if (0 === e.lookahead && (Pe(e), 0 === e.lookahead)) {
                      if (t === Y) return 1;
                      break;
                    }
                    if (
                      ((e.match_length = 0),
                      (n = J(e, 0, e.window[e.strstart])),
                      e.lookahead--,
                      e.strstart++,
                      n && (Ee(e, !1), 0 === e.strm.avail_out))
                    )
                      return 1;
                  }
                  return (
                    (e.insert = 0),
                    t === ee
                      ? (Ee(e, !0), 0 === e.strm.avail_out ? 3 : 4)
                      : e.sym_next && (Ee(e, !1), 0 === e.strm.avail_out)
                        ? 1
                        : 2
                  );
                })(n, t)
              : n.strategy === he
                ? ((e, t) => {
                    let n, i, r, a;
                    const s = e.window;
                    for (;;) {
                      if (e.lookahead <= ge) {
                        if ((Pe(e), e.lookahead <= ge && t === Y)) return 1;
                        if (0 === e.lookahead) break;
                      }
                      if (
                        ((e.match_length = 0),
                        e.lookahead >= 3 &&
                          e.strstart > 0 &&
                          ((r = e.strstart - 1), (i = s[r]), i === s[++r] && i === s[++r] && i === s[++r]))
                      ) {
                        a = e.strstart + ge;
                        do {} while (
                          i === s[++r] &&
                          i === s[++r] &&
                          i === s[++r] &&
                          i === s[++r] &&
                          i === s[++r] &&
                          i === s[++r] &&
                          i === s[++r] &&
                          i === s[++r] &&
                          r < a
                        );
                        ((e.match_length = ge - (a - r)),
                          e.match_length > e.lookahead && (e.match_length = e.lookahead));
                      }
                      if (
                        (e.match_length >= 3
                          ? ((n = J(e, 1, e.match_length - 3)),
                            (e.lookahead -= e.match_length),
                            (e.strstart += e.match_length),
                            (e.match_length = 0))
                          : ((n = J(e, 0, e.window[e.strstart])), e.lookahead--, e.strstart++),
                        n && (Ee(e, !1), 0 === e.strm.avail_out))
                      )
                        return 1;
                    }
                    return (
                      (e.insert = 0),
                      t === ee
                        ? (Ee(e, !0), 0 === e.strm.avail_out ? 3 : 4)
                        : e.sym_next && (Ee(e, !1), 0 === e.strm.avail_out)
                          ? 1
                          : 2
                    );
                  })(n, t)
                : Ne[n.level].func(n, t);
        if (((3 !== i && 4 !== i) || (n.status = ye), 1 === i || 3 === i))
          return (0 === e.avail_out && (n.last_flush = -1), ne);
        if (
          2 === i &&
          (t === Z
            ? X(n)
            : t !== te &&
              (q(n, 0, 0, !1),
              t === $ && (xe(n.head), 0 === n.lookahead && ((n.strstart = 0), (n.block_start = 0), (n.insert = 0)))),
          Te(e),
          0 === e.avail_out)
        )
          return ((n.last_flush = -1), ne);
      }
      return t !== ee
        ? ne
        : n.wrap <= 0
          ? ie
          : (2 === n.wrap
              ? (Me(n, 255 & e.adler),
                Me(n, (e.adler >> 8) & 255),
                Me(n, (e.adler >> 16) & 255),
                Me(n, (e.adler >> 24) & 255),
                Me(n, 255 & e.total_in),
                Me(n, (e.total_in >> 8) & 255),
                Me(n, (e.total_in >> 16) & 255),
                Me(n, (e.total_in >> 24) & 255))
              : (_e(n, e.adler >>> 16), _e(n, 65535 & e.adler)),
            Te(e),
            n.wrap > 0 && (n.wrap = -n.wrap),
            0 !== n.pending ? ne : ie);
    },
    deflateEnd: (e) => {
      if (Be(e)) return re;
      const t = e.state.status;
      return ((e.state = null), t === Ae ? be(e, ae) : ne);
    },
    deflateSetDictionary: (e, t) => {
      let n = t.length;
      if (Be(e)) return re;
      const i = e.state,
        r = i.wrap;
      if (2 === r || (1 === r && i.status !== ve) || i.lookahead) return re;
      if ((1 === r && (e.adler = W(e.adler, t, n, 0)), (i.wrap = 0), n >= i.w_size)) {
        0 === r && (xe(i.head), (i.strstart = 0), (i.block_start = 0), (i.insert = 0));
        let e = new Uint8Array(i.w_size);
        (e.set(t.subarray(n - i.w_size, n), 0), (t = e), (n = i.w_size));
      }
      const a = e.avail_in,
        s = e.next_in,
        o = e.input;
      for (e.avail_in = n, e.next_in = 0, e.input = t, Pe(i); i.lookahead >= 3;) {
        let e = i.strstart,
          t = i.lookahead - 2;
        do {
          ((i.ins_h = Se(i, i.ins_h, i.window[e + 3 - 1])),
            (i.prev[e & i.w_mask] = i.head[i.ins_h]),
            (i.head[i.ins_h] = e),
            e++);
        } while (--t);
        ((i.strstart = e), (i.lookahead = 2), Pe(i));
      }
      return (
        (i.strstart += i.lookahead),
        (i.block_start = i.strstart),
        (i.insert = i.lookahead),
        (i.lookahead = 0),
        (i.match_length = i.prev_length = 2),
        (i.match_available = 0),
        (e.next_in = s),
        (e.input = o),
        (e.avail_in = a),
        (i.wrap = r),
        ne
      );
    },
    deflateInfo: "pako deflate (from Nodeca project)",
  };
  const Ve = (e, t) => Object.prototype.hasOwnProperty.call(e, t);
  var He = function (e) {
      const t = Array.prototype.slice.call(arguments, 1);
      for (; t.length;) {
        const n = t.shift();
        if (n) {
          if ("object" != typeof n) throw new TypeError(n + "must be non-object");
          for (const t in n) Ve(n, t) && (e[t] = n[t]);
        }
      }
      return e;
    },
    je = (e) => {
      let t = 0;
      for (let n = 0, i = e.length; n < i; n++) t += e[n].length;
      const n = new Uint8Array(t);
      for (let t = 0, i = 0, r = e.length; t < r; t++) {
        let r = e[t];
        (n.set(r, i), (i += r.length));
      }
      return n;
    };
  let Ke = !0;
  try {
    String.fromCharCode.apply(null, new Uint8Array(1));
  } catch (e) {
    Ke = !1;
  }
  const qe = new Uint8Array(256);
  for (let e = 0; e < 256; e++) qe[e] = e >= 252 ? 6 : e >= 248 ? 5 : e >= 240 ? 4 : e >= 224 ? 3 : e >= 192 ? 2 : 1;
  qe[254] = qe[254] = 1;
  var Qe = (e) => {
      if ("function" == typeof TextEncoder && TextEncoder.prototype.encode) return new TextEncoder().encode(e);
      let t,
        n,
        i,
        r,
        a,
        s = e.length,
        o = 0;
      for (r = 0; r < s; r++)
        ((n = e.charCodeAt(r)),
          55296 == (64512 & n) &&
            r + 1 < s &&
            ((i = e.charCodeAt(r + 1)), 56320 == (64512 & i) && ((n = 65536 + ((n - 55296) << 10) + (i - 56320)), r++)),
          (o += n < 128 ? 1 : n < 2048 ? 2 : n < 65536 ? 3 : 4));
      for (t = new Uint8Array(o), a = 0, r = 0; a < o; r++)
        ((n = e.charCodeAt(r)),
          55296 == (64512 & n) &&
            r + 1 < s &&
            ((i = e.charCodeAt(r + 1)), 56320 == (64512 & i) && ((n = 65536 + ((n - 55296) << 10) + (i - 56320)), r++)),
          n < 128
            ? (t[a++] = n)
            : n < 2048
              ? ((t[a++] = 192 | (n >>> 6)), (t[a++] = 128 | (63 & n)))
              : n < 65536
                ? ((t[a++] = 224 | (n >>> 12)), (t[a++] = 128 | ((n >>> 6) & 63)), (t[a++] = 128 | (63 & n)))
                : ((t[a++] = 240 | (n >>> 18)),
                  (t[a++] = 128 | ((n >>> 12) & 63)),
                  (t[a++] = 128 | ((n >>> 6) & 63)),
                  (t[a++] = 128 | (63 & n))));
      return t;
    },
    Je = (e, t) => {
      const n = t || e.length;
      if ("function" == typeof TextDecoder && TextDecoder.prototype.decode)
        return new TextDecoder().decode(e.subarray(0, t));
      let i, r;
      const a = new Array(2 * n);
      for (r = 0, i = 0; i < n;) {
        let t = e[i++];
        if (t < 128) {
          a[r++] = t;
          continue;
        }
        let s = qe[t];
        if (s > 4) ((a[r++] = 65533), (i += s - 1));
        else {
          for (t &= 2 === s ? 31 : 3 === s ? 15 : 7; s > 1 && i < n;) ((t = (t << 6) | (63 & e[i++])), s--);
          s > 1
            ? (a[r++] = 65533)
            : t < 65536
              ? (a[r++] = t)
              : ((t -= 65536), (a[r++] = 55296 | ((t >> 10) & 1023)), (a[r++] = 56320 | (1023 & t)));
        }
      }
      return ((e, t) => {
        if (t < 65534 && e.subarray && Ke)
          return String.fromCharCode.apply(null, e.length === t ? e : e.subarray(0, t));
        let n = "";
        for (let i = 0; i < t; i++) n += String.fromCharCode(e[i]);
        return n;
      })(a, r);
    },
    Xe = (e, t) => {
      (t = t || e.length) > e.length && (t = e.length);
      let n = t - 1;
      for (; n >= 0 && 128 == (192 & e[n]);) n--;
      return n < 0 || 0 === n ? t : n + qe[e[n]] > t ? n : t;
    };
  var Ye = function () {
    ((this.input = null),
      (this.next_in = 0),
      (this.avail_in = 0),
      (this.total_in = 0),
      (this.output = null),
      (this.next_out = 0),
      (this.avail_out = 0),
      (this.total_out = 0),
      (this.msg = ""),
      (this.state = null),
      (this.data_type = 2),
      (this.adler = 0));
  };
  const Ze = Object.prototype.toString,
    {
      Z_NO_FLUSH: $e,
      Z_SYNC_FLUSH: et,
      Z_FULL_FLUSH: tt,
      Z_FINISH: nt,
      Z_OK: it,
      Z_STREAM_END: rt,
      Z_DEFAULT_COMPRESSION: at,
      Z_DEFAULT_STRATEGY: st,
      Z_DEFLATED: ot,
    } = j;
  function lt(e) {
    this.options = He(
      {
        level: at,
        method: ot,
        chunkSize: 16384,
        windowBits: 15,
        memLevel: 8,
        strategy: st,
      },
      e || {},
    );
    let t = this.options;
    (t.raw && t.windowBits > 0
      ? (t.windowBits = -t.windowBits)
      : t.gzip && t.windowBits > 0 && t.windowBits < 16 && (t.windowBits += 16),
      (this.err = 0),
      (this.msg = ""),
      (this.ended = !1),
      (this.chunks = []),
      (this.strm = new Ye()),
      (this.strm.avail_out = 0));
    let n = Oe.deflateInit2(this.strm, t.level, t.method, t.windowBits, t.memLevel, t.strategy);
    if (n !== it) throw new Error(H[n]);
    if ((t.header && Oe.deflateSetHeader(this.strm, t.header), t.dictionary)) {
      let e;
      if (
        ((e =
          "string" == typeof t.dictionary
            ? Qe(t.dictionary)
            : "[object ArrayBuffer]" === Ze.call(t.dictionary)
              ? new Uint8Array(t.dictionary)
              : t.dictionary),
        (n = Oe.deflateSetDictionary(this.strm, e)),
        n !== it)
      )
        throw new Error(H[n]);
      this._dict_set = !0;
    }
  }
  function ct(e, t) {
    const n = new lt(t);
    if ((n.push(e, !0), n.err)) throw n.msg || H[n.err];
    return n.result;
  }
  ((lt.prototype.push = function (e, t) {
    const n = this.strm,
      i = this.options.chunkSize;
    let r, a;
    if (this.ended) return !1;
    for (
      a = t === ~~t ? t : !0 === t ? nt : $e,
        "string" == typeof e
          ? (n.input = Qe(e))
          : "[object ArrayBuffer]" === Ze.call(e)
            ? (n.input = new Uint8Array(e))
            : (n.input = e),
        n.next_in = 0,
        n.avail_in = n.input.length;
      ;
    )
      if (
        (0 === n.avail_out && ((n.output = new Uint8Array(i)), (n.next_out = 0), (n.avail_out = i)),
        (a === et || a === tt) && n.avail_out <= 6)
      )
        (this.onData(n.output.subarray(0, n.next_out)), (n.avail_out = 0));
      else {
        if (((r = Oe.deflate(n, a)), r === rt))
          return (
            n.next_out > 0 && this.onData(n.output.subarray(0, n.next_out)),
            (r = Oe.deflateEnd(this.strm)),
            this.onEnd(r),
            (this.ended = !0),
            r === it
          );
        if (0 !== n.avail_out) {
          if (a > 0 && n.next_out > 0) (this.onData(n.output.subarray(0, n.next_out)), (n.avail_out = 0));
          else if (0 === n.avail_in) break;
        } else this.onData(n.output);
      }
    return !0;
  }),
    (lt.prototype.onData = function (e) {
      this.chunks.push(e);
    }),
    (lt.prototype.onEnd = function (e) {
      (e === it && (this.result = je(this.chunks)), (this.chunks = []), (this.err = e), (this.msg = this.strm.msg));
    }));
  var ht = {
    Deflate: lt,
    deflate: ct,
    deflateRaw: function (e, t) {
      return (((t = t || {}).raw = !0), ct(e, t));
    },
    gzip: function (e, t) {
      return (((t = t || {}).gzip = !0), ct(e, t));
    },
    constants: j,
  };
  const dt = 16209;
  var ut = function (e, t) {
    let n, i, r, a, s, o, l, c, h, d, u, f, p, g, m, v, A, y, b, w, x, k, S, T;
    const E = e.state;
    ((n = e.next_in),
      (S = e.input),
      (i = n + (e.avail_in - 5)),
      (r = e.next_out),
      (T = e.output),
      (a = r - (t - e.avail_out)),
      (s = r + (e.avail_out - 257)),
      (o = E.dmax),
      (l = E.wsize),
      (c = E.whave),
      (h = E.wnext),
      (d = E.window),
      (u = E.hold),
      (f = E.bits),
      (p = E.lencode),
      (g = E.distcode),
      (m = (1 << E.lenbits) - 1),
      (v = (1 << E.distbits) - 1));
    e: do {
      (f < 15 && ((u += S[n++] << f), (f += 8), (u += S[n++] << f), (f += 8)), (A = p[u & m]));
      t: for (;;) {
        if (((y = A >>> 24), (u >>>= y), (f -= y), (y = (A >>> 16) & 255), 0 === y)) T[r++] = 65535 & A;
        else {
          if (!(16 & y)) {
            if (64 & y) {
              if (32 & y) {
                E.mode = 16191;
                break e;
              }
              ((e.msg = "invalid literal/length code"), (E.mode = dt));
              break e;
            }
            A = p[(65535 & A) + (u & ((1 << y) - 1))];
            continue t;
          }
          for (
            b = 65535 & A,
              y &= 15,
              y && (f < y && ((u += S[n++] << f), (f += 8)), (b += u & ((1 << y) - 1)), (u >>>= y), (f -= y)),
              f < 15 && ((u += S[n++] << f), (f += 8), (u += S[n++] << f), (f += 8)),
              A = g[u & v];
            ;
          ) {
            if (((y = A >>> 24), (u >>>= y), (f -= y), (y = (A >>> 16) & 255), 16 & y)) {
              if (
                ((w = 65535 & A),
                (y &= 15),
                f < y && ((u += S[n++] << f), (f += 8), f < y && ((u += S[n++] << f), (f += 8))),
                (w += u & ((1 << y) - 1)),
                w > o)
              ) {
                ((e.msg = "invalid distance too far back"), (E.mode = dt));
                break e;
              }
              if (((u >>>= y), (f -= y), (y = r - a), w > y)) {
                if (((y = w - y), y > c && E.sane)) {
                  ((e.msg = "invalid distance too far back"), (E.mode = dt));
                  break e;
                }
                if (((x = 0), (k = d), 0 === h)) {
                  if (((x += l - y), y < b)) {
                    b -= y;
                    do {
                      T[r++] = d[x++];
                    } while (--y);
                    ((x = r - w), (k = T));
                  }
                } else if (h < y) {
                  if (((x += l + h - y), (y -= h), y < b)) {
                    b -= y;
                    do {
                      T[r++] = d[x++];
                    } while (--y);
                    if (((x = 0), h < b)) {
                      ((y = h), (b -= y));
                      do {
                        T[r++] = d[x++];
                      } while (--y);
                      ((x = r - w), (k = T));
                    }
                  }
                } else if (((x += h - y), y < b)) {
                  b -= y;
                  do {
                    T[r++] = d[x++];
                  } while (--y);
                  ((x = r - w), (k = T));
                }
                for (; b > 2;) ((T[r++] = k[x++]), (T[r++] = k[x++]), (T[r++] = k[x++]), (b -= 3));
                b && ((T[r++] = k[x++]), b > 1 && (T[r++] = k[x++]));
              } else {
                x = r - w;
                do {
                  ((T[r++] = T[x++]), (T[r++] = T[x++]), (T[r++] = T[x++]), (b -= 3));
                } while (b > 2);
                b && ((T[r++] = T[x++]), b > 1 && (T[r++] = T[x++]));
              }
              break;
            }
            if (64 & y) {
              ((e.msg = "invalid distance code"), (E.mode = dt));
              break e;
            }
            A = g[(65535 & A) + (u & ((1 << y) - 1))];
          }
        }
        break;
      }
    } while (n < i && r < s);
    ((b = f >> 3),
      (n -= b),
      (f -= b << 3),
      (u &= (1 << f) - 1),
      (e.next_in = n),
      (e.next_out = r),
      (e.avail_in = n < i ? i - n + 5 : 5 - (n - i)),
      (e.avail_out = r < s ? s - r + 257 : 257 - (r - s)),
      (E.hold = u),
      (E.bits = f));
  };
  const ft = 15,
    pt = new Uint16Array([
      3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258,
      0, 0,
    ]),
    gt = new Uint8Array([
      16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 18, 18, 18, 18, 19, 19, 19, 19, 20, 20, 20, 20, 21, 21, 21, 21,
      16, 72, 78,
    ]),
    mt = new Uint16Array([
      1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145,
      8193, 12289, 16385, 24577, 0, 0,
    ]),
    vt = new Uint8Array([
      16, 16, 16, 16, 17, 17, 18, 18, 19, 19, 20, 20, 21, 21, 22, 22, 23, 23, 24, 24, 25, 25, 26, 26, 27, 27, 28, 28,
      29, 29, 64, 64,
    ]);
  var At = (e, t, n, i, r, a, s, o) => {
    const l = o.bits;
    let c,
      h,
      d,
      u,
      f,
      p,
      g = 0,
      m = 0,
      v = 0,
      A = 0,
      y = 0,
      b = 0,
      w = 0,
      x = 0,
      k = 0,
      S = 0,
      T = null;
    const E = new Uint16Array(16),
      M = new Uint16Array(16);
    let _,
      C,
      R,
      P = null;
    for (g = 0; g <= ft; g++) E[g] = 0;
    for (m = 0; m < i; m++) E[t[n + m]]++;
    for (y = l, A = ft; A >= 1 && 0 === E[A]; A--);
    if ((y > A && (y = A), 0 === A)) return ((r[a++] = 20971520), (r[a++] = 20971520), (o.bits = 1), 0);
    for (v = 1; v < A && 0 === E[v]; v++);
    for (y < v && (y = v), x = 1, g = 1; g <= ft; g++) if (((x <<= 1), (x -= E[g]), x < 0)) return -1;
    if (x > 0 && (0 === e || 1 !== A)) return -1;
    for (M[1] = 0, g = 1; g < ft; g++) M[g + 1] = M[g] + E[g];
    for (m = 0; m < i; m++) 0 !== t[n + m] && (s[M[t[n + m]]++] = m);
    if (
      (0 === e ? ((T = P = s), (p = 20)) : 1 === e ? ((T = pt), (P = gt), (p = 257)) : ((T = mt), (P = vt), (p = 0)),
      (S = 0),
      (m = 0),
      (g = v),
      (f = a),
      (b = y),
      (w = 0),
      (d = -1),
      (k = 1 << y),
      (u = k - 1),
      (1 === e && k > 852) || (2 === e && k > 592))
    )
      return 1;
    for (;;) {
      ((_ = g - w),
        s[m] + 1 < p ? ((C = 0), (R = s[m])) : s[m] >= p ? ((C = P[s[m] - p]), (R = T[s[m] - p])) : ((C = 96), (R = 0)),
        (c = 1 << (g - w)),
        (h = 1 << b),
        (v = h));
      do {
        ((h -= c), (r[f + (S >> w) + h] = (_ << 24) | (C << 16) | R));
      } while (0 !== h);
      for (c = 1 << (g - 1); S & c;) c >>= 1;
      if ((0 !== c ? ((S &= c - 1), (S += c)) : (S = 0), m++, 0 == --E[g])) {
        if (g === A) break;
        g = t[n + s[m]];
      }
      if (g > y && (S & u) !== d) {
        for (0 === w && (w = y), f += v, b = g - w, x = 1 << b; b + w < A && ((x -= E[b + w]), !(x <= 0));)
          (b++, (x <<= 1));
        if (((k += 1 << b), (1 === e && k > 852) || (2 === e && k > 592))) return 1;
        ((d = S & u), (r[d] = (y << 24) | (b << 16) | (f - a)));
      }
    }
    return (0 !== S && (r[f + S] = ((g - w) << 24) | (64 << 16)), (o.bits = y), 0);
  };
  const {
      Z_FINISH: yt,
      Z_BLOCK: bt,
      Z_TREES: wt,
      Z_OK: xt,
      Z_STREAM_END: kt,
      Z_NEED_DICT: St,
      Z_STREAM_ERROR: Tt,
      Z_DATA_ERROR: Et,
      Z_MEM_ERROR: Mt,
      Z_BUF_ERROR: _t,
      Z_DEFLATED: Ct,
    } = j,
    Rt = 16180,
    Pt = 16190,
    It = 16191,
    Lt = 16192,
    zt = 16194,
    Ut = 16199,
    Nt = 16200,
    Dt = 16206,
    Bt = 16209,
    Gt = (e) => ((e >>> 24) & 255) + ((e >>> 8) & 65280) + ((65280 & e) << 8) + ((255 & e) << 24);
  function Ft() {
    ((this.strm = null),
      (this.mode = 0),
      (this.last = !1),
      (this.wrap = 0),
      (this.havedict = !1),
      (this.flags = 0),
      (this.dmax = 0),
      (this.check = 0),
      (this.total = 0),
      (this.head = null),
      (this.wbits = 0),
      (this.wsize = 0),
      (this.whave = 0),
      (this.wnext = 0),
      (this.window = null),
      (this.hold = 0),
      (this.bits = 0),
      (this.length = 0),
      (this.offset = 0),
      (this.extra = 0),
      (this.lencode = null),
      (this.distcode = null),
      (this.lenbits = 0),
      (this.distbits = 0),
      (this.ncode = 0),
      (this.nlen = 0),
      (this.ndist = 0),
      (this.have = 0),
      (this.next = null),
      (this.lens = new Uint16Array(320)),
      (this.work = new Uint16Array(288)),
      (this.lendyn = null),
      (this.distdyn = null),
      (this.sane = 0),
      (this.back = 0),
      (this.was = 0));
  }
  const Wt = (e) => {
      if (!e) return 1;
      const t = e.state;
      return !t || t.strm !== e || t.mode < Rt || t.mode > 16211 ? 1 : 0;
    },
    Ot = (e) => {
      if (Wt(e)) return Tt;
      const t = e.state;
      return (
        (e.total_in = e.total_out = t.total = 0),
        (e.msg = ""),
        t.wrap && (e.adler = 1 & t.wrap),
        (t.mode = Rt),
        (t.last = 0),
        (t.havedict = 0),
        (t.flags = -1),
        (t.dmax = 32768),
        (t.head = null),
        (t.hold = 0),
        (t.bits = 0),
        (t.lencode = t.lendyn = new Int32Array(852)),
        (t.distcode = t.distdyn = new Int32Array(592)),
        (t.sane = 1),
        (t.back = -1),
        xt
      );
    },
    Vt = (e) => {
      if (Wt(e)) return Tt;
      const t = e.state;
      return ((t.wsize = 0), (t.whave = 0), (t.wnext = 0), Ot(e));
    },
    Ht = (e, t) => {
      let n;
      if (Wt(e)) return Tt;
      const i = e.state;
      return (
        t < 0 ? ((n = 0), (t = -t)) : ((n = 5 + (t >> 4)), t < 48 && (t &= 15)),
        t && (t < 8 || t > 15)
          ? Tt
          : (null !== i.window && i.wbits !== t && (i.window = null), (i.wrap = n), (i.wbits = t), Vt(e))
      );
    },
    jt = (e, t) => {
      if (!e) return Tt;
      const n = new Ft();
      ((e.state = n), (n.strm = e), (n.window = null), (n.mode = Rt));
      const i = Ht(e, t);
      return (i !== xt && (e.state = null), i);
    };
  let Kt,
    qt,
    Qt = !0;
  const Jt = (e) => {
      if (Qt) {
        ((Kt = new Int32Array(512)), (qt = new Int32Array(32)));
        let t = 0;
        for (; t < 144;) e.lens[t++] = 8;
        for (; t < 256;) e.lens[t++] = 9;
        for (; t < 280;) e.lens[t++] = 7;
        for (; t < 288;) e.lens[t++] = 8;
        for (
          At(1, e.lens, 0, 288, Kt, 0, e.work, {
            bits: 9,
          }),
            t = 0;
          t < 32;
        )
          e.lens[t++] = 5;
        (At(2, e.lens, 0, 32, qt, 0, e.work, {
          bits: 5,
        }),
          (Qt = !1));
      }
      ((e.lencode = Kt), (e.lenbits = 9), (e.distcode = qt), (e.distbits = 5));
    },
    Xt = (e, t, n, i) => {
      let r;
      const a = e.state;
      return (
        null === a.window &&
          ((a.wsize = 1 << a.wbits), (a.wnext = 0), (a.whave = 0), (a.window = new Uint8Array(a.wsize))),
        i >= a.wsize
          ? (a.window.set(t.subarray(n - a.wsize, n), 0), (a.wnext = 0), (a.whave = a.wsize))
          : ((r = a.wsize - a.wnext),
            r > i && (r = i),
            a.window.set(t.subarray(n - i, n - i + r), a.wnext),
            (i -= r)
              ? (a.window.set(t.subarray(n - i, n), 0), (a.wnext = i), (a.whave = a.wsize))
              : ((a.wnext += r), a.wnext === a.wsize && (a.wnext = 0), a.whave < a.wsize && (a.whave += r))),
        0
      );
    };
  var Yt = {
    inflateReset: Vt,
    inflateReset2: Ht,
    inflateResetKeep: Ot,
    inflateInit: (e) => jt(e, 15),
    inflateInit2: jt,
    inflate: (e, t) => {
      let n,
        i,
        r,
        a,
        s,
        o,
        l,
        c,
        h,
        d,
        u,
        f,
        p,
        g,
        m,
        v,
        A,
        y,
        b,
        w,
        x,
        k,
        S = 0;
      const T = new Uint8Array(4);
      let E, M;
      const _ = new Uint8Array([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
      if (Wt(e) || !e.output || (!e.input && 0 !== e.avail_in)) return Tt;
      ((n = e.state),
        n.mode === It && (n.mode = Lt),
        (s = e.next_out),
        (r = e.output),
        (l = e.avail_out),
        (a = e.next_in),
        (i = e.input),
        (o = e.avail_in),
        (c = n.hold),
        (h = n.bits),
        (d = o),
        (u = l),
        (k = xt));
      e: for (;;)
        switch (n.mode) {
          case Rt:
            if (0 === n.wrap) {
              n.mode = Lt;
              break;
            }
            for (; h < 16;) {
              if (0 === o) break e;
              (o--, (c += i[a++] << h), (h += 8));
            }
            if (2 & n.wrap && 35615 === c) {
              (0 === n.wbits && (n.wbits = 15),
                (n.check = 0),
                (T[0] = 255 & c),
                (T[1] = (c >>> 8) & 255),
                (n.check = V(n.check, T, 2, 0)),
                (c = 0),
                (h = 0),
                (n.mode = 16181));
              break;
            }
            if ((n.head && (n.head.done = !1), !(1 & n.wrap) || (((255 & c) << 8) + (c >> 8)) % 31)) {
              ((e.msg = "incorrect header check"), (n.mode = Bt));
              break;
            }
            if ((15 & c) !== Ct) {
              ((e.msg = "unknown compression method"), (n.mode = Bt));
              break;
            }
            if (((c >>>= 4), (h -= 4), (x = 8 + (15 & c)), 0 === n.wbits && (n.wbits = x), x > 15 || x > n.wbits)) {
              ((e.msg = "invalid window size"), (n.mode = Bt));
              break;
            }
            ((n.dmax = 1 << n.wbits),
              (n.flags = 0),
              (e.adler = n.check = 1),
              (n.mode = 512 & c ? 16189 : It),
              (c = 0),
              (h = 0));
            break;
          case 16181:
            for (; h < 16;) {
              if (0 === o) break e;
              (o--, (c += i[a++] << h), (h += 8));
            }
            if (((n.flags = c), (255 & n.flags) !== Ct)) {
              ((e.msg = "unknown compression method"), (n.mode = Bt));
              break;
            }
            if (57344 & n.flags) {
              ((e.msg = "unknown header flags set"), (n.mode = Bt));
              break;
            }
            (n.head && (n.head.text = (c >> 8) & 1),
              512 & n.flags &&
                4 & n.wrap &&
                ((T[0] = 255 & c), (T[1] = (c >>> 8) & 255), (n.check = V(n.check, T, 2, 0))),
              (c = 0),
              (h = 0),
              (n.mode = 16182));
          case 16182:
            for (; h < 32;) {
              if (0 === o) break e;
              (o--, (c += i[a++] << h), (h += 8));
            }
            (n.head && (n.head.time = c),
              512 & n.flags &&
                4 & n.wrap &&
                ((T[0] = 255 & c),
                (T[1] = (c >>> 8) & 255),
                (T[2] = (c >>> 16) & 255),
                (T[3] = (c >>> 24) & 255),
                (n.check = V(n.check, T, 4, 0))),
              (c = 0),
              (h = 0),
              (n.mode = 16183));
          case 16183:
            for (; h < 16;) {
              if (0 === o) break e;
              (o--, (c += i[a++] << h), (h += 8));
            }
            (n.head && ((n.head.xflags = 255 & c), (n.head.os = c >> 8)),
              512 & n.flags &&
                4 & n.wrap &&
                ((T[0] = 255 & c), (T[1] = (c >>> 8) & 255), (n.check = V(n.check, T, 2, 0))),
              (c = 0),
              (h = 0),
              (n.mode = 16184));
          case 16184:
            if (1024 & n.flags) {
              for (; h < 16;) {
                if (0 === o) break e;
                (o--, (c += i[a++] << h), (h += 8));
              }
              ((n.length = c),
                n.head && (n.head.extra_len = c),
                512 & n.flags &&
                  4 & n.wrap &&
                  ((T[0] = 255 & c), (T[1] = (c >>> 8) & 255), (n.check = V(n.check, T, 2, 0))),
                (c = 0),
                (h = 0));
            } else n.head && (n.head.extra = null);
            n.mode = 16185;
          case 16185:
            if (
              1024 & n.flags &&
              ((f = n.length),
              f > o && (f = o),
              f &&
                (n.head &&
                  ((x = n.head.extra_len - n.length),
                  n.head.extra || (n.head.extra = new Uint8Array(n.head.extra_len)),
                  n.head.extra.set(i.subarray(a, a + f), x)),
                512 & n.flags && 4 & n.wrap && (n.check = V(n.check, i, f, a)),
                (o -= f),
                (a += f),
                (n.length -= f)),
              n.length)
            )
              break e;
            ((n.length = 0), (n.mode = 16186));
          case 16186:
            if (2048 & n.flags) {
              if (0 === o) break e;
              f = 0;
              do {
                ((x = i[a + f++]), n.head && x && n.length < 65536 && (n.head.name += String.fromCharCode(x)));
              } while (x && f < o);
              if ((512 & n.flags && 4 & n.wrap && (n.check = V(n.check, i, f, a)), (o -= f), (a += f), x)) break e;
            } else n.head && (n.head.name = null);
            ((n.length = 0), (n.mode = 16187));
          case 16187:
            if (4096 & n.flags) {
              if (0 === o) break e;
              f = 0;
              do {
                ((x = i[a + f++]), n.head && x && n.length < 65536 && (n.head.comment += String.fromCharCode(x)));
              } while (x && f < o);
              if ((512 & n.flags && 4 & n.wrap && (n.check = V(n.check, i, f, a)), (o -= f), (a += f), x)) break e;
            } else n.head && (n.head.comment = null);
            n.mode = 16188;
          case 16188:
            if (512 & n.flags) {
              for (; h < 16;) {
                if (0 === o) break e;
                (o--, (c += i[a++] << h), (h += 8));
              }
              if (4 & n.wrap && c !== (65535 & n.check)) {
                ((e.msg = "header crc mismatch"), (n.mode = Bt));
                break;
              }
              ((c = 0), (h = 0));
            }
            (n.head && ((n.head.hcrc = (n.flags >> 9) & 1), (n.head.done = !0)),
              (e.adler = n.check = 0),
              (n.mode = It));
            break;
          case 16189:
            for (; h < 32;) {
              if (0 === o) break e;
              (o--, (c += i[a++] << h), (h += 8));
            }
            ((e.adler = n.check = Gt(c)), (c = 0), (h = 0), (n.mode = Pt));
          case Pt:
            if (0 === n.havedict)
              return (
                (e.next_out = s),
                (e.avail_out = l),
                (e.next_in = a),
                (e.avail_in = o),
                (n.hold = c),
                (n.bits = h),
                St
              );
            ((e.adler = n.check = 1), (n.mode = It));
          case It:
            if (t === bt || t === wt) break e;
          case Lt:
            if (n.last) {
              ((c >>>= 7 & h), (h -= 7 & h), (n.mode = Dt));
              break;
            }
            for (; h < 3;) {
              if (0 === o) break e;
              (o--, (c += i[a++] << h), (h += 8));
            }
            switch (((n.last = 1 & c), (c >>>= 1), (h -= 1), 3 & c)) {
              case 0:
                n.mode = 16193;
                break;
              case 1:
                if ((Jt(n), (n.mode = Ut), t === wt)) {
                  ((c >>>= 2), (h -= 2));
                  break e;
                }
                break;
              case 2:
                n.mode = 16196;
                break;
              case 3:
                ((e.msg = "invalid block type"), (n.mode = Bt));
            }
            ((c >>>= 2), (h -= 2));
            break;
          case 16193:
            for (c >>>= 7 & h, h -= 7 & h; h < 32;) {
              if (0 === o) break e;
              (o--, (c += i[a++] << h), (h += 8));
            }
            if ((65535 & c) != ((c >>> 16) ^ 65535)) {
              ((e.msg = "invalid stored block lengths"), (n.mode = Bt));
              break;
            }
            if (((n.length = 65535 & c), (c = 0), (h = 0), (n.mode = zt), t === wt)) break e;
          case zt:
            n.mode = 16195;
          case 16195:
            if (((f = n.length), f)) {
              if ((f > o && (f = o), f > l && (f = l), 0 === f)) break e;
              (r.set(i.subarray(a, a + f), s), (o -= f), (a += f), (l -= f), (s += f), (n.length -= f));
              break;
            }
            n.mode = It;
            break;
          case 16196:
            for (; h < 14;) {
              if (0 === o) break e;
              (o--, (c += i[a++] << h), (h += 8));
            }
            if (
              ((n.nlen = 257 + (31 & c)),
              (c >>>= 5),
              (h -= 5),
              (n.ndist = 1 + (31 & c)),
              (c >>>= 5),
              (h -= 5),
              (n.ncode = 4 + (15 & c)),
              (c >>>= 4),
              (h -= 4),
              n.nlen > 286 || n.ndist > 30)
            ) {
              ((e.msg = "too many length or distance symbols"), (n.mode = Bt));
              break;
            }
            ((n.have = 0), (n.mode = 16197));
          case 16197:
            for (; n.have < n.ncode;) {
              for (; h < 3;) {
                if (0 === o) break e;
                (o--, (c += i[a++] << h), (h += 8));
              }
              ((n.lens[_[n.have++]] = 7 & c), (c >>>= 3), (h -= 3));
            }
            for (; n.have < 19;) n.lens[_[n.have++]] = 0;
            if (
              ((n.lencode = n.lendyn),
              (n.lenbits = 7),
              (E = {
                bits: n.lenbits,
              }),
              (k = At(0, n.lens, 0, 19, n.lencode, 0, n.work, E)),
              (n.lenbits = E.bits),
              k)
            ) {
              ((e.msg = "invalid code lengths set"), (n.mode = Bt));
              break;
            }
            ((n.have = 0), (n.mode = 16198));
          case 16198:
            for (; n.have < n.nlen + n.ndist;) {
              for (
                ;
                (S = n.lencode[c & ((1 << n.lenbits) - 1)]),
                  (m = S >>> 24),
                  (v = (S >>> 16) & 255),
                  (A = 65535 & S),
                  !(m <= h);
              ) {
                if (0 === o) break e;
                (o--, (c += i[a++] << h), (h += 8));
              }
              if (A < 16) ((c >>>= m), (h -= m), (n.lens[n.have++] = A));
              else {
                if (16 === A) {
                  for (M = m + 2; h < M;) {
                    if (0 === o) break e;
                    (o--, (c += i[a++] << h), (h += 8));
                  }
                  if (((c >>>= m), (h -= m), 0 === n.have)) {
                    ((e.msg = "invalid bit length repeat"), (n.mode = Bt));
                    break;
                  }
                  ((x = n.lens[n.have - 1]), (f = 3 + (3 & c)), (c >>>= 2), (h -= 2));
                } else if (17 === A) {
                  for (M = m + 3; h < M;) {
                    if (0 === o) break e;
                    (o--, (c += i[a++] << h), (h += 8));
                  }
                  ((c >>>= m), (h -= m), (x = 0), (f = 3 + (7 & c)), (c >>>= 3), (h -= 3));
                } else {
                  for (M = m + 7; h < M;) {
                    if (0 === o) break e;
                    (o--, (c += i[a++] << h), (h += 8));
                  }
                  ((c >>>= m), (h -= m), (x = 0), (f = 11 + (127 & c)), (c >>>= 7), (h -= 7));
                }
                if (n.have + f > n.nlen + n.ndist) {
                  ((e.msg = "invalid bit length repeat"), (n.mode = Bt));
                  break;
                }
                for (; f--;) n.lens[n.have++] = x;
              }
            }
            if (n.mode === Bt) break;
            if (0 === n.lens[256]) {
              ((e.msg = "invalid code -- missing end-of-block"), (n.mode = Bt));
              break;
            }
            if (
              ((n.lenbits = 9),
              (E = {
                bits: n.lenbits,
              }),
              (k = At(1, n.lens, 0, n.nlen, n.lencode, 0, n.work, E)),
              (n.lenbits = E.bits),
              k)
            ) {
              ((e.msg = "invalid literal/lengths set"), (n.mode = Bt));
              break;
            }
            if (
              ((n.distbits = 6),
              (n.distcode = n.distdyn),
              (E = {
                bits: n.distbits,
              }),
              (k = At(2, n.lens, n.nlen, n.ndist, n.distcode, 0, n.work, E)),
              (n.distbits = E.bits),
              k)
            ) {
              ((e.msg = "invalid distances set"), (n.mode = Bt));
              break;
            }
            if (((n.mode = Ut), t === wt)) break e;
          case Ut:
            n.mode = Nt;
          case Nt:
            if (o >= 6 && l >= 258) {
              ((e.next_out = s),
                (e.avail_out = l),
                (e.next_in = a),
                (e.avail_in = o),
                (n.hold = c),
                (n.bits = h),
                ut(e, u),
                (s = e.next_out),
                (r = e.output),
                (l = e.avail_out),
                (a = e.next_in),
                (i = e.input),
                (o = e.avail_in),
                (c = n.hold),
                (h = n.bits),
                n.mode === It && (n.back = -1));
              break;
            }
            for (
              n.back = 0;
              (S = n.lencode[c & ((1 << n.lenbits) - 1)]),
                (m = S >>> 24),
                (v = (S >>> 16) & 255),
                (A = 65535 & S),
                !(m <= h);
            ) {
              if (0 === o) break e;
              (o--, (c += i[a++] << h), (h += 8));
            }
            if (v && !(240 & v)) {
              for (
                y = m, b = v, w = A;
                (S = n.lencode[w + ((c & ((1 << (y + b)) - 1)) >> y)]),
                  (m = S >>> 24),
                  (v = (S >>> 16) & 255),
                  (A = 65535 & S),
                  !(y + m <= h);
              ) {
                if (0 === o) break e;
                (o--, (c += i[a++] << h), (h += 8));
              }
              ((c >>>= y), (h -= y), (n.back += y));
            }
            if (((c >>>= m), (h -= m), (n.back += m), (n.length = A), 0 === v)) {
              n.mode = 16205;
              break;
            }
            if (32 & v) {
              ((n.back = -1), (n.mode = It));
              break;
            }
            if (64 & v) {
              ((e.msg = "invalid literal/length code"), (n.mode = Bt));
              break;
            }
            ((n.extra = 15 & v), (n.mode = 16201));
          case 16201:
            if (n.extra) {
              for (M = n.extra; h < M;) {
                if (0 === o) break e;
                (o--, (c += i[a++] << h), (h += 8));
              }
              ((n.length += c & ((1 << n.extra) - 1)), (c >>>= n.extra), (h -= n.extra), (n.back += n.extra));
            }
            ((n.was = n.length), (n.mode = 16202));
          case 16202:
            for (
              ;
              (S = n.distcode[c & ((1 << n.distbits) - 1)]),
                (m = S >>> 24),
                (v = (S >>> 16) & 255),
                (A = 65535 & S),
                !(m <= h);
            ) {
              if (0 === o) break e;
              (o--, (c += i[a++] << h), (h += 8));
            }
            if (!(240 & v)) {
              for (
                y = m, b = v, w = A;
                (S = n.distcode[w + ((c & ((1 << (y + b)) - 1)) >> y)]),
                  (m = S >>> 24),
                  (v = (S >>> 16) & 255),
                  (A = 65535 & S),
                  !(y + m <= h);
              ) {
                if (0 === o) break e;
                (o--, (c += i[a++] << h), (h += 8));
              }
              ((c >>>= y), (h -= y), (n.back += y));
            }
            if (((c >>>= m), (h -= m), (n.back += m), 64 & v)) {
              ((e.msg = "invalid distance code"), (n.mode = Bt));
              break;
            }
            ((n.offset = A), (n.extra = 15 & v), (n.mode = 16203));
          case 16203:
            if (n.extra) {
              for (M = n.extra; h < M;) {
                if (0 === o) break e;
                (o--, (c += i[a++] << h), (h += 8));
              }
              ((n.offset += c & ((1 << n.extra) - 1)), (c >>>= n.extra), (h -= n.extra), (n.back += n.extra));
            }
            if (n.offset > n.dmax) {
              ((e.msg = "invalid distance too far back"), (n.mode = Bt));
              break;
            }
            n.mode = 16204;
          case 16204:
            if (0 === l) break e;
            if (((f = u - l), n.offset > f)) {
              if (((f = n.offset - f), f > n.whave && n.sane)) {
                ((e.msg = "invalid distance too far back"), (n.mode = Bt));
                break;
              }
              (f > n.wnext ? ((f -= n.wnext), (p = n.wsize - f)) : (p = n.wnext - f),
                f > n.length && (f = n.length),
                (g = n.window));
            } else ((g = r), (p = s - n.offset), (f = n.length));
            (f > l && (f = l), (l -= f), (n.length -= f));
            do {
              r[s++] = g[p++];
            } while (--f);
            0 === n.length && (n.mode = Nt);
            break;
          case 16205:
            if (0 === l) break e;
            ((r[s++] = n.length), l--, (n.mode = Nt));
            break;
          case Dt:
            if (n.wrap) {
              for (; h < 32;) {
                if (0 === o) break e;
                (o--, (c |= i[a++] << h), (h += 8));
              }
              if (
                ((u -= l),
                (e.total_out += u),
                (n.total += u),
                4 & n.wrap && u && (e.adler = n.check = n.flags ? V(n.check, r, u, s - u) : W(n.check, r, u, s - u)),
                (u = l),
                4 & n.wrap && (n.flags ? c : Gt(c)) !== n.check)
              ) {
                ((e.msg = "incorrect data check"), (n.mode = Bt));
                break;
              }
              ((c = 0), (h = 0));
            }
            n.mode = 16207;
          case 16207:
            if (n.wrap && n.flags) {
              for (; h < 32;) {
                if (0 === o) break e;
                (o--, (c += i[a++] << h), (h += 8));
              }
              if (4 & n.wrap && c !== (4294967295 & n.total)) {
                ((e.msg = "incorrect length check"), (n.mode = Bt));
                break;
              }
              ((c = 0), (h = 0));
            }
            n.mode = 16208;
          case 16208:
            k = kt;
            break e;
          case Bt:
            k = Et;
            break e;
          case 16210:
            return Mt;
          default:
            return Tt;
        }
      return (
        (e.next_out = s),
        (e.avail_out = l),
        (e.next_in = a),
        (e.avail_in = o),
        (n.hold = c),
        (n.bits = h),
        (n.wsize || (u !== e.avail_out && n.mode < Bt && (n.mode < Dt || t !== yt))) &&
          Xt(e, e.output, e.next_out, u - e.avail_out),
        (d -= e.avail_in),
        (u -= e.avail_out),
        (e.total_in += d),
        (e.total_out += u),
        (n.total += u),
        4 & n.wrap &&
          u &&
          (e.adler = n.check = n.flags ? V(n.check, r, u, e.next_out - u) : W(n.check, r, u, e.next_out - u)),
        (e.data_type =
          n.bits + (n.last ? 64 : 0) + (n.mode === It ? 128 : 0) + (n.mode === Ut || n.mode === zt ? 256 : 0)),
        ((0 === d && 0 === u) || t === yt) && k === xt && (k = _t),
        k
      );
    },
    inflateEnd: (e) => {
      if (Wt(e)) return Tt;
      let t = e.state;
      return (t.window && (t.window = null), (e.state = null), xt);
    },
    inflateGetHeader: (e, t) => {
      if (Wt(e)) return Tt;
      const n = e.state;
      return 2 & n.wrap ? ((n.head = t), (t.done = !1), xt) : Tt;
    },
    inflateSetDictionary: (e, t) => {
      const n = t.length;
      let i, r, a;
      return Wt(e)
        ? Tt
        : ((i = e.state),
          0 !== i.wrap && i.mode !== Pt
            ? Tt
            : i.mode === Pt && ((r = 1), (r = W(r, t, n, 0)), r !== i.check)
              ? Et
              : ((a = Xt(e, t, n, n)), a ? ((i.mode = 16210), Mt) : ((i.havedict = 1), xt)));
    },
    inflateInfo: "pako inflate (from Nodeca project)",
  };
  var Zt = function () {
    ((this.text = 0),
      (this.time = 0),
      (this.xflags = 0),
      (this.os = 0),
      (this.extra = null),
      (this.extra_len = 0),
      (this.name = ""),
      (this.comment = ""),
      (this.hcrc = 0),
      (this.done = !1));
  };
  const $t = Object.prototype.toString,
    {
      Z_NO_FLUSH: en,
      Z_FINISH: tn,
      Z_OK: nn,
      Z_STREAM_END: rn,
      Z_NEED_DICT: an,
      Z_STREAM_ERROR: sn,
      Z_DATA_ERROR: on,
      Z_MEM_ERROR: ln,
    } = j;
  function cn(e) {
    this.options = He(
      {
        chunkSize: 65536,
        windowBits: 15,
        to: "",
      },
      e || {},
    );
    const t = this.options;
    (t.raw &&
      t.windowBits >= 0 &&
      t.windowBits < 16 &&
      ((t.windowBits = -t.windowBits), 0 === t.windowBits && (t.windowBits = -15)),
      !(t.windowBits >= 0 && t.windowBits < 16) || (e && e.windowBits) || (t.windowBits += 32),
      t.windowBits > 15 && t.windowBits < 48 && (15 & t.windowBits || (t.windowBits |= 15)),
      (this.err = 0),
      (this.msg = ""),
      (this.ended = !1),
      (this.chunks = []),
      (this.strm = new Ye()),
      (this.strm.avail_out = 0));
    let n = Yt.inflateInit2(this.strm, t.windowBits);
    if (n !== nn) throw new Error(H[n]);
    if (
      ((this.header = new Zt()),
      Yt.inflateGetHeader(this.strm, this.header),
      t.dictionary &&
        ("string" == typeof t.dictionary
          ? (t.dictionary = Qe(t.dictionary))
          : "[object ArrayBuffer]" === $t.call(t.dictionary) && (t.dictionary = new Uint8Array(t.dictionary)),
        t.raw && ((n = Yt.inflateSetDictionary(this.strm, t.dictionary)), n !== nn)))
    )
      throw new Error(H[n]);
  }
  function hn(e, t) {
    const n = new cn(t);
    if ((n.push(e), n.err)) throw n.msg || H[n.err];
    return n.result;
  }
  ((cn.prototype.push = function (e, t) {
    const n = this.strm,
      i = this.options.chunkSize,
      r = this.options.dictionary;
    let a, s, o;
    if (this.ended) return !1;
    for (
      s = t === ~~t ? t : !0 === t ? tn : en,
        "[object ArrayBuffer]" === $t.call(e) ? (n.input = new Uint8Array(e)) : (n.input = e),
        n.next_in = 0,
        n.avail_in = n.input.length;
      ;
    ) {
      for (
        0 === n.avail_out && ((n.output = new Uint8Array(i)), (n.next_out = 0), (n.avail_out = i)),
          a = Yt.inflate(n, s),
          a === an &&
            r &&
            ((a = Yt.inflateSetDictionary(n, r)), a === nn ? (a = Yt.inflate(n, s)) : a === on && (a = an));
        n.avail_in > 0 && a === rn && n.state.wrap > 0 && 0 !== e[n.next_in];
      )
        (Yt.inflateReset(n), (a = Yt.inflate(n, s)));
      switch (a) {
        case sn:
        case on:
        case an:
        case ln:
          return (this.onEnd(a), (this.ended = !0), !1);
      }
      if (((o = n.avail_out), n.next_out && (0 === n.avail_out || a === rn)))
        if ("string" === this.options.to) {
          let e = Xe(n.output, n.next_out),
            t = n.next_out - e,
            r = Je(n.output, e);
          ((n.next_out = t), (n.avail_out = i - t), t && n.output.set(n.output.subarray(e, e + t), 0), this.onData(r));
        } else this.onData(n.output.length === n.next_out ? n.output : n.output.subarray(0, n.next_out));
      if (a !== nn || 0 !== o) {
        if (a === rn) return ((a = Yt.inflateEnd(this.strm)), this.onEnd(a), (this.ended = !0), !0);
        if (0 === n.avail_in) break;
      }
    }
    return !0;
  }),
    (cn.prototype.onData = function (e) {
      this.chunks.push(e);
    }),
    (cn.prototype.onEnd = function (e) {
      (e === nn &&
        ("string" === this.options.to ? (this.result = this.chunks.join("")) : (this.result = je(this.chunks))),
        (this.chunks = []),
        (this.err = e),
        (this.msg = this.strm.msg));
    }));
  var dn = {
    Inflate: cn,
    inflate: hn,
    inflateRaw: function (e, t) {
      return (((t = t || {}).raw = !0), hn(e, t));
    },
    ungzip: hn,
    constants: j,
  };
  const { Deflate: un, deflate: fn, deflateRaw: pn, gzip: gn } = ht,
    { Inflate: mn, inflate: vn, inflateRaw: An, ungzip: yn } = dn;
  var bn = {
    Deflate: un,
    deflate: fn,
    deflateRaw: pn,
    gzip: gn,
    Inflate: mn,
    inflate: vn,
    inflateRaw: An,
    ungzip: yn,
    constants: j,
  };
};

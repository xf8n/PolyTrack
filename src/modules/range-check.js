export default (module, exports, require) => {
  "use strict";

  require.d(exports, {
    D: () => o,
    l: () => s,
  });
  const i = [
      "A",
      "B",
      "C",
      "D",
      "E",
      "F",
      "G",
      "H",
      "I",
      "J",
      "K",
      "L",
      "M",
      "N",
      "O",
      "P",
      "Q",
      "R",
      "S",
      "T",
      "U",
      "V",
      "W",
      "X",
      "Y",
      "Z",
      "a",
      "b",
      "c",
      "d",
      "e",
      "f",
      "g",
      "h",
      "i",
      "j",
      "k",
      "l",
      "m",
      "n",
      "o",
      "p",
      "q",
      "r",
      "s",
      "t",
      "u",
      "v",
      "w",
      "x",
      "y",
      "z",
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
    ],
    r = [
      -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1,
      -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 52, 53, 54, 55, 56, 57, 58, 59,
      60, 61, -1, -1, -1, -1, -1, -1, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21,
      22, 23, 24, 25, -1, -1, -1, -1, -1, -1, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43,
      44, 45, 46, 47, 48, 49, 50, 51,
    ],
    a = 30;
  function s(e) {
    let t = 0,
      n = "";
    for (; t < 8 * e.length;) {
      const r = l(e, t);
      let s;
      ((r & a) == a ? ((s = 31 & r), (t += 5)) : ((s = r), (t += 6)), (n += i[s]));
    }
    return n;
  }
  function o(e) {
    let t = 0;
    const n = [],
      i = e.length;
    for (let s = 0; s < i; s++) {
      const o = e.charCodeAt(s);
      if (o >= r.length) return null;
      const l = r[o];
      if (-1 == l) return null;
      (l & a) == a ? (c(n, t, 5, l, s == i - 1), (t += 5)) : (c(n, t, 6, l, s == i - 1), (t += 6));
    }
    return new Uint8Array(n);
  }
  function l(e, t) {
    if (t >= 8 * e.length) throw new Error("Out of range");
    const n = Math.floor(t / 8),
      i = e[n],
      r = t - 8 * n;
    if (r <= 2 || n >= e.length - 1) return (i & (63 << r)) >>> r;
    return ((i & (63 << r)) >>> r) | ((e[n + 1] & (63 >>> (8 - r))) << (8 - r));
  }
  function c(e, t, n, i, r) {
    const a = Math.floor(t / 8);
    for (; a >= e.length;) e.push(0);
    const s = t - 8 * a;
    if (((e[a] |= (i << s) & 255), s > 8 - n && !r)) {
      const t = a + 1;
      (t >= e.length && e.push(0), (e[t] |= i >> (8 - s)));
    }
  }
};

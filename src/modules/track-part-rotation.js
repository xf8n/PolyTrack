export default (module, exports, require) => {
  "use strict";

  require.d(exports, {
    Dr: () => c,
    hT: () => s,
    sR: () => o,
    yV: () => l,
  });
  var i = require(4922),
    r = require(7781);
  const a = [
    [
      new i.PTz(0, 0, 0, 1),
      new i.PTz(0, 0.7071067811865475, 0, 0.7071067811865476),
      new i.PTz(0, 1, 0, 0),
      new i.PTz(0, 0.7071067811865476, 0, -0.7071067811865475),
    ],
    [
      new i.PTz(0, 0, 1, 0),
      new i.PTz(0.7071067811865475, 0, 0.7071067811865476, 0),
      new i.PTz(1, 0, 0, 0),
      new i.PTz(0.7071067811865476, 0, -0.7071067811865475, 0),
    ],
    [
      new i.PTz(0, 0, -0.7071067811865477, 0.7071067811865475),
      new i.PTz(0.5, 0.5, -0.5, 0.5),
      new i.PTz(0.7071067811865475, 0.7071067811865477, 0, 0),
      new i.PTz(0.5, 0.5, 0.5, -0.5),
    ],
    [
      new i.PTz(0, 0, 0.7071067811865475, 0.7071067811865476),
      new i.PTz(0.5, -0.5, 0.5, 0.5),
      new i.PTz(0.7071067811865476, -0.7071067811865475, 0, 0),
      new i.PTz(0.5, -0.5, -0.5, -0.5),
    ],
    [
      new i.PTz(0.7071067811865475, 0, 0, 0.7071067811865476),
      new i.PTz(0.5, 0.5, 0.5, 0.5),
      new i.PTz(0, 0.7071067811865476, 0.7071067811865475, 0),
      new i.PTz(-0.5, 0.5, 0.5, -0.5),
    ],
    [
      new i.PTz(-0.7071067811865477, 0, 0, 0.7071067811865475),
      new i.PTz(-0.5, -0.5, 0.5, 0.5),
      new i.PTz(0, -0.7071067811865475, 0.7071067811865477, 0),
      new i.PTz(0.5, -0.5, 0.5, -0.5),
    ],
  ];
  function s(e, t) {
    return a[t][e].clone();
  }
  function o(e, t, n, i, a) {
    if (a == r.A.YNegative || a == r.A.XNegative || a == r.A.ZNegative)
      switch (i) {
        case 0:
          break;
        case 1:
          [e, n] = [-n - 1, e];
          break;
        case 2:
          [e, n] = [-e - 1, -n - 1];
          break;
        case 3:
          [e, n] = [n, -e - 1];
          break;
        default:
          throw new Error("Invalid rotation");
      }
    else
      switch (i) {
        case 0:
          break;
        case 1:
          [e, n] = [n, -e - 1];
          break;
        case 2:
          [e, n] = [-e - 1, -n - 1];
          break;
        case 3:
          [e, n] = [-n - 1, e];
          break;
        default:
          throw new Error("Invalid rotation");
      }
    return (
      a == r.A.YPositive ||
        (a == r.A.YNegative
          ? ([e, t] = [-e - 1, -t - 1])
          : a == r.A.XPositive
            ? ([e, t] = [t, -e - 1])
            : a == r.A.XNegative
              ? ([e, t] = [-t - 1, e])
              : a == r.A.ZPositive
                ? ([t, n] = [-n - 1, t])
                : ([t, n] = [n, -t - 1])),
      [e, t, n]
    );
  }
  function l(e, t, n, i, a) {
    if (a == r.A.YNegative || a == r.A.XNegative || a == r.A.ZNegative)
      switch (i) {
        case 0:
          break;
        case 1:
          [e, n] = [-n, e];
          break;
        case 2:
          [e, n] = [-e, -n];
          break;
        case 3:
          [e, n] = [n, -e];
          break;
        default:
          throw new Error("Invalid rotation");
      }
    else
      switch (i) {
        case 0:
          break;
        case 1:
          [e, n] = [n, -e];
          break;
        case 2:
          [e, n] = [-e, -n];
          break;
        case 3:
          [e, n] = [-n, e];
          break;
        default:
          throw new Error("Invalid rotation");
      }
    return (
      a == r.A.YPositive ||
        (a == r.A.YNegative
          ? ([e, t] = [-e, -t])
          : a == r.A.XPositive
            ? ([e, t] = [t, -e])
            : a == r.A.XNegative
              ? ([e, t] = [-t, e])
              : a == r.A.ZPositive
                ? ([t, n] = [-n, t])
                : ([t, n] = [n, -t])),
      [e, t, n]
    );
  }
  function c(e, t, n, i) {
    let a, s;
    switch (i) {
      case r.A.YPositive:
        switch (t) {
          case r.A.YPositive:
            s = r.A.YPositive;
            break;
          case r.A.YNegative:
            s = r.A.YNegative;
            break;
          case r.A.XPositive:
            s = [r.A.XPositive, r.A.ZNegative, r.A.XNegative, r.A.ZPositive][n];
            break;
          case r.A.XNegative:
            s = [r.A.XNegative, r.A.ZPositive, r.A.XPositive, r.A.ZNegative][n];
            break;
          case r.A.ZPositive:
            s = [r.A.ZPositive, r.A.XPositive, r.A.ZNegative, r.A.XNegative][n];
            break;
          case r.A.ZNegative:
            s = [r.A.ZNegative, r.A.XNegative, r.A.ZPositive, r.A.XPositive][n];
        }
        a = s == r.A.XNegative || s == r.A.ZNegative ? -n : n;
        break;
      case r.A.YNegative:
        switch (t) {
          case r.A.YPositive:
            s = r.A.YNegative;
            break;
          case r.A.YNegative:
            s = r.A.YPositive;
            break;
          case r.A.XPositive:
            s = [r.A.XNegative, r.A.ZPositive, r.A.XPositive, r.A.ZNegative][n];
            break;
          case r.A.XNegative:
            s = [r.A.XPositive, r.A.ZNegative, r.A.XNegative, r.A.ZPositive][n];
            break;
          case r.A.ZPositive:
            s = [r.A.ZPositive, r.A.XPositive, r.A.ZNegative, r.A.XNegative][n];
            break;
          case r.A.ZNegative:
            s = [r.A.ZNegative, r.A.XNegative, r.A.ZPositive, r.A.XPositive][n];
        }
        ((a = t == r.A.ZNegative ? -n : n),
          (t != r.A.XPositive && t != r.A.XNegative) || s != r.A.ZNegative
            ? ((t == r.A.ZPositive && s != r.A.XNegative) || (t == r.A.ZNegative && s != r.A.XPositive)) && (a += 2)
            : (a += 2));
        break;
      case r.A.XPositive:
        switch (t) {
          case r.A.YPositive:
            s = r.A.XPositive;
            break;
          case r.A.YNegative:
            s = r.A.XNegative;
            break;
          case r.A.XPositive:
            s = [r.A.YNegative, r.A.ZNegative, r.A.YPositive, r.A.ZPositive][n];
            break;
          case r.A.XNegative:
            s = [r.A.YPositive, r.A.ZPositive, r.A.YNegative, r.A.ZNegative][n];
            break;
          case r.A.ZPositive:
            s = [r.A.ZPositive, r.A.YNegative, r.A.ZNegative, r.A.YPositive][n];
            break;
          case r.A.ZNegative:
            s = [r.A.ZNegative, r.A.YPositive, r.A.ZPositive, r.A.YNegative][n];
        }
        ((a = n),
          s == r.A.ZPositive ? (a -= 1) : s == r.A.ZNegative && (a += 1),
          (((t != r.A.ZPositive && t != r.A.ZNegative) || s != r.A.YNegative) &&
            ((t != r.A.ZPositive && t != r.A.ZNegative) || s != r.A.ZNegative)) ||
            (a += 2));
        break;
      case r.A.XNegative:
        switch (t) {
          case r.A.YPositive:
            s = r.A.XNegative;
            break;
          case r.A.YNegative:
            s = r.A.XPositive;
            break;
          case r.A.XPositive:
            s = [r.A.YPositive, r.A.ZPositive, r.A.YNegative, r.A.ZNegative][n];
            break;
          case r.A.XNegative:
            s = [r.A.YNegative, r.A.ZNegative, r.A.YPositive, r.A.ZPositive][n];
            break;
          case r.A.ZPositive:
            s = [r.A.ZPositive, r.A.YNegative, r.A.ZNegative, r.A.YPositive][n];
            break;
          case r.A.ZNegative:
            s = [r.A.ZNegative, r.A.YPositive, r.A.ZPositive, r.A.YNegative][n];
        }
        ((a = n),
          s == r.A.ZPositive ? (a -= 1) : s == r.A.ZNegative && (a += 1),
          (((t != r.A.ZPositive && t != r.A.ZNegative) || s != r.A.YPositive) &&
            ((t != r.A.ZPositive && t != r.A.ZNegative) || s != r.A.ZPositive)) ||
            (a += 2));
        break;
      case r.A.ZPositive:
        switch (t) {
          case r.A.YPositive:
            s = r.A.ZPositive;
            break;
          case r.A.YNegative:
            s = r.A.ZNegative;
            break;
          case r.A.XPositive:
            s = [r.A.XPositive, r.A.YPositive, r.A.XNegative, r.A.YNegative][n];
            break;
          case r.A.XNegative:
            s = [r.A.XNegative, r.A.YNegative, r.A.XPositive, r.A.YPositive][n];
            break;
          case r.A.ZPositive:
            s = [r.A.YNegative, r.A.XPositive, r.A.YPositive, r.A.XNegative][n];
            break;
          case r.A.ZNegative:
            s = [r.A.YPositive, r.A.XNegative, r.A.YNegative, r.A.XPositive][n];
        }
        ((a = n),
          t != r.A.XPositive || (s != r.A.XPositive && s != r.A.XNegative) || (a += 1),
          t != r.A.XNegative || (s != r.A.XPositive && s != r.A.XNegative) || (a += 1),
          (t != r.A.ZPositive && t != r.A.ZNegative) ||
            (s == r.A.YNegative ? (a += 2) : s == r.A.XPositive ? (a += 1) : s == r.A.XNegative && (a -= 1)),
          t == r.A.YNegative && (a += 2));
        break;
      case r.A.ZNegative:
        switch (t) {
          case r.A.YPositive:
            s = r.A.ZNegative;
            break;
          case r.A.YNegative:
            s = r.A.ZPositive;
            break;
          case r.A.XPositive:
            s = [r.A.XPositive, r.A.YPositive, r.A.XNegative, r.A.YNegative][n];
            break;
          case r.A.XNegative:
            s = [r.A.XNegative, r.A.YNegative, r.A.XPositive, r.A.YPositive][n];
            break;
          case r.A.ZPositive:
            s = [r.A.YPositive, r.A.XNegative, r.A.YNegative, r.A.XPositive][n];
            break;
          case r.A.ZNegative:
            s = [r.A.YNegative, r.A.XPositive, r.A.YPositive, r.A.XNegative][n];
        }
        ((a = n),
          (t != r.A.XPositive && t != r.A.XNegative) ||
            (s == r.A.YPositive || s == r.A.YNegative
              ? (a += 2)
              : (s == r.A.XPositive || s == r.A.XNegative) && (a -= 1)),
          (t != r.A.ZPositive && t != r.A.ZNegative) ||
            (s == r.A.YNegative ? (a += 2) : s == r.A.XPositive ? (a += 1) : s == r.A.XNegative && (a -= 1)),
          t == r.A.YNegative && (a += 2));
    }
    return (
      (t == r.A.YNegative || t == r.A.XNegative || t == r.A.ZNegative) ==
      (s == r.A.YNegative || s == r.A.XNegative || s == r.A.ZNegative)
        ? (a += e)
        : (a -= e),
      {
        rotation: ((a % 4) + 4) % 4,
        rotationAxis: s,
      }
    );
  }
};

export default (module, exports, require) => {
  "use strict";

  require.d(exports, {
    GG: () => r,
    gn: () => i,
  });
  Object.create;
  Object.create;
  function i(e, t, n, i) {
    if ("a" === n && !i) throw new TypeError("Private accessor was defined without a getter");
    if ("function" == typeof t ? e !== t || !i : !t.has(e))
      throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return "m" === n ? i : "a" === n ? i.call(e) : i ? i.value : t.get(e);
  }
  function r(e, t, n, i, r) {
    if ("m" === i) throw new TypeError("Private method is not writable");
    if ("a" === i && !r) throw new TypeError("Private accessor was defined without a setter");
    if ("function" == typeof t ? e !== t || !r : !t.has(e))
      throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return ("a" === i ? r.call(e, n) : r ? (r.value = n) : t.set(e, n), n);
  }
  "function" == typeof SuppressedError && SuppressedError;
};

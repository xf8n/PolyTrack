export default (module, exports, require) => {
  "use strict";

  function i(e) {
    return new Blob([e]).size;
  }
  require.d(exports, {
    k: () => i,
  });
};

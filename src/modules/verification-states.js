export default (module, exports, require) => {
  "use strict";

  var i;
  (require.d(exports, {
    Y: () => i,
  }),
    (function (e) {
      ((e[(e.Pending = 0)] = "Pending"),
        (e[(e.Verified = 1)] = "Verified"),
        (e[(e.Invalid = 2)] = "Invalid"),
        (e[(e.InvalidDuplicate = 3)] = "InvalidDuplicate"),
        (e[(e.InvalidManual = 4)] = "InvalidManual"));
    })(i || (i = {})));
};

export default (module, exports, require) => {
  "use strict";

  require.d(exports, {
    A: () => o,
  });
  var i = require(1312),
    r = require(8724),
    a = require(2522);
  class s {
    constructor(e = a.A.createToken(), t = a.A.defaultNickname, n = null, i = r.A.default(), s = !1) {
      ((this.token = e), (this.nickname = t), (this.countryCode = n), (this.carStyle = i), (this.isVerifier = s));
    }
    get tokenHash() {
      return (0, i.sha256)(this.token);
    }
    clone() {
      return new s(this.token, this.nickname, this.countryCode, this.carStyle, this.isVerifier);
    }
  }
  const o = s;
};

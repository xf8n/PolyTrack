export default (module, exports, require) => {
  "use strict";

  require.d(exports, {
    A: () => r,
  });
  class i extends Error {
    constructor(e = "Failed to load track.") {
      (super(e), (this.name = "TrackLoadError"));
    }
  }
  const r = i;
};

export default (module, exports, require) => {
  "use strict";

  require.d(exports, {
    A: () => o,
  });
  var i = require(1601),
    r = require.n(i),
    a = require(6314),
    s = require.n(a)()(r());
  s.push([
    module.id,
    ".session-end-ui {\n\tposition: fixed;\n\ttop: 0;\n\tleft: 0;\n\twidth: 100%;\n\theight: 100%;\n\tbackground-color: rgba(20, 20, 45, 0.8);\n\t-webkit-backdrop-filter: blur(4px);\n\tbackdrop-filter: blur(4px);\n\tanimation: session-end-ui-fade-in 0.25s forwards;\n}\n\n@keyframes session-end-ui-fade-in {\n\tfrom {\n\t\tbackground-color: rgba(20, 20, 45, 0);\n\t}\n\tto {\n\t\tbackground-color: rgba(20, 20, 45, 0.8);\n\t}\n}\n",
    "",
  ]);
  const o = s;
};

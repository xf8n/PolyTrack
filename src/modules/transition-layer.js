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
    "#transition-layer {\n\tposition: absolute;\n\tleft: 0;\n\ttop: 0;\n\tz-index: 100;\n\twidth: 100%;\n\theight: 100%;\n\tbackground-color: #000;\n\tpointer-events: none;\n\n\topacity: 0;\n\ttransition: 0.25s ease-in-out opacity;\n}\n",
    "",
  ]);
  const o = s;
};

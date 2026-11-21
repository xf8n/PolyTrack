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
    ".server-message-ui {\n\tposition: absolute;\n\tright: 0;\n\ttop: 0;\n\tmargin: 4px;\n\tcolor: var(--text-color);\n\tfont-size: 28px;\n\tfont-weight: normal;\n\ttext-shadow: 1px 1px 1px var(--surface-color), -1px 1px 1px var(--surface-color), -1px -1px 1px var(--surface-color), 1px -1px 1px var(--surface-color);\n}\n.server-message-ui.down {\n\ttop: initial;\n\tbottom: 0;\n}\n",
    "",
  ]);
  const o = s;
};

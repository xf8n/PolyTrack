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
    ".preview-toolbar-ui {\n\tposition: absolute;\n\tleft: var(--safe-area-horizontal);\n\ttop: 0;\n\tpadding: 8px 10px 8px 8px;\n\tbackground-color: var(--surface-color);\n\tclip-path: polygon(0 0, 100% 0, calc(100% - 8px) 100%, 0 100%);\n}\n\n#ui.has-safe-area-horizontal .preview-toolbar-ui {\n\tpadding-left: 16px;\n\tclip-path: polygon(0 0, 100% 0, calc(100% - 8px) 100%, 8px 100%);\n}\n",
    "",
  ]);
  const o = s;
};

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
    ".hint-ui {\n\tmargin: 0 auto;\n\tpadding: 10px 20px;\n\tposition: absolute;\n\tleft: 280px;\n\tright: 280px;\n\ttop: 150px;\n\twidth: fit-content;\n\tbox-sizing: border-box;\n\tborder-radius: 8px;\n\tbackground-color: var(--surface-transparent-color);\n\ttext-align: center;\n\tcolor: #fff;\n\ttext-shadow: 2px 2px 0 #112052, 0 0 2px #000;\n\tpointer-events: none;\n}\n.hint-ui.hide {\n\topacity: 0;\n}\n\n.hint-ui > .title {\n\tfont-size: 32px;\n}\n.hint-ui > .title:empty {\n\tdisplay: none;\n}\n\n.hint-ui > .subtitle {\n\tmargin: 16px 0 0 0;\n\tfont-size: 24px;\n}\n.hint-ui > .subtitle:empty {\n\tdisplay: none;\n}\n\n.hint-ui > .title > .key-binding, .hint-ui > .subtitle > .key-binding {\n\tdisplay: inline-block;\n\tmargin: 0 2px 0 6px;\n\tpadding: 0 8px;\n\tline-height: 40px;\n\tmin-width: 40px;\n\tbox-sizing: border-box;\n\tbackground-color: var(--surface-transparent-color);\n\tborder-radius: 4px;\n\tfont-style: normal;\n}\n\n.hint-ui > .title > .icon, .hint-ui > .subtitle > .icon {\n\twidth: 24px;\n\theight: 24px;\n\tfilter: drop-shadow(2px 2px 0 rgba(0, 0, 0, 0.5));\n}\n",
    "",
  ]);
  const o = s;
};

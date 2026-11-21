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
    ".terms-privacy-ui {\n\tposition: absolute;\n\tleft: calc(50% - 800px / 2);\n\ttop: 0;\n\tz-index: 2;\n\tmargin: 0;\n\tpadding: 0;\n\twidth: 800px;\n\theight: 100%;\n\ttext-align: left;\n\tdisplay: flex;\n\tflex-direction: column;\n\tbackground-color: var(--surface-color);\n}\n.terms-privacy-ui.hidden {\n\tdisplay: none;\n}\n\n.terms-privacy-ui > h2 {\n\tmargin: 10px;\n\tpadding: 0;\n\tfont-weight: normal;\n\tfont-size: 38px;\n\ttext-align: center;\n\tcolor: var(--text-color);\n}\n\n.terms-privacy-ui > .container {\n\tmargin: 0;\n\tpadding: 0;\n\tflex-grow: 1;\n\tbackground-color: var(--surface-secondary-color);\n\toverflow-y: scroll;\n\tpointer-events: auto;\n}\n\n.terms-privacy-ui > .container > .box {\n\tmargin: 10px;\n\tpadding: 20px;\n\tbackground-color: var(--surface-color);\n}\n\n.terms-privacy-ui > .container > .box > .icon {\n\tmargin: 0;\n\tpadding: 0;\n\theight: 76px;\n\tfloat: right;\n\tpointer-events: none;\n}\n\n.terms-privacy-ui > .container > .box > p {\n\tmargin: 0 0 10px 0;\n\tpadding: 0;\n\tfont-size: 18px;\n\tcolor: var(--text-color);\n}\n\n.terms-privacy-ui > .container > .box > a {\n\tdisplay: inline-block;\n\ttext-decoration: none;\n}\n.terms-privacy-ui > .container > .box > a:focus-visible {\n\ttext-decoration: underline;\n}\n\n.terms-privacy-ui > .button-bar {\n\tpadding: 10px;\n}\n",
    "",
  ]);
  const o = s;
};

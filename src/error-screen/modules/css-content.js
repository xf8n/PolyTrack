export default (module) => {
  module.exports = function (e) {
    return e[1];
  };
};

'use strict';
// A shared build-time dependency list for all sixteen certification shells.
module.exports = function clientAssets(html) {
  function before(name, files) {
    const pattern = new RegExp('<script src="((?:\\.\\./)*)' + name + '\\.js([^" ]*)"></script>');
    html = html.replace(
      pattern,
      (match, prefix, version) =>
        files
          .filter((file) => !html.includes(prefix + file + '.js'))
          .map((file) => '<script src="' + prefix + file + '.js' + version + '"></script>\n')
          .join('') + match,
    );
  }
  before('quiz-engine', ['progress-metrics', 'cert-loader']);
  before('cloud-sync', ['progress-sync', 'progress-firestore']);
  return html;
};

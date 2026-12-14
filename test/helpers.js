const htmlparser = require('@nojaja/htmlparser');

// build.js と同じ設定で HTML を DOM オブジェクトに変換する
function parseHtml(rawHtml) {
  const handler = new htmlparser.HtmlBuilder((err) => {
    if (err) throw err;
  }, {
    enforceEmptyTags: true,
    caseSensitiveTags: true,
    caseSensitiveAttr: true,
    ignoreWhitespace: true,
    verbose: true,
    includeLocation: true,
  });
  const parser = new htmlparser.Parser(handler, { includeLocation: true });
  parser.parseComplete(rawHtml);
  return handler.dom[0];
}

module.exports = { parseHtml };

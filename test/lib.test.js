const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

const root = path.resolve(__dirname, '..');

describe('lib/htmlcompiler.js (ビルド成果物)', () => {
  test('読み込むと各クラスがグローバルに登録される', () => {
    require('../lib/htmlcompiler.js');
    for (const name of ['CSSOM', 'Builder', 'HtmlBuilder', 'CSSBuilder', 'Compiler',
      'IncrementalDomBuilder', 'ReactComponentBuilder', 'WebComponentParser', 'ReactRootComponentBuilder']) {
      expect(global[name]).toBeDefined();
    }
  });
});

describe('build.js (CLI)', () => {
  test('ワークスペースの HTML から .js と .json を出力する', () => {
    const out = fs.mkdtempSync(path.join(os.tmpdir(), 'htmlcompiler-'));
    try {
      execFileSync(process.execPath, [path.join(root, 'build.js'),
        '-w', path.join(root, 'tests/react_component'), '-o', out], { stdio: 'pipe' });
      const js = fs.readFileSync(path.join(out, 'test.js'), 'utf-8');
      expect(js).toContain('class Reactlabel extends React.Component');
      expect(JSON.parse(fs.readFileSync(path.join(out, 'test.json'), 'utf-8')))
        .toEqual(['reactlabel', 'reactinput', 'reactbutton', 'reactmargin', 'reactcard']);
    } finally {
      fs.rmSync(out, { recursive: true, force: true });
    }
  });
});

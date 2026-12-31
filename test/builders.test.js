import Compiler from '../src/htmlcompiler.babel.js';
import HtmlBuilder from '../src/HtmlBuilder.babel.js';
import CSSBuilder from '../src/CSSBuilder.babel.js';
import WebComponentParser from '../src/WebComponentParser.babel.js';
import ReactComponentBuilder from '../src/ReactComponentBuilder.babel.js';

const { parseHtml } = require('./helpers');

describe('HtmlBuilder', () => {
  test('タグ・属性・テキストを HTML に戻す', () => {
    const builder = new HtmlBuilder({});
    new Compiler([builder], {}).compile(parseHtml("<div id='a'><span>hello</span><br/></div>"));
    const html = builder.getNodes('');
    expect(html).toContain("<div id='a'>");
    expect(html).toContain('<span>');
    expect(html).toContain('hello');
    expect(html).toContain('<br />');
    expect(html).toContain('</div>');
  });
});

describe('CSSBuilder', () => {
  test('id 付き要素の style を CSS に分離する', () => {
    const builder = new CSSBuilder({});
    new Compiler([builder], {}).compile(parseHtml("<div><p id='box' style='height:30px;'>x</p></div>"));
    const css = builder.getResult();
    expect(css).toContain('.box');
    expect(css).toContain('height:30px;');
  });
});

describe('ReactComponentBuilder', () => {
  test.each(['""', "''"])('value=%s は空文字列として扱い、値のない disabled は true にする', (value) => {
    const builder = new ReactComponentBuilder({});
    new Compiler([builder], {}).compile(parseHtml(
      `<input type="file" name="file_data" value=${value} multiple="multiple" disabled />`
    ));
    const source = builder.getNodes();
    expect(source).toContain("'value':''");
    expect(source).toContain("'multiple':'multiple'");
    expect(source).toContain("'disabled':true");
  });
});

describe('WebComponentParser + ReactComponentBuilder', () => {
  beforeAll(() => {
    // WebComponentParser#build はグローバルの Compiler を使う
    global.Compiler = Compiler;
  });

  test('<element> 定義を React コンポーネントのコードに変換する', () => {
    const parser = new WebComponentParser({ builder: ReactComponentBuilder });
    new Compiler([parser], {}).compile(parseHtml(
      "<html><element name='MyLabel'><template><div><span className='lbl'>{this.props.label}</span></div></template></element></html>"
    ));
    parser.build();
    expect(parser.elementNames).toEqual(['mylabel']);
    const source = parser.getResult();
    expect(source).toContain('class Mylabel extends React.Component');
    expect(source).toContain("React.createElement('span'");
    expect(source).toContain('this.props.label');
  });
});

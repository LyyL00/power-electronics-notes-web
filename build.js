// 把 src 下的分块源码拼成单文件 index.html（MathJax 内联为 base64，离线可用）
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const SRC = path.join(ROOT, 'src');
const OUT_DIR = path.join(ROOT, '输出');

const read = p => fs.readFileSync(p, 'utf8');
const exists = p => fs.existsSync(p);

// 顺序固定，缺文件直接报错，避免"少了一块还以为构建成功"
const SECTIONS = ['00', '01', '02', '03', '04', '05', '06'];

function collect(dir, prefix) {
  return fs.readdirSync(dir)
    .filter(f => f.startsWith(prefix) && f.endsWith('.js'))
    .sort()
    .map(f => `/* ==== ${f} ==== */\n` + read(path.join(dir, f)))
    .join('\n');
}

const missing = SECTIONS.filter(id => !exists(path.join(SRC, 'sections', id + '.html')));
if (missing.length) {
  console.error('缺少分块: ' + missing.join(', '));
  process.exit(1);
}

const sections = SECTIONS
  .map(id => `<!-- ===== 块 ${id} ===== -->\n` + read(path.join(SRC, 'sections', id + '.html'))
    // 公式编号统一交给 MathJax 的 \tag 渲染，去掉手写的编号槽，避免出现两遍
    .replace(/<span class="eq-no">[^<]*<\/span>/g, '')
    .trim())
  .join('\n\n');

const css = read(path.join(SRC, 'css', 'style.css'));
const plots = collect(path.join(SRC, 'js'), 'plots-');
const panels = collect(path.join(SRC, 'js'), 'panels-');
const app = read(path.join(SRC, 'js', 'app.js')) + '\n' + read(path.join(SRC, 'js', 'filter.js'));
const mathjax = fs.readFileSync(path.join(SRC, 'vendor', 'mathjax-tex-svg.js')).toString('base64');

let html = read(path.join(SRC, 'index.html'));
const fill = (html, key, val) => {
  const token = '__' + key + '__';
  if (!html.includes(token)) throw new Error('模板缺少占位符 ' + token);
  return html.split(token).join(val);
};

html = fill(html, 'CSS', css);
html = fill(html, 'SECTIONS', sections);
html = fill(html, 'PLOTS', plots);
html = fill(html, 'PANELS', panels);
html = fill(html, 'APP', app);
html = fill(html, 'MATHJAX_B64', mathjax);

fs.mkdirSync(OUT_DIR, { recursive: true });
const outFile = path.join(OUT_DIR, 'index.html');
fs.writeFileSync(outFile, html, 'utf8');

const kb = (Buffer.byteLength(html, 'utf8') / 1024).toFixed(0);
console.log('构建完成: ' + outFile + '  (' + kb + ' KB)');
console.log('分块: ' + SECTIONS.join(', ') + '  旁线文件: ' + fs.readdirSync(path.join(SRC, 'js')).filter(f => f.startsWith('panels-')).length);

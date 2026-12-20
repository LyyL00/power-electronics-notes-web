# 变流器暂态同步稳定 · 交互讲义

跟网（GFL）、构网（GFM）、混合系统、多构网耦合四个主题的中文学习页面。单文件 HTML，公式与曲线全部离线可用。

## 打开

直接双击根目录的 `index.html`，或部署到任意静态服务器。页面不依赖网络：MathJax 已以 base64 内联，曲线由原生 SVG 绘制。

## 结构

```
index.html              构建产物（单文件，约 3 MB）
build.js                把 src 拼成 index.html
src/index.html          页面骨架（含 __CSS__ 等占位符）
src/css/style.css       版式
src/js/app.js           目录、旁线面板、曲线引擎
src/js/filter.js        06 文献表筛选
src/js/panels-0x.js     各章旁线面板（可点开的虚线名词）
src/js/plots-0x.js      各章曲线定义
src/sections/0x.html    00–06 七块正文
src/vendor/             MathJax TeX-SVG（构建时 base64 内联）
```

## 重建

需要 Node.js（无第三方依赖）：

```bash
node build.js
```

产物写到 `输出/index.html`；发布前复制到根目录：

```bash
copy 输出\index.html index.html
```

构建脚本会检查 00–06 七个分块是否齐全，缺一块直接报错，避免"少了一块还以为构建成功"。

## 内容约定

- 每章按"一页速览 → 物理图景 → 推导 → 判据 → 算例 → 误区 → 选题 → 自测"组织。
- 三类陈述用底色区分：【事实】【推导】【判断】。
- 公式编号用 MathJax 的 `\tag{}`，不手写编号。
- 06 文献表 31 条：30 条 DOI 已解析、题名与期刊吻合；1 条标为"仅线索"，未作为正文论据。

## 注意

- 页面里的算例参数（`E=1`、`X=0.5`、`H=4 s` 等）为教学示例，用于复算，不代表任何实际工程参数。
- 文献 DOI 链接指向 `doi.org`，下载全文需要机构网络或 VPN。

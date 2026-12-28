# 会脑图 · 开会专用思维导图与提纲

左边写大纲，右边实时长成思维导图；也能一键变纵向提纲树，按下「演示」就进入开会讲解模式。

**在线使用（支持安装为桌面 / 手机 App，离线可用）：** https://ai-zh.github.io/huinaotu/

## 功能

- **大纲即导图**：用 `#` 标记主题、缩进写要点，输入即生成；`Tab` 缩进、`Enter` 同级、`↑↓` 调整顺序
- **两种布局**：向右的思维导图 / 向下的提纲树
- **7 个会议模板**：会议议程、项目复盘 KPT、需求评审、头脑风暴、方案决策、周会同步、OKR 拆解
- **演示模式**：全屏聚焦、方向键 / 空格逐条高亮讲解、面包屑、进度显示、点击节点跳转，`Esc` 退出
- **会议计时器**：正计时 + 5 / 10 / 15 / 30 / 60 分钟倒计时，到点提示音
- **大纲面板可调可收**：拖动分隔条调整宽度（双击恢复默认），一键收起让画布铺满；电脑与手机布局均自动适配
- **导出干净**：PNG / SVG 只含脑图本体，无任何 LOGO 或水印；也可复制 / 下载 Markdown 大纲
- **自动保存**：多份文档存在本机浏览器，深浅色主题可切换
- **PWA**：可「安装到桌面」像原生应用一样打开，且断网也能用

## 使用小贴士

- 桌面浏览器地址栏右侧会出现「安装」图标（Chrome / Edge），或点击页面顶栏的「安装」按钮
- iPhone / iPad：Safari 打开 → 底部「分享」→「添加到主屏幕」
- 所有数据只存在你自己的浏览器里，不会上传到任何服务器

## 开发

纯原生 HTML / CSS / JavaScript，零依赖、零构建：

```bash
git clone https://github.com/AI-ZH/huinaotu.git
cd huinaotu
python3 -m http.server 8080
# 打开 http://localhost:8080/
```

- `index.html`：全部应用代码（单文件）
- `manifest.webmanifest` / `sw.js` / `icons/`：PWA 安装与离线缓存

## License

[MIT](./LICENSE)

## 请作者喝杯咖啡

<p>
  <img src="https://img.shields.io/badge/GitHub-AI--ZH-181717?logo=github" alt="GitHub">
</p>
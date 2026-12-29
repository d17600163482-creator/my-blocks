# 东岳 · Blocks

个人前端交互组件库，每个组件都是一个独立可运行的单文件 HTML 页面，托管在 GitHub Pages。

## 在线预览

部署完成后访问：`https://<你的 GitHub 用户名>.github.io/<仓库名>/`

## 目录结构

```
.
├── index.html              # 组件库首页：卡片画廊、分类筛选、搜索、详情预览
├── README.md
├── CREDITS.md              # 版权说明（移植自 Bencho 免费区块的部分）
├── assets/                 # 组件用到的示例图片
└── blocks/
    ├── blue-morpho-hero.html # Blue Morpho Hero：WebGL2 粒子蝴蝶主视觉（五张研究可切换，指针拨散粒子，复刻 Talizen Motion）
    ├── lucent-wings-hero.html # Lucent Wings Hero：Canvas 2D 发光蝴蝶 + 指针透镜（点阵溶解 / 点击脉冲 / 标尺参照框）
    ├── ascii-cube.html     # ASCII Cube：逐字符光线投射的旋转 ASCII 立方体（6 种图标 / 上传照片转 ASCII / 大小 / 间距 / 配色 / 转速 / PNG 导出）
    ├── plug-connect.html   # Plug & Play：Slack / GitHub / Figma 三卡垂线 + Planner 接收槽，拉插头进接口连接（Verlet 线缆 / 磁吸对位 / 拔出断开）
    ├── xmas-tree.html      # 圣诞树：粒子冷杉 + 拖拽旋转 + 祝福吊牌/留言板（全访客实时同步） + 全站访客流星光标联动 + 移动端全屏适配
    ├── ascii-wake.html     # ASCII wake：墨点立方体 + 字符拖尾 + 涟漪
    ├── dot-loading.html    # 点阵 Loading 编辑器：呼吸 / 斜向扫波 / 中心扩散
    ├── rv-studio.html      # RV Studio：房车 DIY 设计室（2D/3D）
    ├── tilt.html           # Tilt card：3D 倾斜卡片 + sheen 光晕
    ├── like.html           # Like：心形弹跳 + 数字滚轮 + Bloom/Firework 粒子
    ├── image-compare.html  # Image compare：前后对比拖拽擦除（接缝随速度弯曲）
    ├── signature.html      # Signature：手写签名板（笔宽随速度 + 回退擦除）
    ├── card-swap.html      # Card swap：3D 卡片堆，拖拽 / 甩动换到底层
    ├── context-meter.html  # Context meter：上下文配额堆叠条 / 200 点阵
    ├── stacked-bars.html   # Stacked bars：流量堆叠柱 + 悬停圆环与浮层
    └── huddle.html         # Huddle：语音房间（加入、说话轮转、静音）
```

## 本地查看

直接双击 `index.html` 即可，或者起一个本地服务：

```bash
python3 -m http.server 8000
# 打开 http://localhost:8000
```

## 新增一个组件

1. 把组件的单文件页面放进 `blocks/`，例如 `blocks/my-effect.html`
2. 打开 `index.html`，在 `BLOCKS` 数组末尾追加一条：

```js
{
  id: "my-effect",              // 唯一标识，用于 URL / 详情路由
  name: "My Effect",            // 卡片标题
  desc: "一句话说明这个组件做什么",
  category: "动效",             // 分类：动效 / 交互 / 工具
  tags: ["canvas", "hover"],    // 标签，用于搜索
  path: "blocks/my-effect.html",// 组件页面路径
  accent: "linear-gradient(135deg,#2b2d33,#5a5e68)", // 封面底色
  glyph: "@"                    // 封面上那个大字
}
```

3. 同时在该数组对应的 `blocks.json` 里补一条同 id 的记录（AI 读的是这份清单）
4. 提交推送，站点自动更新。

## 让 AI 调用这个库

两种方式，任选。

### 方式一：MCP server（推荐）

`mcp/server.js` 是一个 stdio MCP server，给 AI 暴露 5 个工具：

`list_blocks`（列全部）、`search_blocks`（按关键词/分类检索）、`get_block`（取元信息与集成说明）、`get_block_source`（取完整源码）、`save_block`（把组件写进当前项目）。

```bash
cd mcp && npm install
claude mcp add blocks -- node "$PWD/../mcp/server.js"   # Claude Code
```

Cursor 用 `~/.cursor/mcp.json`：

```json
{ "mcpServers": { "blocks": { "command": "node", "args": ["/path/to/my-blocks/mcp/server.js"] } } }
```

细节见 [`mcp/README.md`](mcp/README.md)。

### 方式二：纯文本清单（不用装东西）

- `blocks.json`：机器可读的组件清单（id、分类、标签、参数、源码地址、集成说明）
- `llms.txt`：给 AI 的简介版索引

任何能读网页的 AI 都可以直接抓这两份文件取源码：

```
https://d17600163482-creator.github.io/my-blocks/blocks.json
https://raw.githubusercontent.com/d17600163482-creator/my-blocks/main/blocks/ascii-wake.html
```

## 部署到 GitHub Pages

1. 仓库 → Settings → Pages
2. Source 选 `Deploy from a branch`
3. Branch 选 `main`，目录选 `/ (root)` → Save
4. 等 1–2 分钟，页面顶部会给出站点地址

## 许可

个人使用，代码自由取用。

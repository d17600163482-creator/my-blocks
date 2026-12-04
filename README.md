# 杜东岳的组件库 · Blocks

个人前端交互组件库，每个组件都是一个独立可运行的单文件 HTML 页面，托管在 GitHub Pages。

## 在线预览

部署完成后访问：`https://<你的 GitHub 用户名>.github.io/<仓库名>/`

## 目录结构

```
.
├── index.html              # 组件库首页：卡片画廊、分类筛选、搜索、详情预览
├── README.md
└── blocks/
    ├── ascii-wake.html     # ASCII wake：墨点立方体 + 字符拖尾 + 涟漪
    ├── dot-loading.html    # 点阵 Loading 编辑器：呼吸 / 斜向扫波 / 中心扩散
    └── rv-studio.html      # RV Studio：房车 DIY 设计室（2D/3D）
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

3. 提交推送，站点自动更新。

## 部署到 GitHub Pages

1. 仓库 → Settings → Pages
2. Source 选 `Deploy from a branch`
3. Branch 选 `main`，目录选 `/ (root)` → Save
4. 等 1–2 分钟，页面顶部会给出站点地址

## 许可

个人使用，代码自由取用。

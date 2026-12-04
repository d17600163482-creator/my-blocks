# blocks-library-mcp

把这个组件库暴露给 AI 助手的 MCP server。装一次，之后在 Claude Code / Cursor / Codex 里说“从我的 blocks 库里找个 hover 动效加到项目里”，它就能自己检索、取源码、写进项目。

## 提供的工具

| 工具 | 作用 |
| --- | --- |
| `list_blocks` | 列出全部组件的 id、名称、分类、标签、一句话说明 |
| `search_blocks` | 按关键词或分类（动效 / 交互 / 工具）搜索 |
| `get_block` | 取单个组件的元信息、可调参数、集成说明 |
| `get_block_source` | 取组件完整单文件源码 |
| `save_block` | 把组件源码写进当前项目（默认 `./blocks`） |

数据默认从 `https://d17600163482-creator.github.io/my-blocks/blocks.json` 拉取；离线或私有仓库时自动退回同级目录的 `../blocks.json`。

环境变量：
- `BLOCKS_MANIFEST_URL` 自定义 manifest 地址
- `BLOCKS_LOCAL_MANIFEST` 本地 manifest 路径

## 安装

```bash
cd mcp
npm install
```

## 接进 Claude Code

在你自己的项目目录里执行（把路径换成这个仓库里 `mcp/server.js` 的绝对路径）：

```bash
claude mcp add blocks -- node /path/to/my-blocks/mcp/server.js
```

确认：

```bash
claude mcp list
```

## 接进 Cursor

`~/.cursor/mcp.json`（或项目里的 `.cursor/mcp.json`）：

```json
{
  "mcpServers": {
    "blocks": {
      "command": "node",
      "args": ["/path/to/my-blocks/mcp/server.js"]
    }
  }
}
```

重启 Cursor 后在设置 → MCP 里确认 `blocks` 已连接。

## 接进其他支持 MCP 的客户端

本质是 stdio 协议，任何支持 stdio 的客户端都可以：

```json
{
  "command": "node",
  "args": ["/path/to/my-blocks/mcp/server.js"]
}
```

## 用法示例

连上之后，直接对 AI 这样说：

- 「列出 blocks 库里所有动效类组件」
- 「在 blocks 里搜一个 canvas hover 效果，取源码加到我现在这个页面的 hero 区」
- 「把 ascii-wake 存到我项目的 blocks 目录，然后改成 600×400 尺寸嵌进首页」

AI 会调 `search_blocks` → `get_block`（拿集成说明）→ `get_block_source` / `save_block`。

## 注意

组件源码是**带参数面板的演示版**，集成进项目时按 `get_block` 返回的 `integration` 字段裁剪（去掉控件、把画布尺寸绑到容器）。

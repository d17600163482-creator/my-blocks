#!/usr/bin/env node
/**
 * Blocks 组件库 MCP server
 *
 * 让 AI 助手（Claude Code / Cursor / Codex 等）能发现并取用这个组件库里的组件：
 *   list_blocks   列出全部组件
 *   search_blocks 按关键词 / 分类检索
 *   get_block     取单个组件的元信息与集成说明
 *   get_block_source  取组件的完整源码
 *   save_block    把组件源码写进指定目录（默认 ./blocks）
 *
 * 数据来源：默认从 GitHub Pages 的 blocks.json 拉取，可用环境变量覆盖：
 *   BLOCKS_MANIFEST_URL   自定义 manifest 地址
 *   BLOCKS_LOCAL_MANIFEST 本地 manifest 路径（离线时优先用）
 */

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_MANIFEST_URL = "https://d17600163482-creator.github.io/my-blocks/blocks.json";
const LOCAL_MANIFEST = process.env.BLOCKS_LOCAL_MANIFEST || path.join(HERE, "..", "blocks.json");

let cache = null;

async function loadManifest() {
  if (cache) return cache;

  const url = process.env.BLOCKS_MANIFEST_URL || DEFAULT_MANIFEST_URL;
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    cache = await res.json();
    return cache;
  } catch (err) {
    // 离线或私有仓库时退回本地 manifest
    const raw = await fs.readFile(LOCAL_MANIFEST, "utf8");
    cache = JSON.parse(raw);
    cache._offline = true;
    return cache;
  }
}

function findBlock(manifest, id) {
  return manifest.blocks.find((b) => b.id === id || b.name.toLowerCase() === id.toLowerCase());
}

async function fetchSource(block) {
  const res = await fetch(block.source, { signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`源码拉取失败：HTTP ${res.status} (${block.source})`);
  return res.text();
}

const server = new McpServer({
  name: "blocks-library",
  version: "1.0.0",
});

server.registerTool(
  "list_blocks",
  {
    title: "列出组件库里的所有组件",
    description: "返回全部组件的 id、名称、分类、标签与一句话说明。用于确认库里有什么可用。",
    inputSchema: {},
  },
  async () => {
    const m = await loadManifest();
    const rows = m.blocks.map((b) => ({
      id: b.id,
      name: b.name,
      category: b.category,
      tags: b.tags,
      desc: b.desc,
    }));
    return {
      content: [{ type: "text", text: JSON.stringify({ total: rows.length, blocks: rows }, null, 2) }],
    };
  }
);

server.registerTool(
  "search_blocks",
  {
    title: "按关键词或分类搜索组件",
    description: "在名称、描述、标签里做关键词匹配，可按分类（动效 / 交互 / 工具）过滤。",
    inputSchema: {
      query: z.string().optional().describe("关键词，例如 hover、canvas、loading、点阵"),
      category: z.string().optional().describe("分类过滤：动效 / 交互 / 工具"),
    },
  },
  async ({ query, category }) => {
    const m = await loadManifest();
    const q = (query || "").toLowerCase();
    const hits = m.blocks.filter((b) => {
      if (category && b.category !== category) return false;
      if (!q) return true;
      return (b.name + " " + b.desc + " " + b.tags.join(" ")).toLowerCase().includes(q);
    });
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(
            { query: query || null, category: category || null, total: hits.length, blocks: hits.map((b) => ({ id: b.id, name: b.name, category: b.category, desc: b.desc })) },
            null,
            2
          ),
        },
      ],
    };
  }
);

server.registerTool(
  "get_block",
  {
    title: "读取单个组件的详细说明",
    description: "返回该组件的元信息、可调参数、尺寸提示，以及「怎么把它的渲染逻辑拆出来嵌进别的项目」的集成说明。",
    inputSchema: {
      id: z.string().describe("组件 id，例如 ascii-wake、dot-loading、rv-studio"),
    },
  },
  async ({ id }) => {
    const m = await loadManifest();
    const b = findBlock(m, id);
    if (!b) {
      return {
        isError: true,
        content: [{ type: "text", text: `没有找到组件「${id}」。可用：${m.blocks.map((x) => x.id).join("、")}` }],
      };
    }
    return { content: [{ type: "text", text: JSON.stringify(b, null, 2) }] };
  }
);

server.registerTool(
  "get_block_source",
  {
    title: "取组件完整源码",
    description: "拉取该组件的完整单文件 HTML 源码。源码里带参数面板，用于演示；集成到项目时按 get_block 的集成说明裁剪。",
    inputSchema: {
      id: z.string().describe("组件 id"),
    },
  },
  async ({ id }) => {
    const m = await loadManifest();
    const b = findBlock(m, id);
    if (!b) {
      return { isError: true, content: [{ type: "text", text: `没有找到组件「${id}」。可用：${m.blocks.map((x) => x.id).join("、")}` }] };
    }
    const src = await fetchSource(b);
    return {
      content: [
        { type: "text", text: `# ${b.name} (${b.id})\n# ${b.desc}\n# 集成说明：${b.integration}\n\n${src}` },
      ],
    };
  }
);

server.registerTool(
  "save_block",
  {
    title: "把组件存进当前项目",
    description: "把组件源码写到指定目录（默认 ./blocks），返回写入路径。用于把组件直接落到项目里。",
    inputSchema: {
      id: z.string().describe("组件 id"),
      dir: z.string().optional().describe("目标目录，默认 ./blocks"),
      filename: z.string().optional().describe("文件名，默认 <id>.html"),
    },
  },
  async ({ id, dir, filename }) => {
    const m = await loadManifest();
    const b = findBlock(m, id);
    if (!b) {
      return { isError: true, content: [{ type: "text", text: `没有找到组件「${id}」。` }] };
    }
    const src = await fetchSource(b);
    const targetDir = path.resolve(process.cwd(), dir || "blocks");
    await fs.mkdir(targetDir, { recursive: true });
    const file = path.join(targetDir, filename || `${b.id}.html`);
    await fs.writeFile(file, src, "utf8");
    return { content: [{ type: "text", text: `已写入 ${file}（${src.length} 字符）` }] };
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);

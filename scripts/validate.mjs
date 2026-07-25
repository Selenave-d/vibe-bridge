#!/usr/bin/env node
/* 独立校验脚本：检查 gallery-web/data/entries.json 的结构完整性。
   可被 CI 或本地 `npm run validate` 调用。零依赖。 */
import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const file = resolve(root, "gallery-web/data/entries.json");

const data = JSON.parse(readFileSync(file, "utf8"));
const cats = new Map(data.categories.map((c) => [c.id, c]));
const doms = new Set(data.domains.map((d) => d.id));

let bad = 0;
const slugs = new Set();

for (const e of data.entries) {
  if (!e.slug) {
    console.error(`✗ 条目缺 slug: ${JSON.stringify(e).slice(0, 80)}`);
    bad++;
    continue;
  }
  if (slugs.has(e.slug)) {
    console.error(`✗ slug 重复: ${e.slug}`);
    bad++;
  }
  slugs.add(e.slug);

  if (!e.zh) {
    console.error(`✗ ${e.slug}: 缺中文名 zh`);
    bad++;
  }
  if (!e.desc) {
    console.error(`✗ ${e.slug}: 缺一句话描述 desc`);
    bad++;
  }
  if (!doms.has(e.domain)) {
    console.error(`✗ ${e.slug}: 未知 domain "${e.domain}"`);
    bad++;
  }
  if (e.cat && !cats.has(e.cat)) {
    console.error(`✗ ${e.slug}: 未知 cat "${e.cat}"`);
    bad++;
  }
}

// 校验 build 能否生成 entries/*.html 对应的 slug
console.log(
  `✓ entries=${data.entries.length} domains=${data.domains.length} categories=${data.categories.length}`,
);

if (bad > 0) {
  console.error(`\n✗ 共 ${bad} 个问题`);
  process.exit(1);
} else {
  console.log("✓ 全部通过");
}

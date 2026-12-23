// 生成 test/samples.json：回归样本集（G2 的搜索命中、G3 的乱码检查）。
// 样本固定下来提交进仓库；只有想换样本时才重新运行。
// 用法：bun scripts/build-samples.ts
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { library } from "../src/library.ts";

// 先放几本手工确认过存在的，再用分类库最热的补足到 20 本。
// 仓库里只记书籍 ID，不写真实的书名和作者；测试要用书名时按 ID 现查。
const books: string[] = [
  "7143038691944959011",
  "7276384138653862966",
  "7256784068786785336",
  "7659364597169654808",
  "6982529841564224526",
  "6569430662955142157",
];
for (let page = 1; books.length < 20 && page <= 10; page++) {
  // oxlint-disable-next-line no-await-in-loop
  const r = await library({ sort: "hot", page });
  for (const b of r.books) {
    // 书名太短或带标点的，搜索时容易有歧义，不要
    if (
      books.length < 20 &&
      b.title.length >= 4 &&
      !/[，。：？！、（）()《》]/.test(b.title) &&
      !books.includes(b.bookId)
    ) {
      books.push(b.bookId);
    }
  }
}
writeFileSync(
  join(import.meta.dir, "..", "test", "samples.json"),
  JSON.stringify({ books }, null, 2) + "\n",
);
console.log(`写入 ${books.length} 本`);
console.log(books.join("\n"));

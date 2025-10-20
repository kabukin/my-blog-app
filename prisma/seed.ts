import prisma from "@/lib/prisma";
import fs from "fs";
import path from "path";
import type { Prisma } from "@prisma/client";

async function main() {
  console.log(`Start seeding...`);
  // 既存の投稿を削除 (任意: 毎回同じデータを投入したい場合)
  await prisma.post.deleteMany({});
  console.log("Deleted existing posts.");

  // JSONファイルからデータを読み込む
  const seedDataPath = path.join(__dirname, "seed-data.json");
  const seedDataString = fs.readFileSync(seedDataPath, "utf-8");
  const postsToCreate: Prisma.PostCreateInput[] = JSON.parse(seedDataString);

  for (const postData of postsToCreate) {
    const post = await prisma.post.create({
      data: postData,
    });
    console.log(
      `Created post with id: ${post.id}${
        post.published ? "" : " (unpublished)"
      }`,
    );
  }
  console.log(`Seeding finished.`);
}

main()
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

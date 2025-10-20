import Link from "next/link";
import prisma from "@/lib/prisma";
import type { Post } from "@prisma/client";

// 記事データを取得する非同期関数
async function getPosts(): Promise<Post[]> {
  const posts = await prisma.post.findMany({
    where: { published: true }, // 公開済みの記事のみ取得
    orderBy: { createdAt: "desc" }, // 作成日時の降順で並び替え
  });
  return posts;
}

export default async function HomePage() {
  const posts = await getPosts();
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 dark:text-gray-100">最新の記事</h1>
      {posts.length === 0 ? (
        <p className="dark:text-gray-300">まだ記事がありません。</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.id}
              className="border dark:border-gray-700 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
            >
              <h2 className="text-2xl font-semibold mb-2">
                <Link
                  href={`/posts/${post.id}`}
                  className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors dark:text-gray-100"
                >
                  {post.title}
                </Link>
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-1 text-sm">
                公開日: {new Date(post.createdAt).toLocaleDateString()}
              </p>
              {post.content && (
                <p className="text-gray-700 dark:text-gray-300 line-clamp-3">
                  {post.content.substring(0, 100)}...
                </p>
              )}
              <Link
                href={`/posts/${post.id}`}
                className="text-blue-600 dark:text-blue-400 hover:underline mt-4 inline-block"
              >
                続きを読む
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

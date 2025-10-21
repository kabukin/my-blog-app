// app/posts/[id]/page.tsx
import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import type { Post } from "@prisma/client";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface PostDetailPageProps {
  params: {
    id: string; // URLの動的セグメント'id'が文字列として渡される
  };
}

// 個別の記事データを取得する非同期関数
async function getPostById(id: string): Promise<Post | null> {
  const post = await prisma.post.findUnique({
    where: {
      id: id, // URLから取得したIDで記事を検索
      published: true, // 公開済みの記事のみ
    },
  });
  return post;
}

export async function generateMetadata({ params }: PostDetailPageProps) {
  const { id } = await params;
  const post = await getPostById(id);
  if (!post) {
    return { title: "記事が見つかりません" };
  }
  return {
    title: `${post.title} | ブログタイトル`, // 記事タイトルをページタイトルに含める
    description: post.content?.substring(0, 150) || "ブログ記事詳細", // 記事内容の冒頭をdescriptionに
  };
}

export default async function PostDetailPage({ params }: PostDetailPageProps) {
  const { id } = await params;
  const post = await getPostById(id);
  if (!post) {
    notFound();
  }
  return (
    <article className="prose prose-lg mx-auto max-w-3xl py-8 lg:prose-xl dark:prose-invert">
      <div className="mb-6 text-center">
        <Link href="/" className="text-sm text-blue-600 hover:underline">
          ← 記事一覧へ戻る
        </Link>
      </div>
      <h1 className="mb-4 text-center">{post.title}</h1>
      <p className="mb-8 text-center text-muted-foreground">
        公開日:{" "}
        {new Date(post.createdAt).toLocaleDateString("ja-JP", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
      </p>
      {post.content ? (
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {post.content}
        </ReactMarkdown>
      ) : (
        <p>この記事には本文がありません。</p>
      )}
    </article>
  );
}

// app/about/page.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "このブログについて | ブログタイトル", // ページ固有のタイトル
};

export default function AboutPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">このブログについて</h1>
      <div className="space-y-4">
        <p>
          はじめまして！このブログは、Next.js, TypeScript, Tailwind CSS
          といったモダンな技術スタックを使って構築されています。
          技術的な学びや日々の気づきなどを発信していく予定です。
        </p>
        <p>
          このサイトの目的は、これらの技術を実践的に学びながら、高品質なブログプラットフォームを作成することです。
          訪問者の方々にとって有益な情報を提供できるよう努めてまいります。
        </p>
        <p>どうぞごゆっくりお過ごしください。</p>
      </div>
    </div>
  );
}

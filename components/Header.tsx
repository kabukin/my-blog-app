// components/Header.tsx
import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link
          href="/"
          className="text-xl font-bold text-gray-800 dark:text-gray-100 hover:text-blue-600 transition-colors"
        >
          ブログタイトル
        </Link>
        <nav>
          <ul className="flex space-x-6">
            <li>
              <Link
                href="/"
                className="text-gray-600 dark:text-gray-300 hover:text-blue-600 transition-colors"
              >
                ホーム
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className="text-gray-600 dark:text-gray-300 hover:text-blue-600 transition-colors"
              >
                このブログについて
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

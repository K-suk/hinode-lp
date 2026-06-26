import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "大衆酒場ひので | 三茶で朝まで飲めるアットホームな居酒屋",
  description:
    "三茶で朝まで楽しめる、温かく入りやすい大衆酒場ひのでのランディングページです。飲み放題、少人数宴会、団体・貸切相談にも対応します。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}

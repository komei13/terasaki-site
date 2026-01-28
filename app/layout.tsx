import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "terasaki.space | 寺崎リボン工業所",
  description:
    "完成品を選ぶ時代は終わった。これからは、理解して、自分で組み、相棒として選ぶ時代だ。寺崎リボン工業所。",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>
        <header className="siteHeader">
          <div className="navInner">
            <a className="navBrand" href="/">
              <div className="navBrandTop">寺崎リボン工業所</div>
              <div className="navBrandSub">terasaki.space</div>
            </a>

            <nav className="navLinks">
              <a href="/concept">理念</a>
              <a href="/products">軽トラDIYボックス</a>
              <a href="/company">会社</a>
            </nav>
          </div>
        </header>

        {children}

        <footer className="siteFooter">
          <div className="footerInner">
            <div>© {new Date().getFullYear()} terasaki.space / 寺崎リボン工業所</div>
            <div className="muted">※ 開発中。未完成を公開しています。</div>
          </div>
        </footer>
      </body>
    </html>
  );
}

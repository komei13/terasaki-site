export default function Home() {
  return (
    <main>
      {/* 固定背景レイヤー（写真） */}
      <div className="fixedBg" aria-hidden="true" />

      {/* HERO：写真の上に文字 */}
      <section className="hero">
        <div className="heroCard">
          <div className="kicker">terasaki.space / 寺崎リボン工業所</div>

          <h1 className="h1">
            完成品を選ぶ時代は終わった。<br />
            これからは、理解して、自分で組み、<br />
            相棒として選ぶ時代だ。
          </h1>

          <p className="lead">
            DIYは「安さ」じゃない。理解と過程が、あなたの正解をつくる。<br />
            私たちは、乗り物も、環境も、道具も、理解して自分で選び、組み上げるための構造をつくります。
          </p>

          <div className="heroButtons">
            <a className="btn btnPrimary" href="/concept">理念を見る</a>
            <a className="btn" href="/products">軽トラDIYボックス</a>
            <a className="btn" href="/company">会社について</a>
          </div>

          <div className="scrollHint">SCROLL</div>
        </div>
      </section>

      {/* ここから先は写真なし（白背景） */}
      <section className="section">
        <div className="container">
          <h2 className="sectionTitle">つくる時代に、戻ろう。</h2>
          <p className="sectionText">
            完成品を買うのは簡単だ。<br />
            でも、それは本当に自分の相棒だろうか。<br /><br />
            シンプルから始めて、理解して、必要に応じて拡張する。<br />
            その過程が、あなたにとっての「正解」をつくる。
          </p>
        </div>

        <div className="grid">
          <a className="card" href="/concept">
            <h3 className="cardTitle">理念</h3>
            <p className="cardText">なぜDIYなのか。なぜ完成品じゃないのか。原点を固定する。</p>
          </a>

          <a className="card" href="/products">
            <h3 className="cardTitle">軽トラDIYボックス（開発中）</h3>
            <p className="cardText">構造が見える題材から始める。未完成を公開して育てる。</p>
          </a>

          <a className="card" href="/company">
            <h3 className="cardTitle">寺崎リボン工業所</h3>
            <p className="cardText">祖父の屋号を継ぎ、いまの時代に“つなぎ直す”。</p>
          </a>
        </div>
      </section>
    </main>
  );
}

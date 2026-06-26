import type { CSSProperties } from "react";
import Image from "next/image";

type SpriteCell = [number, number];
type AssetSize = "sm" | "md" | "lg" | "xl" | "hero";

const navItems = [
  ["ひのではこんな店", "#about"],
  ["料理・ドリンク", "#menu"],
  ["飲み放題", "#nomihodai"],
  ["団体・貸切", "#party"],
  ["店舗情報", "#access"],
];

const featureCards = [
  { title: "三軒茶屋駅近く", cell: [0, 1] as SpriteCell },
  { title: "毎朝5時まで", cell: [1, 1] as SpriteCell },
  { title: "飲み放題あり", cell: [2, 1] as SpriteCell },
  { title: "貸切相談OK", cell: [4, 1] as SpriteCell },
];

const reasons = [
  {
    title: "朝まで飲める",
    text: "毎朝5時まで営業。終電後の二軒目、三軒目にもちょうどいい酒場です。",
    cell: [5, 2] as SpriteCell,
    asset: "asset-28.png",
  },
  {
    title: "一人でも入りやすい",
    text: "ふらっと立ち寄って、気軽に一杯。スタッフとの会話も楽しい距離感です。",
    cell: [4, 1] as SpriteCell,
    asset: "asset-02.png",
  },
  {
    title: "団体でも盛り上がれる",
    text: "友人との飲み会、会社帰りの集まり、各種宴会にも使いやすい大衆酒場です。",
    cell: [3, 1] as SpriteCell,
    asset: "asset-06.png",
  },
  {
    title: "飲み放題で気軽に楽しめる",
    text: "短時間の飲み放題があるので、サク飲みから朝までの長居まで自由に楽しめます。",
    cell: [2, 1] as SpriteCell,
    asset: "asset-03.png",
  },
  {
    title: "貸切相談もOK",
    text: "2階・3階はフロア貸切も相談可能。人数やシーンに合わせてご利用いただけます。",
    cell: [5, 1] as SpriteCell,
    asset: "asset-04.png",
  },
];

const menuPhotos = [
  {
    title: "がっつり食べたい夜に。",
    src: "/images/hinode/menu-spread.png",
    alt: "ひのでの料理が並ぶテーブル",
  },
  {
    title: "とりあえず乾杯したい夜に。",
    src: "/images/hinode/drinks-toast.png",
    alt: "レモンサワーとハイボールで乾杯する様子",
  },
  {
    title: "みんなでシェアしたい夜に。",
    src: "/images/hinode/party-course.png",
    alt: "料理を囲んで楽しむ少人数宴会",
  },
];

const floors = [
  {
    title: "カウンター・少人数",
    src: "/images/hinode/hero-counter.png",
    alt: "カウンターで飲むお客さんと店員",
  },
  {
    title: "テーブル席",
    src: "/images/hinode/interior.png",
    alt: "温かい照明の店内",
  },
  {
    title: "2階・3階フロア貸切OK",
    src: "/images/hinode/party-course.png",
    alt: "宴会向きのテーブル席",
  },
];

const faqs = [
  ["一人でも入れますか？", "はい、一人飲みでも気軽にご利用いただけます。"],
  ["何時まで営業していますか？", "毎朝5時まで営業しています。"],
  ["飲み放題はありますか？", "はい、1時間飲み放題など気軽な飲み放題をご用意しています。"],
  ["貸切はできますか？", "2階・3階はフロア貸切の相談可能です。"],
  ["誕生日利用はできますか？", "はい、お祝い利用もお気軽にご相談ください。"],
];

function AssetIcon({
  cell,
  label,
  size = "md",
}: {
  cell: SpriteCell;
  label?: string;
  size?: "sm" | "md" | "lg" | "xl";
}) {
  const style = {
    "--sprite-x": `${cell[0] * 20}%`,
    "--sprite-y": `${cell[1] * 20}%`,
  } as CSSProperties;

  return (
    <span
      aria-hidden={label ? undefined : true}
      aria-label={label}
      className={`asset-icon asset-icon-${size}`}
      role={label ? "img" : undefined}
      style={style}
    />
  );
}

function CatAsset({
  file,
  alt = "",
  size = "md",
  className = "",
}: {
  file: string;
  alt?: string;
  size?: AssetSize;
  className?: string;
}) {
  return (
    <Image
      alt={alt}
      aria-hidden={alt ? undefined : true}
      className={`cat-asset cat-asset-${size} ${className}`}
      height={180}
      src={`/images/hinode/assets/${file}`}
      width={180}
    />
  );
}

export default function Home() {
  return (
    <main className="hinode-page">
      <header className="site-header" aria-label="サイトヘッダー">
        <a className="brand-logo" href="#top" aria-label="大衆酒場ひので トップへ">
          <span>大衆酒場</span>
          <strong>ひので</strong>
          <CatAsset file="asset-03.png" size="sm" />
        </a>
        <nav className="header-nav" aria-label="ページ内ナビゲーション">
          {navItems.map(([label, href]) => (
            <a href={href} key={href}>
              {label}
            </a>
          ))}
        </nav>
        <a
          className="top-reserve"
          href="https://tabelog.com/tokyo/A1317/A131706/13298503/"
          rel="noreferrer"
          target="_blank"
        >
          食べログで予約
        </a>
      </header>

      <section id="top" className="hero-section">
        <div className="hero-copy rise-in">
          <p className="hero-kicker">一人飲みも、二軒目も、みんなでワイワイも。</p>
          <h1>
            三茶で朝まで
            <br />
            飲むなら、
            <br />
            ひので。
          </h1>
          <p className="hero-lead">
            毎朝5時まで楽しめる、アットホームな大衆酒場。
            近い距離感とうまい飯で、今日の乾杯をあたたかく。
          </p>
          <div className="hero-actions">
            <a
              className="button button-primary"
              href="https://tabelog.com/tokyo/A1317/A131706/13298503/"
              rel="noreferrer"
              target="_blank"
            >
              食べログで予約する
              <AssetIcon cell={[3, 2]} size="sm" />
            </a>
            <a className="button button-ghost" href="#access">
              空席状況を確認する
              <AssetIcon cell={[3, 2]} size="sm" />
            </a>
          </div>
          <p className="hero-note">
            予約・空席確認は外部予約サービスに移動します。
          </p>
          <div className="hero-cat-row" aria-hidden="true">
            <CatAsset file="asset-02.png" size="md" />
            <CatAsset file="asset-03.png" size="md" />
            <CatAsset file="asset-06.png" size="md" />
          </div>
          <div className="hero-feature-grid" aria-label="店舗の特徴">
            {featureCards.map((item) => (
              <article className="mini-feature" key={item.title}>
                <AssetIcon cell={item.cell} size="md" />
                <span>{item.title}</span>
              </article>
            ))}
          </div>
        </div>

        <div className="hero-visual rise-in">
          <Image
            alt="大衆酒場ひのでで乾杯するお客さん"
            className="cover-image"
            fill
            loading="eager"
            priority
            sizes="(max-width: 900px) 100vw, 50vw"
            src="/images/hinode/party-course.png"
          />
          <div className="lantern-label">ひので</div>
        </div>
      </section>

      <section id="about" className="section about-section">
        <div className="framed-panel about-panel rise-in">
          <div className="panel-copy">
            <div className="title-row">
              <h2>ひのではこんな店</h2>
              <CatAsset file="asset-04.png" size="sm" />
            </div>
            <p className="lead-text">はじめてでも、気づけば常連気分。</p>
            <p>
              大衆酒場ひのでは、お客さん同士やスタッフとの距離が近い、
              にぎやかで温かい居酒屋です。一人でふらっと飲みたい夜も、
              仲間と朝まで語りたい夜も、肩肘張らずに楽しめる空間でお迎えします。
            </p>
            <CatAsset file="asset-25.png" size="lg" />
          </div>
          <div className="about-image">
            <Image
              alt="提灯が並ぶ大衆酒場の店内"
              className="cover-image"
              fill
              sizes="(max-width: 900px) 100vw, 52vw"
              src="/images/hinode/interior.png"
            />
          </div>
        </div>
      </section>

      <section className="section reason-section">
        <div className="section-heading rise-in">
          <span />
          <h2>ひのでがちょうどいい理由</h2>
          <span />
        </div>
        <div className="reason-grid">
          {reasons.map((reason) => (
            <article className="reason-card rise-in" key={reason.title}>
              <CatAsset file={reason.asset} size="lg" />
              <h3>{reason.title}</h3>
              <p>{reason.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="menu" className="section menu-section">
        <div className="framed-panel menu-panel rise-in">
          <div className="panel-copy">
            <div className="title-row">
              <h2>料理・ドリンク</h2>
              <CatAsset file="asset-28.png" size="sm" />
            </div>
            <p>
              お酒が進む、ひのでの大衆酒場メニュー。
              肉料理や定番屋台メニュー、飲み放題で楽しめる定番ドリンクまで、
              気取らず満足できる料理とお酒をそろえています。
            </p>
            <CatAsset file="asset-27.png" size="md" />
          </div>
          <div className="photo-card-grid">
            {menuPhotos.map((item) => (
              <figure className="photo-card" key={item.title}>
                <div>
                  <Image
                    alt={item.alt}
                    className="cover-image"
                    fill
                    sizes="(max-width: 900px) 100vw, 24vw"
                    src={item.src}
                  />
                </div>
                <figcaption>{item.title}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section split-section">
        <article id="nomihodai" className="info-card rise-in">
          <div className="title-row">
            <h2>飲み放題</h2>
            <CatAsset file="asset-02.png" size="sm" />
          </div>
          <p className="lead-text">サクッと1時間から、朝まで延長も。</p>
          <p>
            ひのでは、1時間単位で楽しめる飲み放題をご用意しています。
            少しだけ飲みたい日も、まだまだ話し足りない日も、その場の流れに合わせて楽しめます。
          </p>
          <a
            className="button button-primary"
            href="https://tabelog.com/tokyo/A1317/A131706/13298503/"
            rel="noreferrer"
            target="_blank"
          >
            食べログで飲み放題プランを見る
            <AssetIcon cell={[3, 2]} size="sm" />
          </a>
          <CatAsset file="asset-03.png" size="xl" className="nomihodai-cat" />
        </article>

        <article className="info-card floor-card rise-in">
          <div className="title-row">
            <h2>店内・フロア紹介</h2>
            <CatAsset file="asset-30.png" size="sm" />
          </div>
          <p className="lead-text">気軽に飲める、あたたかい空間。</p>
          <p>
            一人飲みにも、友人との飲み会にも、団体利用にも使いやすい空間です。
            フロアごとに雰囲気が違うので、人数やシーンに合わせて楽しめます。
          </p>
          <div className="floor-gallery">
            {floors.map((floor) => (
              <figure key={floor.title}>
                <div>
                  <Image
                    alt={floor.alt}
                    className="cover-image"
                    fill
                    sizes="(max-width: 900px) 33vw, 12vw"
                    src={floor.src}
                  />
                </div>
                <figcaption>{floor.title}</figcaption>
              </figure>
            ))}
          </div>
        </article>
      </section>

      <section id="party" className="section party-section">
        <div className="party-grid">
          <article className="info-card image-side-card rise-in">
            <div>
              <div className="title-row">
                <h2>団体・貸切</h2>
                <CatAsset file="asset-06.png" size="sm" />
              </div>
              <p className="lead-text">少人数も、団体も。</p>
              <p>
                フロアごとに空間の違う店内で、人数やシーンに合わせて楽しめます。
                友人との飲み会、会社の集会、イベント利用、貸切での宴会までご相談ください。
              </p>
              <a className="button button-primary" href="tel:05055941139">
                団体予約を相談する
                <AssetIcon cell={[3, 2]} size="sm" />
              </a>
            </div>
            <div className="side-photo">
              <Image
                alt="団体利用しやすいテーブル席"
                className="cover-image"
                fill
                sizes="(max-width: 900px) 100vw, 26vw"
                src="/images/hinode/interior.png"
              />
            </div>
          </article>

          <article className="info-card image-side-card rise-in">
            <div>
              <div className="title-row">
                <h2>誕生日・お祝い</h2>
                <CatAsset file="asset-29.png" size="sm" />
              </div>
              <p className="lead-text">誕生日も、ひのでにぎやかに。</p>
              <p>
                記念日や誕生日のお祝いにも対応。気取らず、でもちょっと特別な空気で、
                主役がうれしくなる時間をお手伝いします。
              </p>
              <a className="button button-primary" href="tel:05055941139">
                お祝い利用を相談する
                <AssetIcon cell={[3, 2]} size="sm" />
              </a>
            </div>
            <div className="side-photo celebration">
              <CatAsset file="asset-26.png" size="hero" />
            </div>
          </article>
        </div>
      </section>

      <section id="reserve" className="section cta-section">
        <div className="cta-panel rise-in">
          <CatAsset file="asset-01.png" size="xl" />
          <div>
            <h2>今夜、ひのでで飲みませんか？</h2>
            <p>
              一人飲み、二軒目、団体予約までお気軽に。
              空席状況や予約可能な時間は、外部予約サービスからご確認ください。
            </p>
            <div className="cta-actions">
              <a
                className="button button-black"
                href="https://tabelog.com/tokyo/A1317/A131706/13298503/"
                rel="noreferrer"
                target="_blank"
              >
                食べログで予約する
                <AssetIcon cell={[3, 2]} size="sm" />
              </a>
              <a className="button button-white" href="tel:05055941139">
                電話で問い合わせる
                <AssetIcon cell={[2, 2]} size="sm" />
              </a>
            </div>
          </div>
          <CatAsset file="asset-05.png" size="xl" />
        </div>
      </section>

      <section id="access" className="section access-section">
        <div className="access-grid">
          <article className="framed-panel faq-panel rise-in">
            <div className="title-row">
              <h2>よくある質問</h2>
              <CatAsset file="asset-04.png" size="sm" />
            </div>
            <div className="faq-list">
              {faqs.map(([question, answer]) => (
                <details key={question}>
                  <summary>{question}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </article>

          <article className="framed-panel shop-panel rise-in">
            <div className="title-row">
              <h2>店舗情報・アクセス</h2>
              <CatAsset file="asset-27.png" size="sm" />
            </div>
            <dl className="shop-table">
              <div>
                <dt>店舗名</dt>
                <dd>大衆酒場ひので</dd>
              </div>
              <div>
                <dt>エリア</dt>
                <dd>三軒茶屋</dd>
              </div>
              <div>
                <dt>ジャンル</dt>
                <dd>居酒屋・創作料理・肉料理</dd>
              </div>
              <div>
                <dt>営業時間</dt>
                <dd>毎朝5時まで営業</dd>
              </div>
              <div>
                <dt>予約</dt>
                <dd>食べログなどの外部予約サービス、または電話にて受付</dd>
              </div>
            </dl>
            <div className="map-card">
              <div>
                <strong>三軒茶屋駅から徒歩すぐ！</strong>
                <p>駅近で便利な立地です。</p>
              </div>
              <AssetIcon cell={[3, 5]} size="xl" />
            </div>
          </article>
        </div>
      </section>

      <footer className="site-footer">
        <a className="brand-logo footer-logo" href="#top">
          <span>大衆酒場</span>
          <strong>ひので</strong>
          <CatAsset file="asset-03.png" size="sm" />
        </a>
        <small>© 大衆酒場ひので All Rights Reserved.</small>
      </footer>

      <div className="mobile-cta" aria-label="固定予約導線">
        <a
          href="https://tabelog.com/tokyo/A1317/A131706/13298503/"
          rel="noreferrer"
          target="_blank"
        >
          食べログで予約
        </a>
        <a href="tel:05055941139">電話する</a>
      </div>
    </main>
  );
}

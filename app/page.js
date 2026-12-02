const siteUrl = "https://sumibiyakiniku-genchan-shinjuku.vercel.app";
const storeName = "炭火焼肉 元ちゃん｜新宿歌舞伎町 韓国焼肉 食べ放題";
const displayName = "炭火焼肉 元ちゃん";
const romanizedName = "Sumibi Yakiniku Genchan";
const phone = "03-6410-4866";
const address = "東京都新宿区歌舞伎町1-6-11 新宿栄ビル1F";
const officialUrl = "https://genchan.owst.jp/";
const menuUrl = "https://www.hotpepper.jp/strJ000651960/food/";
const hotpepperUrl = "https://www.hotpepper.jp/strJ000651960/";
const tabelogUrl = "https://tabelog.com/tokyo/A1304/A130401/13040389/";
const gnaviUrl = "https://r.gnavi.co.jp/e148400/";
const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${displayName} ${address}`)}`;

const faqs = [
  {
    q: "炭火焼肉 元ちゃんはどこにありますか？",
    a: `${address}です。JR新宿駅と西武新宿駅から、それぞれ徒歩3分と案内されています。`,
  },
  {
    q: "営業時間と定休日は？",
    a: "毎日5:00から翌5:00までの24時間営業です。料理・ドリンクのラストオーダーは翌4:00で、定休日はありません。",
  },
  {
    q: "どのような焼肉を楽しめますか？",
    a: "七輪の炭火で焼くA4・A5黒毛和牛、タン、カルビ、ロース、芝浦直送と案内されるホルモンなどを楽しめます。",
  },
  {
    q: "食べ放題・飲み放題はありますか？",
    a: "A4ランクの炭火焼肉と韓国料理70種超を楽しめる食べ飲み放題が案内されています。内容と当日の価格は公式ページでご確認ください。",
  },
  {
    q: "ランチメニューはありますか？",
    a: "カルビ定食、ハラミ定食、豚ロース定食、石焼ビビンパ、純豆腐チゲなどのランチメニューが掲載されています。提供時間は店舗へご確認ください。",
  },
  {
    q: "20歳未満でも入店できますか？",
    a: "予約媒体には全席喫煙可のため、20歳未満は同伴者を含め入店不可と案内されています。最新条件は来店前に店舗へご確認ください。",
  },
  {
    q: "個室や駐車場はありますか？",
    a: "個室と専用駐車場はありません。30名以上の貸切に対応すると案内されています。",
  },
  {
    q: "支払い方法は？",
    a: "VISA、Mastercard、American Express、Diners Club、JCB、銀聯のクレジットカードと、電子マネーiDの利用が案内されています。",
  },
  {
    q: "Is an English menu available?",
    a: "Yes. The official restaurant information lists an English menu. The restaurant is in Kabukicho, about a three-minute walk from JR Shinjuku Station and Seibu-Shinjuku Station.",
  },
];

const areasJa = [
  "炭火焼肉 元ちゃん", "元ちゃん 新宿", "元ちゃん 歌舞伎町", "新宿", "新宿東口",
  "歌舞伎町", "西武新宿", "新宿三丁目", "新宿区", "新宿栄ビル", "東京都新宿",
];
const intentsJa = [
  "焼肉", "炭火焼肉", "韓国焼肉", "韓国料理", "食べ放題", "飲み放題", "食べ飲み放題",
  "24時間営業", "朝焼肉", "深夜焼肉", "ランチ", "黒毛和牛", "A4焼肉", "A5黒毛和牛",
  "ホルモン", "サムギョプサル", "冷麺", "チヂミ", "営業時間", "アクセス", "電話番号",
];
const relatedJa = areasJa.flatMap((area) => intentsJa.map((intent) => `${area} ${intent}`));

const areasEn = [
  "Sumibi Yakiniku Genchan", "Genchan Shinjuku", "Genchan Kabukicho", "Shinjuku",
  "Shinjuku East Exit", "Kabukicho", "Seibu Shinjuku", "Shinjuku Sanchome",
  "Shinjuku Tokyo", "near Shinjuku Station", "near Seibu Shinjuku Station",
];
const intentsEn = [
  "yakiniku restaurant", "charcoal yakiniku", "Korean barbecue", "Korean food", "all you can eat",
  "all you can drink", "late night restaurant", "24 hour restaurant", "breakfast yakiniku", "yakiniku lunch",
  "Japanese wagyu", "A4 wagyu", "A5 wagyu", "beef tongue", "beef hormone barbecue", "samgyeopsal",
  "cold noodles", "opening hours", "directions", "English menu", "restaurant phone number",
];
const relatedEn = areasEn.flatMap((area) => intentsEn.map((intent) => `${area} ${intent}`));

const restaurantJsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "@id": `${siteUrl}/#restaurant`,
  name: storeName,
  alternateName: [displayName, "炭火焼肉 元ちゃん 新宿東口", "炭火焼肉 元ちゃん 新宿店", romanizedName],
  url: siteUrl,
  image: [`${siteUrl}/images/feature-course.jpg`, `${siteUrl}/images/interior-wide.jpg`, `${siteUrl}/images/exterior.jpg`],
  description: "新宿・歌舞伎町でA4・A5黒毛和牛の炭火焼肉、韓国料理、食べ飲み放題、ランチを提供する24時間営業の焼肉店。",
  telephone: "+81-3-6410-4866",
  address: {
    "@type": "PostalAddress",
    streetAddress: "歌舞伎町1-6-11 新宿栄ビル1F",
    addressLocality: "新宿区",
    addressRegion: "東京都",
    postalCode: "160-0021",
    addressCountry: "JP",
  },
  servesCuisine: ["焼肉", "炭火焼肉", "韓国料理", "Yakiniku", "Korean barbecue"],
  openingHours: "Mo-Su 00:00-24:00",
  priceRange: "¥¥",
  smokingAllowed: true,
  hasMenu: menuUrl,
  paymentAccepted: "VISA, Mastercard, American Express, Diners Club, JCB, UnionPay, iD",
  sameAs: [officialUrl, hotpepperUrl, tabelogUrl, gnaviUrl, mapUrl],
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

function SectionTitle({ number, en, children, dark = false }) {
  return (
    <div className={`section-title${dark ? " is-dark" : ""}`}>
      <span className="section-no">{number}</span>
      <p>{en}</p>
      <h2>{children}</h2>
    </div>
  );
}

function ExternalLink({ href, children }) {
  return <a href={href} target="_blank" rel="noreferrer">{children}<Arrow /></a>;
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <header className="site-header">
        <a className="brand" href="#top" aria-label="炭火焼肉 元ちゃん トップ">
          <span className="brand-mark">元</span>
          <span className="brand-copy"><b>{displayName}</b><small>SHINJUKU · KABUKICHO</small></span>
        </a>
        <nav aria-label="メインナビゲーション">
          <a href="#story">元ちゃんについて</a>
          <a href="#menu">料理</a>
          <a href="#space">店内</a>
          <a href="#info">店舗情報</a>
          <a href="#access">アクセス</a>
        </nav>
        <a className="header-contact" href={`tel:${phone.replaceAll("-", "")}`}>電話する <Arrow /></a>
      </header>

      <main id="top">
        <section className="hero refreshHero"><img className="refreshHeroPhoto" src="/images/refresh-hero.jpg" alt="炭火焼肉 元ちゃん 新宿東口店の店舗写真" width="960" height="960" fetchPriority="high" />
          <div className="hero-copy">
            <div className="hero-topline"><span>SUMIBI YAKINIKU</span><span>OPEN 24 HOURS</span></div>
            <p className="hero-kicker">新宿歌舞伎町・炭火焼肉・韓国料理</p>
            <h1><small>炭火焼肉</small>元ちゃん<small>新宿東口 · GENCHAN</small></h1>
            <p className="hero-statement">炭火を囲む。<br />好きなだけ、心ゆくまで。</p>
            <p className="hero-lead">A4ランクの炭火焼肉と韓国料理70種超。新宿の真ん中で、朝も昼も夜も焼肉を。</p>
            <div className="hero-actions">
              <a className="button button-fill" href={`tel:${phone.replaceAll("-", "")}`}>電話する <span>{phone}</span></a>
              <a className="button button-line" href={mapUrl} target="_blank" rel="noreferrer">地図・アクセス <Arrow /></a>
            </div>
            <dl className="hero-facts">
              <div><dt>HOURS</dt><dd>24時間営業</dd></div>
              <div><dt>ACCESS</dt><dd>新宿駅 徒歩3分</dd></div>
              <div><dt>STYLE</dt><dd>七輪・炭火焼肉</dd></div>
            </dl>
          </div>
          <div className="hero-visual">
            <img src="/images/feature-course.jpg" alt="炭火焼肉 元ちゃんの黒毛和牛サーロインと厚切り肉" width="818" height="818" fetchPriority="high" />
            <div className="hero-overlay" />
            <p className="vertical-type">焼いて、食べて、また焼いて。</p>
            <div className="image-caption"><span>SHINJUKU KABUKICHO</span><span>CHARCOAL GRILL</span></div>
          </div>
          <a className="scroll" href="#story">SCROLL <i>↓</i></a>
        </section>

        <section className="story section-paper" id="story">
          <SectionTitle number="01" en="ABOUT GENCHAN">歌舞伎町で、炭火の焼肉を<br />いつでも、にぎやかに。</SectionTitle>
          <div className="story-grid">
            <div className="story-image image-frame">
              <img src="/images/hero-beef.jpg" alt="炭火焼肉 元ちゃんで提供する霜降りの焼肉" width="480" height="480" loading="lazy" />
              <span className="frame-label">A4 / A5 WAGYU</span>
            </div>
            <div className="story-copy">
              <p className="lead-jp">七輪の炭火で焼く肉と、<br />食卓を満たす韓国料理。</p>
              <p>炭火焼肉 元ちゃんは、新宿・歌舞伎町にある24時間営業の焼肉店です。A4ランクの炭火焼肉と韓国料理70種超を組み合わせた食べ飲み放題を中心に、黒毛和牛、タン、ホルモン、サムギョプサル、チヂミやビビンパまで幅広くそろえています。</p>
              <p>JR新宿駅、西武新宿駅から徒歩3分。決まった食事時間に縛られず、ランチから深夜、朝の時間まで、炭火を囲めます。</p>
              <div className="accent-note"><b>24</b><span>HOURS<br />EVERY DAY</span></div>
            </div>
          </div>
        </section><figure className="refreshPhotoBand"><img src="/images/refresh-detail.jpg" alt="炭火焼肉 元ちゃん 新宿東口店の提供写真" width="958" height="960" loading="lazy" /><figcaption>炭火焼肉 元ちゃん 新宿東口店</figcaption></figure>

        <section className="signature section-ink" id="menu">
          <SectionTitle number="02" en="YAKINIKU & KOREAN FOOD" dark>肉も、韓国料理も。<br />選ぶ楽しさまで食べ放題。</SectionTitle>
          <div className="signature-lead">
            <p>A4ランクの焼肉をはじめ、ホルモン、豚・鶏・海鮮、キムチやナムル、一品料理、チゲ、クッパ、麺まで。食べ放題の枠を超えて、焼く・つまむ・締めるを一度に楽しめます。</p>
            <a href={menuUrl} target="_blank" rel="noreferrer">公式掲載のメニューを見る <Arrow /></a>
          </div>
          <div className="food-editorial">
            <article className="food-feature">
              <div className="food-photo"><img src="/images/feature-karubi.jpg" alt="炭火焼肉 元ちゃんのカルビと上カルビ" width="450" height="450" loading="lazy" /></div>
              <div className="food-caption"><span>01 / WAGYU</span><h3>カルビ・上カルビ</h3><p>炭火で香ばしく焼き上げる、元ちゃんの定番。掲載価格 880円（税込）。</p></div>
            </article>
            <article className="food-list">
              <span className="food-list-kicker">À LA CARTE SELECTION</span>
              <dl>
                <div><dt>タン塩</dt><dd>1,045円</dd></div>
                <div><dt>黒毛和牛A5 ロース</dt><dd>1,078円</dd></div>
                <div><dt>黒毛和牛A5 上カルビ</dt><dd>1,738円</dd></div>
                <div><dt>ホルモン5点盛り</dt><dd>2,288円</dd></div>
                <div><dt>チヂミ</dt><dd>1,078円</dd></div>
              </dl>
              <small>価格は税込の掲載価格です。内容・価格は変更される場合があります。</small>
            </article>
          </div>
        </section>

        <section className="courses section-red" id="courses">
          <div className="courses-head">
            <SectionTitle number="03" en="ALL-YOU-CAN-EAT">焼肉と韓国料理を、<br />一卓に惜しみなく。</SectionTitle>
            <p>食べ放題と飲み放題を組み合わせたコースを用意。A4ランクの焼肉から、キムチ、ナムル、チヂミ、ビビンパなどの韓国料理まで、一度の食事で幅広く楽しめます。</p>
          </div>
          <div className="course-grid">
            <article className="course-card course-card-main">
              <img src="/images/course-70.jpg" alt="炭火焼肉 元ちゃんのA4焼肉と韓国料理70品食べ飲み放題" width="380" height="380" loading="lazy" />
              <div className="course-body"><p>STANDARD / 70 ITEMS</p><h3>A4炭火焼肉＋韓国料理<br />食べ飲み放題</h3><div className="course-price"><span>掲載価格</span><b>3,480<small>円〜</small></b></div><span className="course-note">女性・男性で価格設定が異なります</span></div>
            </article>
            <article className="course-card">
              <img src="/images/sirloin-course.jpg" alt="炭火焼肉 元ちゃんの黒毛和牛サーロインと厚切り三点盛りコース" width="380" height="380" loading="lazy" />
              <div className="course-body"><p>SIRLOIN / PREMIUM CUTS</p><h3>黒毛和牛サーロイン＋<br />厚切り三点盛り</h3><p className="course-description">A4ランクの炭火焼肉と旨辛メニュー、韓国料理を組み合わせた上位プランも案内されています。</p></div>
            </article>
          </div>
          <p className="price-caution">掲載内容・価格は変更される場合があります。来店前に公式ページまたは店舗へご確認ください。</p>
        </section>

        <section className="lunch section-paper" id="lunch">
          <div className="lunch-layout">
            <SectionTitle number="04" en="LUNCH & LATE NIGHT">昼にも、深夜にも。<br />歌舞伎町の焼肉時間。</SectionTitle>
            <div className="lunch-copy"><p>カルビ定食、ハラミ定食、豚ロース定食のほか、石焼ビビンパ、純豆腐チゲ、冷麺などを掲載。24時間営業だからこそ、街の時間に合わせた食事ができます。</p></div>
            <div className="lunch-menu">
              <div><span>カルビ定食</span><b>1,045円</b></div>
              <div><span>豚ロース定食</span><b>935円</b></div>
              <div><span>ハラミ定食</span><b>935円</b></div>
              <div><span>日替わりランチ</span><b>715円</b></div>
            </div>
          </div>
        </section>

        <section className="space section-ink" id="space">
          <SectionTitle number="05" en="THE TABLE" dark>七輪を囲む、<br />活気のあるテーブル。</SectionTitle>
          <div className="space-gallery">
            <figure className="space-large"><img src="/images/interior-wide.jpg" alt="炭火焼肉 元ちゃん新宿歌舞伎町の七輪と排煙ダクトを備えた店内" width="1200" height="900" loading="lazy" /><figcaption>TABLE SEATING / CHARCOAL GRILL</figcaption></figure>
            <div className="space-side">
              <figure><img src="/images/exterior.jpg" alt="新宿歌舞伎町の炭火焼肉 元ちゃん店舗入口" width="959" height="959" loading="lazy" /><figcaption>KABUKICHO / 1—6—11</figcaption></figure>
              <p>総席数49席。30名以上の貸切に対応すると案内されています。個室はありません。</p>
            </div>
          </div>
          <div className="notice"><span>20+</span><p><b>20歳未満は入店できません</b>全席喫煙可のため、同伴者を含め20歳未満は入店不可と案内されています。最新条件は店舗へご確認ください。</p></div>
        </section>

        <section className="info section-paper" id="info">
          <SectionTitle number="06" en="INFORMATION">ご来店の前に。</SectionTitle>
          <div className="info-grid">
            <dl className="info-table">
              <div><dt>正式店名</dt><dd>{storeName}</dd></div>
              <div><dt>住所</dt><dd>{address}</dd></div>
              <div><dt>電話番号</dt><dd><a href={`tel:${phone.replaceAll("-", "")}`}>{phone}</a></dd></div>
              <div><dt>営業時間</dt><dd>月〜日・祝日・祝前日 5:00〜翌5:00<br /><small>料理・ドリンク L.O. 翌4:00／24時間営業</small></dd></div>
              <div><dt>定休日</dt><dd>なし</dd></div>
              <div><dt>席・貸切</dt><dd>49席／個室なし／30名以上で貸切可</dd></div>
              <div><dt>喫煙</dt><dd>全席喫煙可／20歳未満入店不可</dd></div>
              <div><dt>設備</dt><dd>Wi-Fiあり／英語メニューあり／駐車場なし</dd></div>
              <div><dt>支払い</dt><dd>各種クレジットカード、iD</dd></div>
            </dl>
            <aside className="info-contact">
              <p>CONTACT</p><h3>今いる場所から、<br />次の焼肉へ。</h3>
              <p>営業状況やメニューについては、店舗へ直接お問い合わせください。</p>
              <a className="button button-dark" href={`tel:${phone.replaceAll("-", "")}`}>店舗へ電話する <Arrow /></a>
              <a className="tel-link" href={`tel:${phone.replaceAll("-", "")}`}>{phone}<small>ご予約・お問い合わせ</small></a>
            </aside>
          </div>
        </section>

        <section className="access section-sand" id="access">
          <SectionTitle number="07" en="ACCESS">新宿駅から徒歩3分。<br />歌舞伎町一丁目へ。</SectionTitle>
          <div className="access-grid">
            <div className="access-address"><p>〒160-0021</p><address>{address}</address><p>JR新宿駅 徒歩3分<br />西武新宿駅 徒歩3分</p><a className="button button-map" href={mapUrl} target="_blank" rel="noreferrer">Googleマップを開く <Arrow /></a></div>
            <div className="map-panel" aria-hidden="true"><span className="map-ring"></span><span className="map-pin">元</span><p>SHINJUKU<br />KABUKICHO<br /><b>1—6—11</b></p></div>
          </div>
        </section>

        <section className="english section-ink" id="english">
          <SectionTitle number="08" en="ENGLISH GUIDE" dark>English Guide</SectionTitle>
          <div className="english-intro"><p className="english-lead">Charcoal-grilled yakiniku,<br />Korean dishes, any time of day.</p><p>{romanizedName} is a 24-hour charcoal yakiniku restaurant in Kabukicho, Shinjuku. The menu includes A4 and A5 wagyu, beef tongue, fresh horumon, samgyeopsal, kimchi, Korean pancakes, bibimbap, jjigae and cold noodles. All-you-can-eat and all-you-can-drink plans are available.</p></div>
          <dl className="english-facts">
            <div><dt>LOCATION</dt><dd>Shinjuku Sakae Building 1F,<br />1-6-11 Kabukicho, Shinjuku-ku, Tokyo</dd></div>
            <div><dt>HOURS</dt><dd>Open 24 hours<br />Last order 4:00 a.m. / No regular closing day</dd></div>
            <div><dt>ACCESS</dt><dd>3 minutes on foot from JR Shinjuku Station<br />3 minutes from Seibu-Shinjuku Station</dd></div>
            <div><dt>IMPORTANT</dt><dd>Smoking is permitted throughout the restaurant. Guests under 20, including accompanied minors, cannot enter.</dd></div>
          </dl>
          <div className="english-actions"><a className="button button-fill" href={`tel:${phone.replaceAll("-", "")}`}>CALL {phone}</a><a className="button button-line" href={mapUrl} target="_blank" rel="noreferrer">OPEN GOOGLE MAPS <Arrow /></a></div>
          <p className="korean-note"><span>한국어 안내</span>신주쿠 가부키초에 있는 24시간 숯불 야키니쿠 전문점입니다. A4·A5 와규와 한국 요리, 무제한 메뉴를 안내하고 있습니다.</p>
        </section>

        <section className="faq section-paper" id="faq">
          <SectionTitle number="09" en="FREQUENTLY ASKED QUESTIONS">よくあるご質問。</SectionTitle>
          <div className="faq-list">{faqs.map((faq, index) => <details key={faq.q}><summary><span>{String(index + 1).padStart(2, "0")}</span>{faq.q}<i>＋</i></summary><p>{faq.a}</p></details>)}</div>
        </section>

        <section className="links section-sand">
          <p className="links-label">OFFICIAL & REFERENCE LINKS</p>
          <div className="link-list"><ExternalLink href={officialUrl}>公式ホームページ</ExternalLink><ExternalLink href={hotpepperUrl}>ホットペッパーグルメ</ExternalLink><ExternalLink href={tabelogUrl}>食べログ</ExternalLink><ExternalLink href={gnaviUrl}>楽天ぐるなび</ExternalLink><ExternalLink href={mapUrl}>Googleマップ</ExternalLink></div>
          <details className="search-terms"><summary>関連する日本語・英語の検索語を見る <span>＋</span></summary><div><h3>日本語</h3><p>{relatedJa.join(" ／ ")}</p><h3>English</h3><p lang="en">{relatedEn.join(" / ")}</p></div></details>
        </section>

        <section className="closing">
          <img src="/images/hero.png" alt="炭火焼肉 元ちゃんの店内、焼肉、韓国料理のイメージ" width="518" height="518" loading="lazy" />
          <div className="closing-shade" />
          <div className="closing-copy"><p>OPEN 24 HOURS · SHINJUKU KABUKICHO</p><h2>焼肉は、<br />食べたい時が<br />いちばん旨い。</h2><a className="button button-fill" href={mapUrl} target="_blank" rel="noreferrer">地図を開く <Arrow /></a></div>
        </section>
      </main>

      <footer>
        <div className="footer-brand"><span className="brand-mark">元</span><div><b>{displayName}</b><small>{romanizedName}</small></div></div>
        <div className="footer-info"><p>{address}</p><a href={`tel:${phone.replaceAll("-", "")}`}>{phone}</a></div>
        <p className="footer-copy">© {displayName}</p>
      </footer>
    </>
  );
}

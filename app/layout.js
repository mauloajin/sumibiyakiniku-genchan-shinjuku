import "./google-name.css";
import "./globals.css";

const siteUrl = "https://sumibiyakiniku-genchan-shinjuku.vercel.app";
const title = "炭火焼肉 元ちゃん｜新宿歌舞伎町 韓国焼肉 食べ放題";
const description = "新宿・歌舞伎町の炭火焼肉 元ちゃん。A4・A5黒毛和牛、炭火焼肉と韓国料理の食べ飲み放題、ランチをご案内。JR新宿駅・西武新宿駅から徒歩3分、24時間営業。";

const originalMetadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: siteUrl,
    siteName: "炭火焼肉 元ちゃん",
    title,
    description: "炭火を囲む。好きなだけ、心ゆくまで。新宿歌舞伎町の24時間営業・炭火焼肉と韓国料理。",
    images: [{ url: "/og.png", width: 1680, height: 944, alt: "炭火焼肉 元ちゃん 新宿歌舞伎町 24時間営業" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return <html lang="ja"><body>{children}</body></html>;
}

export const metadata = {...originalMetadata, title:"炭火焼肉 元ちゃん 新宿東口店", openGraph:{...originalMetadata.openGraph,title:"炭火焼肉 元ちゃん 新宿東口店"},twitter:{...originalMetadata.twitter,title:"炭火焼肉 元ちゃん 新宿東口店"}};

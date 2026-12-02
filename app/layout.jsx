import "./google-name.css";
import "./globals.css";
const originalMetadata = {"title": "焼肉なかた 大井町店｜東京・大井町", "description": "大井町駅から徒歩4分。注文を受けてから手切りする肉と自家製だれを楽しむ焼肉店です。アラカルトも食べ放題も、集まり方に合わせて。平日は翌1時まで営業しています。", "alternates": {"canonical": "https://yakiniku-nakata-oimachi.vercel.app/"}, "openGraph": {"title": "焼肉なかた 大井町店｜東京・大井町", "description": "大井町駅から徒歩4分。注文を受けてから手切りする肉と自家製だれを楽しむ焼肉店です。アラカルトも食べ放題も、集まり方に合わせて。平日は翌1時まで営業しています。", "url": "https://yakiniku-nakata-oimachi.vercel.app/", "locale": "ja_JP", "type": "website", "images": ["https://yakiniku-nakata-oimachi.vercel.app/images/refresh-hero.jpg"]}, "twitter": {"card": "summary_large_image", "title": "焼肉なかた 大井町店｜東京・大井町", "description": "大井町駅から徒歩4分。注文を受けてから手切りする肉と自家製だれを楽しむ焼肉店です。アラカルトも食べ放題も、集まり方に合わせて。平日は翌1時まで営業しています。"}};
export default function Layout({children}){return <html lang="ja"><body>{children}</body></html>}

export const metadata = {...originalMetadata, title:"焼肉なかた｜大井町 焼肉", openGraph:{...originalMetadata.openGraph,title:"焼肉なかた｜大井町 焼肉"},twitter:{...originalMetadata.twitter,title:"焼肉なかた｜大井町 焼肉"}};

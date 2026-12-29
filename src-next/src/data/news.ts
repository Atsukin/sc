export interface NewsItem {
  date: string
  /** 画像の代替テキストに使う。画面には出ない */
  title: string
  /** 本文。改行はそのまま表示される */
  content: string
  /** 2枚以上ならスライド表示。写真がないニュースは白文字の会社ロゴ（/images/SC_logo_white.png）を入れる */
  images: string[]
  link?: string
  linkText?: string
  /** スライド1枚目がロゴのときの背景色 */
  logoBackground?: string
}

/**
 * トップページのニュース。新しいものを先頭に足す。
 * 上部の NEWS 欄（InfoSection）と下部の写真付きカード（NewsSection）の両方に全件表示される。
 */
export const newsItems: NewsItem[] = [
  {
    date: "2026.12.28",
    title: "年末年始のお知らせ",
    content: "•年末年始のお知らせ\n平素は格別のご高配を賜り、誠にありがとうございます。\n\n年末年始も休まず営業いたします。\nお問い合わせをお待ちしております。",
    images: [
      "/images/SC_logo_white.png"
    ]
  },
  {
    date: "2026.10.23",
    title: "石垣島での珊瑚の植え付け",
    content: "この度、沖縄県石垣島に弊社の珊瑚の植え付けが完了しました。油そば専門店「はてな沖縄本店」では売上げの一部を珊瑚再生活動のサポートに充てています。今後も素晴らしい未来に向けて頑張ります。",
    images: [
      "/images/1023/coral_news_002.jpg",
      "/images/1023/coral_news_001.jpg",
      "/images/1023/coral_news_003.jpg",
      "/images/1023/coral_news_004.jpg"
    ]
  },
  {
    date: "2026.08.21",
    title: "少年少女サッカー大会 in Jヴィレッジ",
    content: "昨年に引き続き、8月15日〜16日の2日間にわたり、福島県のJ-VILLAGEにて少年少女サッカー大会の主催をいたしました。\n\n連日ともに熱い戦いが繰り広げられ、今年は晴れ間が少なかった東北の夏ではありましたが、子供達にとって良い思い出になったのではないでしょうか。",
    images: [
      "/images/0821/soccer_news_001.jpg",
      "/images/0821/soccer_news_002.jpg",
      "/images/0821/soccer_news_003.jpg",
      "/images/0821/soccer_news_004.jpg",
      "/images/0821/soccer_news_005.jpg"
    ]
  },
  {
    date: "2026.08.11",
    title: "お盆期間中の営業のお知らせ",
    content: "•お盆期間中の営業のお知らせ\n平素は格別のご高配を賜り、誠にありがとうございます。お盆期間中（8月13日〜8月16日）も休まず営業いたします。お問い合わせ・ご相談はいつでもお気軽にお寄せください。",
    images: [
      "/images/SC_logo_white.png"
    ]
  },
  {
    date: "2026.05.16",
    title: "名取市消防本部より感謝状",
    content: "弊社代表取締役 千葉が名取市消防本部から感謝状をいただきました。\n先日、本社を構える名取市にて火災による災害が発生しました。\nその際の救助活動が高く評価されました。\n\n今後も安全で安心な暮らしのために、弊社は地域と共に歩んでまいります。",
    images: [
      "/images/0516/S__476471299_0.jpg",
      "/images/0516/S__476471300_0.jpg",
      "/images/0516/S__476471301_0.jpg"
    ],
    logoBackground: "#fff"
  },
  {
    date: "2026.05.09",
    title: "アクアプラネット",
    content: "NPO法人「アクアプラネット」を応援しております。売上げの一部を珊瑚再生活動に寄付をすることで、今後も持続可能な社会の実現に貢献します。",
    images: [
      "/images/0509/S__475635734_0.jpg",
      "/images/0509/S__475635731_0.jpg",
      "/images/0509/S__475635732_0.jpg",
      "/images/0509/S__475635733_0.jpg"
    ],
    logoBackground: "#fff"
  },
  {
    date: "2026.05.08",
    title: "FC琉球",
    content: "サッカーJ3リーグ「FC琉球」を応援しております。先日の美ら海支店開設に続き、私達は今後もあらゆる人と地域をエネルギーでみたし続けて参ります。",
    images: [
      "/images/0509/S__475635729_0.jpg",
      "/images/0509/S__475635730_0.jpg"
    ]
  },
  {
    date: "2026.05.04",
    title: "はてな 沖縄本店",
    content: "油そば専門店「はてな 沖縄本店」を5月20日にオープンします。\n私たちは私たちの可能性を信じ、あらゆる事業にチャレンジをして参ります。\n沖縄県のみなさま、沖縄県にお越しのみなさま、是非お立ち寄り下さい。",
    images: [
      "/images/SC_logo_white.png"
    ],
    link: "https://www.instagram.com/hatena_okinawahonten?igsh=NWoyYzhlcXZ0YTcy",
    linkText: "詳しく見る"
  },
  {
    date: "2026.04.28",
    title: "コバルトーレ女川",
    content: "東北社会人サッカーリーグ「コバルトーレ女川」を応援しております。\n震災復興から上を目指すチームとともに、私たちも日々努力をして参ります。",
    images: [
      "/images/SC_logo_white.png"
    ],
    link: "https://cobaltore.com/",
    linkText: "詳しく見る"
  },
  {
    date: "2026.04.21",
    title: "apex.skills.football",
    content: "全国を拠点とするサッカーマンツーマン指導「apex.skills.football」の運営をスタートしました。\n現役選手のサポートを含め、各地域でサッカー選手を夢見る子供達、多くの人々の力になれるよう全力で応援をして参ります。",
    images: [
      "/images/SC_logo_white.png"
    ],
    link: "https://www.instagram.com/apex.skills.football?igsh=eXVpMXZ1aTdnZmZn",
    linkText: "詳しく見る"
  },
  {
    date: "2026.02.06",
    title: "美ら海支店オープンのお知らせ",
    content: "•美ら海支店オープンのお知らせ\n\n太陽光発電システム、蓄電池システム普及への取り組みはもちろんのこと、新たな事業へのチャレンジにて更なる地域社会への貢献を考え、沖縄県に「美ら海支店」を開設しました。\n\n「エネルギーでみたせ」\n\n人も地域もエネルギーでみたし続けて参ります。\n\n株式会社SC\n美ら海支店\n〒901-2227 沖縄県宜野湾市宇地泊1-7-20 2F",
    images: [
      "/images/SC_logo_white.png"
    ]
  },
  {
    date: "2025.12.27",
    title: "年末年始のお知らせ",
    content: "•年末年始のお知らせ\n平素は格別のご高配を賜り、誠にありがとうございます。\n\n年末年始も休まず営業いたします。\nお問い合わせをお待ちしております。",
    images: [
      "/images/SC_logo_white.png"
    ]
  },
  {
    date: "2025.08.28",
    title: "増田西SSS杯",
    content: "少年少女サッカー大会である「増田西SSS杯」を主催いたしました。未来を担う子供たちが、日頃の練習の成果を発揮し、勝つ喜びも負ける悔しさも感じながらも、皆が最後まで諦めずにボールを追いかけ、一生懸命プレイする姿に、私たちも元気を貰いました。私達は今後も、子供たちの明るい未来の為にと想い、活動を続けて参ります。",
    images: [
      "/images/sc_news_1.jpg",
      "/images/sc_news_2.jpg",
      "/images/sc_news_3.jpg",
      "/images/sc_news_4.jpg",
      "/images/sc_news_5.jpg"
    ],
    logoBackground: "#fff"
  },
  {
    date: "2025.02.01",
    title: "Jヴィレッジ",
    content: "ナショナルトレーニングセンター「Jヴィレッジ」を応援しております。",
    images: [
      "/images/jvillage-logo.png",
      "/images/sc-jvillage.jpg"
    ],
    link: "https://j-village.jp/",
    linkText: "詳しく見る",
    logoBackground: "#fff"
  },
  {
    date: "2024.12.23",
    title: "年末年始のお知らせ",
    content: "•年末年始のお知らせ\n平素は格別のご高配を賜り、誠にありがとうございます。\n\n年末年始も休まず営業いたします。\nお問い合わせをお待ちしております。",
    images: [
      "/images/SC_logo_white.png"
    ]
  },
  {
    date: "2024.12.18",
    title: "Super Chill",
    content: "ブランド名を「Super Chill」と題して、苺の栽培事業を行っております。今シーズンの栽培もスタートをしました。クリスマスには皆様にお届け出来ますよう、心を込めて作業に取り組んで参ります。販売サイトは以下のリンクからご覧いただけます。",
    images: [
      "/images/SuperChill_logo.png",
      "/images/itigo1.jpg",
      "/images/itigo2.jpg",
      "/images/itigo3.jpg",
      "/images/itigo4.jpg"
    ],
    link: "https://ichigosuperchill.com/",
    linkText: "詳しく見る",
    logoBackground: "#333333cc"
  },
  {
    date: "2024.09.18",
    title: "苺栽培事業",
    content: "苺栽培事業も行っております。今シーズンの栽培もスタートをしました。",
    images: [
      "/images/SC_logo_white.png"
    ]
  },
  {
    date: "2024.06.26",
    title: "さんご畑",
    content: "陸上の珊瑚養殖を行う「さんご畑」を応援しています。「さんご畑」は世界初、陸上での珊瑚養殖を成功させた施設です。「エネルギーでみたせ」この理念を軸に、今後も様々な活動を行い、人に地域に貢献をし続けて参ります。",
    images: [
      "/images/sango.jpg"
    ],
    link: "https://www.seaseed.com/coral-farm",
    linkText: "詳しく見る"
  }
]

import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ArticleDates, CompareTable, RelatedLinks } from '@/components/lp/ArticleParts';
import CheckList from '@/components/lp/CheckList';
import CtaBlock from '@/components/lp/CtaBlock';
import FaqList from '@/components/lp/FaqList';
import FixedCtaBar from '@/components/lp/FixedCtaBar';
import JsonLd from '@/components/lp/JsonLd';
import LpHero from '@/components/lp/LpHero';
import LpSection, { Copy, LpSubheading } from '@/components/lp/LpSection';
import LpViewTracker from '@/components/lp/LpViewTracker';
import SourceNote from '@/components/lp/SourceNote';
import { absoluteUrl, articleNode, breadcrumbNode, faqNode, graph, localBusinessNode } from '@/components/lp/structuredData';
import type { Faq, Source } from '@/components/lp/types';
import { COLUMN_PATH, SOLAR_ARTICLES, articleBreadcrumbs, findArticle } from '../articles';

// 停電・災害対策の解説記事。設計は docs/seo/site-structure-solar.md §3-5（キーワード N8・G4）。
// 停電の規模の数値は、下の SOURCES の一次資料で確認したものだけを載せる。

const ARTICLE = findArticle('/solar/blackout/');
const PATH = ARTICLE.path;
const PUBLISHED = ARTICLE.published;
const MODIFIED = ARTICLE.modified;
/** 出典を確認した日 */
const CHECKED_AT = '2026-12-23';

const TITLE = '停電に備える太陽光発電と蓄電池｜宮城の地震・台風への対策';
const DESCRIPTION =
  '東日本大震災や2022年の福島県沖地震で大規模な停電を経験した宮城だからこそ考えたい、太陽光発電と蓄電池による停電への備え。停電時にできること、全負荷型と特定負荷型の違い、導入前に確認したいことを解説します。';

const BREADCRUMBS = articleBreadcrumbs(ARTICLE);

const OUTAGE_SOURCES: Source[] = [
  {
    label: '内閣府 防災情報「3月11日の地震により東北電力で発生した広域停電の概要」（経済産業省提供資料、PDF）',
    url: 'https://www.bousai.go.jp/kaigirep/chousakai/tohokukyokun/9/pdf/sub2.pdf',
  },
  {
    label: '経済産業省 自然災害対策WG「福島県沖地震における設備被害と対応状況について」（東北電力ネットワーク、PDF）',
    url: 'https://www.meti.go.jp/shingikai/sankoshin/hoan_shohi/denryoku_anzen/denki_setsubi/pdf/015_02_00.pdf',
  },
];

const HAZARD_SOURCES: Source[] = [
  {
    label: '名取市「名取市ハザードマップ（津波、洪水・土砂災害、内水）を更新しました」',
    url: 'https://www.city.natori.miyagi.jp/site/bousai-keiiban/41622.html',
  },
];

const CHECKS = [
  '停電中に使いたい家電（冷蔵庫・照明・スマートフォンの充電・エアコンなど）',
  'その家電が 100V か 200V か（エコキュート・IH・一部のエアコンは 200V）',
  '電気を使いたい部屋はどこか（家全体か、居間と台所だけか）',
  '停電したときに自動で切り替わるか、手で操作が必要か',
  '蓄電池を置く場所（屋内か屋外か、浸水の想定はどうか）',
];

const FAQS: Faq[] = [
  {
    question: '太陽光発電があれば、停電中も電気を使えますか？',
    answer:
      '多くの機種では、パワーコンディショナを自立運転に切り替えると、晴れて発電している間だけ、専用のコンセントから電気を使えます。夜間や発電量が少ないときは使えないため、夜も使いたい場合は蓄電池を組み合わせます。',
  },
  {
    question: '蓄電池があれば、停電中も普段どおりに生活できますか？',
    answer:
      '使える範囲は蓄電池の容量と出力、全負荷型か特定負荷型か、200V に対応しているかで変わります。同時にたくさんの家電を使うと出力が足りなくなることがあるため、停電中に使いたい家電を決めてから機種を選びます。',
  },
  {
    question: '今ある太陽光発電に、蓄電池だけを後から付けられますか？',
    answer:
      '後付けできます。今のパワーコンディショナを使い続けるか、蓄電池と一体のハイブリッド型に交換するかなど、組み合わせ方は今の設備によって変わるため、現地で確認します。',
  },
];

export const metadata: Metadata = {
  title: `${TITLE}｜株式会社SC`,
  description: DESCRIPTION,
  alternates: { canonical: absoluteUrl(PATH) },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: absoluteUrl(PATH),
    siteName: '株式会社SC',
    type: 'article',
    locale: 'ja_JP',
    publishedTime: PUBLISHED,
    modifiedTime: MODIFIED,
  },
};

export default function SolarBlackoutPage() {
  const jsonLd = graph([
    breadcrumbNode(BREADCRUMBS),
    articleNode({
      path: PATH,
      headline: TITLE,
      description: DESCRIPTION,
      datePublished: PUBLISHED,
      dateModified: MODIFIED,
      image: ARTICLE.image.src,
    }),
    faqNode(FAQS),
    // layout.tsx に LocalBusiness が入るまでの暫定
    localBusinessNode(),
  ]);

  return (
    <div className="bg-white pb-20 text-body md:pb-0">
      <JsonLd data={jsonLd} />
      <LpViewTracker />
      <Header variant="light" />

      <main>
        <LpHero
          breadcrumbs={BREADCRUMBS}
          title="停電に備える太陽光発電と蓄電池"
          lead={
            <div className="space-y-4">
              <p>
                宮城県は、東日本大震災や2022年の福島県沖地震で、大規模な停電を経験してきました。太陽光発電と蓄電池があると、停電中にどこまで電気を使えるのか。導入の前に知っておきたいことをまとめました。
              </p>
              <ArticleDates published={PUBLISHED} modified={MODIFIED} />
            </div>
          }
          image={ARTICLE.image}
        />

        <LpSection id="history" title="宮城で起きた大規模な停電" tone="sky">
          <LpSubheading>2011年3月11日 東日本大震災</LpSubheading>
          <Copy>
            <p>
              東北電力の管内では、最大で<strong className="text-ink">約466万戸</strong>
              が停電しました。青森県・岩手県・秋田県は全域、宮城県と山形県はほぼ全域が停電し、発災から3日で約80%、8日で約94%の停電が解消されています（復旧作業に取りかかれない地域を含む割合）。
            </p>
          </Copy>
          <LpSubheading>2022年3月16日 福島県沖地震</LpSubheading>
          <Copy>
            <p>
              宮城県と福島県で最大震度6強を観測したこの地震では、東北電力ネットワークの管内で最大
              <strong className="text-ink">158,370戸</strong>
              が停電し、すべての停電が解消するまでに約22時間かかりました。
            </p>
            <p>
              大きな地震のあとは、数時間から数日のあいだ電気が使えないことがあります。冷蔵庫や照明、スマートフォンの充電、冬の暖房をどうするかは、宮城で暮らすうえで考えておきたいことです。
            </p>
          </Copy>
          <SourceNote sources={OUTAGE_SOURCES} checkedAt={CHECKED_AT} />
        </LpSection>

        <LpSection id="solar-only" title="停電時、太陽光発電だけでできること">
          <Copy>
            <p>
              太陽光発電は、停電すると電力会社の送配電網から切り離されて止まります。多くの機種では、パワーコンディショナを
              <strong className="text-ink">自立運転</strong>
              に切り替えると、専用のコンセントから電気を使えるようになります。
            </p>
            <p>ただし、次のような制約があります。</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>使えるのは、晴れて発電している昼間だけです。夜や雨の日は使えません。</li>
              <li>使えるのは専用のコンセントだけで、家じゅうのコンセントに電気が来るわけではありません。</li>
              <li>使える電力には上限があり、同時に使える家電は限られます（上限は機種によります）。</li>
              <li>切り替えに手で操作が必要な機種が多いため、操作の方法を確かめておく必要があります。</li>
            </ul>
          </Copy>
        </LpSection>

        <LpSection id="battery" title="蓄電池があるとできること" tone="sky">
          <Copy>
            <p>
              蓄電池があると、昼に太陽光で発電した電気をためて、夜も使えるようになります。停電が何日か続いても、晴れた日に充電し、夜に使うことをくり返せます。
            </p>
            <p>
              停電を検知して自動で切り替わる機種もあり、夜中に停電しても、冷蔵庫や照明などを使い続けられます。どこまで使えるかは、蓄電池の容量（ためられる電気の量）と出力（同時に使える電気の量）、そして次に説明する「全負荷型」か「特定負荷型」かで決まります。
            </p>
          </Copy>
        </LpSection>

        <LpSection id="type" title="全負荷型と特定負荷型の違い">
          <Copy>
            <p>蓄電池は、停電したときに電気を届ける範囲によって、2つの方式に分かれます。</p>
          </Copy>
          <CompareTable
            caption="停電時に電気を使える範囲"
            columns={['全負荷型', '特定負荷型']}
            rows={[
              {
                label: '使える範囲',
                values: ['家じゅうのコンセント', 'あらかじめ決めた部屋・コンセントだけ'],
              },
              {
                label: '200V の家電',
                values: [
                  '対応する機種なら、エコキュートや IH も使える',
                  '100V だけの機種が多い。200V の家電は使えないことがある',
                ],
              },
              {
                label: '向いている家庭',
                values: [
                  'オール電化で、停電中もお風呂や調理をしたい',
                  '冷蔵庫・照明・通信など、最低限を確保できればよい',
                ],
              },
              {
                label: '注意点',
                values: [
                  '家じゅうで使えるぶん、電気の減りが早い',
                  'どの回路につなぐかを工事の前に決めておく',
                ],
              },
            ]}
          />
          <Copy>
            <p>
              全負荷型でも、すべての機種が 200V に対応しているわけではありません。停電中にエコキュートや IH、200V のエアコンを使いたい場合は、機種の仕様を確認します。
            </p>
          </Copy>
        </LpSection>

        <LpSection id="check" title="導入の前に確認しておきたいこと" tone="sky">
          <Copy>
            <p>停電への備えとして蓄電池を選ぶときは、次のことを先に決めておくと、機種と容量を選びやすくなります。</p>
          </Copy>
          <CheckList items={CHECKS} label="導入の前に確認しておきたいこと" />
          <LpSubheading>浸水が想定される地域では、置く場所も考える</LpSubheading>
          <Copy>
            <p>
              沿岸部や川の近くでは、ハザードマップでご自宅の浸水の想定を確かめ、蓄電池や関連する機器を置く場所を考えておくことが大切です。名取市は、津波・洪水・土砂災害・内水のハザードマップを公開しています。
            </p>
          </Copy>
          <SourceNote sources={HAZARD_SOURCES} checkedAt={CHECKED_AT} />
        </LpSection>

        <LpSection id="v2h" title="電気自動車をお持ちなら、V2H という選択肢も">
          <Copy>
            <p>
              V2H は、電気自動車にためた電気を家で使えるようにする設備です。電気自動車の電池は家庭用の蓄電池より大きいことが多く、停電への備えとして検討される方もいます。対応する車種や、太陽光発電との組み合わせ方の確認が必要です。
            </p>
          </Copy>
        </LpSection>

        <LpSection id="faq" title="よくある質問" tone="sky">
          <FaqList faqs={FAQS} />
        </LpSection>

        <LpSection id="related" title="あわせて読みたい">
          <RelatedLinks
            links={[
              {
                path: '/solar/natori/',
                name: '名取市の太陽光発電・蓄電池',
                description: '名取市の補助金の条件と、沿岸部での設置について。',
              },
              ...SOLAR_ARTICLES.filter((a) => a.path !== PATH),
            ]}
          />
          <p className="flex max-w-copy flex-wrap gap-x-6 gap-y-2">
            <Link href={COLUMN_PATH} className="font-bold text-cell underline underline-offset-4">
              コラム一覧へ
            </Link>
            <Link href="/solar/" className="font-bold text-cell underline underline-offset-4">
              太陽光発電・蓄電池のトップへ
            </Link>
          </p>
        </LpSection>

        <CtaBlock
          id="contact"
          title="停電への備えをご相談ください"
          description={<p>停電中に使いたい家電やご自宅の条件をうかがい、合う方式と容量をご提案します。</p>}
          ctaLocation="bottom"
        />
      </main>

      <Footer variant="light" />
      <FixedCtaBar />
    </div>
  );
}

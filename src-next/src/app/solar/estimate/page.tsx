import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ArticleDates, RelatedLinks } from '@/components/lp/ArticleParts';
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

// 見積もり・訪問販売の注意点の解説記事。名取LPのお悩み「訪問販売で受け取った見積もりが妥当なのか判断できない」の受け皿。
// 相談件数・クーリング・オフの記述は国民生活センターの報道発表資料（下の SOURCES）による。
// 価格の相場（kW 単価など）は、出典と社内の確認が取れるまで載せない（CLAUDE.md の数値ルール）。

const ARTICLE = findArticle('/solar/estimate/');
const PATH = ARTICLE.path;
const PUBLISHED = ARTICLE.published;
const MODIFIED = ARTICLE.modified;
/** 出典を確認した日 */
const CHECKED_AT = '2026-12-23';

const TITLE = '太陽光・蓄電池の見積もりで確認すること｜訪問販売の注意点';
const DESCRIPTION =
  '太陽光発電・蓄電池の見積書で確認したい項目（機器の型番と容量、工事費の内訳、保証、補助金の申請、支払いの総額）と、訪問販売でその場で契約しないための注意点、クーリング・オフと相談先をまとめました。';

const BREADCRUMBS = articleBreadcrumbs(ARTICLE);

const SOURCES: Source[] = [
  {
    label: '国民生活センター「家庭用蓄電池の勧誘トラブルにご注意！」（2021年6月3日）',
    url: 'https://www.kokusen.go.jp/news/data/n-20210603_2.html',
  },
  {
    label: '消費者庁「特定商取引法ガイド」',
    url: 'https://www.no-trouble.caa.go.jp/',
  },
];

const ESTIMATE_CHECKS = [
  '機器のメーカー・型番・台数が書かれているか（太陽光パネル、パワーコンディショナ、蓄電池）',
  '太陽光の容量（kW）と、蓄電池の容量（kWh）が書かれているか',
  '蓄電池が全負荷型か特定負荷型か、停電時に 200V の家電を使えるか',
  '工事費の内訳（架台・配線・分電盤・電力会社への申請など）が分かれているか',
  '保証の内容と期間（機器の保証、工事の保証、自然災害の補償の有無）',
  '補助金の申請を誰がするか、受け取れなかった場合にどうなるか',
  'ローンやクレジットを使う場合、手数料を含めた支払いの総額',
  '購入か、リース・PPA（初期費用ゼロ型）か',
];

const FAQS: Faq[] = [
  {
    question: '訪問販売で契約してしまいました。取り消せますか？',
    answer:
      '特定商取引法の訪問販売に当たる場合は、法律で決められた内容が書かれた契約書面を受け取った日から8日以内であれば、クーリング・オフで無条件に契約を解除できます。不安なときは、消費者ホットライン188に電話すると、最寄りの消費生活センターなどを案内してもらえます。',
  },
  {
    question: '見積もりは何社から取ればよいですか？',
    answer:
      '国民生活センターは、その場で契約せず、複数社から見積もりを取って比べることをすすめています。金額だけでなく、機器の型番や容量、工事の内容、保証をそろえて比べると違いがわかりやすくなります。',
  },
  {
    question: '「補助金の申請は代わりにやります」と言われました。注意することはありますか？',
    answer:
      '申請を任せた事業者が申請しておらず、補助金を受け取れなかったという相談が国民生活センターに寄せられています。申請の時期（工事の前か後か）と、申請したことをどう確認できるかを、契約の前に確かめておきましょう。',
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

export default function SolarEstimatePage() {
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
          title="太陽光・蓄電池の見積もりで確認すること"
          lead={
            <div className="space-y-4">
              <p>
                太陽光発電や蓄電池は、ご家庭にとって大きな買い物です。見積書のどこを見ればよいか、突然の訪問で契約を急かされたときにどうするか。契約の前に知っておきたいことをまとめました。
              </p>
              <ArticleDates published={PUBLISHED} modified={MODIFIED} />
            </div>
          }
          image={ARTICLE.image}
          imagePosition="50% 50%"
        />

        <LpSection id="trouble" title="蓄電池の勧誘トラブルは増えている" tone="sky">
          <Copy>
            <p>
              国民生活センターによると、全国の消費生活センターなどに寄せられた家庭用蓄電池の相談は、2016年度の325件から、2020年度には
              <strong className="text-ink">1,314件</strong>
              に増えました。
            </p>
            <p>相談の事例には、次のようなものがあります。</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>突然訪問され、「この値段は今日限り」と契約を急かされた</li>
              <li>電力会社の関連会社や、自治体から委託を受けていると名乗られた</li>
              <li>太陽光発電の無料点検で来た事業者に、蓄電池を勧められた</li>
              <li>聞いていた金額と、ローンの契約書の支払いの総額が違った</li>
              <li>「補助金の申請は代行する」と言われたのに、申請されていなかった</li>
            </ul>
          </Copy>
          <SourceNote sources={SOURCES.slice(0, 1)} checkedAt={CHECKED_AT} />
        </LpSection>

        <LpSection id="checklist" title="見積書で確認したいこと">
          <Copy>
            <p>
              複数社の見積もりを比べるときは、金額だけでなく、次の項目がそろっているかを見ます。書かれていない項目は、契約の前に質問して、書面に残してもらいましょう。
            </p>
          </Copy>
          <CheckList items={ESTIMATE_CHECKS} label="見積書で確認したいこと" />

          <LpSubheading>「一式」の見積もりは内訳を聞く</LpSubheading>
          <Copy>
            <p>
              「太陽光発電システム一式」のように金額がまとめて書かれていると、他社と比べることができません。機器の型番と容量、工事の項目ごとの金額を出してもらうと、どこに差があるのかがわかります。
            </p>
          </Copy>

          <LpSubheading>補助金は「申請の時期」と「誰が申請するか」</LpSubheading>
          <Copy>
            <p>
              補助金は、自治体によって工事の前に申請が必要なものと、設置が終わってから申請するものがあります。たとえば名取市の補助金は設置後の申請、仙台市の補助金は工事の前の申請です。順番を間違えると受け取れないことがあるため、見積もりの段階で確認しておきます。
            </p>
            <p>
              <Link href="/solar/natori/#subsidy" className="font-bold text-cell underline underline-offset-4">
                名取市の補助金の条件を見る
              </Link>
            </p>
          </Copy>

          <LpSubheading>リース・PPA は補助金の対象外になることがある</LpSubheading>
          <Copy>
            <p>
              初期費用ゼロをうたうリースや PPA は、設備の所有者が事業者になる契約です。自治体の補助金では対象外になることがあり、名取市の補助金もリースなどの契約は対象外です。購入とリースのどちらの見積もりなのかを確かめましょう。
            </p>
          </Copy>
        </LpSection>

        <LpSection id="visit" title="突然の訪問を受けたら" tone="sky">
          <LpSubheading>その場で契約しない</LpSubheading>
          <Copy>
            <p>
              事業者名と訪問の目的を確かめ、その場では契約しないことが大切です。「今日だけの値段」と言われても、家族と相談し、ほかの会社の見積もりと比べてから決めても遅くはありません。契約する気がなければ、はっきり断りましょう。
            </p>
          </Copy>
          <LpSubheading>契約してしまったら、クーリング・オフ</LpSubheading>
          <Copy>
            <p>
              特定商取引法の訪問販売に当たる場合は、法律で決められた内容が書かれた契約書面を受け取った日から
              <strong className="text-ink">8日以内</strong>
              であれば、クーリング・オフで無条件に契約を解除できます。代金の一部を支払っていても、返還を求められます。
            </p>
            <p>
              困ったときは、消費者ホットライン<strong className="text-ink">188</strong>
              （局番なし）に電話すると、最寄りの消費生活センターなどを案内してもらえます。
            </p>
          </Copy>
          <SourceNote sources={SOURCES} checkedAt={CHECKED_AT} />
        </LpSection>

        <LpSection id="faq" title="よくある質問">
          <FaqList faqs={FAQS} />
        </LpSection>

        <LpSection id="related" title="あわせて読みたい" tone="sky">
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

        {/* TODO(要確認) 他社の見積もりの内容確認を相談として受けるか。受ける場合は「他社のお見積もりをお持ちの方もご相談ください」と書く */}
        <CtaBlock
          id="contact"
          title="見積もりについてご相談ください"
          description={<p>機器の選び方や補助金の使い方など、わからないことがあればお気軽にお問い合わせください。</p>}
          ctaLocation="bottom"
        />
      </main>

      <Footer variant="light" />
      <FixedCtaBar />
    </div>
  );
}

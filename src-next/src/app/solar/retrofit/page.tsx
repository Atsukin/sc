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
import { CHECKED_AT as NATORI_CHECKED_AT, NATORI_SUBSIDY_SOURCES } from '../natori/content';

// 卒FIT・蓄電池の後付けの解説記事。キーワード G5（蓄電池 後付け 宮城 / 卒FIT 蓄電池）。
// 経済性の試算（何年で元が取れるか）は、試算の方法が社内で決まるまで載せない（CLAUDE.md の数値ルール）。

const ARTICLE = findArticle('/solar/retrofit/');
const PATH = ARTICLE.path;
const PUBLISHED = ARTICLE.published;
const MODIFIED = ARTICLE.modified;
/** 出典（資源エネルギー庁・国民生活センター）を確認した日 */
const CHECKED_AT = '2026-12-23';

const TITLE = '卒FIT後は蓄電池の後付け？売電との比べ方と確認すること';
const DESCRIPTION =
  '住宅用太陽光発電の余剰電力の買取期間（10年）が終わった後の選択肢と、今ある太陽光発電に蓄電池を後付けするときに確認したいこと（パワーコンディショナとの組み合わせ、容量、設置場所、補助金）を、宮城県名取市の株式会社SCが解説します。';

const BREADCRUMBS = articleBreadcrumbs(ARTICLE);

const FIT_SOURCES: Source[] = [
  {
    label: '資源エネルギー庁「固定価格買取制度についての大切なお知らせ」（買取期間満了後の選択肢）',
    url: 'https://www.enecho.meti.go.jp/category/saving_and_new/saiene/solar-2019after/',
  },
  {
    label: '国民生活センター「家庭用蓄電池の勧誘トラブルにご注意！」（2021年6月3日）',
    url: 'https://www.kokusen.go.jp/news/data/n-20210603_2.html',
  },
];

const CHECKS = [
  '太陽光発電の設置時期と、パワーコンディショナを交換したことがあるか',
  '今のパワーコンディショナのメーカーと型番（蓄電池と組み合わせられるか）',
  '昼と夜の電気の使い方（日中は留守がちか、在宅が多いか）',
  '停電中に使いたい家電と部屋（全負荷型か特定負荷型か）',
  '蓄電池を置く場所（屋内か屋外か、浸水の想定、塩害の条件）',
];

const FAQS: Faq[] = [
  {
    question: '買取期間が終わったら、何もしないと売電できなくなりますか？',
    answer:
      '買取期間が終わった後も、電力会社などの小売電気事業者と契約すれば、余った電気を売ることができます。買取の条件は事業者やメニューによって違うため、買取期間が終わる前に届く案内や、各事業者の条件を確認してください。',
  },
  {
    question: '売電を続けるのと蓄電池を付けるのでは、どちらが得ですか？',
    answer:
      '電気料金、蓄電池の価格、売電の買取価格、昼と夜の電気の使い方によって変わるため、一概には言えません。停電への備えを重視するかどうかも判断の材料になります。ご家庭の条件をうかがってご説明します。',
  },
  {
    question: '後付けの蓄電池にも補助金はありますか？',
    answer:
      '自治体によっては対象になります。たとえば名取市の令和8年度の補助金では、太陽光発電設備と接続する定置用蓄電池が対象でした。年度ごとに条件と受付期間が変わるため、その年度の制度を確認します。',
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

export default function SolarRetrofitPage() {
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
          title="卒FIT後の蓄電池の後付け"
          lead={
            <div className="space-y-4">
              <p>
                住宅用太陽光発電の余剰電力の買取期間は10年です。期間が終わった後、売電を続けるか、蓄電池を後付けして自分の家で使う電気を増やすか。比べ方と、後付けの前に確認したいことをまとめました。
              </p>
              <ArticleDates published={PUBLISHED} modified={MODIFIED} />
            </div>
          }
          image={ARTICLE.image}
          imagePosition="50% 50%"
        />

        <LpSection id="sotsufit" title="卒FITとは" tone="sky">
          <Copy>
            <p>
              住宅用太陽光発電（10kW 未満）で余った電気は、決められた価格で
              <strong className="text-ink">10年間</strong>
              買い取られます。2009年に始まった余剰電力の買取制度の対象者から、2019年以降、順に買取期間が終わっています。買取期間が終わることを「卒FIT」と呼びます。
            </p>
            <p>
              2016年ごろまでに太陽光発電を設置したご家庭は、すでに買取期間が終わっているか、これから終わる時期です。買取期間が終わる時期は、電力会社との契約内容で確認できます。
            </p>
          </Copy>
          <SourceNote sources={FIT_SOURCES.slice(0, 1)} checkedAt={CHECKED_AT} />
        </LpSection>

        <LpSection id="choice" title="買取期間が終わった後の2つの選択肢">
          <CompareTable
            caption="卒FIT後の選択肢"
            columns={['売電を続ける', '自分の家で使う（自家消費）']}
            rows={[
              {
                label: '方法',
                values: [
                  '今の電力会社、または別の小売電気事業者と契約して、余った電気を売る',
                  '蓄電池（または電気自動車と V2H）を組み合わせ、昼の電気を夜に使う',
                ],
              },
              {
                label: '費用',
                values: ['新たな設備の費用はかからない', '蓄電池などの設備と工事の費用がかかる'],
              },
              {
                label: '停電への備え',
                values: ['昼の発電中だけ、自立運転のコンセントで使える', '夜も、ためた電気を使える'],
              },
            ]}
          />
          <Copy>
            <p>
              どちらが経済的かは、電気料金、蓄電池の価格、売電の買取価格によって変わります。買取期間中に比べて売電の価格は下がることが多いため、「売るより使う」ほうが有利になる場合もありますが、ご家庭の電気の使い方しだいです。
            </p>
            <p>
              停電への備えを重視するかどうかも、判断の大きな材料です。停電時にできることは
              <Link href="/solar/blackout/" className="font-bold text-cell underline underline-offset-4">
                停電に備える太陽光発電と蓄電池
              </Link>
              で詳しく説明しています。
            </p>
          </Copy>
        </LpSection>

        <LpSection id="check" title="蓄電池を後付けする前に確認したいこと" tone="sky">
          <CheckList items={CHECKS} label="後付けの前に確認したいこと" />

          <LpSubheading>パワーコンディショナとの組み合わせ</LpSubheading>
          <Copy>
            <p>
              蓄電池の後付けには、大きく分けて2つの方法があります。今のパワーコンディショナはそのまま使い、蓄電池用の機器を足す方法（単機能型）と、太陽光と蓄電池の両方をまとめて制御するハイブリッド型のパワーコンディショナに交換する方法です。
            </p>
            <p>
              設置から年数がたち、パワーコンディショナの交換を考える時期なら、交換と蓄電池の導入をまとめて検討する方法もあります。今の機器との組み合わせの可否はメーカーによって違うため、型番を確認します。
            </p>
          </Copy>

          <LpSubheading>容量は「夜に使う電気」と「停電時に使いたい家電」から</LpSubheading>
          <Copy>
            <p>
              容量が大きいほど価格も上がります。昼に余っている電気の量と、夜に使う電気の量、停電時に使いたい家電を合わせて考えると、必要以上に大きな容量を選ばずに済みます。検針票や電力会社のウェブサービスで、月ごとの使用量と売電量を確認しておくと話が早く進みます。
            </p>
          </Copy>
        </LpSection>

        <LpSection id="subsidy" title="後付けの蓄電池と補助金">
          <Copy>
            <p>
              自治体の補助金では、太陽光発電とつないだ蓄電池が対象になることがあります。名取市の令和8年度の補助金では、太陽光発電設備と接続する定置用蓄電池が
              <strong className="text-ink">1件あたり6万円</strong>
              の対象で、2026年12月31日までに設置したものが対象でした。設置が終わってから申請する方式で、リースなどの契約は対象外です。
            </p>
            {/* TODO(要確認) 令和9年度の名取市・宮城県の制度が公表されたら（2027年3〜5月ごろ）、この節を書き換えて MODIFIED を更新する */}
            <p>
              補助金の条件と受付期間は年度ごとに変わります。令和9年度の制度は、公表されしだい確認してご案内します。
            </p>
            <p>
              <Link href="/solar/natori/#subsidy" className="font-bold text-cell underline underline-offset-4">
                名取市の補助金の条件を詳しく見る
              </Link>
            </p>
          </Copy>
          <SourceNote sources={NATORI_SUBSIDY_SOURCES} checkedAt={NATORI_CHECKED_AT} />
        </LpSection>

        <LpSection id="caution" title="突然の訪問での勧誘に注意" tone="sky">
          <Copy>
            <p>
              国民生活センターは、買取期間の終了をきっかけにした家庭用蓄電池の勧誘トラブルについて注意を呼びかけています。突然訪問され「この値段は今日限り」と契約を急かされたり、電力会社の関連会社を名乗られたりするケースがあります。その場で契約せず、複数社から見積もりを取って比べることがすすめられています。
            </p>
            <p>
              <Link href="/solar/estimate/" className="font-bold text-cell underline underline-offset-4">
                見積もりと訪問販売の注意点
              </Link>
              もあわせてご覧ください。
            </p>
          </Copy>
          <SourceNote sources={FIT_SOURCES.slice(1)} checkedAt={CHECKED_AT} />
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

        <CtaBlock
          id="contact"
          title="蓄電池の後付けをご相談ください"
          description={<p>今お使いの太陽光発電の設備と、電気の使い方をうかがって、組み合わせ方をご説明します。</p>}
          ctaLocation="bottom"
        />
      </main>

      <Footer variant="light" />
      <FixedCtaBar />
    </div>
  );
}

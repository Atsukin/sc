import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/lp/Breadcrumbs';
import CtaBlock from '@/components/lp/CtaBlock';
import FixedCtaBar from '@/components/lp/FixedCtaBar';
import JsonLd from '@/components/lp/JsonLd';
import LpViewTracker from '@/components/lp/LpViewTracker';
import { formatJaDate } from '@/components/lp/format';
import { ORGANIZATION_ID, absoluteUrl, breadcrumbNode, graph, localBusinessNode } from '@/components/lp/structuredData';
import { COLUMN_BREADCRUMBS, COLUMN_PATH, articlesNewestFirst } from '../articles';

// 太陽光発電・蓄電池のコラム（解説記事）の一覧。記事の並びと日付・写真は ../articles.ts が正。
// 記事が増えて1ページに収まらなくなったら、ページ送りかテーマ別の絞り込みを検討する。

const TITLE = '太陽光発電・蓄電池のコラム｜宮城県名取市の株式会社SC';
const DESCRIPTION =
  '太陽光発電・蓄電池を検討している方向けのコラムの一覧です。停電への備え、卒FIT後の蓄電池の後付け、見積もりと訪問販売の注意点など、導入の前に知っておきたいことを、宮城県名取市の株式会社SCが解説します。';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: absoluteUrl(COLUMN_PATH) },
  openGraph: {
    title: '太陽光発電・蓄電池のコラム｜株式会社SC',
    description: DESCRIPTION,
    url: absoluteUrl(COLUMN_PATH),
    siteName: '株式会社SC',
    type: 'website',
    locale: 'ja_JP',
  },
};

export default function SolarColumnPage() {
  const articles = articlesNewestFirst();

  const jsonLd = graph([
    breadcrumbNode(COLUMN_BREADCRUMBS),
    {
      '@type': 'CollectionPage',
      name: '太陽光発電・蓄電池のコラム',
      description: DESCRIPTION,
      url: absoluteUrl(COLUMN_PATH),
      publisher: { '@id': ORGANIZATION_ID },
      inLanguage: 'ja',
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: articles.map((article, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          url: absoluteUrl(article.path),
          name: article.name,
        })),
      },
    },
    // layout.tsx に LocalBusiness が入るまでの暫定
    localBusinessNode(),
  ]);

  return (
    <div className="bg-white pb-20 text-body md:pb-0">
      <JsonLd data={jsonLd} />
      <LpViewTracker />
      <Header variant="light" />

      <main>
        <section className="bg-white pt-24 pb-12 text-prose md:pt-32 md:pb-16">
          <div className="mx-auto max-w-6xl px-5 md:px-10">
            <Breadcrumbs items={COLUMN_BREADCRUMBS} />
            <h1 className="mt-6 font-mincho text-[30px] font-bold leading-[1.45] text-ink [word-break:auto-phrase] md:mt-10 md:text-[40px]">
              太陽光発電・蓄電池のコラム
            </h1>
            <p className="mt-6 max-w-copy">
              太陽光発電や蓄電池を検討するときに知っておきたいことを、名取市に本社を置く株式会社SCがまとめています。数値は公的な資料を出典として、各記事に確認日とともに載せています。
            </p>
          </div>
        </section>

        <section aria-labelledby="column-list-title" className="bg-sky py-16 text-prose md:py-24">
          <div className="mx-auto max-w-6xl px-5 md:px-10">
            <h2 id="column-list-title" className="sr-only">
              コラムの一覧
            </h2>
            <ul className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
              {articles.map((article) => (
                <li key={article.path}>
                  <article className="group flex h-full flex-col bg-white">
                    <Link href={article.path} className="relative block aspect-[16/10] overflow-hidden" tabIndex={-1} aria-hidden="true">
                      <Image
                        src={article.image.src}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </Link>
                    <div className="flex flex-1 flex-col p-6">
                      <p className="text-sm">
                        <time dateTime={article.published}>{formatJaDate(article.published)}</time>
                        {article.modified !== article.published && (
                          <>
                            {' '}
                            （更新 <time dateTime={article.modified}>{formatJaDate(article.modified)}</time>）
                          </>
                        )}
                      </p>
                      <h3 className="mt-2 text-[19px] font-bold leading-snug text-ink">
                        <Link href={article.path} className="text-cell underline underline-offset-4 hover:decoration-2">
                          {article.name}
                        </Link>
                      </h3>
                      <p className="mt-3 text-[15px] leading-relaxed">{article.description}</p>
                    </div>
                  </article>
                </li>
              ))}
            </ul>

            <p className="mt-12">
              <Link href="/solar/" className="font-bold text-cell underline underline-offset-4">
                太陽光発電・蓄電池のトップへ
              </Link>
            </p>
          </div>
        </section>

        <CtaBlock
          id="contact"
          title="太陽光発電・蓄電池のご相談はこちら"
          description={<p>記事を読んでわからないことがあれば、お気軽にお問い合わせください。</p>}
          ctaLocation="bottom"
        />
      </main>

      <Footer variant="light" />
      <FixedCtaBar />
    </div>
  );
}

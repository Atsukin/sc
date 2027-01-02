// /solar/ 配下の解説記事（コラム）の一覧。コラム一覧（/solar/column/）、ハブ（/solar/）の「解説」、
// 各記事のパンくずと末尾の関連リンクに使う。公開日・更新日・写真の正もここ（各記事の表示と JSON-LD に使う）。
// 公開した記事だけを入れる（未公開ページへのリンクを作らない。site-structure-solar.md §1）。
// 記事を足したら src/lib/site.ts の PUBLIC_PAGES にも追加する。
import type { BreadcrumbItem, ImageAsset } from '@/components/lp/types';

export type SolarArticle = {
  path: `/solar/${string}/`;
  /** 一覧とパンくずに出す短い名前 */
  name: string;
  description: string;
  /** YYYY-MM-DD */
  published: string;
  /** YYYY-MM-DD。内容を見直したら更新する */
  modified: string;
  /** フリー素材（docs/assets/image-credits.md）。alt やキャプションで施工事例・当社施工と書かない */
  image: ImageAsset;
};

export const COLUMN_PATH = '/solar/column/' as const;

export const SOLAR_ARTICLES: SolarArticle[] = [
  {
    path: '/solar/blackout/',
    name: '停電に備える太陽光発電と蓄電池',
    description: '宮城で起きた大規模停電と、停電時に太陽光・蓄電池でできること。全負荷型と特定負荷型の違い。',
    published: '2026-12-23',
    modified: '2026-12-23',
    image: { src: '/images/solar/blackout-candle.webp', alt: '停電した部屋でろうそくを灯したテーブル（イメージ）' },
  },
  {
    path: '/solar/retrofit/',
    name: '卒FIT後の蓄電池の後付け',
    description: '売電の買取期間が終わった後の選択肢と、今ある太陽光に蓄電池を後付けするときに確認すること。',
    published: '2026-12-23',
    modified: '2026-12-23',
    image: { src: '/images/solar/battery-system.webp', alt: '壁に取り付けられた太陽光発電と蓄電池の機器（イメージ）' },
  },
  {
    path: '/solar/estimate/',
    name: '太陽光・蓄電池の見積もりと訪問販売の注意点',
    description: '見積書で確認したい項目、訪問販売でその場で契約しないこと、クーリング・オフと相談先。',
    published: '2026-12-23',
    modified: '2026-12-23',
    image: { src: '/images/solar/calculator.webp', alt: '電卓で計算しながら書類を確認する様子（イメージ）' },
  },
];

/** 新しい順（公開日が同じなら上の並びのまま） */
export function articlesNewestFirst(): SolarArticle[] {
  return [...SOLAR_ARTICLES].sort((a, b) => b.published.localeCompare(a.published));
}

export const COLUMN_BREADCRUMBS: BreadcrumbItem[] = [
  { name: 'ホーム', path: '/' },
  { name: '太陽光発電・蓄電池', path: '/solar/' },
  { name: 'コラム', path: COLUMN_PATH },
];

export function articleBreadcrumbs(article: SolarArticle): BreadcrumbItem[] {
  return [...COLUMN_BREADCRUMBS, { name: article.name, path: article.path }];
}

export function findArticle(path: SolarArticle['path']): SolarArticle {
  const article = SOLAR_ARTICLES.find((a) => a.path === path);
  if (!article) throw new Error(`SOLAR_ARTICLES に ${path} がありません`);
  return article;
}

// /solar/ 配下の解説記事の一覧。ハブ（/solar/）の「解説記事」と、各記事の末尾の関連リンクに使う。
// 公開した記事だけを入れる（未公開ページへのリンクを作らない。site-structure-solar.md §1）。
// 記事を足したら src/lib/site.ts の PUBLIC_PAGES にも追加する。
import type { BreadcrumbItem } from '@/components/lp/types';

export type SolarArticle = {
  path: `/solar/${string}/`;
  /** 一覧とパンくずに出す短い名前 */
  name: string;
  description: string;
};

export const SOLAR_ARTICLES: SolarArticle[] = [
  {
    path: '/solar/blackout/',
    name: '停電に備える太陽光発電と蓄電池',
    description: '宮城で起きた大規模停電と、停電時に太陽光・蓄電池でできること。全負荷型と特定負荷型の違い。',
  },
  {
    path: '/solar/retrofit/',
    name: '卒FIT後の蓄電池の後付け',
    description: '売電の買取期間が終わった後の選択肢と、今ある太陽光に蓄電池を後付けするときに確認すること。',
  },
  {
    path: '/solar/estimate/',
    name: '太陽光・蓄電池の見積もりと訪問販売の注意点',
    description: '見積書で確認したい項目、訪問販売でその場で契約しないこと、クーリング・オフと相談先。',
  },
];

export function articleBreadcrumbs(article: SolarArticle): BreadcrumbItem[] {
  return [
    { name: 'ホーム', path: '/' },
    { name: '太陽光発電・蓄電池', path: '/solar/' },
    { name: article.name, path: article.path },
  ];
}

export function findArticle(path: SolarArticle['path']): SolarArticle {
  const article = SOLAR_ARTICLES.find((a) => a.path === path);
  if (!article) throw new Error(`SOLAR_ARTICLES に ${path} がありません`);
  return article;
}

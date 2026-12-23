import Link from 'next/link';
import { formatJaDate } from './format';

/** 記事の公開日・更新日。JSON-LD（articleNode）の datePublished / dateModified と同じ値を渡す */
export function ArticleDates({ published, modified }: { published: string; modified: string }) {
  return (
    <p className="text-[15px]">
      公開 <time dateTime={published}>{formatJaDate(published)}</time>
      {modified !== published && (
        <>
          {' '}／ 更新 <time dateTime={modified}>{formatJaDate(modified)}</time>
        </>
      )}
      <span className="ml-2">株式会社SC</span>
    </p>
  );
}

type RelatedLink = { path: `/${string}`; name: string; description: string };

/** 記事末尾の関連ページ。公開済みのページだけを渡す */
export function RelatedLinks({ links }: { links: RelatedLink[] }) {
  return (
    <ul className="max-w-copy border-t border-ink">
      {links.map((link) => (
        <li key={link.path} className="border-b border-body/30 py-5">
          <Link href={link.path} className="text-[19px] font-bold text-cell underline underline-offset-4">
            {link.name}
          </Link>
          <p className="mt-2">{link.description}</p>
        </li>
      ))}
    </ul>
  );
}

/** 2列の比較表（全負荷型と特定負荷型など）。見出し行と行見出しを持つ */
export function CompareTable({
  caption,
  columns,
  rows,
}: {
  caption: string;
  columns: [string, string];
  rows: { label: string; values: [string, string] }[];
}) {
  return (
    <div className="max-w-3xl overflow-x-auto">
      <table className="w-full min-w-[36rem] border-collapse text-left text-[15px] leading-relaxed md:text-base">
        <caption className="mb-3 text-left font-bold text-ink">{caption}</caption>
        <thead>
          <tr className="border-y border-ink">
            <th scope="col" className="w-1/5 py-3 pr-4" />
            {columns.map((c) => (
              <th key={c} scope="col" className="py-3 pr-4 font-bold text-ink">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-b border-body/30 align-top">
              <th scope="row" className="py-4 pr-4 font-bold text-ink">
                {row.label}
              </th>
              {row.values.map((v, i) => (
                <td key={i} className="py-4 pr-4">
                  {v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

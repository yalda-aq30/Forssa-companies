import { useMemo } from 'react';
import { Trophy, TrendingUp } from 'lucide-react';
import type { Category, Company, Lang } from '@/types';
import { t } from '@/i18n';
import { CategoryIcon, accentFor } from './CategoryBadge';
import { parseRevenue, formatEuro } from '@/utils/revenue';

export function RevenueRanking({
  companies,
  categories,
  lang,
  onSelect,
}: {
  companies: Company[];
  categories: Category[];
  lang: Lang;
  onSelect: (company: Company) => void;
}) {
  const tr = t(lang);

  const ranked = useMemo(() => {
    return companies
      .map((c) => ({
        company: c,
        category: categories.find((cat) => cat.id === c.categoryId) ?? categories[0],
        revenue: parseRevenue(c.details.annualRevenue),
      }))
      .filter((r) => r.revenue > 0)
      .sort((a, b) => b.revenue - a.revenue);
  }, [companies, categories]);

  const topRevenue = ranked.length > 0 ? ranked[0].revenue : 0;

  const medalColor = (rank: number) => {
    if (rank === 1) return 'text-amber-500 bg-amber-50 border-amber-200';
    if (rank === 2) return 'text-slate-400 bg-slate-50 border-slate-200';
    if (rank === 3) return 'text-orange-600 bg-orange-50 border-orange-200';
    return 'text-slate-500 bg-white border-slate-200';
  };

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white">
          <Trophy className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
            {tr.rankingTitle}
          </h2>
          <p className="text-sm text-slate-500">{tr.rankingSubtitle}</p>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {/* Header row (desktop) */}
        <div className="hidden grid-cols-12 gap-4 border-b border-slate-200 bg-slate-50 px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:grid">
          <div className="col-span-1">{tr.rankingRank}</div>
          <div className="col-span-5">{tr.rankingCompany}</div>
          <div className="col-span-3">{tr.rankingCategory}</div>
          <div className="col-span-3 text-right">{tr.rankingRevenue}</div>
        </div>

        {ranked.map((r, idx) => {
          const rank = idx + 1;
          const accent = accentFor(r.category);
          const categoryName = lang === 'fi' ? r.category.nameFi : r.category.nameEn;
          const barWidth = topRevenue > 0 ? (r.revenue / topRevenue) * 100 : 0;

          return (
            <button
              key={r.company.id}
              onClick={() => onSelect(r.company)}
              className="grid w-full grid-cols-12 items-center gap-4 border-b border-slate-100 px-5 py-3.5 text-left transition hover:bg-slate-50 last:border-b-0"
            >
              {/* Rank */}
              <div className="col-span-2 flex items-center gap-2 sm:col-span-1">
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-lg border text-sm font-bold ${medalColor(rank)}`}
                >
                  {rank}
                </span>
              </div>

              {/* Company */}
              <div className="col-span-10 sm:col-span-5">
                <span className="block text-sm font-semibold text-slate-900">
                  {r.company.name}
                </span>
                <span className="mt-1 inline-flex items-center gap-1.5 sm:hidden">
                  <CategoryIcon
                    category={r.category}
                    className={`h-3.5 w-3.5 ${accent.text}`}
                  />
                  <span className={`text-xs ${accent.text}`}>{categoryName}</span>
                </span>
              </div>

              {/* Category (desktop) */}
              <div className="col-span-3 hidden items-center gap-2 sm:flex">
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-md ${accent.soft} ${accent.text}`}
                >
                  <CategoryIcon category={r.category} className="h-3.5 w-3.5" />
                </span>
                <span className="text-xs text-slate-600">{categoryName}</span>
              </div>

              {/* Revenue */}
              <div className="col-span-12 sm:col-span-3">
                <div className="flex items-center justify-end gap-2">
                  <TrendingUp className="hidden h-3.5 w-3.5 text-emerald-500 sm:block" />
                  <span className="text-sm font-bold text-slate-900">
                    {formatEuro(r.revenue)}
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                    style={{ width: `${barWidth}%` }}
                  />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

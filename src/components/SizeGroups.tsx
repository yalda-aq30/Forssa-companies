import { useState } from 'react';
import {
  Sprout,
  Leaf,
  Building2,
  Landmark,
  ChevronDown,
  Hash,
  TrendingUp,
  Users,
  type LucideIcon,
} from 'lucide-react';
import type { Company, Lang, SizeGroup } from '@/types';
import { t } from '@/i18n';
import { parseRevenue, formatEuro } from '@/utils/revenue';

const iconMap: Record<string, LucideIcon> = {
  Sprout,
  Leaf,
  Building2,
  Landmark,
};

const accentMap: Record<
  string,
  { bg: string; text: string; border: string; soft: string; dot: string; bar: string }
> = {
  cyan: {
    bg: 'bg-cyan-50',
    text: 'text-cyan-700',
    border: 'border-cyan-200',
    soft: 'bg-cyan-100',
    dot: 'bg-cyan-500',
    bar: 'bg-cyan-500',
  },
  amber: {
    bg: 'bg-amber-50',
    text: 'text-amber-700',
    border: 'border-amber-200',
    soft: 'bg-amber-100',
    dot: 'bg-amber-500',
    bar: 'bg-amber-500',
  },
  blue: {
    bg: 'bg-blue-50',
    text: 'text-blue-700',
    border: 'border-blue-200',
    soft: 'bg-blue-100',
    dot: 'bg-blue-500',
    bar: 'bg-blue-500',
  },
  violet: {
    bg: 'bg-violet-50',
    text: 'text-violet-700',
    border: 'border-violet-200',
    soft: 'bg-violet-100',
    dot: 'bg-violet-500',
    bar: 'bg-violet-500',
  },
};

function accentFor(group: SizeGroup) {
  return accentMap[group.accent] ?? accentMap.cyan;
}

export function SizeGroups({
  groups,
  companies,
  lang,
  onSelect,
}: {
  groups: SizeGroup[];
  companies: Company[];
  lang: Lang;
  onSelect: (company: Company) => void;
}) {
  const tr = t(lang);
  const [openId, setOpenId] = useState<string | null>('A');

  return (
    <section className="mx-auto w-full max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
          {tr.sizeGroupsTitle}
        </h2>
        <p className="mt-1 text-sm text-slate-500">{tr.sizeGroupsSubtitle}</p>
      </div>

      <div className="space-y-3">
        {groups.map((group) => {
          const accent = accentFor(group);
          const Icon = iconMap[group.icon] ?? Sprout;
          const members = companies.filter((c) => c.categoryId === group.id);
          const isOpen = openId === group.id;
          const name = lang === 'fi' ? group.nameFi : group.nameEn;
          const desc = lang === 'fi' ? group.descFi : group.descEn;

          return (
            <div
              key={group.id}
              className={`overflow-hidden rounded-2xl border ${accent.border} bg-white`}
            >
              <button
                onClick={() => setOpenId(isOpen ? null : group.id)}
                className="flex w-full items-center gap-4 px-5 py-4 text-left transition hover:bg-slate-50"
              >
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${accent.soft} ${accent.text}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-md ${accent.bg} ${accent.text} text-xs font-bold`}
                    >
                      {group.id}
                    </span>
                    <h3 className="text-base font-semibold text-slate-900">{name}</h3>
                  </div>
                  <p className="mt-0.5 truncate text-xs text-slate-500">{desc}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`hidden rounded-full ${accent.bg} ${accent.text} px-2.5 py-1 text-xs font-medium sm:inline`}
                  >
                    {members.length} {tr.sizeGroupsCount}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 text-slate-400 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </div>
              </button>

              {isOpen && (
                <div className="border-t border-slate-100 bg-slate-50/50 px-3 py-3 sm:px-5 sm:py-4">
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                    {members.map((c) => {
                      const revenue = parseRevenue(c.details.annualRevenue);
                      const emp = c.details.employees.trim();
                      return (
                        <button
                          key={c.id}
                          onClick={() => onSelect(c)}
                          className="group flex flex-col rounded-xl border border-slate-200 bg-white p-3.5 text-left transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-sm"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="text-sm font-semibold leading-snug text-slate-900">
                              {c.name}
                            </h4>
                            {c.details.companyType && (
                              <span className={`shrink-0 rounded-md ${accent.soft} ${accent.text} px-1.5 py-0.5 text-[10px] font-medium`}>
                                {c.details.companyType}
                              </span>
                            )}
                          </div>
                          {c.details.activityField && (
                            <p className="mt-1 text-xs text-slate-500">{c.details.activityField}</p>
                          )}
                          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                            {c.details.businessId && (
                              <span className="inline-flex items-center gap-1">
                                <Hash className="h-3 w-3" />
                                {c.details.businessId}
                              </span>
                            )}
                            {emp && (
                              <span className="inline-flex items-center gap-1">
                                <Users className="h-3 w-3" />
                                {emp}
                              </span>
                            )}
                            {revenue > 0 && (
                              <span className="inline-flex items-center gap-1 font-medium text-slate-700">
                                <TrendingUp className="h-3 w-3" />
                                {formatEuro(revenue)}
                              </span>
                            )}
                            {c.details.netProfit && (
                              <span
                                className={`inline-flex items-center gap-1 font-medium ${
                                  c.details.netProfit.startsWith('-')
                                    ? 'text-rose-600'
                                    : 'text-emerald-600'
                                }`}
                              >
                                {c.details.netProfit}
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

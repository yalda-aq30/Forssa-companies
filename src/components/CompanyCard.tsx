import { ArrowRight, MapPin, Users } from 'lucide-react';
import type { Category, Company, Lang } from '@/types';
import { t } from '@/i18n';
import { CategoryIcon, accentFor } from './CategoryBadge';

export function CompanyCard({
  company,
  category,
  lang,
  onOpen,
}: {
  company: Company;
  category: Category;
  lang: Lang;
  onOpen: () => void;
}) {
  const tr = t(lang);
  const accent = accentFor(category);
  const categoryName = lang === 'fi' ? category.nameFi : category.nameEn;
  const hasAddress = company.details.address.trim() !== '';
  const hasEmployees = company.details.employees.trim() !== '';

  return (
    <button
      onClick={onOpen}
      className={`group relative flex h-full flex-col rounded-2xl border ${accent.border} ${accent.bg} p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-black/5 focus:outline-none focus:ring-2 ${accent.ring}`}
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${accent.soft} ${accent.text}`}
        >
          <CategoryIcon category={category} className="h-5 w-5" />
        </div>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border ${accent.border} bg-white/70 px-2.5 py-1 text-[11px] font-medium ${accent.text}`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${accent.dot}`} />
          {categoryName}
        </span>
      </div>

      <h3 className="text-base font-semibold leading-snug text-slate-900">
        {company.name}
      </h3>

      {(hasAddress || hasEmployees) && (
        <div className="mt-2 flex flex-col gap-1 text-xs text-slate-500">
          {hasAddress && (
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{company.details.address}</span>
            </span>
          )}
          {hasEmployees && (
            <span className="inline-flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5 shrink-0" />
              {company.details.employees} {lang === 'fi' ? 'hlö' : 'emp.'}
            </span>
          )}
        </div>
      )}

      <div className="mt-auto pt-5">
        <span
          className={`inline-flex items-center gap-1.5 text-sm font-medium ${accent.text} transition-transform duration-300 group-hover:translate-x-0.5`}
        >
          {tr.viewDetails}
          <ArrowRight className="h-4 w-4" />
        </span>
      </div>
    </button>
  );
}

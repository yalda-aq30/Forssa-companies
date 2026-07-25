import { useEffect } from 'react';
import { X, Globe, MapPin, Phone, Calendar, TrendingUp, Users, User, Briefcase, Building2, ExternalLink, Hash, Scale, ClipboardCheck, Tag } from 'lucide-react';
import type { Category, Company, Lang } from '@/types';
import { t } from '@/i18n';
import { CategoryIcon, accentFor } from './CategoryBadge';

export function CompanyModal({
  company,
  category,
  lang,
  onClose,
}: {
  company: Company;
  category: Category;
  lang: Lang;
  onClose: () => void;
}) {
  const tr = t(lang);
  const accent = accentFor(category);
  const categoryName = lang === 'fi' ? category.nameFi : category.nameEn;

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handler);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const fields: { key: keyof Company['details']; label: string; icon: typeof Globe }[] = [
    { key: 'businessId', label: tr.fieldLabels.businessId, icon: Hash },
    { key: 'companyType', label: tr.fieldLabels.companyType, icon: Tag },
    { key: 'activityField', label: tr.fieldLabels.activityField, icon: Briefcase },
    { key: 'address', label: tr.fieldLabels.address, icon: MapPin },
    { key: 'phoneEmail', label: tr.fieldLabels.phoneEmail, icon: Phone },
    { key: 'website', label: tr.fieldLabels.website, icon: Globe },
    { key: 'establishmentYear', label: tr.fieldLabels.establishmentYear, icon: Calendar },
    { key: 'annualRevenue', label: tr.fieldLabels.annualRevenue, icon: TrendingUp },
    { key: 'netProfit', label: tr.fieldLabels.netProfit, icon: Scale },
    { key: 'employees', label: tr.fieldLabels.employees, icon: Users },
    { key: 'keyPerson', label: tr.fieldLabels.keyPerson, icon: User },
    { key: 'auditors', label: tr.fieldLabels.auditors, icon: ClipboardCheck },
  ];

  const normalizeUrl = (url: string) => {
    if (!url) return '';
    const trimmed = url.trim();
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    return `https://${trimmed}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="animate-[modalIn_0.25s_ease-out] relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className={`relative ${accent.bg} ${accent.border} border-b p-6 sm:p-8`}>
          <button
            onClick={onClose}
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/70 text-slate-600 transition hover:bg-white hover:text-slate-900"
            aria-label={tr.close}
          >
            <X className="h-5 w-5" />
          </button>
          <div className="flex items-start gap-4 pr-10">
            <div
              className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${accent.soft} ${accent.text}`}
            >
              <CategoryIcon category={category} className="h-7 w-7" />
            </div>
            <div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border ${accent.border} bg-white/70 px-2.5 py-0.5 text-xs font-medium ${accent.text}`}
              >
                {categoryName}
              </span>
              <h2 className="mt-2 text-xl font-bold leading-tight text-slate-900 sm:text-2xl">
                {company.name}
              </h2>
            </div>
          </div>
        </div>

        {/* Fields */}
        <div className="p-6 sm:p-8">
          <div className="mb-5 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-slate-400">
            <Building2 className="h-4 w-4" />
            {tr.fieldLabels.companyName}
          </div>
          <div className="mb-6 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-base font-semibold text-slate-900">
            {company.name}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {fields.map((f) => {
              const value = company.details[f.key];
              const Icon = f.icon;
              const isWebsite = f.key === 'website' && value;
              const url = isWebsite ? normalizeUrl(value) : '';
              return (
                <div
                  key={f.key}
                  className="rounded-xl border border-slate-200 bg-white p-4 transition hover:border-slate-300"
                >
                  <div className="mb-1.5 flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-slate-400">
                    <Icon className="h-3.5 w-3.5" />
                    {f.label}
                  </div>
                  {isWebsite ? (
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1 text-sm font-medium ${accent.text} hover:underline`}
                    >
                      {value}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <div
                      className={`text-sm ${
                        value ? 'text-slate-800' : 'text-slate-300'
                      }`}
                    >
                      {value || tr.notAvailable}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

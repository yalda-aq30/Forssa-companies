import { useMemo, useState } from 'react';
import { Search, ChevronDown, Languages, Building2, X } from 'lucide-react';
import type { Company, Lang } from '@/types';
import { categories, companies } from '@/data/companies';
import { t } from '@/i18n';
import { CompanyCard } from '@/components/CompanyCard';
import { CompanyModal } from '@/components/CompanyModal';
import { RevenueRanking } from '@/components/RevenueRanking';
import { SizeGroups } from '@/components/SizeGroups';
import { CategoryIcon, accentFor } from '@/components/CategoryBadge';
import { sizeGroups, groupedCompanies } from '@/data/sizeGroups';

export default function App() {
  const [lang, setLang] = useState<Lang>('fi');
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selected, setSelected] = useState<Company | null>(null);

  const tr = t(lang);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return companies.filter((c) => {
      const matchesCat = activeCategory === 'all' || c.categoryId === activeCategory;
      const matchesQuery = q === '' || c.name.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [query, activeCategory]);

  const selectedCategory = selected
    ? categories.find((c) => c.id === selected.categoryId) ?? categories[0]
    : categories[0];

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white">
                <Building2 className="h-5 w-5" />
              </div>
              <div className="leading-tight">
                <h1 className="text-sm font-bold tracking-tight text-slate-900 sm:text-base">
                  {tr.siteTitle}
                </h1>
                <p className="hidden text-xs text-slate-500 sm:block">{tr.siteSubtitle}</p>
              </div>
            </div>

            <button
              onClick={() => setLang(lang === 'fi' ? 'en' : 'fi')}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
              aria-label="Switch language"
            >
              <Languages className="h-4 w-4" />
              {tr.languageLabel}
            </button>
          </div>

          {/* Search + category */}
          <div className="flex flex-col gap-3 pb-4 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={tr.searchPlaceholder}
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="absolute right-2.5 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="relative sm:w-72">
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <select
                value={activeCategory}
                onChange={(e) => setActiveCategory(e.target.value)}
                className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-3 pr-9 text-sm font-medium text-slate-900 focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
              >
                <option value="all">{tr.allCategories}</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {lang === 'fi' ? c.nameFi : c.nameEn}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </header>

      {/* Size groups (top section) */}
      <SizeGroups
        groups={sizeGroups}
        companies={groupedCompanies}
        lang={lang}
        onSelect={setSelected}
      />

      {/* Divider before legacy directory */}
      <div className="mx-auto mt-8 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="h-px flex-1 bg-slate-200" />
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            {tr.siteTitle}
          </span>
          <div className="h-px flex-1 bg-slate-200" />
        </div>
      </div>

      {/* Category chips */}
      <div className="mx-auto w-full max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveCategory('all')}
            className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
              activeCategory === 'all'
                ? 'border-slate-900 bg-slate-900 text-white'
                : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'
            }`}
          >
            {tr.allCategories}
          </button>
          {categories.map((c) => {
            const accent = accentFor(c);
            const active = activeCategory === c.id;
            return (
              <button
                key={c.id}
                onClick={() => setActiveCategory(c.id)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
                  active
                    ? `${accent.border} ${accent.bg} ${accent.text}`
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <CategoryIcon category={c} className="h-3.5 w-3.5" />
                {lang === 'fi' ? c.nameFi : c.nameEn}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results count */}
      <div className="mx-auto w-full max-w-7xl px-4 pt-5 sm:px-6 lg:px-8">
        <p className="text-sm text-slate-500">
          <span className="font-semibold text-slate-900">{filtered.length}</span>{' '}
          {tr.resultsCount}
        </p>
      </div>

      {/* Grid */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white py-20 text-center">
            <Search className="mb-3 h-8 w-8 text-slate-300" />
            <p className="text-base font-semibold text-slate-700">{tr.noResults}</p>
            <p className="mt-1 text-sm text-slate-400">{tr.noResultsHint}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((company) => {
              const category =
                categories.find((c) => c.id === company.categoryId) ?? categories[0];
              return (
                <CompanyCard
                  key={company.id}
                  company={company}
                  category={category}
                  lang={lang}
                  onOpen={() => setSelected(company)}
                />
              );
            })}
          </div>
        )}
      </main>

      {/* Revenue ranking */}
      <RevenueRanking
        companies={companies}
        categories={categories}
        lang={lang}
        onSelect={setSelected}
      />

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-2 text-sm text-slate-500 sm:flex-row">
            <p className="font-medium text-slate-700">{tr.siteTitle}</p>
            <p>{tr.footerInfo}</p>
          </div>
          <p className="mt-3 text-center text-xs text-slate-400 sm:text-left">
            © {new Date().getFullYear()} {tr.siteTitle}. {tr.footerRights}
          </p>
        </div>
      </footer>

      {selected && (
        <CompanyModal
          company={selected}
          category={selectedCategory}
          lang={lang}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}

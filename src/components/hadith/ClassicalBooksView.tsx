import React, { useMemo, useState } from 'react';
import { BookMarked, ChevronDown, ExternalLink, ScrollText, Search, Sparkles } from 'lucide-react';
import { CLASSICAL_MASTER_WORKS, ClassicalMasterWork } from '../../data/classicalWorks';

export const ClassicalBooksView: React.FC = () => {
  const [selectedId, setSelectedId] = useState<ClassicalMasterWork['id']>('ihya');
  const [filterQuery, setFilterQuery] = useState('');
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});

  const activeWork =
    CLASSICAL_MASTER_WORKS.find(w => w.id === selectedId) || CLASSICAL_MASTER_WORKS[0];

  const filteredGroups = useMemo(() => {
    const q = filterQuery.trim().toLowerCase();
    if (!q) return activeWork.quartersOrVolumes;
    return activeWork.quartersOrVolumes
      .map(group => ({
        ...group,
        items: group.items.filter(
          item =>
            item.titleUr.toLowerCase().includes(q) ||
            item.titleAr.toLowerCase().includes(q) ||
            item.summaryUr.toLowerCase().includes(q) ||
            item.keyTopics.some(t => t.toLowerCase().includes(q))
        ),
      }))
      .filter(g => g.items.length > 0);
  }, [activeWork, filterQuery]);

  const toggleItem = (key: string) => {
    setExpandedItems(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-6">
      {/* Selector Cards for the 3 requested classical works */}
      <div className="grid md:grid-cols-3 gap-4">
        {CLASSICAL_MASTER_WORKS.map(work => {
          const isSelected = work.id === selectedId;
          return (
            <button
              key={work.id}
              type="button"
              onClick={() => {
                setSelectedId(work.id);
                setFilterQuery('');
              }}
              className={`rounded-2xl border p-5 text-right transition-colors flex flex-col justify-between gap-3 ${
                isSelected
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                  : 'border-[var(--hairline)] bg-[var(--surface)] hover:border-[var(--accent)]/60'
              }`}
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] text-[var(--ink-muted)]">
                  <span>{work.authorEra}</span>
                  <BookMarked
                    className={`w-4 h-4 ${
                      isSelected ? 'text-[var(--accent)]' : 'text-[var(--ink-muted)]'
                    }`}
                  />
                </div>
                <h3 className="font-uthmani text-xl font-bold text-[var(--ink)]">
                  {work.titleUr}
                </h3>
                <p className="text-xs font-medium text-[var(--accent)]">{work.authorUr}</p>
              </div>
              <p className="text-xs text-[var(--ink-muted)] pt-2 border-t border-[var(--hairline)]">
                {work.volumesInfo}
              </p>
            </button>
          );
        })}
      </div>

      {/* Scholarly Introduction & Methodology Panel */}
      <div className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[var(--hairline)]">
          <div className="space-y-1.5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ink-muted)]">
              <span className="font-bold text-[var(--accent)]">{activeWork.authorUr}</span>
              <span aria-hidden="true">·</span>
              <span>{activeWork.authorEra}</span>
              <span aria-hidden="true">·</span>
              <span>{activeWork.volumesInfo}</span>
            </div>
            <h2 className="font-uthmani text-2xl sm:text-3xl font-bold text-[var(--ink)]">
              {activeWork.titleUr} — {activeWork.titleAr}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {activeWork.externalLinks.map(link => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-lg border border-[var(--accent)] bg-[var(--accent-soft)] text-xs font-bold text-[var(--accent)] hover:opacity-90 flex items-center gap-1.5"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>
                  {link.label} ({link.lang})
                </span>
              </a>
            ))}
          </div>
        </div>

        <p className="text-sm sm:text-base text-[var(--ink)] leading-loose">{activeWork.introUr}</p>

        {/* Methodology Points */}
        <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-alt)] p-5 space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-[var(--accent)]">
            <Sparkles className="w-4 h-4" />
            <span>{activeWork.methodologyTitleUr}</span>
          </div>
          <ul className="space-y-2 text-xs sm:text-sm text-[var(--ink)] leading-loose list-disc pr-5">
            {activeWork.methodologyPoints.map((pt, idx) => (
              <li key={idx}>{pt}</li>
            ))}
          </ul>
          <p className="text-xs text-[var(--emerald-ink)] pt-2 border-t border-[var(--hairline)]">
            {activeWork.hadithNoteUr}
          </p>
        </div>
      </div>

      {/* Filter Bar for Books / Volumes / Chapters */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--hairline)] bg-[var(--surface)] px-4 py-3">
        <div className="flex items-center gap-2 text-sm font-bold text-[var(--ink)]">
          <ScrollText className="w-4 h-4 text-[var(--accent)]" />
          <span>ابواب، ارباع اور جلدوں کا تفصیلی مطالعہ</span>
        </div>
        <div className="relative flex-1 sm:max-w-xs">
          <Search className="w-4 h-4 text-[var(--ink-muted)] absolute right-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={filterQuery}
            onChange={e => setFilterQuery(e.target.value)}
            placeholder="موضوع یا کتاب تلاش کریں..."
            className="w-full rounded-lg border border-[var(--hairline)] bg-[var(--surface-alt)] text-xs text-[var(--ink)] pr-9 pl-3 py-2 outline-none focus:border-[var(--accent)]"
          />
        </div>
      </div>

      {/* Groups & Expandable Chapter Cards */}
      <div className="space-y-6">
        {filteredGroups.length === 0 ? (
          <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface)] p-8 text-center text-sm text-[var(--ink-muted)]">
            تلاش کے مطابق کوئی باب نہیں ملا — کوئی دوسرا لفظ آزمائیں۔
          </div>
        ) : (
          filteredGroups.map(group => (
            <section
              key={group.groupId}
              className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-5 sm:p-6 space-y-4"
            >
              <div className="pb-3 border-b border-[var(--hairline)] space-y-1">
                <h3 className="text-lg font-bold text-[var(--accent)]">{group.groupTitleUr}</h3>
                <p className="text-xs text-[var(--ink-muted)]">{group.groupSubtitleUr}</p>
              </div>

              <div className="grid md:grid-cols-2 gap-3.5">
                {group.items.map(item => {
                  const itemKey = `${activeWork.id}:${group.groupId}:${item.number}`;
                  const isOpen = expandedItems[itemKey] ?? true;

                  return (
                    <article
                      key={itemKey}
                      className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-alt)] p-4 space-y-2.5"
                    >
                      <button
                        type="button"
                        onClick={() => toggleItem(itemKey)}
                        className="w-full flex items-start justify-between gap-2 text-right"
                      >
                        <div className="space-y-0.5">
                          <span className="text-[11px] font-num font-bold text-[var(--emerald-ink)]">
                            {item.number}
                          </span>
                          <h4 className="text-sm sm:text-base font-bold text-[var(--ink)]">
                            {item.titleUr}
                          </h4>
                          <p className="font-uthmani text-sm text-[var(--accent)]">
                            {item.titleAr}
                          </p>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-[var(--ink-muted)] shrink-0 mt-1 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="pt-2 border-t border-[var(--hairline)] space-y-2.5">
                          <p className="text-xs sm:text-sm text-[var(--ink)] leading-loose">
                            {item.summaryUr}
                          </p>
                          <div className="space-y-1">
                            <p className="text-[11px] font-bold text-[var(--ink-muted)]">
                              اہم علمی نکات:
                            </p>
                            <ul className="text-xs text-[var(--ink-muted)] space-y-1 list-disc pr-4">
                              {item.keyTopics.map((topic, ti) => (
                                <li key={ti}>{topic}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          ))
        )}
      </div>
    </div>
  );
};

import React, { useRef, useState } from 'react';
import { Download, Play, Printer, Trash2, Upload } from 'lucide-react';
import { CANONICAL_ORIGIN, getCanonicalUrlForLang, SupportedLang } from '../config/site';
import { SHORTS_CATALOG, ShortItem } from '../data/shortsCatalog';
import { getLocalizedShortMeta } from '../data/shortsTranslations';
import { TranslationPack } from '../i18n/translations';

interface SavedLibraryProps {
  lang: SupportedLang;
  favorites: string[];
  watchLater: string[];
  notes: string;
  labels: TranslationPack['library'];
  categoryNames: TranslationPack['categories'];
  onPlayShort: (item: ShortItem) => void;
  onRemoveFavorite: (id: string) => void;
  onRemoveWatchLater: (id: string) => void;
  onNotesChange: (nextNotes: string) => void;
  onExportJson: () => void;
  onImportJson: (rawText: string) => boolean;
}

type LibraryTab = 'favorites' | 'watchLater' | 'notes';

export const SavedLibrary: React.FC<SavedLibraryProps> = ({
  lang,
  favorites,
  watchLater,
  notes,
  labels,
  categoryNames,
  onPlayShort,
  onRemoveFavorite,
  onRemoveWatchLater,
  onNotesChange,
  onExportJson,
  onImportJson,
}) => {
  const [activeTab, setActiveTab] = useState<LibraryTab>('favorites');
  const [importFeedback, setImportFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const catalogMap = new Map(SHORTS_CATALOG.map((item) => [item.id, item]));
  const favoriteItems = favorites
    .map((id) => catalogMap.get(id))
    .filter((item): item is ShortItem => Boolean(item));
  const watchLaterItems = watchLater
    .map((id) => catalogMap.get(id))
    .filter((item): item is ShortItem => Boolean(item));

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      const ok = onImportJson(content);
      setImportFeedback({
        ok,
        text: ok ? labels.importSuccess : labels.importError,
      });
      window.setTimeout(() => setImportFeedback(null), 4000);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <>
      <section
        id="saved"
        aria-labelledby="library-heading"
        className="no-print bg-white border border-slate-200 rounded-2xl p-6 md:p-8"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-200">
          <h2 id="library-heading" className="text-xl font-extrabold tracking-tight text-slate-900">
            {labels.heading}
          </h2>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onExportJson}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{labels.exportJson}</span>
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>{labels.importJson}</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleFileChange}
              className="hidden"
              aria-label={labels.importJson}
            />

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1E40AF] text-xs font-semibold text-white hover:bg-blue-700 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{labels.printList}</span>
            </button>
          </div>
        </div>

        {importFeedback && (
          <div
            role="status"
            className={`mt-4 px-3.5 py-2 rounded-xl text-xs font-medium border ${
              importFeedback.ok
                ? 'bg-emerald-50 border-emerald-200 text-[#059669]'
                : 'bg-red-50 border-red-200 text-red-700'
            }`}
          >
            {importFeedback.text}
          </div>
        )}

        {/* Segmented Tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl w-fit mt-5">
          <button
            type="button"
            onClick={() => setActiveTab('favorites')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 tabular-nums cursor-pointer ${
              activeTab === 'favorites'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {labels.favoritesTab} ({favoriteItems.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('watchLater')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 tabular-nums cursor-pointer ${
              activeTab === 'watchLater'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {labels.watchLaterTab} ({watchLaterItems.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('notes')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'notes'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {labels.notesTab}
          </button>
        </div>

        <div className="mt-5">
          {activeTab === 'favorites' &&
            (favoriteItems.length === 0 ? (
              <p className="text-sm text-slate-500 py-4">{labels.emptyFavorites}</p>
            ) : (
              <ul className="divide-y divide-slate-200">
                {favoriteItems.map((item) => {
                  const meta = getLocalizedShortMeta(item, lang);
                  return (
                    <li
                      key={item.id}
                      className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-slate-900 truncate">{meta.title}</p>
                        <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                          {categoryNames[item.category]} · {meta.subtag} · {item.durationSec}s
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onPlayShort(item)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-[#1E40AF] hover:bg-blue-50 transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <Play className="w-3.5 h-3.5" />
                          <span>{labels.playItem}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveFavorite(item.id)}
                          aria-label={`${labels.removeItem} ${meta.title}`}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-600 hover:text-red-600 hover:border-red-200 transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>{labels.removeItem}</span>
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            ))}

          {activeTab === 'watchLater' &&
            (watchLaterItems.length === 0 ? (
              <p className="text-sm text-slate-500 py-4">{labels.emptyWatchLater}</p>
            ) : (
              <ul className="divide-y divide-slate-200">
                {watchLaterItems.map((item) => {
                  const meta = getLocalizedShortMeta(item, lang);
                  return (
                    <li
                      key={item.id}
                      className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-slate-900 truncate">{meta.title}</p>
                        <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                          {categoryNames[item.category]} · {meta.subtag} · {item.durationSec}s
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onPlayShort(item)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-[#1E40AF] hover:bg-blue-50 transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <Play className="w-3.5 h-3.5" />
                          <span>{labels.playItem}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveWatchLater(item.id)}
                          aria-label={`${labels.removeItem} ${meta.title}`}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-600 hover:text-red-600 hover:border-red-200 transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>{labels.removeItem}</span>
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            ))}

          {activeTab === 'notes' && (
            <div>
              <textarea
                value={notes}
                onChange={(e) => onNotesChange(e.target.value)}
                rows={5}
                placeholder={labels.notesPlaceholder}
                className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/25 focus:border-[#1E40AF]"
              />
            </div>
          )}
        </div>
      </section>

      {/* Clean Printable Sheet (@media print only) */}
      <section className="hidden print-only space-y-6 py-4">
        <div className="border-b border-slate-300 pb-3">
          <h1 className="text-xl font-bold text-slate-900">{labels.printTitle}</h1>
          <p className="text-xs text-slate-600 mt-1">
            {getCanonicalUrlForLang(lang) || CANONICAL_ORIGIN}
          </p>
        </div>

        <div className="print-card p-4 rounded-lg">
          <h2 className="text-base font-bold text-slate-900 mb-2">
            {labels.favoritesTab} ({favoriteItems.length})
          </h2>
          {favoriteItems.length === 0 ? (
            <p className="text-xs text-slate-500">{labels.emptyFavorites}</p>
          ) : (
            <ul className="space-y-1.5 text-xs">
              {favoriteItems.map((item) => {
                const meta = getLocalizedShortMeta(item, lang);
                return (
                  <li key={item.id}>
                    <strong>{meta.title}</strong> — {categoryNames[item.category]} ({item.durationSec}s) · https://www.youtube.com/watch?v={item.youtubeId}
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="print-card p-4 rounded-lg">
          <h2 className="text-base font-bold text-slate-900 mb-2">
            {labels.watchLaterTab} ({watchLaterItems.length})
          </h2>
          {watchLaterItems.length === 0 ? (
            <p className="text-xs text-slate-500">{labels.emptyWatchLater}</p>
          ) : (
            <ul className="space-y-1.5 text-xs">
              {watchLaterItems.map((item) => {
                const meta = getLocalizedShortMeta(item, lang);
                return (
                  <li key={item.id}>
                    <strong>{meta.title}</strong> — {categoryNames[item.category]} ({item.durationSec}s) · https://www.youtube.com/watch?v={item.youtubeId}
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="print-card p-4 rounded-lg">
          <h2 className="text-base font-bold text-slate-900 mb-2">{labels.notesTab}</h2>
          <p className="text-xs text-slate-700 whitespace-pre-wrap">
            {notes.trim() || '—'}
          </p>
        </div>
      </section>
    </>
  );
};

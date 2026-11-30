import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Atom,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  Clock,
  Check,
  Copy,
  Gauge,
  Heart,
  Laugh,
  Layers,
  Lightbulb,
  MessageCircle,
  PawPrint,
  RotateCcw,
  Shuffle,
  ToggleLeft,
  ToggleRight,
  Trophy,
  Utensils,
  Video,
} from 'lucide-react';
import {
  getCanonicalUrlForLang,
  LANG_LABELS,
  SUPPORTED_LANGS,
  SupportedLang,
} from './config/site';
import {
  CATEGORIES_ORDER,
  SHORTS_CATALOG,
  ShortCategory,
  ShortItem,
} from './data/shortsCatalog';
import { getLocalizedShortMeta } from './data/shortsTranslations';
import { TRANSLATIONS } from './i18n/translations';
import {
  buildExportPayload,
  loadStoredState,
  parseImportedBackup,
  saveStoredState,
  ShortCueStorageState,
} from './utils/storage';
import {
  buildCanonicalShareUrl,
  buildWhatsAppShareUrl,
  decodeShareHash,
  encodeShareHash,
} from './utils/shareHash';
import { detectInitialLanguage, syncHeadSeoAndDirection } from './utils/seoSync';
import { ShortPlayer, ShortPlayerHandle } from './components/ShortPlayer';
import { ShortCueSvg } from './components/ShortCueSvg';
import { AdSenseSlot } from './components/AdSenseSlot';
import { AffiliateSection } from './components/AffiliateSection';
import { SavedLibrary } from './components/SavedLibrary';
import { EditorialAndFaq } from './components/EditorialAndFaq';

function formatBreakTimer(totalSec: number): string {
  const safe = Math.max(0, Math.floor(totalSec));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function buildSectionHref(lang: SupportedLang, sectionId: string): string {
  const query = lang === 'en' ? '' : `?lang=${lang}`;
  return `${query}#${sectionId}`;
}

const CATEGORY_ICONS: Record<ShortCategory, React.ComponentType<{ className?: string }>> = {
  general: Layers,
  curiosities: Lightbulb,
  sports: Trophy,
  science: Atom,
  motor: Gauge,
  reality: Video,
  animals: PawPrint,
  cooking: Utensils,
  humor: Laugh,
  cinema: Clapperboard,
};

export default function App() {
  const initialData = useMemo(() => {
    const stored = loadStoredState();
    const fromHash = typeof window !== 'undefined' ? decodeShareHash(window.location.hash) : null;
    const detectedLang = detectInitialLanguage(fromHash?.lang, stored.lang);

    let activeCategory: ShortCategory = fromHash?.category ?? stored.lastCategory;
    let activeShort =
      SHORTS_CATALOG.find((s) => s.id === (fromHash?.shortId ?? stored.lastShortId)) ??
      SHORTS_CATALOG[0];

    if (fromHash?.shortId && !fromHash.category) {
      activeCategory = activeShort.category;
    } else if (activeShort.category !== activeCategory) {
      activeShort =
        SHORTS_CATALOG.find((s) => s.category === activeCategory) ?? SHORTS_CATALOG[0];
    }

    return {
      stored,
      lang: detectedLang,
      category: activeCategory,
      shortId: activeShort.id,
      autoAdvance: fromHash?.autoAdvance ?? stored.autoAdvance,
    };
  }, []);

  const [lang, setLang] = useState<SupportedLang>(initialData.lang);
  const [category, setCategory] = useState<ShortCategory>(initialData.category);
  const [currentShortId, setCurrentShortId] = useState<string>(initialData.shortId);
  const [autoAdvance, setAutoAdvance] = useState<boolean>(initialData.autoAdvance);
  const [favorites, setFavorites] = useState<string[]>(initialData.stored.favorites);
  const [watchLater, setWatchLater] = useState<string[]>(initialData.stored.watchLater);
  const [notes, setNotes] = useState<string>(initialData.stored.notes);
  const [shortsWatched, setShortsWatched] = useState<number>(initialData.stored.shortsWatched);

  const [breakElapsedSec, setBreakElapsedSec] = useState<number>(0);
  const [isPlayerActive, setIsPlayerActive] = useState<boolean>(true);
  const [countdownSec, setCountdownSec] = useState<number | null>(null);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  const playerHandleRef = useRef<ShortPlayerHandle | null>(null);
  const t = TRANSLATIONS[lang];

  const categoryShorts = useMemo(
    () => SHORTS_CATALOG.filter((item) => item.category === category),
    [category]
  );

  const currentIndex = useMemo(() => {
    const idx = categoryShorts.findIndex((item) => item.id === currentShortId);
    return idx >= 0 ? idx : 0;
  }, [categoryShorts, currentShortId]);

  const currentShort = categoryShorts[currentIndex] ?? SHORTS_CATALOG[0];
  const currentMeta = useMemo(
    () => getLocalizedShortMeta(currentShort, lang),
    [currentShort, lang]
  );

  const upNextShorts = useMemo(() => {
    if (categoryShorts.length <= 1) return [];
    const ordered: ShortItem[] = [];
    for (let offset = 1; offset < categoryShorts.length; offset += 1) {
      ordered.push(categoryShorts[(currentIndex + offset) % categoryShorts.length]);
    }
    return ordered;
  }, [categoryShorts, currentIndex]);

  // Keep SEO metadata, canonical/hreflang tags, RTL direction, and URL ?lang= synchronized
  useEffect(() => {
    syncHeadSeoAndDirection(lang, t);
    try {
      const nextUrl = new URL(window.location.href);
      if (lang === 'en') {
        nextUrl.searchParams.delete('lang');
      } else {
        nextUrl.searchParams.set('lang', lang);
      }
      if (nextUrl.toString() !== window.location.href) {
        window.history.replaceState(null, '', nextUrl.toString());
      }
    } catch {
      // ignore URL sync failure
    }
  }, [lang, t]);

  // Persist to localStorage
  useEffect(() => {
    const nextState: ShortCueStorageState = {
      favorites,
      watchLater,
      lastCategory: category,
      lastShortId: currentShort.id,
      autoAdvance,
      notes,
      shortsWatched,
      lang,
    };
    saveStoredState(nextState);
  }, [favorites, watchLater, category, currentShort.id, autoAdvance, notes, shortsWatched, lang]);

  // Sync state to URL hash (#s=...) without backend while keeping active ?lang=xx
  useEffect(() => {
    const nextHash = encodeShareHash({
      c: category,
      v: currentShort.id,
      a: autoAdvance ? 1 : 0,
      l: lang,
    });
    if (window.location.hash !== nextHash) {
      window.history.replaceState(
        null,
        '',
        `${window.location.pathname}${window.location.search}${nextHash}`
      );
    }
  }, [category, currentShort.id, autoAdvance, lang]);

  // Listen to manual hash changes
  useEffect(() => {
    const onHashChange = () => {
      const parsed = decodeShareHash(window.location.hash);
      if (!parsed) return;
      if (parsed.lang) setLang(parsed.lang);
      if (typeof parsed.autoAdvance === 'boolean') setAutoAdvance(parsed.autoAdvance);
      if (parsed.shortId) {
        const matched = SHORTS_CATALOG.find((item) => item.id === parsed.shortId);
        if (matched) {
          setCategory(parsed.category ?? matched.category);
          setCurrentShortId(matched.id);
          setCountdownSec(null);
        }
      } else if (parsed.category) {
        const first = SHORTS_CATALOG.find((item) => item.category === parsed.category);
        if (first) {
          setCategory(parsed.category);
          setCurrentShortId(first.id);
          setCountdownSec(null);
        }
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // 5-Minute Break timer (ticks while player is active)
  useEffect(() => {
    if (!isPlayerActive) return;
    const timer = window.setInterval(() => {
      setBreakElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isPlayerActive]);

  const navigateToShort = useCallback((item: ShortItem, countAsWatched = true) => {
    setCountdownSec(null);
    setCategory(item.category);
    setCurrentShortId(item.id);
    if (countAsWatched) {
      setShortsWatched((prev) => prev + 1);
    }
  }, []);

  const handleNext = useCallback(() => {
    if (categoryShorts.length === 0) return;
    const nextItem = categoryShorts[(currentIndex + 1) % categoryShorts.length];
    navigateToShort(nextItem, true);
  }, [categoryShorts, currentIndex, navigateToShort]);

  const handlePrevious = useCallback(() => {
    if (categoryShorts.length === 0) return;
    const prevIdx = (currentIndex - 1 + categoryShorts.length) % categoryShorts.length;
    navigateToShort(categoryShorts[prevIdx], false);
  }, [categoryShorts, currentIndex, navigateToShort]);

  const handleShuffle = useCallback(() => {
    if (categoryShorts.length <= 1) return;
    const candidates = categoryShorts.filter((item) => item.id !== currentShort.id);
    const pick = candidates[Math.floor(Math.random() * candidates.length)];
    if (pick) {
      navigateToShort(pick, true);
    }
  }, [categoryShorts, currentShort.id, navigateToShort]);

  const handleSelectCategory = useCallback((nextCategory: ShortCategory) => {
    setCountdownSec(null);
    setCategory(nextCategory);
    const first = SHORTS_CATALOG.find((item) => item.category === nextCategory);
    if (first) {
      setCurrentShortId(first.id);
    }
  }, []);

  const handleTriggerAutoAdvance = useCallback(() => {
    if (!autoAdvance) return;
    setCountdownSec((prev) => (prev === null ? 3 : prev));
  }, [autoAdvance]);

  // 3-second countdown effect
  useEffect(() => {
    if (countdownSec === null) return;
    if (!autoAdvance) {
      setCountdownSec(null);
      return;
    }
    if (countdownSec <= 0) {
      handleNext();
      return;
    }
    const timer = window.setTimeout(() => {
      setCountdownSec((prev) => (prev !== null ? prev - 1 : null));
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [countdownSec, autoAdvance, handleNext]);

  // Keyboard shortcuts (ArrowRight / n, ArrowLeft / p, Space)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const activeTag = document.activeElement?.tagName;
      if (
        activeTag === 'INPUT' ||
        activeTag === 'TEXTAREA' ||
        activeTag === 'SELECT' ||
        (document.activeElement as HTMLElement | null)?.isContentEditable
      ) {
        return;
      }

      if (e.key === 'ArrowRight' || e.key === 'n' || e.key === 'N') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'p' || e.key === 'P') {
        e.preventDefault();
        handlePrevious();
      } else if (e.key === ' ') {
        if (activeTag === 'BUTTON' || activeTag === 'A') return;
        e.preventDefault();
        playerHandleRef.current?.togglePlayPause();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrevious]);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [id, ...prev]
    );
  };

  const toggleWatchLater = (id: string) => {
    setWatchLater((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [id, ...prev]
    );
  };

  const handleExportJson = () => {
    const payload = buildExportPayload({
      favorites,
      watchLater,
      lastCategory: category,
      lastShortId: currentShort.id,
      autoAdvance,
      notes,
      shortsWatched,
      lang,
    });
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `shortcue-backup-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (rawText: string): boolean => {
    const imported = parseImportedBackup(rawText);
    if (!imported) return false;
    if (imported.favorites) setFavorites(imported.favorites);
    if (imported.watchLater) setWatchLater(imported.watchLater);
    if (typeof imported.notes === 'string') setNotes(imported.notes);
    if (imported.lastCategory) setCategory(imported.lastCategory);
    if (imported.lastShortId) setCurrentShortId(imported.lastShortId);
    if (typeof imported.autoAdvance === 'boolean') setAutoAdvance(imported.autoAdvance);
    return true;
  };

  const shareUrl = buildCanonicalShareUrl({
    c: category,
    v: currentShort.id,
    a: autoAdvance ? 1 : 0,
    l: lang,
  });

  const whatsappHref = buildWhatsAppShareUrl(
    t.share.whatsappMessage,
    t.categories[category],
    currentMeta.title,
    shareUrl
  );

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      const temp = document.createElement('input');
      temp.value = shareUrl;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const handleLanguageChange = (nextLang: SupportedLang) => {
    setLang(nextLang);
  };

  const isFavorited = favorites.includes(currentShort.id);
  const isInWatchLater = watchLater.includes(currentShort.id);
  const breakProgressPct = Math.min(100, Math.round((breakElapsedSec / 300) * 100));
  const breakCompleted = breakElapsedSec >= 300;

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FB] text-slate-900">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="no-print bg-white/95 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-8">
          <a
            href={getCanonicalUrlForLang(lang)}
            className="font-display text-xl font-extrabold tracking-tight text-[#1E40AF] whitespace-nowrap shrink-0"
          >
            ShortCue
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600"
          >
            <a
              href={buildSectionHref(lang, 'channels')}
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.channels}
            </a>
            <a
              href={buildSectionHref(lang, 'saved')}
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.saved}
            </a>
            <a
              href={buildSectionHref(lang, 'how-it-works')}
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.howItWorks}
            </a>
            <a
              href={buildSectionHref(lang, 'faq')}
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.faq}
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <label htmlFor="lang-select" className="sr-only">
              Language
            </label>
            <select
              id="lang-select"
              value={lang}
              onChange={(e) => handleLanguageChange(e.target.value as SupportedLang)}
              className="px-3.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-800 hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/25 focus:border-[#1E40AF] cursor-pointer whitespace-nowrap shrink-0"
            >
              {SUPPORTED_LANGS.map((code) => (
                <option key={code} value={code}>
                  {LANG_LABELS[code]}
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-6 md:py-8 space-y-7">
        {/* Hero Title */}
        <section className="no-print max-w-3xl">
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 text-balance leading-[1.15]">
            {t.seo.h1}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-2.5 leading-relaxed">
            {t.seo.subtitle}
          </p>
        </section>

        {/* 10 Category Channels Dock */}
        <section id="channels" aria-label={t.nav.channels} className="no-print">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {CATEGORIES_ORDER.map((cat) => {
              const active = cat === category;
              const Icon = CATEGORY_ICONS[cat];
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleSelectCategory(cat)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#1E40AF] text-white border border-[#1E40AF] shadow-xs'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-blue-300 hover:text-[#1E40AF]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{t.categories[cat]}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Primary Creator Studio Workspace */}
        <section className="no-print grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Sleek Dark Theater Stage + Zapping Controls */}
          <div className="lg:col-span-6 bg-[#0B1120] text-white border border-slate-800 rounded-2xl p-5 sm:p-6 flex flex-col items-center">
            <ShortPlayer
              ref={playerHandleRef}
              short={currentShort}
              localizedTitle={currentMeta.title}
              autoAdvance={autoAdvance}
              countdownSec={countdownSec}
              labels={t.player}
              onTriggerAutoAdvance={handleTriggerAutoAdvance}
              onCancelCountdown={() => setCountdownSec(null)}
              onSkipNow={handleNext}
              onPlayingChange={setIsPlayerActive}
            />

            {/* Zapping Controls + Auto-Advance Switch */}
            <div className="w-full max-w-[360px] mt-5 pt-4 border-t border-slate-800 space-y-3">
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={handlePrevious}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-slate-100 hover:bg-slate-800 active:scale-[0.98] transition-all duration-150 whitespace-nowrap cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4 shrink-0" />
                  <span>{t.player.previous}</span>
                </button>

                <button
                  type="button"
                  onClick={handleShuffle}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-slate-100 hover:bg-slate-800 active:scale-[0.98] transition-all duration-150 whitespace-nowrap cursor-pointer"
                >
                  <Shuffle className="w-3.5 h-3.5 shrink-0" />
                  <span>{t.player.shuffle}</span>
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#2563EB] text-xs font-semibold text-white hover:bg-blue-500 active:scale-[0.98] transition-all duration-150 whitespace-nowrap cursor-pointer"
                >
                  <span>{t.player.next}</span>
                  <ChevronRight className="w-4 h-4 shrink-0" />
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  role="switch"
                  aria-checked={autoAdvance}
                  onClick={() => {
                    setAutoAdvance((prev) => !prev);
                    setCountdownSec(null);
                  }}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    autoAdvance
                      ? 'bg-emerald-950/70 border-emerald-500/50 text-emerald-300'
                      : 'bg-slate-900 border-slate-700 text-slate-400'
                  }`}
                >
                  {autoAdvance ? (
                    <ToggleRight className="w-4 h-4 shrink-0 text-emerald-400" />
                  ) : (
                    <ToggleLeft className="w-4 h-4 shrink-0" />
                  )}
                  <span>
                    {t.player.autoAdvanceLabel}: {autoAdvance ? t.player.on : t.player.off}
                  </span>
                </button>

                <span className="text-[11px] text-slate-400 truncate">
                  {t.player.shortcutsHint}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Bento Stack (Active Short, 5-Min Break Pill, Up Next Queue) */}
          <div className="lg:col-span-6 space-y-5">
            {/* Active Short Card */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 tabular-nums">
                  <span className="font-bold text-[#1E40AF]">{t.player.channelLocked}</span>
                  <span aria-hidden="true">·</span>
                  <span>{t.categories[currentShort.category]}</span>
                  <span aria-hidden="true">·</span>
                  <span>{currentMeta.subtag}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {t.player.durationLabel}: {currentShort.durationSec}s
                  </span>
                </div>
                <h2 className="text-xl font-extrabold tracking-tight text-slate-900 mt-2 leading-snug">
                  {currentMeta.title}
                </h2>
              </div>

              {/* Save & Share Actions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => toggleFavorite(currentShort.id)}
                  aria-pressed={isFavorited}
                  className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-semibold active:scale-[0.98] transition-all duration-150 whitespace-nowrap cursor-pointer ${
                    isFavorited
                      ? 'bg-emerald-50 border-emerald-300 text-[#059669]'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Heart className={`w-4 h-4 shrink-0 ${isFavorited ? 'fill-current' : ''}`} />
                  <span>{isFavorited ? t.player.favorited : t.player.favorite}</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleWatchLater(currentShort.id)}
                  aria-pressed={isInWatchLater}
                  className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-semibold active:scale-[0.98] transition-all duration-150 whitespace-nowrap cursor-pointer ${
                    isInWatchLater
                      ? 'bg-amber-50 border-amber-300 text-[#D97706]'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Clock className="w-4 h-4 shrink-0" />
                  <span>{isInWatchLater ? t.player.inWatchLater : t.player.watchLater}</span>
                </button>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-emerald-200 bg-emerald-50 text-xs font-semibold text-[#059669] hover:bg-emerald-100 active:scale-[0.98] transition-all duration-150 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>{t.share.whatsapp}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyShareLink}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-amber-200 bg-amber-50 text-xs font-semibold text-[#D97706] hover:bg-amber-100 active:scale-[0.98] transition-all duration-150 whitespace-nowrap cursor-pointer"
                >
                  {copiedLink ? (
                    <Check className="w-4 h-4 shrink-0" />
                  ) : (
                    <Copy className="w-4 h-4 shrink-0" />
                  )}
                  <span>{copiedLink ? t.share.copied : t.share.copyLink}</span>
                </button>
              </div>
            </div>

            {/* 5-Minute Break / Quick Pill Counter */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-sm font-extrabold text-slate-900">{t.breakMode.title}</h3>
                <button
                  type="button"
                  onClick={() => {
                    setBreakElapsedSec(0);
                    setShortsWatched(0);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t.breakMode.resetBreak}</span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200/80">
                  <span className="text-xs font-medium text-slate-500 block">
                    {t.breakMode.shortsWatched}
                  </span>
                  <span className="text-3xl font-extrabold text-slate-900 tabular-nums mt-1 block">
                    {shortsWatched}
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200/80">
                  <span className="text-xs font-medium text-slate-500 block">
                    {t.breakMode.timeElapsed} · {t.breakMode.targetLabel}
                  </span>
                  <span
                    className={`text-3xl font-extrabold tabular-nums mt-1 block ${
                      breakCompleted ? 'text-[#059669]' : 'text-[#1E40AF]'
                    }`}
                  >
                    {formatBreakTimer(breakElapsedSec)}
                  </span>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      breakCompleted ? 'bg-[#059669]' : 'bg-[#1E40AF]'
                    }`}
                    style={{ width: `${breakProgressPct}%` }}
                  />
                </div>
                {breakCompleted && (
                  <p className="text-xs font-semibold text-[#059669]">
                    {t.breakMode.breakDone}
                  </p>
                )}
              </div>
            </div>

            {/* Up Next in Locked Category Channel */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6">
              <h3 className="text-sm font-extrabold text-slate-900 mb-3">
                {t.player.upNext} · {t.categories[category]}
              </h3>
              <ul className="divide-y divide-slate-200/80">
                {upNextShorts.map((item, idx) => {
                  const itemMeta = getLocalizedShortMeta(item, lang);
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => navigateToShort(item, true)}
                        className="w-full py-2.5 flex items-center justify-between gap-3 text-start hover:bg-slate-50 px-2.5 -mx-2.5 rounded-xl transition-colors cursor-pointer"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-slate-800 truncate">
                            <span className="text-slate-400 tabular-nums me-2">
                              0{idx + 1}.
                            </span>
                            {itemMeta.title}
                          </p>
                          <p className="text-[11px] text-slate-500 mt-0.5">
                            {itemMeta.subtag}
                          </p>
                        </div>
                        <span className="text-xs font-semibold text-slate-500 tabular-nums shrink-0">
                          {item.durationSec}s
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>

        {/* AdSense Slot 1: Safely separated from player/zapping buttons to avoid accidental clicks */}
        <AdSenseSlot slotId="7182930451" label={t.footer.adLabel} minHeightClass="min-h-[115px]" />

        {/* Saved Library, JSON Export/Import & Clean Print */}
        <SavedLibrary
          lang={lang}
          favorites={favorites}
          watchLater={watchLater}
          notes={notes}
          labels={t.library}
          categoryNames={t.categories}
          onPlayShort={(item) => navigateToShort(item, false)}
          onRemoveFavorite={(id) => toggleFavorite(id)}
          onRemoveWatchLater={(id) => toggleWatchLater(id)}
          onNotesChange={setNotes}
          onExportJson={handleExportJson}
          onImportJson={handleImportJson}
        />

        {/* Static Architecture SVG Diagram */}
        <ShortCueSvg labels={t.diagram} />

        {/* Contextual Amazon.es Affiliate Recommendations */}
        <AffiliateSection labels={t.affiliate} lang={lang} />

        {/* Editorial SEO Guide & Interactive FAQ */}
        <EditorialAndFaq editorial={t.editorial} />

        {/* AdSense Slot 2: Bottom reserved slot */}
        <AdSenseSlot slotId="8293041562" label={t.footer.adLabel} minHeightClass="min-h-[115px]" />
      </main>

      {/* Quiet Footer */}
      <footer className="no-print border-t border-slate-200 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p className="font-semibold text-slate-700">{t.footer.rights}</p>
          <p className="tabular-nums">
            {t.footer.canonicalLabel}{' '}
            <a
              href={getCanonicalUrlForLang(lang)}
              className="text-[#1E40AF] hover:underline font-semibold"
            >
              {getCanonicalUrlForLang(lang)}
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

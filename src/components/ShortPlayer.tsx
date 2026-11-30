import React, { useEffect, useImperativeHandle, useRef, useState } from 'react';
import { ExternalLink, Play, Pause, SkipForward, X } from 'lucide-react';
import { getYoutubeEmbedUrl, getYoutubeWatchUrl, ShortItem } from '../data/shortsCatalog';
import { TranslationPack } from '../i18n/translations';

interface YTPlayerInstance {
  loadVideoById: (videoId: string) => void;
  playVideo: () => void;
  pauseVideo: () => void;
  destroy: () => void;
}

interface YTGlobal {
  Player: new (
    element: HTMLElement | string,
    options: {
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayerInstance }) => void;
        onStateChange?: (event: { data: number }) => void;
        onError?: () => void;
      };
    }
  ) => YTPlayerInstance;
  PlayerState?: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
  };
}

declare global {
  interface Window {
    YT?: YTGlobal;
    onYouTubeIframeAPIReady?: () => void;
  }
}

export interface ShortPlayerHandle {
  togglePlayPause: () => void;
}

interface ShortPlayerProps {
  short: ShortItem;
  localizedTitle: string;
  autoAdvance: boolean;
  countdownSec: number | null;
  labels: TranslationPack['player'];
  onTriggerAutoAdvance: () => void;
  onCancelCountdown: () => void;
  onSkipNow: () => void;
  onPlayingChange?: (playing: boolean) => void;
}

let ytApiPromise: Promise<YTGlobal | null> | null = null;

function loadYouTubeIframeApi(): Promise<YTGlobal | null> {
  if (typeof window === 'undefined') return Promise.resolve(null);
  if (window.YT && typeof window.YT.Player === 'function') {
    return Promise.resolve(window.YT);
  }
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise((resolve) => {
    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.youtube.com/iframe_api"]'
    );

    const prevReady = window.onYouTubeIframeAPIReady;
    const timeoutId = window.setTimeout(() => {
      resolve(window.YT && typeof window.YT.Player === 'function' ? window.YT : null);
    }, 4500);

    window.onYouTubeIframeAPIReady = () => {
      window.clearTimeout(timeoutId);
      if (typeof prevReady === 'function') prevReady();
      resolve(window.YT ?? null);
    };

    if (!existingScript) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      tag.async = true;
      tag.onerror = () => {
        window.clearTimeout(timeoutId);
        resolve(null);
      };
      document.head.appendChild(tag);
    }
  });

  return ytApiPromise;
}

function formatSeconds(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const mins = Math.floor(safe / 60);
  const rem = safe % 60;
  return `${mins}:${rem.toString().padStart(2, '0')}`;
}

export const ShortPlayer = React.forwardRef<ShortPlayerHandle, ShortPlayerProps>(
  (
    {
      short,
      localizedTitle,
      autoAdvance,
      countdownSec,
      labels,
      onTriggerAutoAdvance,
      onCancelCountdown,
      onSkipNow,
      onPlayingChange,
    },
    ref
  ) => {
    const hostRef = useRef<HTMLDivElement | null>(null);
    const playerRef = useRef<YTPlayerInstance | null>(null);
    const [useFallbackIframe, setUseFallbackIframe] = useState(false);
    const [isPlaying, setIsPlaying] = useState(true);
    const [embedRestricted, setEmbedRestricted] = useState(false);
    const [elapsedSec, setElapsedSec] = useState(0);

    const onTriggerAutoAdvanceRef = useRef(onTriggerAutoAdvance);
    onTriggerAutoAdvanceRef.current = onTriggerAutoAdvance;

    useEffect(() => {
      setEmbedRestricted(false);
      setElapsedSec(0);
      setIsPlaying(true);
    }, [short.id]);

    useEffect(() => {
      onPlayingChange?.(isPlaying);
    }, [isPlaying, onPlayingChange]);

    // Mount single YouTube IFrame Player API instance or clean fallback iframe
    useEffect(() => {
      let cancelled = false;

      async function initPlayer() {
        const YT = await loadYouTubeIframeApi();
        if (cancelled) return;

        if (!YT || typeof YT.Player !== 'function' || !hostRef.current) {
          setUseFallbackIframe(true);
          return;
        }

        if (playerRef.current) {
          try {
            playerRef.current.loadVideoById(short.youtubeId);
            return;
          } catch {
            try {
              playerRef.current.destroy();
            } catch {
              // ignore destroy failure
            }
            playerRef.current = null;
          }
        }

        hostRef.current.innerHTML = '';
        const targetEl = document.createElement('div');
        targetEl.className = 'w-full h-full';
        hostRef.current.appendChild(targetEl);

        playerRef.current = new YT.Player(targetEl, {
          videoId: short.youtubeId,
          playerVars: {
            autoplay: 1,
            rel: 0,
            playsinline: 1,
            modestbranding: 1,
            enablejsapi: 1,
          },
          events: {
            onReady: (event) => {
              const iframe = hostRef.current?.querySelector('iframe');
              if (iframe) {
                iframe.setAttribute(
                  'allow',
                  'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
                );
                iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
                iframe.className = 'w-full h-full border-0';
                iframe.title = localizedTitle;
              }
              try {
                event.target.playVideo();
              } catch {
                // Autoplay may be blocked until user interaction
              }
            },
            onStateChange: (event) => {
              if (event.data === 0) {
                setIsPlaying(false);
                onTriggerAutoAdvanceRef.current();
              } else if (event.data === 1) {
                setIsPlaying(true);
                setEmbedRestricted(false);
              } else if (event.data === 2) {
                setIsPlaying(false);
              }
            },
            onError: () => {
              setEmbedRestricted(true);
              setIsPlaying(false);
              onTriggerAutoAdvanceRef.current();
            },
          },
        });
      }

      initPlayer();

      return () => {
        cancelled = true;
      };
    }, [short.id, short.youtubeId, localizedTitle]);

    useEffect(() => {
      return () => {
        if (playerRef.current) {
          try {
            playerRef.current.destroy();
          } catch {
            // ignore
          }
          playerRef.current = null;
        }
      };
    }, []);

    // Deterministic durationSec fallback watchdog
    useEffect(() => {
      if (!isPlaying || countdownSec !== null) return;

      const interval = window.setInterval(() => {
        setElapsedSec((prev) => {
          const next = prev + 1;
          if (next >= short.durationSec + 2) {
            if (autoAdvance) {
              onTriggerAutoAdvanceRef.current();
            }
            return short.durationSec;
          }
          return next;
        });
      }, 1000);

      return () => window.clearInterval(interval);
    }, [isPlaying, countdownSec, short.durationSec, autoAdvance]);

    useImperativeHandle(ref, () => ({
      togglePlayPause: () => {
        if (playerRef.current && !useFallbackIframe) {
          try {
            if (isPlaying) {
              playerRef.current.pauseVideo();
              setIsPlaying(false);
            } else {
              playerRef.current.playVideo();
              setIsPlaying(true);
            }
          } catch {
            setIsPlaying((prev) => !prev);
          }
        } else {
          setIsPlaying((prev) => !prev);
        }
      },
    }));

    const watchUrl = getYoutubeWatchUrl(short.youtubeId);
    const progressPct = Math.min(100, Math.round((elapsedSec / Math.max(1, short.durationSec)) * 100));

    return (
      <div className="flex flex-col items-center w-full">
        {/* Centered vertical 9:16 single-player stage */}
        <div className="relative w-full max-w-[360px] aspect-[9/16] bg-black rounded-2xl overflow-hidden ring-1 ring-slate-700/80">
          {useFallbackIframe ? (
            <iframe
              key={short.youtubeId}
              src={getYoutubeEmbedUrl(short.youtubeId, true)}
              title={localizedTitle}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <div ref={hostRef} className="w-full h-full" />
          )}

          {/* Discreet embed restriction / direct YouTube fallback banner */}
          {embedRestricted && (
            <div className="absolute inset-x-3 top-3 bg-slate-900/95 text-white rounded-xl p-3.5 border border-slate-700 text-xs flex flex-col gap-2">
              <p className="leading-relaxed text-slate-200">{labels.embedNotice}</p>
              <a
                href={watchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-white text-slate-900 font-semibold hover:bg-slate-100 transition-colors whitespace-nowrap"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>{labels.openYoutube}</span>
              </a>
            </div>
          )}

          {/* Discreet 3s auto-advance countdown bar */}
          {countdownSec !== null && (
            <div
              role="status"
              aria-live="polite"
              className="absolute inset-x-3 bottom-3 bg-slate-900/95 text-white border border-amber-500/60 rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2"
            >
              <div className="flex items-center gap-2 text-xs font-bold">
                <span className="text-amber-400 tabular-nums">
                  {labels.nextIn} {countdownSec}s
                </span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={onCancelCountdown}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <X className="w-3 h-3" />
                  <span>{labels.cancel}</span>
                </button>
                <button
                  type="button"
                  onClick={onSkipNow}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#D97706] text-white hover:bg-amber-600 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <SkipForward className="w-3 h-3" />
                  <span>{labels.skipNow}</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Deterministic duration progress & Play/Pause + Open on YouTube bar */}
        <div className="w-full max-w-[360px] mt-3.5 space-y-2.5">
          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-500 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <div className="flex items-center justify-between gap-3 text-xs text-slate-300">
            <div className="flex items-center gap-2.5 tabular-nums">
              <button
                type="button"
                onClick={() => {
                  if (playerRef.current && !useFallbackIframe) {
                    try {
                      if (isPlaying) {
                        playerRef.current.pauseVideo();
                        setIsPlaying(false);
                      } else {
                        playerRef.current.playVideo();
                        setIsPlaying(true);
                      }
                    } catch {
                      setIsPlaying((p) => !p);
                    }
                  } else {
                    setIsPlaying((p) => !p);
                  }
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-white font-semibold hover:bg-slate-700 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlaying ? labels.pause : labels.play}</span>
              </button>
              <span className="text-slate-300 font-medium">
                {formatSeconds(elapsedSec)} / {formatSeconds(short.durationSec)}
              </span>
            </div>

            <a
              href={watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-400 hover:text-blue-300 hover:underline whitespace-nowrap shrink-0"
            >
              <span>{labels.openYoutube}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    );
  }
);

ShortPlayer.displayName = 'ShortPlayer';

import { Pause, Play, RotateCcw, Upload } from 'lucide-react';
import { useRef, useState } from 'react';

interface BackdropStudioProps {
  customVideoName: string | null;
  isPaused: boolean;
  onTogglePause: () => void;
  onSelectVideoFile: (file: File) => void;
  onResetBackdrop: () => void;
  onJumpToHero: () => void;
}

/**
 * Interactive video backdrop switcher allowing visitors to test any local MP4
 * or WebM loop directly behind the liquid-glass hero typography.
 */
export function BackdropStudio({
  customVideoName,
  isPaused,
  onTogglePause,
  onSelectVideoFile,
  onResetBackdrop,
  onJumpToHero,
}: BackdropStudioProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('video/')) {
      setError('Please select a valid video file (MP4, WebM, or MOV).');
      return;
    }
    setError(null);
    onSelectVideoFile(file);
    e.target.value = '';
  };

  return (
    <section
      id="backdrop"
      aria-labelledby="backdrop-heading"
      className="mx-auto max-w-7xl border-t border-[#f5ece0]/15 px-6 py-24 md:px-10 md:py-32"
    >
      <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end">
        <div className="md:col-span-6">
          <p className="font-[family-name:var(--font-mono)] text-xs tracking-[0.06em] text-[#f5ece0]/60">
            Interactive Backdrop
          </p>
          <h2
            id="backdrop-heading"
            className="mt-3 font-[family-name:var(--font-display)] text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.1] font-semibold tracking-[-0.025em] text-[#f5ece0] [text-wrap:balance]"
          >
            Load your own motion loop.
          </h2>
          <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-[#f5ece0]/76">
            The hero keeps the canvas unobstructed with zero overlays or
            gradients. Select a local MP4 or WebM clip to preview it behind the
            liquid-glass border and fade-rise typography.
          </p>
        </div>

        <div className="md:col-span-6">
          <div className="flex flex-wrap items-center gap-3">
            <input
              ref={inputRef}
              type="file"
              accept="video/*"
              onChange={handleFileChange}
              className="sr-only"
              aria-label="Upload local background video"
            />
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="liquid-glass inline-flex h-11 cursor-pointer items-center gap-2 rounded-full px-6 text-sm font-medium text-[#f5ece0] whitespace-nowrap shrink-0 transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
            >
              <Upload className="h-4 w-4" aria-hidden="true" />
              <span>Load Video</span>
            </button>

            <button
              type="button"
              onClick={onTogglePause}
              className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-[#f5ece0]/22 px-5 text-sm text-[#f5ece0]/88 whitespace-nowrap shrink-0 transition-colors hover:border-[#f5ece0]/50 hover:text-[#f5ece0]"
            >
              {isPaused ? (
                <>
                  <Play className="h-4 w-4" aria-hidden="true" />
                  <span>Resume Motion</span>
                </>
              ) : (
                <>
                  <Pause className="h-4 w-4" aria-hidden="true" />
                  <span>Pause Motion</span>
                </>
              )}
            </button>

            {customVideoName && (
              <button
                type="button"
                onClick={onResetBackdrop}
                className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-[#f5ece0]/22 px-5 text-sm text-[#f5ece0]/78 whitespace-nowrap shrink-0 transition-colors hover:border-[#f5ece0]/50 hover:text-[#f5ece0]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Restore Default</span>
              </button>
            )}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 font-[family-name:var(--font-mono)] text-xs text-[#f5ece0]/64">
            <span>
              Active: {customVideoName ?? 'Burgundy data topology plate'}
            </span>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={onJumpToHero}
              className="cursor-pointer text-[#f5ece0]/88 underline underline-offset-4 decoration-[#f5ece0]/35 transition-colors hover:text-[#f5ece0] hover:decoration-[#f5ece0]"
            >
              Return to top
            </button>
          </div>

          {error && (
            <p role="alert" className="mt-3 text-xs text-[#ffd2b8]">
              {error}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

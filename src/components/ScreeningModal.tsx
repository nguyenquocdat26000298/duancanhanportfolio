import { Pause, Play, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { PortfolioProject } from '../data/films';

interface ScreeningModalProps {
  work: PortfolioProject | null;
  onClose: () => void;
}

function formatTime(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function ScreeningModal({ work, onClose }: ScreeningModalProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [elapsed, setElapsed] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    if (!work) return;
    setIsPlaying(true);
    setElapsed(0);
    setImgFailed(false);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [work, onClose]);

  useEffect(() => {
    if (!work || !isPlaying) return;
    const timer = window.setInterval(() => {
      setElapsed((prev) => {
        if (prev + 1 >= work.durationSeconds) return 0;
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [work, isPlaying]);

  if (!work) return null;

  const progress = Math.min(100, (elapsed / work.durationSeconds) * 100);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#140307]/92 px-4 py-6 backdrop-blur-md md:px-8"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto border border-[#f5ece0]/16 bg-[#21050c] p-6 md:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-6 border-b border-[#f5ece0]/14 pb-6">
          <div>
            <div className="flex flex-wrap items-center gap-x-2 font-[family-name:var(--font-mono)] text-xs text-[#f5ece0]/65 tabular-nums">
              <span>{work.index}</span>
              <span aria-hidden="true">·</span>
              <span>{work.category}</span>
              <span aria-hidden="true">·</span>
              <span>{work.format}</span>
              <span aria-hidden="true">·</span>
              <span>{work.year}</span>
            </div>
            <h2
              id="project-modal-title"
              className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-[-0.02em] text-[#f5ece0] md:text-3xl"
            >
              {work.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#f5ece0]/22 text-[#f5ece0]/85 transition-colors hover:border-[#f5ece0]/55 hover:text-[#f5ece0]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Interactive preview viewport */}
        <div className="mt-6">
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#190308]">
            {!imgFailed ? (
              <img
                src={work.image}
                alt={work.title}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className={`h-full w-full object-cover animate-cinema-drift ${
                  isPlaying ? '' : 'cinema-paused'
                }`}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-sm text-[#f5ece0]/65">
                {work.title}
              </div>
            )}
          </div>

          {/* Demo playback scrubber */}
          <div className="mt-4 flex items-center gap-4 border-b border-[#f5ece0]/14 pb-6">
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? 'Pause walkthrough' : 'Play walkthrough'}
              className="liquid-glass inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#f5ece0] transition-transform duration-200 hover:scale-105"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4 translate-x-[1px]" />
              )}
            </button>

            <span className="w-12 font-[family-name:var(--font-mono)] text-xs text-[#f5ece0]/80 tabular-nums">
              {formatTime(elapsed)}
            </span>

            <input
              type="range"
              min={0}
              max={work.durationSeconds}
              value={elapsed}
              aria-label="Project walkthrough timeline"
              onChange={(e) => setElapsed(Number(e.target.value))}
              className="h-1 flex-1 cursor-pointer appearance-none bg-[#f5ece0]/20 accent-[#f5ece0]"
              style={{
                background: `linear-gradient(to right, rgba(245,236,224,0.92) ${progress}%, rgba(245,236,224,0.2) ${progress}%)`,
              }}
            />

            <span className="w-12 text-right font-[family-name:var(--font-mono)] text-xs text-[#f5ece0]/60 tabular-nums">
              {work.duration}
            </span>
          </div>
        </div>

        {/* Process Notes & Metadata */}
        <div className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <h3 className="font-[family-name:var(--font-mono)] text-xs tracking-[0.06em] text-[#f5ece0]/60">
              Implementation Notes
            </h3>
            <p className="mt-3 max-w-prose text-[15px] leading-relaxed text-[#f5ece0]/82">
              {work.processNote}
            </p>
            <div className="mt-6">
              <h4 className="font-[family-name:var(--font-mono)] text-xs tracking-[0.06em] text-[#f5ece0]/60">
                Tools & Stack
              </h4>
              <p className="mt-2.5 text-sm text-[#f5ece0]/80">
                {work.tools.join(' · ')}
              </p>
            </div>
          </div>

          <div className="md:col-span-5">
            <h3 className="font-[family-name:var(--font-mono)] text-xs tracking-[0.06em] text-[#f5ece0]/60">
              Specifications
            </h3>
            <dl className="mt-3 divide-y divide-[#f5ece0]/14">
              {work.deliverables.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between gap-4 py-2.5 text-sm"
                >
                  <dt className="text-[#f5ece0]/60">{item.label}</dt>
                  <dd className="text-[#f5ece0]/92">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}

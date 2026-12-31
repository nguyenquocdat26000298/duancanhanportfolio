import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  LESSON_ONE_OBJECTIVE,
  LESSON_ONE_STEPS,
} from '../data/lessons';

export function LessonOneGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % LESSON_ONE_STEPS.length
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + LESSON_ONE_STEPS.length) % LESSON_ONE_STEPS.length
        );
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeIndex]);

  const activeStep =
    activeIndex !== null ? LESSON_ONE_STEPS[activeIndex] ?? null : null;

  return (
    <article
      id="bai-1"
      className="scroll-mt-24 py-12"
    >
      <div className="max-w-4xl">
        <p className="font-[family-name:var(--font-mono)] text-xs text-[#f5ece0]/52 tabular-nums">
          01.
        </p>
        <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-[-0.02em] text-[#f5ece0] md:text-3xl">
          Bài 1: Máy tính và thiết bị số
        </h3>

        <div className="mt-6 border-y border-[#f5ece0]/14 py-5">
          <p className="text-[15px] leading-relaxed text-[#f5ece0]/90 md:text-base">
            <span className="font-semibold text-[#f5ece0]">I. Mục tiêu:</span>{' '}
            {LESSON_ONE_OBJECTIVE}
          </p>
        </div>
      </div>

      {/* Step-by-step practical guide */}
      <div className="mt-10">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h4 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#f5ece0] md:text-xl">
            II. Các bước thực hiện
          </h4>
          <span className="font-[family-name:var(--font-mono)] text-xs text-[#f5ece0]/55 tabular-nums">
            {LESSON_ONE_STEPS.length} bước · Nhấn vào ảnh để phóng to
          </span>
        </div>

        <ol className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {LESSON_ONE_STEPS.map((item, idx) => (
            <li key={item.step} className="group flex flex-col">
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Xem bước ${item.step}: ${item.title}`}
                className="w-full cursor-pointer text-left focus-visible:outline-offset-4"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#f5ece0]/15 bg-[#1b040a]">
                  {!failedImages[item.step] ? (
                    <img
                      src={item.image}
                      alt={`Bước ${item.step}: ${item.title}`}
                      loading="lazy"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [item.step]: true,
                        }))
                      }
                      className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center px-4 text-center text-xs text-[#f5ece0]/60">
                      Bước {String(item.step).padStart(2, '0')}
                    </div>
                  )}
                </div>

                <div className="mt-3.5 border-b border-[#f5ece0]/12 pb-3.5">
                  <p className="font-[family-name:var(--font-mono)] text-[11px] text-[#f5ece0]/55 tabular-nums">
                    Bước {String(item.step).padStart(2, '0')}
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-display)] text-[15px] font-semibold text-[#f5ece0]">
                    {item.title}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#f5ece0]/74">
                    {item.caption}
                  </p>
                </div>
              </button>
            </li>
          ))}
        </ol>
      </div>

      {/* Step lightbox with previous / next controls */}
      {activeStep && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Bước ${activeStep.step}: ${activeStep.title}`}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#140307]/94 p-4 backdrop-blur-md md:p-8"
        >
          <div
            className="relative flex max-h-[94vh] w-full max-w-4xl flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <span className="font-[family-name:var(--font-mono)] text-xs text-[#f5ece0]/75 tabular-nums">
                Bước {activeStep.step} / {LESSON_ONE_STEPS.length}
              </span>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Đóng ảnh"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#f5ece0]/25 text-[#f5ece0] transition-colors hover:border-[#f5ece0]/60"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden border border-[#f5ece0]/15 bg-[#1b040a]">
              <img
                src={activeStep.image}
                alt={`Bước ${activeStep.step}: ${activeStep.title}`}
                className="max-h-[70vh] w-auto object-contain"
              />

              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + LESSON_ONE_STEPS.length) %
                      LESSON_ONE_STEPS.length
                  )
                }
                aria-label="Bước trước"
                className="absolute left-3 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#f5ece0]/25 bg-[#24060d]/85 text-[#f5ece0] transition-colors hover:border-[#f5ece0]/65"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex + 1) % LESSON_ONE_STEPS.length)
                }
                aria-label="Bước tiếp theo"
                className="absolute right-3 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#f5ece0]/25 bg-[#24060d]/85 text-[#f5ece0] transition-colors hover:border-[#f5ece0]/65"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4">
              <p className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#f5ece0]">
                Bước {String(activeStep.step).padStart(2, '0')}:{' '}
                {activeStep.title}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[#f5ece0]/80">
                {activeStep.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}

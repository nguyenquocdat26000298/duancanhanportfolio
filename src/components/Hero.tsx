import { ArrowDownRight } from 'lucide-react';
import { AmbientBackdrop } from './AmbientBackdrop';

interface HeroProps {
  customVideoUrl: string | null;
  isPaused: boolean;
  onExploreWork: () => void;
}

/**
 * Minimalist, modern, vertically centered hero.
 * No decorative blobs, radial gradients, or overlays — the full-bleed motion
 * video/plate supplies all visual depth.
 */
export function Hero({
  customVideoUrl,
  isPaused,
  onExploreWork,
}: HeroProps) {
  return (
    <section
      id="top"
      aria-label="Hero"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-6"
    >
      <AmbientBackdrop customVideoUrl={customVideoUrl} isPaused={isPaused} />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
        <h1 className="animate-fade-rise font-[family-name:var(--font-display)] text-[#f5ece0] [text-wrap:balance]">
          <span className="block text-[clamp(2.4rem,5.4vw,4.5rem)] leading-[1.06] font-semibold tracking-[-0.025em]">
            DIGITAL PORTFOLIO
          </span>
          <span className="mt-4 block text-[clamp(1.2rem,2.1vw,1.65rem)] leading-[1.35] font-medium tracking-[-0.01em] text-[#f5ece0]/92">
            Học phần: Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo
          </span>
        </h1>

        <div className="animate-fade-rise-delay mt-7 flex flex-col items-center gap-1.5 text-[15px] leading-relaxed font-normal text-[#f5ece0]/82 md:text-base">
          <p className="font-[family-name:var(--font-mono)] text-xs tracking-[0.04em] text-[#f5ece0]/78 md:text-sm">
            Lớp: QHT9
          </p>
          <p className="text-base font-medium text-[#f5ece0]/95 md:text-lg">
            Họ tên: Nguyễn Quốc Đạt
          </p>
          <p className="font-[family-name:var(--font-mono)] text-xs tracking-[0.04em] text-[#f5ece0]/78 tabular-nums md:text-sm">
            MSSV: 26000298
          </p>
        </div>

        <button
          type="button"
          onClick={onExploreWork}
          className="liquid-glass animate-fade-rise-delay-2 mt-10 inline-flex h-12 cursor-pointer items-center gap-2.5 rounded-full px-8 text-sm font-medium tracking-[0.01em] text-[#f5ece0] whitespace-nowrap shrink-0 transition-transform duration-200 hover:scale-[1.025] active:scale-[0.98]"
        >
          <span>Explore Projects</span>
          <ArrowDownRight className="h-4 w-4 text-[#f5ece0]/85" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}

import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import { useEffect, useRef } from 'react';
import { LessonOneGallery } from './LessonOneGallery';
import { LessonTwoSection } from './LessonTwoSection';
import { LessonThreeSection } from './LessonThreeSection';
import { LessonFourSection } from './LessonFourSection';
import { LessonFiveSection } from './LessonFiveSection';
import { LessonSixSection } from './LessonSixSection';

interface LessonCardMeta {
  id: string;
  index: string;
  shortLabel: string;
  title: string;
  objective: string;
  meta: string;
  topics: string;
}

const LESSON_CARDS: LessonCardMeta[] = [
  {
    id: 'bai-1',
    index: '01',
    shortLabel: 'Bài 1',
    title: 'Bài 1: Máy tính và thiết bị số',
    objective:
      'Rèn luyện kỹ năng tạo, đổi tên, sao chép, di chuyển, xóa tệp tin và thư mục một cách thành thạo trên hệ điều hành Windows.',
    meta: '17 bước thực hành có ảnh chụp màn hình',
    topics: 'Bắt đầu · Tạo thư mục · Quản lý tệp · Sao chép & Di chuyển · Khôi phục',
  },
  {
    id: 'bai-2',
    index: '02',
    shortLabel: 'Bài 2',
    title: 'Bài 2: Khai thác dữ liệu và thông tin',
    objective:
      'Phát triển kỹ năng tìm kiếm và đánh giá thông tin học thuật từ các nguồn đáng tin cậy (chủ đề Gallium Nitride — GaN).',
    meta: 'Quy trình 5 bước · 12 tài liệu tham khảo',
    topics: 'Xác định phạm vi · Tìm kiếm · Sàng lọc · Đối chiếu · Đánh giá',
  },
  {
    id: 'bai-3',
    index: '03',
    shortLabel: 'Bài 3',
    title: 'Bài 3: Tổng quan về trí tuệ nhân tạo',
    objective:
      'Phát triển kỹ năng viết prompt hiệu quả để tận dụng tối đa khả năng của các mô hình ngôn ngữ lớn trong học tập.',
    meta: '3 nhiệm vụ · 9 prompt · Bảng so sánh & 8 nguyên tắc',
    topics: 'Cơ bản · Cải tiến · Nâng cao · Phân tích · Nguyên tắc',
  },
  {
    id: 'bai-4',
    index: '04',
    shortLabel: 'Bài 4',
    title: 'Bài 4: Giao tiếp và hợp tác số',
    objective:
      'Thành thạo các công cụ hợp tác trực tuyến và thể hiện năng lực quản lý, điều phối cá nhân trong dự án nhóm.',
    meta: 'Trello · Google Drive · Discord · 3 ảnh minh chứng',
    topics: 'Công cụ · Nhật ký 7 ngày · Hiệu quả · Khó khăn · Minh chứng',
  },
  {
    id: 'bai-5',
    index: '05',
    shortLabel: 'Bài 5',
    title: 'Bài 5: Sáng tạo nội dung số',
    objective:
      'Thành thạo việc sử dụng các công cụ AI tạo sinh để hỗ trợ quá trình sáng tạo nội dung số.',
    meta: 'Bài viết · Infographic · Kịch bản video · 3 ảnh minh chứng',
    topics: 'Giới thiệu · Kế hoạch · Sản phẩm · Trello · Đánh giá · Minh chứng',
  },
  {
    id: 'bai-6',
    index: '06',
    shortLabel: 'Bài 6',
    title: 'Bài 6: An toàn và trách nhiệm số',
    objective:
      'Phát triển kỹ năng sử dụng AI có trách nhiệm và đạo đức trong học tập và nghiên cứu.',
    meta: 'Chính sách HSB & VinUni · 3 prompt · 6 nguyên tắc · Infographic',
    topics: 'Chính sách · Thực hành AI · Đạo đức · Nguyên tắc · Infographic',
  },
];

interface DataLabSectionProps {
  activeLessonId: string | null;
  onSelectLesson: (id: string | null) => void;
  onJumpToProducts: () => void;
}

export function DataLabSection({
  activeLessonId,
  onSelectLesson,
  onJumpToProducts,
}: DataLabSectionProps) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const activeIndex = LESSON_CARDS.findIndex((c) => c.id === activeLessonId);
  const activeCard = activeIndex >= 0 ? LESSON_CARDS[activeIndex] : null;

  useEffect(() => {
    if (!activeCard) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      // Avoid closing the lesson reader when a nested image lightbox is open.
      const dialogs = document.querySelectorAll('[role="dialog"]');
      if (dialogs.length > 1) return;
      onSelectLesson(null);
    };

    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeCard, onSelectLesson]);

  // Reset scroll position inside the reader whenever switching lessons.
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [activeLessonId]);

  const handleJumpProductsFromReader = () => {
    onSelectLesson(null);
    window.setTimeout(() => {
      onJumpToProducts();
    }, 60);
  };

  const renderLessonContent = (lessonId: string) => {
    switch (lessonId) {
      case 'bai-1':
        return <LessonOneGallery />;
      case 'bai-2':
        return <LessonTwoSection />;
      case 'bai-3':
        return <LessonThreeSection />;
      case 'bai-4':
        return <LessonFourSection />;
      case 'bai-5':
        return (
          <LessonFiveSection onJumpToProducts={handleJumpProductsFromReader} />
        );
      case 'bai-6':
        return (
          <LessonSixSection onJumpToProducts={handleJumpProductsFromReader} />
        );
      default:
        return null;
    }
  };

  return (
    <section
      id="data-lab"
      aria-labelledby="data-lab-heading"
      className="mx-auto max-w-7xl border-t border-[#f5ece0]/15 px-6 py-24 md:px-10 md:py-32"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-[#f5ece0]/15 pb-8 md:flex-row md:items-end">
        <div>
          <p className="font-[family-name:var(--font-mono)] text-xs tracking-[0.06em] text-[#f5ece0]/60">
            Dự Án Cá Nhân
          </p>
          <h2
            id="data-lab-heading"
            className="mt-3 font-[family-name:var(--font-display)] text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.1] font-semibold tracking-[-0.025em] text-[#f5ece0] [text-wrap:balance]"
          >
            Danh sách Bài 1 – Bài 6
          </h2>
        </div>

        <p className="text-sm text-[#f5ece0]/68">
          Nhấn vào từng bài để mở toàn bộ nội dung chi tiết.
        </p>
      </div>

      {/* Compact preview card grid (click to open full lesson reader) */}
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {LESSON_CARDS.map((card) => (
          <button
            key={card.id}
            id={card.id}
            type="button"
            onClick={() => onSelectLesson(card.id)}
            aria-label={`Mở nội dung ${card.title}`}
            className="group scroll-mt-24 flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#f5ece0]/15 bg-[#1b040a] text-left shadow-lg transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#f5ece0]/40 focus-visible:outline-offset-4"
          >
            {/* Upper dark banner card inspired by reference layout */}
            <div className="border-b-2 border-[#f5ece0]/30 bg-[#140307] px-6 py-6">
              <div className="flex items-center justify-between gap-2">
                <span className="font-[family-name:var(--font-mono)] text-xs text-[#f5ece0]/58 tabular-nums">
                  {card.index}.
                </span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#f5ece0]/18 text-[#f5ece0]/70 transition-colors group-hover:border-[#f5ece0]/55 group-hover:bg-[#f5ece0] group-hover:text-[#24060d]">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>

              <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl font-semibold leading-snug tracking-[-0.015em] text-[#f5ece0]">
                {card.title}
              </h3>

              <p className="mt-2 font-[family-name:var(--font-mono)] text-[11px] text-[#f5ece0]/58">
                {card.meta}
              </p>
            </div>

            {/* Lower summary panel mirroring "Mục tiêu học tập" preview */}
            <div className="flex flex-1 flex-col justify-between bg-[#f5ece0]/[0.05] px-6 py-5 transition-colors group-hover:bg-[#f5ece0]/[0.08]">
              <div>
                <p className="text-xs font-semibold tracking-[0.02em] text-[#f5ece0]/90">
                  Mục tiêu học tập
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#f5ece0]/76 line-clamp-3">
                  {card.objective}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#f5ece0]/12 pt-4 text-xs">
                <span className="font-medium text-[#f5ece0]/88 group-hover:text-[#f5ece0]">
                  Xem nội dung đầy đủ
                </span>
                <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#f5ece0]/50">
                  {card.shortLabel}
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Bottom breadcrumb selector inspired by reference layout */}
      <nav
        aria-label="Chọn nhanh bài học"
        className="mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 rounded-xl border border-[#f5ece0]/12 bg-[#f5ece0]/[0.04] px-5 py-3.5 text-xs font-medium tracking-[0.06em] text-[#f5ece0]/72 uppercase"
      >
        {LESSON_CARDS.map((card, idx) => (
          <div key={card.id} className="inline-flex items-center gap-3">
            <button
              type="button"
              onClick={() => onSelectLesson(card.id)}
              className="cursor-pointer transition-colors hover:text-[#f5ece0]"
            >
              {card.shortLabel}
            </button>
            {idx < LESSON_CARDS.length - 1 && (
              <span className="text-[#f5ece0]/30" aria-hidden="true">
                ›
              </span>
            )}
          </div>
        ))}
      </nav>

      {/* Expandable Full-Content Lesson Reader Modal */}
      {activeCard && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeCard.title}
          onClick={() => onSelectLesson(null)}
          className="fixed inset-0 z-[45] flex items-center justify-center bg-[#120206]/90 p-3 backdrop-blur-md sm:p-6 md:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-[#f5ece0]/18 bg-[#24060d] shadow-2xl"
          >
            {/* Sticky reader toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f5ece0]/14 bg-[#1b040a] px-5 py-3.5 md:px-8">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-[family-name:var(--font-mono)] text-[#f5ece0]/60 tabular-nums">
                  {activeCard.index} / 0{LESSON_CARDS.length}
                </span>
                <span className="text-[#f5ece0]/25" aria-hidden="true">
                  |
                </span>
                <div className="hidden flex-wrap items-center gap-1.5 sm:flex">
                  {LESSON_CARDS.map((card, idx) => {
                    const isCurrent = card.id === activeCard.id;
                    return (
                      <div
                        key={card.id}
                        className="inline-flex items-center gap-1.5"
                      >
                        <button
                          type="button"
                          onClick={() => onSelectLesson(card.id)}
                          className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
                            isCurrent
                              ? 'bg-[#f5ece0] text-[#24060d]'
                              : 'text-[#f5ece0]/65 hover:text-[#f5ece0]'
                          }`}
                        >
                          {card.shortLabel}
                        </button>
                        {idx < LESSON_CARDS.length - 1 && (
                          <span
                            className="text-[#f5ece0]/20"
                            aria-hidden="true"
                          >
                            ›
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectLesson(null)}
                aria-label="Đóng nội dung bài học"
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-[#f5ece0]/25 px-3.5 text-xs font-medium text-[#f5ece0] transition-colors hover:border-[#f5ece0]/60 hover:bg-[#f5ece0]/[0.06]"
              >
                <span>Đóng</span>
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable full lesson body */}
            <div
              ref={scrollContainerRef}
              className="flex-1 overflow-y-auto px-5 py-2 md:px-10"
            >
              {renderLessonContent(activeCard.id)}
            </div>

            {/* Reader footer: previous / next lesson */}
            <div className="flex items-center justify-between gap-4 border-t border-[#f5ece0]/14 bg-[#1b040a] px-5 py-3 md:px-8">
              <button
                type="button"
                onClick={() => {
                  const prevIdx =
                    (activeIndex - 1 + LESSON_CARDS.length) %
                    LESSON_CARDS.length;
                  onSelectLesson(LESSON_CARDS[prevIdx].id);
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#f5ece0]/80 transition-colors hover:text-[#f5ece0]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>
                  {
                    LESSON_CARDS[
                      (activeIndex - 1 + LESSON_CARDS.length) %
                        LESSON_CARDS.length
                    ].shortLabel
                  }
                </span>
              </button>

              <p className="hidden truncate text-[11px] text-[#f5ece0]/50 md:block">
                {activeCard.topics}
              </p>

              <button
                type="button"
                onClick={() => {
                  const nextIdx = (activeIndex + 1) % LESSON_CARDS.length;
                  onSelectLesson(LESSON_CARDS[nextIdx].id);
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#f5ece0]/80 transition-colors hover:text-[#f5ece0]"
              >
                <span>
                  {LESSON_CARDS[(activeIndex + 1) % LESSON_CARDS.length].shortLabel}
                </span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

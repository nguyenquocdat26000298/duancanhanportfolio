/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BackdropStudio } from './components/BackdropStudio';
import { DataLabSection } from './components/DataLabSection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InquireSection } from './components/InquireSection';
import { MethodSection } from './components/MethodSection';
import { WorkSection } from './components/WorkSection';

const LESSON_IDS = new Set([
  'bai-1',
  'bai-2',
  'bai-3',
  'bai-4',
  'bai-5',
  'bai-6',
]);

export default function App() {
  const [customVideoUrl, setCustomVideoUrl] = useState<string | null>(null);
  const [customVideoName, setCustomVideoName] = useState<string | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);

  // Release blob object URLs whenever replaced or unmounted.
  useEffect(() => {
    return () => {
      if (customVideoUrl) {
        URL.revokeObjectURL(customVideoUrl);
      }
    };
  }, [customVideoUrl]);

  const handleNavigate = (sectionId: string) => {
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (LESSON_IDS.has(sectionId)) {
      const section = document.getElementById('data-lab');
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setActiveLessonId(sectionId);
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectVideoFile = (file: File) => {
    const nextUrl = URL.createObjectURL(file);
    setCustomVideoUrl(nextUrl);
    setCustomVideoName(file.name);
    setIsPaused(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetBackdrop = () => {
    setCustomVideoUrl(null);
    setCustomVideoName(null);
    setIsPaused(false);
  };

  return (
    <div className="min-h-screen bg-[#24060d] text-[#f5ece0]">
      <Header onNavigate={handleNavigate} />

      <main>
        <Hero
          customVideoUrl={customVideoUrl}
          isPaused={isPaused}
          onExploreWork={() => handleNavigate('work')}
        />
        <WorkSection />
        <DataLabSection
          activeLessonId={activeLessonId}
          onSelectLesson={setActiveLessonId}
          onJumpToProducts={() => handleNavigate('method')}
        />
        <MethodSection />
        <BackdropStudio
          customVideoName={customVideoName}
          isPaused={isPaused}
          onTogglePause={() => setIsPaused((prev) => !prev)}
          onSelectVideoFile={handleSelectVideoFile}
          onResetBackdrop={handleResetBackdrop}
          onJumpToHero={() => handleNavigate('top')}
        />
        <InquireSection />
      </main>

      <footer className="border-t border-[#f5ece0]/15 bg-[#1b040a]">
        <div className="mx-auto max-w-7xl px-6 pt-8 pb-4 md:px-10">
          <p className="border-b border-[#f5ece0]/10 pb-6 text-sm text-[#f5ece0]/75">
            Digital Portfolio — Học phần Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo
          </p>
        </div>
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 py-8 md:flex-row md:items-center md:px-10">
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#f5ece0]/70">
            <span className="font-[family-name:var(--font-display)] text-base font-semibold tracking-[0.06em] text-[#f5ece0]">
              NQD
            </span>
            <span aria-hidden="true">·</span>
            <span>Nguyễn Quốc Đạt</span>
            <span aria-hidden="true">·</span>
            <span className="font-[family-name:var(--font-mono)] tabular-nums">
              26000298
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#f5ece0]/70">
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('work');
              }}
              className="transition-colors hover:text-[#f5ece0]"
            >
              Giới Thiệu Bản Thân
            </a>
            <a
              href="#data-lab"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('data-lab');
              }}
              className="transition-colors hover:text-[#f5ece0]"
            >
              Dự Án Cá Nhân
            </a>
            <a
              href="#method"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('method');
              }}
              className="transition-colors hover:text-[#f5ece0]"
            >
              Sản Phẩm
            </a>
            <a
              href="#inquire"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('inquire');
              }}
              className="transition-colors hover:text-[#f5ece0]"
            >
              Tổng Kết
            </a>
            <button
              type="button"
              onClick={() => handleNavigate('top')}
              aria-label="Back to top"
              className="inline-flex cursor-pointer items-center gap-1.5 text-[#f5ece0]/85 transition-colors hover:text-[#f5ece0]"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

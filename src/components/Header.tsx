import { ChevronDown, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { COURSE_LESSONS } from '../data/lessons';

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
}

export function Header({ onNavigate }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);
  const [mobileProjectsOpen, setMobileProjectsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!projectsOpen) return;
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setProjectsOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setProjectsOpen(false);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('keydown', handleKey);
    };
  }, [projectsOpen]);

  const handleLinkClick = (sectionId: string) => {
    setMenuOpen(false);
    setProjectsOpen(false);
    setMobileProjectsOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-colors duration-300 ${
        scrolled || menuOpen
          ? 'bg-[#24060d]/90 backdrop-blur-md border-b border-[#f5ece0]/14'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 md:h-20 md:px-10">
        {/* Zone 1: Single-line brand monogram */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('top');
          }}
          className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-[0.06em] text-[#f5ece0] whitespace-nowrap shrink-0 transition-opacity hover:opacity-80"
        >
          NQD
        </a>

        {/* Zone 2: Primary navigation with Dự Án Cá Nhân dropdown */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          <a
            href="#work"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('work');
            }}
            className="text-sm font-normal text-[#f5ece0]/82 whitespace-nowrap shrink-0 underline-offset-8 decoration-[#f5ece0]/45 transition-colors duration-200 hover:text-[#f5ece0] hover:underline"
          >
            Giới Thiệu Bản Thân
          </a>

          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setProjectsOpen(true)}
            onMouseLeave={() => setProjectsOpen(false)}
          >
            <button
              type="button"
              aria-expanded={projectsOpen}
              aria-haspopup="menu"
              onClick={() => setProjectsOpen((prev) => !prev)}
              className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-normal text-[#f5ece0]/82 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#f5ece0]"
            >
              <span>Dự Án Cá Nhân</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  projectsOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {projectsOpen && (
              <div className="absolute left-0 top-full pt-3">
                <div
                  role="menu"
                  aria-label="Danh sách bài học Dự Án Cá Nhân"
                  className="w-80 border border-[#f5ece0]/15 bg-[#24060d]/96 py-2 shadow-2xl backdrop-blur-md"
                >
                  <button
                    role="menuitem"
                    type="button"
                    onClick={() => handleLinkClick('data-lab')}
                    className="flex w-full cursor-pointer items-center justify-between border-b border-[#f5ece0]/10 px-5 py-2.5 text-left text-xs font-medium tracking-[0.04em] text-[#f5ece0]/62 transition-colors hover:bg-[#f5ece0]/[0.06] hover:text-[#f5ece0]"
                  >
                    <span>Tất cả bài học</span>
                  </button>
                  {COURSE_LESSONS.map((lesson) => (
                    <a
                      key={lesson.id}
                      role="menuitem"
                      href={`#${lesson.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(lesson.id);
                      }}
                      className="flex items-center px-5 py-2.5 text-sm text-[#f5ece0]/85 transition-colors hover:bg-[#f5ece0]/[0.08] hover:text-[#f5ece0]"
                    >
                      <span className="truncate">{lesson.dropdownLabel}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <a
            href="#method"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('method');
            }}
            className="text-sm font-normal text-[#f5ece0]/82 whitespace-nowrap shrink-0 underline-offset-8 decoration-[#f5ece0]/45 transition-colors duration-200 hover:text-[#f5ece0] hover:underline"
          >
            Sản Phẩm
          </a>

          <a
            href="#inquire"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('inquire');
            }}
            className="text-sm font-normal text-[#f5ece0]/82 whitespace-nowrap shrink-0 underline-offset-8 decoration-[#f5ece0]/45 transition-colors duration-200 hover:text-[#f5ece0] hover:underline"
          >
            Tổng Kết
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('inquire')}
            className="liquid-glass hidden cursor-pointer rounded-full px-5 py-2 text-xs font-medium tracking-wide text-[#f5ece0] whitespace-nowrap shrink-0 transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] md:inline-flex md:items-center"
          >
            Get in Touch
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-[#f5ece0] transition-opacity hover:opacity-80 md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="max-h-[80vh] overflow-y-auto border-t border-[#f5ece0]/14 bg-[#24060d]/96 px-6 py-5 md:hidden"
        >
          <div className="flex flex-col gap-1">
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('work');
              }}
              className="flex h-11 items-center text-base text-[#f5ece0]/90 transition-colors hover:text-[#f5ece0]"
            >
              Giới Thiệu Bản Thân
            </a>

            <button
              type="button"
              aria-expanded={mobileProjectsOpen}
              onClick={() => setMobileProjectsOpen((prev) => !prev)}
              className="flex h-11 w-full cursor-pointer items-center justify-between text-base text-[#f5ece0]/90 transition-colors hover:text-[#f5ece0]"
            >
              <span>Dự Án Cá Nhân</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  mobileProjectsOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {mobileProjectsOpen && (
              <div className="mb-2 flex flex-col border-b border-[#f5ece0]/12 pb-2 pl-4">
                {COURSE_LESSONS.map((lesson) => (
                  <a
                    key={lesson.id}
                    href={`#${lesson.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(lesson.id);
                    }}
                    className="flex h-10 items-center text-sm text-[#f5ece0]/78 transition-colors hover:text-[#f5ece0]"
                  >
                    {lesson.dropdownLabel}
                  </a>
                ))}
              </div>
            )}

            <a
              href="#method"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('method');
              }}
              className="flex h-11 items-center text-base text-[#f5ece0]/90 transition-colors hover:text-[#f5ece0]"
            >
              Sản Phẩm
            </a>

            <a
              href="#inquire"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('inquire');
              }}
              className="flex h-11 items-center text-base text-[#f5ece0]/90 transition-colors hover:text-[#f5ece0]"
            >
              Tổng Kết
            </a>

            <button
              type="button"
              onClick={() => handleLinkClick('inquire')}
              className="liquid-glass mt-3 inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-full px-6 text-sm font-medium text-[#f5ece0]"
            >
              Get in Touch
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}

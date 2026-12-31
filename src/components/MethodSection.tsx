import { ExternalLink, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const BASE_URL = import.meta.env.BASE_URL;

const INFOGRAPHICS: InfographicItem[] = [
  {
    id: 'infographic-bai-5',
    index: '01',
    title: 'Infographic Bài 5',
    image: `${BASE_URL}assets/aistudio/image_64ae60e7.png`,
  },
  {
    id: 'infographic-bai-6',
    index: '02',
    title: 'Infographic Bài 6',
    image: `${BASE_URL}assets/aistudio/image_3a82545e.png`,
  },
];
  id: string;
  index: string;
  title: string;
  image: string;
}

const INFOGRAPHICS: InfographicItem[] = [
  {
    id: 'infographic-bai-5',
    index: '01',
    title: 'Infographic Bài 5',
    image: '/assets/aistudio/image_64ae60e7.png',
  },
  {
    id: 'infographic-bai-6',
    index: '02',
    title: 'Infographic Bài 6',
    image: '/assets/aistudio/image_3a82545e.png',
  },
];

const YOUTUBE_VIDEO_ID = 'x8b5ZPdh81E';
const YOUTUBE_WATCH_URL = `https://www.youtube.com/watch?v=${YOUTUBE_VIDEO_ID}`;
const YOUTUBE_EMBED_URL = `https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}`;

export function MethodSection() {
  const [activeInfographic, setActiveInfographic] =
    useState<InfographicItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!activeInfographic) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveInfographic(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeInfographic]);

  return (
    <section
      id="method"
      aria-labelledby="method-heading"
      className="mx-auto max-w-7xl border-t border-[#f5ece0]/15 px-6 py-24 md:px-10 md:py-32"
    >
      <div className="border-b border-[#f5ece0]/15 pb-8">
        <h2
          id="method-heading"
          className="font-[family-name:var(--font-display)] text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.1] font-semibold tracking-[-0.025em] text-[#f5ece0]"
        >
          Sản Phẩm
        </h2>
      </div>

      {/* Infographics row */}
      <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
        {INFOGRAPHICS.map((item) => (
          <figure key={item.id} className="group flex flex-col">
            <div className="mb-4 flex items-baseline gap-3">
              <span className="font-[family-name:var(--font-mono)] text-xs text-[#f5ece0]/55 tabular-nums">
                {item.index}.
              </span>
              <figcaption className="font-[family-name:var(--font-display)] text-xl font-semibold tracking-[-0.015em] text-[#f5ece0] md:text-2xl">
                {item.title}
              </figcaption>
            </div>

            <button
              type="button"
              onClick={() => setActiveInfographic(item)}
              aria-label={`Phóng to ${item.title}`}
              className="flex aspect-[4/5] w-full cursor-pointer items-center justify-center overflow-hidden border border-[#f5ece0]/15 bg-[#1b040a] p-3 transition-colors duration-200 hover:border-[#f5ece0]/40 focus-visible:outline-offset-4"
            >
              {!failedImages[item.id] ? (
                <img
                  src={item.image}
                  alt={item.title}
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                  }
                  className="h-full w-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.015]"
                />
              ) : (
                <span className="text-sm text-[#f5ece0]/65">{item.title}</span>
              )}
            </button>
          </figure>
        ))}
      </div>

      {/* Video Bài Tập Nhóm */}
      <div className="mt-20 border-t border-[#f5ece0]/15 pt-14">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
          <div className="flex items-baseline gap-3">
            <span className="font-[family-name:var(--font-mono)] text-xs text-[#f5ece0]/55 tabular-nums">
              03.
            </span>
            <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold tracking-[-0.015em] text-[#f5ece0] md:text-2xl">
              Video Bài Tập Nhóm
            </h3>
          </div>

          <a
            href={YOUTUBE_WATCH_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-[#f5ece0]/75 underline underline-offset-4 decoration-[#f5ece0]/30 transition-colors hover:text-[#f5ece0] hover:decoration-[#f5ece0]"
          >
            <span>Mở trên YouTube</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="relative aspect-video w-full overflow-hidden border border-[#f5ece0]/15 bg-[#1b040a]">
          <iframe
            src={YOUTUBE_EMBED_URL}
            title="Video Bài Tập Nhóm"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="h-full w-full border-0"
          />
        </div>
      </div>

      {/* Enlarged infographic lightbox */}
      {activeInfographic && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeInfographic.title}
          onClick={() => setActiveInfographic(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#140307]/92 p-6 backdrop-blur-md"
        >
          <div
            className="relative flex max-h-[92vh] max-w-4xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveInfographic(null)}
              aria-label="Đóng ảnh"
              className="absolute -top-11 right-0 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#f5ece0]/25 text-[#f5ece0] transition-colors hover:border-[#f5ece0]/60"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={activeInfographic.image}
              alt={activeInfographic.title}
              className="max-h-[84vh] w-auto border border-[#f5ece0]/15 object-contain"
            />
            <p className="mt-3 font-[family-name:var(--font-display)] text-base font-medium text-[#f5ece0]">
              {activeInfographic.title}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

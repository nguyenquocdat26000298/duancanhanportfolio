import { X } from 'lucide-react';
import { useEffect, useState } from 'react';

const BASE_URL = import.meta.env.BASE_URL;

const PROFILE_IMAGE = `${BASE_URL}assets/aistudio/image_f2626944.png`;

const PROFILE_DETAILS = [
  { label: 'Họ và tên', value: 'Nguyễn Quốc Đạt' },
  { label: 'Lớp', value: 'QHT9' },
  { label: 'MSSV', value: '26000298' },
  {
    label: 'Học phần',
    value: 'Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo',
  },
  { label: 'Định hướng', value: 'Phân tích dữ liệu & Công nghệ số' },
  { label: 'Sở thích', value: 'Chơi bóng chuyền, ca hát' },
];

const LEARNING_GOALS = [
  { index: '01', text: 'Hiểu bản thân thích gì' },
  { index: '02', text: 'Làm công việc mình yêu thích' },
  { index: '03', text: 'Kiếm nhiều tiền' },
];

interface GalleryPhoto {
  id: string;
  title: string;
  image: string;
}

const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'bong-chuyen',
    title: 'Bóng Chuyền',
    image: `${BASE_URL}assets/aistudio/image_83c77467.png`,
  },
  {
    id: 'ca-hat',
    title: 'Ca Hát',
    image: `${BASE_URL}assets/aistudio/image_df60e8a9.png`,
  },
];

function GalleryCard({
  photo,
  onOpen,
}: {
  photo: GalleryPhoto;
  onOpen: () => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <figure className="group flex flex-col">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Xem ảnh ${photo.title}`}
        className="w-full cursor-pointer text-left focus-visible:outline-offset-4"
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#f5ece0]/15 bg-[#330b15]">
          {!imgFailed ? (
            <img
              src={photo.image}
              alt={photo.title}
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center px-6 text-center text-sm text-[#f5ece0]/65">
              {photo.title}
            </div>
          )}
        </div>
        <figcaption className="mt-4 font-[family-name:var(--font-display)] text-lg font-semibold tracking-[-0.015em] text-[#f5ece0]">
          {photo.title}
        </figcaption>
      </button>
    </figure>
  );
}

export function WorkSection() {
  const [profileImgFailed, setProfileImgFailed] = useState(false);
  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);

  useEffect(() => {
    if (!activePhoto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePhoto(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [activePhoto]);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32"
    >
      <div className="flex flex-col justify-between gap-6 border-b border-[#f5ece0]/15 pb-8 md:flex-row md:items-end">
        <div>
          <p className="font-[family-name:var(--font-mono)] text-xs tracking-[0.06em] text-[#f5ece0]/60">
            Giới Thiệu Bản Thân
          </p>
          <h2
            id="work-heading"
            className="mt-3 font-[family-name:var(--font-display)] text-[clamp(2rem,3.6vw,3rem)] leading-[1.08] font-semibold tracking-[-0.025em] text-[#f5ece0] [text-wrap:balance]"
          >
            Giới thiệu bản thân & định hướng học tập
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-[#f5ece0]/70">
          Hồ sơ học tập môn Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo.
        </p>
      </div>

      {/* Scaled-down portrait aligned left with generous room for details */}
      <div className="mt-12 grid grid-cols-1 items-start gap-10 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-4 lg:col-span-3">
          <div className="aspect-[4/5] w-full max-w-[260px] overflow-hidden border border-[#f5ece0]/15 bg-[#330b15]">
            {!profileImgFailed ? (
              <img
                src={PROFILE_IMAGE}
                alt="Nguyễn Quốc Đạt — Lớp QHT9"
                onError={() => setProfileImgFailed(true)}
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center px-4 text-center text-sm text-[#f5ece0]/65">
                Nguyễn Quốc Đạt
              </div>
            )}
          </div>
        </div>

        <div className="md:col-span-8 lg:col-span-9">
          <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-[-0.02em] text-[#f5ece0] md:text-3xl">
            Nguyễn Quốc Đạt
          </h3>
          <p className="mt-2 font-[family-name:var(--font-mono)] text-xs text-[#f5ece0]/65 tabular-nums">
            Lớp QHT9 · MSSV 26000298 · Data Analysis & Digital Technology
          </p>

          <dl className="mt-6 max-w-2xl divide-y divide-[#f5ece0]/14 border-y border-[#f5ece0]/14">
            {PROFILE_DETAILS.map((item) => (
              <div
                key={item.label}
                className="grid grid-cols-1 gap-1 py-3.5 text-sm sm:grid-cols-12 sm:gap-4"
              >
                <dt className="text-[#f5ece0]/58 sm:col-span-4">{item.label}</dt>
                <dd className="font-medium text-[#f5ece0]/92 tabular-nums sm:col-span-8">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Separated personal goals and portfolio purpose sections */}
      <div className="mt-16 grid grid-cols-1 gap-12 border-t border-[#f5ece0]/15 pt-14 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-7">
          <p className="font-[family-name:var(--font-mono)] text-xs tracking-[0.06em] text-[#f5ece0]/60">
            01. Định hướng
          </p>
          <h3 className="mt-2.5 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-[-0.02em] text-[#f5ece0]">
            Mục tiêu học tập và định hướng cá nhân
          </h3>
          <ol className="mt-6 divide-y divide-[#f5ece0]/14 border-y border-[#f5ece0]/14">
            {LEARNING_GOALS.map((goal) => (
              <li
                key={goal.index}
                className="flex items-baseline gap-5 py-4 text-[15px] text-[#f5ece0]/90"
              >
                <span className="font-[family-name:var(--font-mono)] text-xs text-[#f5ece0]/52 tabular-nums">
                  {goal.index}.
                </span>
                <span>{goal.text}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="md:col-span-5">
          <p className="font-[family-name:var(--font-mono)] text-xs tracking-[0.06em] text-[#f5ece0]/60">
            02. Dự án
          </p>
          <h3 className="mt-2.5 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-[-0.02em] text-[#f5ece0]">
            Mục tiêu của Portfolio
          </h3>
          <div className="mt-6 border-y border-[#f5ece0]/14 py-6">
            <p className="text-[15px] leading-relaxed text-[#f5ece0]/90">
              Em dùng Portfolio làm dự án cuối kì.
            </p>
          </div>
        </div>
      </div>

      {/* Minimal 2-photo gallery */}
      <div className="mt-20 border-t border-[#f5ece0]/15 pt-14">
        <p className="font-[family-name:var(--font-mono)] text-xs tracking-[0.06em] text-[#f5ece0]/60">
          Một số hình ảnh
        </p>
        <div className="mt-8 grid max-w-4xl grid-cols-1 gap-10 sm:grid-cols-2 md:gap-10">
          {GALLERY_PHOTOS.map((photo) => (
            <GalleryCard
              key={photo.id}
              photo={photo}
              onOpen={() => setActivePhoto(photo)}
            />
          ))}
        </div>
      </div>

      <div className="mt-14 pt-6 border-t border-[#f5ece0]/10">
        <p className="text-left text-xs text-[#f5ece0]/55">
          Website được xây dựng với sự hỗ trợ của AI (Google AI Studio)
        </p>
      </div>

      {/* Full-size photo lightbox */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setActivePhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#140307]/92 p-6 backdrop-blur-md"
        >
          <div
            className="relative max-h-[90vh] max-w-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePhoto(null)}
              aria-label="Đóng ảnh"
              className="absolute -top-12 right-0 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#f5ece0]/25 text-[#f5ece0] transition-colors hover:border-[#f5ece0]/60"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={activePhoto.image}
              alt={activePhoto.title}
              className="max-h-[82vh] w-auto border border-[#f5ece0]/15 object-contain"
            />
            <p className="mt-3 text-center font-[family-name:var(--font-display)] text-base font-medium text-[#f5ece0]">
              {activePhoto.title}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

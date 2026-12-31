```tsx
import {
  ArrowDownRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';

const BASE_URL = import.meta.env.BASE_URL;

const INFOGRAPHIC_IMAGE = `${BASE_URL}assets/aistudio/image_64ae60e7.png`;

const PROJECT_GOALS = [
  'Giới thiệu những ứng dụng phổ biến của AI trong học tập đại học.',
  'Giúp sinh viên biết cách sử dụng AI để tiết kiệm thời gian và nâng cao hiệu quả học tập.',
  'Nâng cao nhận thức về việc kiểm chứng thông tin và sử dụng AI có trách nhiệm.',
  'Rèn luyện kỹ năng sáng tạo nội dung số thông qua nhiều hình thức truyền thông khác nhau.',
];

const RESEARCH_TOPICS = [
  'Khái niệm và vai trò của trí tuệ nhân tạo trong giáo dục.',
  'Các công cụ AI phổ biến như ChatGPT, Gemini và Microsoft Copilot.',
  'Khả năng hỗ trợ tóm tắt tài liệu, giải thích kiến thức và luyện tập.',
  'Những rủi ro khi sử dụng AI như thông tin sai lệch, phụ thuộc công nghệ và vấn đề bảo mật dữ liệu.',
];

const CONTENT_IDEAS = [
  {
    type: 'Bài viết',
    idea: 'Bài blog giới thiệu ứng dụng AI trong học tập',
    purpose: 'Cung cấp kiến thức chi tiết',
  },
  {
    type: 'Hình ảnh',
    idea: 'Infographic về lợi ích và lưu ý khi sử dụng AI',
    purpose: 'Truyền tải thông tin trực quan',
  },
  {
    type: 'Video',
    idea: 'Video ngắn giới thiệu 4 cách ứng dụng AI',
    purpose: 'Thu hút sự chú ý và tăng khả năng tiếp cận',
  },
];

const TOOLS_USED = [
  {
    name: 'Canva',
    description:
      'Thiết kế infographic, bố cục hình ảnh và trình bày thông tin trực quan.',
  },
  {
    name: 'CapCut',
    description:
      'Biên tập video, thêm chữ, hình ảnh minh họa, âm thanh và hiệu ứng chuyển cảnh.',
  },
  {
    name: 'Trello',
    description:
      'Quản lý công việc, phân chia nhiệm vụ và theo dõi tiến độ thực hiện dự án.',
  },
];

const SCHEDULE = [
  {
    day: 'Ngày 1',
    task: 'Chọn chủ đề, xác định mục tiêu và đối tượng',
    output: 'Hoàn thành kế hoạch',
  },
  {
    day: 'Ngày 2',
    task: 'Nghiên cứu, thu thập thông tin và viết bài',
    output: 'Hoàn thành bài blog',
  },
  {
    day: 'Ngày 3',
    task: 'Thiết kế infographic bằng Canva',
    output: 'Hoàn thành sản phẩm hình ảnh',
  },
  {
    day: 'Ngày 4',
    task: 'Dựng video bằng CapCut',
    output: 'Hoàn thành video ngắn',
  },
  {
    day: 'Ngày 5',
    task: 'Kiểm tra, chỉnh sửa và tổng hợp sản phẩm',
    output: 'Hoàn thiện dự án và báo cáo',
  },
];

const INFOGRAPHIC_POINTS = [
  {
    index: '01',
    title: 'Tóm tắt tài liệu',
    detail: 'Nhanh chóng nắm bắt nội dung từ sách, bài báo và tài liệu dài.',
  },
  {
    index: '02',
    title: 'Giải thích kiến thức khó',
    detail: 'Hiểu sâu hơn các khái niệm phức tạp thông qua ví dụ.',
  },
  {
    index: '03',
    title: 'Luyện tập và ôn thi',
    detail: 'Tạo bài tập, câu hỏi và nhận phản hồi.',
  },
  {
    index: '04',
    title: 'Gợi ý ý tưởng nghiên cứu',
    detail: 'Khám phá ý tưởng và định hướng đề tài mới.',
  },
];

const VIDEO_SCENES = [
  {
    scene: 'Cảnh 1 – Giới thiệu',
    duration: '0–10 giây',
    visual: 'Hình ảnh sinh viên đang học tập trước máy tính.',
    voiceover:
      '“Bạn đang gặp khó khăn trong việc học tập? AI có thể trở thành một trợ lý hữu ích giúp bạn học tập hiệu quả hơn!”',
  },
  {
    scene: 'Cảnh 2 – Tóm tắt tài liệu',
    duration: '10–25 giây',
    visual: 'Minh họa tài liệu dài được AI tổng hợp thành các ý chính.',
    voiceover:
      '“Thứ nhất, sử dụng AI để tóm tắt tài liệu, giúp bạn nhanh chóng nắm bắt những kiến thức quan trọng.”',
  },
  {
    scene: 'Cảnh 3 – Giải thích kiến thức',
    duration: '25–40 giây',
    visual: 'Minh họa một câu hỏi được AI giải thích từng bước.',
    voiceover:
      '“Thứ hai, AI có thể giải thích những kiến thức phức tạp bằng ví dụ đơn giản và dễ hiểu.”',
  },
  {
    scene: 'Cảnh 4 – Luyện tập',
    duration: '40–55 giây',
    visual: 'Minh họa các câu hỏi trắc nghiệm và bài tập.',
    voiceover:
      '“Thứ ba, hãy nhờ AI tạo câu hỏi và bài tập để kiểm tra kiến thức của bạn.”',
  },
  {
    scene: 'Cảnh 5 – Tổng kết',
    duration: '55–75 giây',
    visual: 'Hình ảnh sinh viên học tập và sử dụng máy tính.',
    voiceover:
      '“Cuối cùng, hãy nhớ kiểm chứng thông tin và không phụ thuộc hoàn toàn vào AI. Hãy sử dụng công nghệ một cách thông minh để phát triển bản thân!”',
  },
];

const TRELLO_COLUMNS = [
  {
    name: 'To do',
    detail:
      'Các công việc chưa thực hiện như nghiên cứu tài liệu, lên ý tưởng và viết nội dung.',
  },
  {
    name: 'Doing',
    detail:
      'Các công việc đang triển khai như thiết kế infographic và dựng video.',
  },
  {
    name: 'Done',
    detail: 'Các công việc đã hoàn thành và được kiểm tra.',
  },
];

const CHALLENGES = [
  {
    title: 'Khó khăn trong chọn lọc thông tin',
    detail:
      'Có nhiều tài liệu về AI nhưng không phải thông tin nào cũng chính xác hoặc phù hợp với mục tiêu dự án.',
  },
  {
    title: 'Khó khăn trong thiết kế',
    detail:
      'Việc sắp xếp hình ảnh, màu sắc và chữ viết cần được cân nhắc để sản phẩm vừa đẹp mắt vừa dễ đọc.',
  },
  {
    title: 'Khó khăn trong dựng video',
    detail:
      'Việc lựa chọn hình ảnh, âm thanh và thời lượng cho từng cảnh cần sự phối hợp hợp lý để video không quá dài hoặc nhàm chán.',
  },
  {
    title: 'Khó khăn trong quản lý thời gian',
    detail:
      'Các sản phẩm có định dạng khác nhau nên cần được phân chia thời gian hợp lý để đảm bảo tính thống nhất.',
  },
];

const LESSONS_LEARNED = [
  'Thứ nhất, cần xây dựng kế hoạch cụ thể trước khi bắt đầu sáng tạo nội dung. Việc xác định mục tiêu và đối tượng giúp định hướng rõ ràng cho toàn bộ dự án.',
  'Thứ hai, cần lựa chọn công cụ phù hợp với từng loại sản phẩm. Không nên sử dụng một công cụ cho tất cả công việc nếu có những công cụ chuyên biệt hiệu quả hơn.',
  'Thứ ba, cần chú trọng sự liên kết giữa các sản phẩm. Bài viết, infographic và video tuy có hình thức khác nhau nhưng phải truyền tải cùng một thông điệp.',
  'Thứ tư, cần kiểm tra độ chính xác của thông tin trước khi xuất bản và tôn trọng bản quyền đối với hình ảnh, âm thanh và tài liệu tham khảo.',
  'Cuối cùng, kỹ năng quản lý thời gian và phối hợp công việc đóng vai trò quan trọng trong việc hoàn thành dự án đúng tiến độ.',
];

const EVIDENCE_ITEMS = [
  '1. Bài viết: Nội dung bài viết được trình bày tại mục IV.1.',
  '2. Infographic: Đính kèm hình ảnh sản phẩm thiết kế tại mục IV.2.',
  '3. Video: Đính kèm video hoàn chỉnh sau khi biên tập bằng CapCut.',
  '4. Minh chứng Canva: Ảnh chụp màn hình quá trình thiết kế infographic.',
  '5. Minh chứng CapCut: Ảnh chụp màn hình giao diện chỉnh sửa video.',
  '6. Minh chứng Trello: Ảnh chụp màn hình bảng quản lý công việc và tiến độ dự án.',
];

const REFERENCES = [
  { label: 'OpenAI', url: 'https://openai.com/' },
  { label: 'Google AI', url: 'https://ai.google/' },
  { label: 'Microsoft AI', url: 'https://www.microsoft.com/ai' },
  { label: 'Canva', url: 'https://www.canva.com/' },
];

interface LightboxItem {
  label: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
}

const EVIDENCE_SCREENSHOTS: LightboxItem[] = [
  {
    label: 'Minh chứng 01',
    title: 'Canva – Tham khảo mẫu thiết kế',
    caption:
      'Tìm kiếm mẫu thiết kế và ý tưởng bố cục cho chủ đề ứng dụng AI trong sáng tạo nội dung số trên Canva.',
    image: `${BASE_URL}assets/aistudio/image_c9a99d64.png`,
    alt: 'Ảnh chụp giao diện tìm kiếm mẫu thiết kế Canva về ứng dụng AI trong giáo dục',
  },
  {
    label: 'Minh chứng 02',
    title: 'Dreamina AI (CapCut) – Hỗ trợ nội dung sáng tạo',
    caption:
      'Sử dụng Dreamina AI trên nền tảng CapCut để đặt câu hỏi phân tích vai trò và giới hạn của AI trong quá trình sáng tạo.',
    image: `${BASE_URL}assets/aistudio/image_dd3ebca1.png`,
    alt: 'Ảnh chụp giao diện Dreamina AI của CapCut phân tích vai trò của AI trong sáng tạo',
  },
  {
    label: 'Minh chứng 03',
    title: 'ChatGPT – Hỗ trợ hoàn thiện báo cáo',
    caption:
      'Sử dụng ChatGPT hỗ trợ tổng hợp bài học kinh nghiệm và phần kết luận cho báo cáo sáng tạo nội dung số.',
    image: `${BASE_URL}assets/aistudio/image_0540ae6a.png`,
    alt: 'Ảnh chụp giao diện ChatGPT hiển thị báo cáo sáng tạo nội dung',
  },
];

const ALL_LIGHTBOX_ITEMS: LightboxItem[] = [
  {
    label: 'Infographic',
    title: 'Infographic Bài 5 — Ứng dụng AI trong học tập đại học',
    caption:
      'Sản phẩm Infographic thiết kế bằng Canva với bốn ứng dụng AI và thông điệp “AI là trợ lý, không thay thế tư duy”.',
    image: INFOGRAPHIC_IMAGE,
    alt: 'Infographic: Ứng dụng AI trong học tập đại học – Học thông minh hơn, vươn xa hơn cùng AI',
  },
  ...EVIDENCE_SCREENSHOTS,
];

interface LessonFiveSectionProps {
  onJumpToProducts?: () => void;
}

export function LessonFiveSection({
  onJumpToProducts,
}: LessonFiveSectionProps = {}) {
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(
    null
  );

  useEffect(() => {
    if (activeLightboxIndex === null) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % ALL_LIGHTBOX_ITEMS.length
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + ALL_LIGHTBOX_ITEMS.length) %
              ALL_LIGHTBOX_ITEMS.length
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
  }, [activeLightboxIndex]);

  const activeLightboxItem =
    activeLightboxIndex !== null
      ? ALL_LIGHTBOX_ITEMS[activeLightboxIndex] ?? null
      : null;

  const scrollToInfographic = () => {
    if (onJumpToProducts) {
      onJumpToProducts();
      return;
    }

    const target = document.getElementById('method');

    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <article id="bai-5" className="scroll-mt-24 py-12">
      {/* Header & Preserved Link */}
      <div className="max-w-4xl">
        <p className="font-[family-name:var(--font-mono)] text-xs text-[#f5ece0]/52 tabular-nums">
          05.
        </p>

        <div className="mt-2 flex flex-wrap items-baseline justify-between gap-4">
          <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-[-0.02em] text-[#f5ece0] md:text-3xl">
            Bài 5: Sáng tạo nội dung số
          </h3>

          <button
            type="button"
            onClick={scrollToInfographic}
            className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#f5ece0]/90 underline underline-offset-4 decoration-[#f5ece0]/35 transition-colors hover:text-[#f5ece0] hover:decoration-[#f5ece0]"
          >
            <span>Xem Infographic Bài 5</span>
            <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 border-y border-[#f5ece0]/14 py-5">
          <p className="text-[15px] leading-relaxed text-[#f5ece0]/90 md:text-base">
            <span className="font-semibold text-[#f5ece0]">I. Mục tiêu:</span>{' '}
            Thành thạo việc sử dụng các công cụ AI tạo sinh để hỗ trợ quá trình
            sáng tạo nội dung số.
          </p>
        </div>

        <p className="mt-6 text-sm font-medium text-[#f5ece0]/90">
          Báo cáo dự án sáng tạo nội dung số đa phương tiện
        </p>

        <dl className="mt-5 grid grid-cols-1 gap-4 border-y border-[#f5ece0]/14 py-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="text-xs text-[#f5ece0]/58">Môn học</dt>
            <dd className="mt-1 font-medium text-[#f5ece0]">
              Nhập môn công nghệ số
            </dd>
          </div>

          <div>
            <dt className="text-xs text-[#f5ece0]/58">Nhóm</dt>
            <dd className="mt-1 font-[family-name:var(--font-mono)] text-xs font-medium text-[#f5ece0] tabular-nums md:text-sm">
              1231231
            </dd>
          </div>

          <div>
            <dt className="text-xs text-[#f5ece0]/58">Thành viên thực hiện</dt>
            <dd className="mt-1 font-medium text-[#f5ece0]">
              1. Nguyễn Quốc Đạt
            </dd>
          </div>

          <div>
            <dt className="text-xs text-[#f5ece0]/58">Chủ đề</dt>
            <dd className="mt-1 font-medium text-[#f5ece0]">
              Ứng dụng trí tuệ nhân tạo (AI) trong học tập đại học
            </dd>
          </div>
        </dl>
      </div>

      <div className="mt-10 space-y-12">
        {/* II. Giới thiệu dự án */}
        <section className="max-w-4xl space-y-6">
          <h4 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#f5ece0] md:text-xl">
            II. Giới thiệu dự án
          </h4>

          <div>
            <h5 className="text-sm font-semibold text-[#f5ece0]">
              1. Lý do lựa chọn chủ đề
            </h5>

            <div className="mt-2 space-y-2.5 text-sm leading-relaxed text-[#f5ece0]/80">
              <p>
                Trong thời đại công nghệ số, trí tuệ nhân tạo (AI) đang ngày càng
                phát triển và được ứng dụng rộng rãi trong nhiều lĩnh vực, đặc
                biệt là giáo dục. Các công cụ như ChatGPT, Gemini và Microsoft
                Copilot hỗ trợ sinh viên tìm kiếm thông tin, giải thích kiến
                thức, tóm tắt tài liệu và xây dựng kế hoạch học tập.
              </p>

              <p>
                Tuy nhiên, việc sử dụng AI cũng đặt ra một số vấn đề như phụ
                thuộc quá mức vào công nghệ, tiếp nhận thông tin sai lệch và
                thiếu kỹ năng kiểm chứng nguồn thông tin.
              </p>

              <p>
                Vì vậy, nhóm lựa chọn chủ đề &ldquo;Ứng dụng AI trong học tập
                đại học&rdquo; nhằm giúp sinh viên hiểu rõ lợi ích, hạn chế và
                cách sử dụng AI một cách hiệu quả, có trách nhiệm.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 border-t border-[#f5ece0]/14 pt-6 md:grid-cols-2">
            <div>
              <h5 className="text-sm font-semibold text-[#f5ece0]">
                2. Mục tiêu dự án
              </h5>

              <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[#f5ece0]/80">
                {PROJECT_GOALS.map((goal) => (
                  <li key={goal} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#f5ece0]/50"
                      aria-hidden="true"
                    />
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h5 className="text-sm font-semibold text-[#f5ece0]">
                3. Đối tượng mục tiêu
              </h5>

              <div className="mt-2.5 space-y-2.5 text-sm leading-relaxed text-[#f5ece0]/80">
                <p>
                  Đối tượng hướng đến là sinh viên đại học, đặc biệt là những
                  người thường xuyên sử dụng Internet và các công cụ công nghệ
                  trong quá trình học tập.
                </p>

                <p>
                  Nội dung được thiết kế với ngôn ngữ dễ hiểu, hình ảnh trực quan
                  và thông tin ngắn gọn để phù hợp với thói quen tiếp nhận nội
                  dung của sinh viên.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* III. Lập kế hoạch sáng tạo nội dung */}
        <section className="space-y-8 border-t border-[#f5ece0]/14 pt-10">
          <div className="max-w-4xl">
            <h4 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#f5ece0] md:text-xl">
              III. Lập kế hoạch sáng tạo nội dung
            </h4>

            <div className="mt-5">
              <h5 className="text-sm font-semibold text-[#f5ece0]">
                1. Nghiên cứu và thu thập thông tin
              </h5>

              <p className="mt-2 text-sm leading-relaxed text-[#f5ece0]/80">
                Nhóm tiến hành tìm hiểu về các ứng dụng AI trong giáo dục thông
                qua tài liệu học tập, các trang thông tin công nghệ và tài liệu
                hướng dẫn sử dụng những công cụ AI phổ biến. Các nội dung chính
                được nghiên cứu gồm:
              </p>

              <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-[#f5ece0]/78">
                {RESEARCH_TOPICS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#f5ece0]/50"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-4 border-l-2 border-[#f5ece0]/35 pl-4 text-sm leading-relaxed text-[#f5ece0]/88">
                Thông điệp chính của dự án: AI là công cụ hỗ trợ học tập hiệu
                quả nhưng không thể thay thế tư duy và khả năng sáng tạo của con
                người.
              </p>
            </div>
          </div>

          <div>
            <h5 className="text-sm font-semibold text-[#f5ece0]">
              2. Ý tưởng các loại nội dung
            </h5>

            <p className="mt-1.5 text-sm text-[#f5ece0]/75">
              Nhóm xây dựng ba loại nội dung khác nhau nhưng cùng hướng đến một
              thông điệp thống nhất.
            </p>

            <div className="mt-3 w-full overflow-x-auto border-y border-[#f5ece0]/16">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#f5ece0]/20 text-xs font-medium text-[#f5ece0]/65">
                    <th className="w-36 py-3 pr-3">Loại nội dung</th>
                    <th className="w-[45%] py-3 px-3">Ý tưởng triển khai</th>
                    <th className="py-3 pl-3">Mục đích</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#f5ece0]/12">
                  {CONTENT_IDEAS.map((row) => (
                    <tr
                      key={row.type}
                      className="transition-colors hover:bg-[#f5ece0]/[0.035]"
                    >
                      <td className="py-3 pr-3 font-medium text-[#f5ece0]">
                        {row.type}
                      </td>
                      <td className="py-3 px-3 text-[#f5ece0]/80">
                        {row.idea}
                      </td>
                      <td className="py-3 pl-3 text-[#f5ece0]/75">
                        {row.purpose}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h5 className="text-sm font-semibold text-[#f5ece0]">
              3. Công cụ sử dụng
            </h5>

            <div className="mt-3 grid grid-cols-1 gap-6 border-y border-[#f5ece0]/14 py-5 md:grid-cols-3">
              {TOOLS_USED.map((tool) => (
                <div key={tool.name}>
                  <p className="font-[family-name:var(--font-mono)] text-xs font-medium text-[#f5ece0]">
                    {tool.name}
                  </p>

                  <p className="mt-1.5 text-sm leading-relaxed text-[#f5ece0]/76">
                    {tool.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h5 className="text-sm font-semibold text-[#f5ece0]">
              4. Lịch trình sáng tạo và xuất bản
            </h5>

            <div className="mt-3 w-full overflow-x-auto border-y border-[#f5ece0]/16">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#f5ece0]/20 text-xs font-medium text-[#f5ece0]/65">
                    <th className="w-28 py-3 pr-3">Thời gian</th>
                    <th className="w-[48%] py-3 px-3">Công việc</th>
                    <th className="py-3 pl-3">Kết quả dự kiến</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#f5ece0]/12">
                  {SCHEDULE.map((row) => (
                    <tr
                      key={row.day}
                      className="transition-colors hover:bg-[#f5ece0]/[0.035]"
                    >
                      <td className="py-3 pr-3 font-[family-name:var(--font-mono)] text-xs text-[#f5ece0]/88 whitespace-nowrap">
                        {row.day}
                      </td>
                      <td className="py-3 px-3 text-[#f5ece0]/82">
                        {row.task}
                      </td>
                      <td className="py-3 pl-3 text-[#f5ece0]/74">
                        {row.output}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* IV. Quá trình sáng tạo các sản phẩm nội dung số */}
        <section className="space-y-10 border-t border-[#f5ece0]/14 pt-10">
          <h4 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#f5ece0] md:text-xl">
            IV. Quá trình sáng tạo các sản phẩm nội dung số
          </h4>

          {/* IV.1 Bài viết */}
          <div className="max-w-4xl">
            <h5 className="font-[family-name:var(--font-display)] text-base font-semibold text-[#f5ece0] md:text-lg">
              1. Sản phẩm thứ nhất: Bài viết
            </h5>

            <p className="mt-2 text-sm font-semibold text-[#f5ece0]/92">
              Tiêu đề: Ứng dụng AI trong học tập đại học – Học tập thông minh
              hơn trong thời đại số
            </p>

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#f5ece0]/80">
              <p>
                Trí tuệ nhân tạo đang tạo ra những thay đổi đáng kể trong phương
                pháp học tập của sinh viên. Thay vì chỉ phụ thuộc vào sách giáo
                khoa và các phương pháp học truyền thống, sinh viên hiện nay có
                thể tận dụng những công cụ AI để hỗ trợ quá trình tiếp thu kiến
                thức.
              </p>

              <p>
                <span className="font-semibold text-[#f5ece0]">
                  Thứ nhất, AI hỗ trợ tìm kiếm và tổng hợp thông tin.
                </span>{' '}
                Các công cụ AI có thể giúp sinh viên tóm tắt tài liệu dài, hệ
                thống hóa kiến thức và tìm ra những nội dung quan trọng. Điều
                này giúp tiết kiệm thời gian trong quá trình chuẩn bị bài học và
                ôn tập.
              </p>

              <p>
                <span className="font-semibold text-[#f5ece0]">
                  Thứ hai, AI giúp giải thích những kiến thức phức tạp.
                </span>{' '}
                Khi gặp một khái niệm khó hiểu, sinh viên có thể yêu cầu AI giải
                thích bằng ngôn ngữ đơn giản hơn, đưa ra ví dụ minh họa hoặc
                hướng dẫn giải quyết vấn đề theo từng bước. Đây là phương pháp
                hữu ích để hỗ trợ việc tự học.
              </p>

              <p>
                <span className="font-semibold text-[#f5ece0]">
                  Thứ ba, AI hỗ trợ luyện tập và kiểm tra kiến thức.
                </span>{' '}
                Sinh viên có thể yêu cầu AI tạo câu hỏi trắc nghiệm, bài tập
                thực hành hoặc đề ôn tập dựa trên nội dung đã học. Qua đó, người
                học có thể tự đánh giá mức độ hiểu bài và nhận biết những kiến
                thức còn thiếu.
              </p>

              <p>
                <span className="font-semibold text-[#f5ece0]">
                  Thứ tư, AI hỗ trợ phát triển ý tưởng và nghiên cứu.
                </span>{' '}
                AI có thể gợi ý chủ đề nghiên cứu, xây dựng dàn ý và đề xuất
                hướng tiếp cận một vấn đề. Tuy nhiên, sinh viên cần tự đánh giá,
                kiểm chứng và chịu trách nhiệm đối với nội dung sử dụng.
              </p>

              <p>
                Bên cạnh những lợi ích trên, AI cũng tồn tại một số hạn chế.
                Công cụ này đôi khi đưa ra thông tin không chính xác hoặc nguồn
                tham khảo không đáng tin cậy. Nếu quá phụ thuộc vào AI, sinh
                viên có thể mất đi khả năng tư duy độc lập và giải quyết vấn đề.
              </p>

              <p className="border-t border-[#f5ece0]/12 pt-3 text-[#f5ece0]/86">
                <span className="font-semibold text-[#f5ece0]">Kết luận:</span>{' '}
                AI là một trợ lý học tập hữu ích nếu được sử dụng đúng cách.
                Sinh viên cần chủ động học hỏi, kiểm chứng thông tin và xem AI
                là công cụ hỗ trợ chứ không phải phương tiện thay thế hoàn toàn
                việc tư duy.
              </p>
            </div>
          </div>

          {/* IV.2 Infographic with Picture */}
          <div className="grid grid-cols-1 gap-8 border-t border-[#f5ece0]/14 pt-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <h5 className="font-[family-name:var(--font-display)] text-base font-semibold text-[#f5ece0] md:text-lg">
                2. Sản phẩm thứ hai: Infographic
              </h5>

              <p className="mt-3 text-sm font-medium text-[#f5ece0]/92">
                &ldquo;ỨNG DỤNG AI TRONG HỌC TẬP ĐẠI HỌC – HỌC THÔNG MINH HƠN,
                VƯƠN XA HƠN CÙNG AI!&rdquo;
              </p>

              <p className="mt-2.5 text-sm leading-relaxed text-[#f5ece0]/80">
                Infographic được thiết kế bằng Canva với tông màu xanh dương và
                vàng, kết hợp các biểu tượng công nghệ và hình ảnh sinh viên sử
                dụng máy tính. Nội dung tập trung vào bốn ứng dụng chính:
              </p>

              <ol className="mt-5 divide-y divide-[#f5ece0]/12 border-y border-[#f5ece0]/12">
                {INFOGRAPHIC_POINTS.map((point) => (
                  <li key={point.index} className="flex items-start gap-3 py-3">
                    <span className="font-[family-name:var(--font-mono)] text-xs text-[#f5ece0]/55 tabular-nums">
                      {point.index}.
                    </span>

                    <p className="text-sm leading-relaxed text-[#f5ece0]/82">
                      <span className="font-semibold text-[#f5ece0]">
                        {point.title}:
                      </span>{' '}
                      {point.detail}
                    </p>
                  </li>
                ))}
              </ol>

              <p className="mt-4 text-sm text-[#f5ece0]/84">
                Thông điệp cảnh báo được nhấn mạnh ở cuối infographic:{' '}
                <span className="font-semibold text-[#f5ece0]">
                  AI là trợ lý, không thay thế tư duy.
                </span>
              </p>

              <button
                type="button"
                onClick={scrollToInfographic}
                className="mt-4 inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#f5ece0]/90 underline underline-offset-4 decoration-[#f5ece0]/35 transition-colors hover:text-[#f5ece0] hover:decoration-[#f5ece0]"
              >
                <span>Xem Infographic Bài 5</span>
                <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <figure className="lg:col-span-5">
              <button
                type="button"
                onClick={() => setActiveLightboxIndex(0)}
                aria-label="Phóng to Infographic Bài 5"
                className="group w-full cursor-pointer text-left focus-visible:outline-offset-4"
              >
                <div className="overflow-hidden border border-[#f5ece0]/18 bg-[#1b040a] p-2 transition-colors hover:border-[#f5ece0]/45">
                  <img
                    src={INFOGRAPHIC_IMAGE}
                    alt="Infographic: Ứng dụng AI trong học tập đại học – Học thông minh hơn, vươn xa hơn cùng AI"
                    className="h-auto w-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.015]"
                  />
                </div>

                <figcaption className="mt-2.5 flex items-center justify-between text-xs text-[#f5ece0]/62">
                  <span>Infographic Bài 5</span>
                  <span className="font-[family-name:var(--font-mono)] text-[11px]">
                    Nhấn để phóng to
                  </span>
                </figcaption>
              </button>
            </figure>
          </div>

          {/* IV.3 Video ngắn */}
          <div className="border-t border-[#f5ece0]/14 pt-8">
            <h5 className="font-[family-name:var(--font-display)] text-base font-semibold text-[#f5ece0] md:text-lg">
              3. Sản phẩm thứ ba: Video ngắn
            </h5>

            <p className="mt-2 text-sm text-[#f5ece0]/80">
              <span className="font-semibold text-[#f5ece0]">
                Chủ đề video:
              </span>{' '}
              4 cách sử dụng AI để học tập hiệu quả hơn.{' '}
              <span className="ml-2 font-[family-name:var(--font-mono)] text-xs text-[#f5ece0]/62 tabular-nums">
                Thời lượng dự kiến: 60–90 giây
              </span>
            </p>

            <div className="mt-4 w-full overflow-x-auto border-y border-[#f5ece0]/16">
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#f5ece0]/20 text-xs font-medium text-[#f5ece0]/65">
                    <th className="w-44 py-3 pr-3">Cảnh</th>
                    <th className="w-28 py-3 px-3">Thời lượng</th>
                    <th className="w-[30%] py-3 px-3">Hình ảnh minh họa</th>
                    <th className="py-3 pl-3">Lời dẫn</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#f5ece0]/12">
                  {VIDEO_SCENES.map((row) => (
                    <tr
                      key={row.scene}
                      className="align-top transition-colors hover:bg-[#f5ece0]/[0.035]"
                    >
                      <td className="py-3.5 pr-3 font-medium text-[#f5ece0]">
                        {row.scene}
                      </td>

                      <td className="py-3.5 px-3 font-[family-name:var(--font-mono)] text-xs text-[#f5ece0]/70 whitespace-nowrap tabular-nums">
                        {row.duration}
                      </td>

                      <td className="py-3.5 px-3 text-[#f5ece0]/78">
                        {row.visual}
                      </td>

                      <td className="py-3.5 pl-3 text-[#f5ece0]/82">
                        {row.voiceover}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-3 text-sm text-[#f5ece0]/76">
              Video được biên tập bằng CapCut, kết hợp hình ảnh minh họa, phụ
              đề, âm thanh nền và hiệu ứng chuyển cảnh.
            </p>
          </div>
        </section>

        {/* V. Quản lý công việc và theo dõi tiến độ */}
        <section className="space-y-4 border-t border-[#f5ece0]/14 pt-10">
          <h4 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#f5ece0] md:text-xl">
            V. Quản lý công việc và theo dõi tiến độ
          </h4>

          <p className="max-w-4xl text-sm leading-relaxed text-[#f5ece0]/80">
            Nhóm lựa chọn Trello làm công cụ quản lý dự án vì giao diện trực
            quan và khả năng theo dõi công việc theo phương pháp Kanban. Bảng
            Trello được chia thành ba cột chính:
          </p>

          <div className="grid grid-cols-1 gap-6 border-y border-[#f5ece0]/14 py-5 md:grid-cols-3">
            {TRELLO_COLUMNS.map((col) => (
              <div key={col.name}>
                <p className="font-[family-name:var(--font-mono)] text-xs font-medium text-[#f5ece0]">
                  {col.name}
                </p>

                <p className="mt-1.5 text-sm leading-relaxed text-[#f5ece0]/76">
                  {col.detail}
                </p>
              </div>
            ))}
          </div>

          <p className="max-w-4xl text-sm leading-relaxed text-[#f5ece0]/78">
            Mỗi công việc được tạo thành một thẻ riêng, có mô tả nhiệm vụ, người
            phụ trách và thời hạn hoàn thành. Việc sử dụng Trello giúp nhóm dễ
            dàng theo dõi tiến độ, hạn chế bỏ sót nhiệm vụ và chủ động điều
            chỉnh kế hoạch khi cần thiết.
          </p>
        </section>

        {/* VI. Đánh giá quá trình thực hiện */}
        <section className="space-y-8 border-t border-[#f5ece0]/14 pt-10">
          <h4 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#f5ece0] md:text-xl">
            VI. Đánh giá quá trình thực hiện
          </h4>

          <div className="max-w-4xl">
            <h5 className="text-sm font-semibold text-[#f5ece0]">
              1. Những thuận lợi
            </h5>

            <div className="mt-2 space-y-2.5 text-sm leading-relaxed text-[#f5ece0]/80">
              <p>
                Trong quá trình thực hiện, nhóm nhận thấy các công cụ sáng tạo
                nội dung số hiện nay khá dễ tiếp cận và có nhiều tính năng hỗ
                trợ. Canva giúp thiết kế infographic nhanh chóng mà không đòi hỏi
                kỹ năng thiết kế chuyên sâu. CapCut hỗ trợ chỉnh sửa video, thêm
                phụ đề và hiệu ứng thuận tiện. Trello giúp quản lý công việc rõ
                ràng và theo dõi tiến độ của từng nhiệm vụ.
              </p>

              <p>
                Bên cạnh đó, chủ đề AI trong học tập gần gũi với sinh viên nên
                việc tìm kiếm ý tưởng và xây dựng nội dung tương đối thuận lợi.
              </p>
            </div>
          </div>

          <div>
            <h5 className="text-sm font-semibold text-[#f5ece0]">
              2. Những khó khăn và thách thức
            </h5>

            <div className="mt-3 grid grid-cols-1 gap-6 border-y border-[#f5ece0]/14 py-5 sm:grid-cols-2 lg:grid-cols-4">
              {CHALLENGES.map((item) => (
                <div key={item.title}>
                  <p className="text-sm font-semibold text-[#f5ece0]">
                    {item.title}
                  </p>

                  <p className="mt-1.5 text-xs leading-relaxed text-[#f5ece0]/74">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="max-w-4xl">
            <h5 className="text-sm font-semibold text-[#f5ece0]">
              3. Bài học kinh nghiệm
            </h5>

            <p className="mt-2 text-sm text-[#f5ece0]/76">
              Thông qua dự án, nhóm rút ra một số bài học quan trọng:
            </p>

            <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[#f5ece0]/80">
              {LESSONS_LEARNED.map((lesson) => (
                <li key={lesson} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#f5ece0]/50"
                    aria-hidden="true"
                  />
                  <span>{lesson}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* VII. Kết luận & VIII. Minh chứng */}
        <section className="grid grid-cols-1 gap-10 border-t border-[#f5ece0]/14 pt-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h4 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#f5ece0] md:text-xl">
              VII. Kết luận
            </h4>

            <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#f5ece0]/80">
              <p>
                Dự án sáng tạo nội dung số với chủ đề &ldquo;Ứng dụng AI trong
                học tập đại học&rdquo; giúp nhóm hiểu rõ hơn về quy trình xây
                dựng và phát triển nội dung đa phương tiện.
              </p>

              <p>
                Thông qua việc tạo bài viết, infographic và video ngắn, nhóm có
                cơ hội rèn luyện kỹ năng nghiên cứu, viết nội dung, thiết kế
                hình ảnh và biên tập video. Việc sử dụng Canva, CapCut và Trello
                cũng giúp nhóm làm quen với những công cụ công nghệ phục vụ học
                tập và làm việc trong môi trường số.
              </p>

              <p>
                Nhóm nhận thấy rằng sáng tạo nội dung số không chỉ đơn giản là
                tạo ra những sản phẩm đẹp mắt mà còn đòi hỏi khả năng truyền tải
                thông tin chính xác, có mục tiêu và phù hợp với người tiếp nhận.
                Đây là những kinh nghiệm hữu ích giúp nhóm nâng cao kỹ năng công
                nghệ số và có thể vận dụng vào các hoạt động học tập, nghiên cứu
                cũng như công việc trong tương lai.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <h4 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#f5ece0] md:text-xl">
              VIII. Minh chứng và liên kết sản phẩm
            </h4>

            <ul className="mt-3 divide-y divide-[#f5ece0]/12 border-y border-[#f5ece0]/12 text-sm leading-relaxed text-[#f5ece0]/78">
              {EVIDENCE_ITEMS.map((item) => (
                <li key={item} className="py-2.5">
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-5">
              <p className="text-xs font-semibold text-[#f5ece0]/85">
                Tài liệu tham khảo
              </p>

              <ul className="mt-2.5 flex flex-wrap gap-x-6 gap-y-2 text-xs">
                {REFERENCES.map((ref) => (
                  <li key={ref.label}>
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#f5ece0]/78 underline underline-offset-4 decoration-[#f5ece0]/30 transition-colors hover:text-[#f5ece0] hover:decoration-[#f5ece0]"
                    >
                      <span>{ref.label}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* IX. Hình ảnh minh chứng thực hiện */}
        <section className="border-t border-[#f5ece0]/14 pt-10">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h4 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#f5ece0] md:text-xl">
              IX. Hình ảnh minh chứng thực hiện
            </h4>

            <span className="font-[family-name:var(--font-mono)] text-xs text-[#f5ece0]/55 tabular-nums">
              3 ảnh · Nhấn vào ảnh để phóng to
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-3">
            {EVIDENCE_SCREENSHOTS.map((item, idx) => (
              <figure key={item.title} className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => setActiveLightboxIndex(idx + 1)}
                  aria-label={`Phóng to ${item.label}: ${item.title}`}
                  className="w-full cursor-pointer text-left focus-visible:outline-offset-4"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#f5ece0]/15 bg-[#1b040a]">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    />
                  </div>

                  <figcaption className="mt-3 border-b border-[#f5ece0]/12 pb-3">
                    <p className="font-[family-name:var(--font-mono)] text-[11px] text-[#f5ece0]/55 tabular-nums">
                      {item.label}
                    </p>

                    <p className="mt-1 font-[family-name:var(--font-display)] text-sm font-semibold text-[#f5ece0]">
                      {item.title}
                    </p>

                    <p className="mt-1 text-xs leading-relaxed text-[#f5ece0]/72">
                      {item.caption}
                    </p>
                  </figcaption>
                </button>
              </figure>
            ))}
          </div>
        </section>
      </div>

      {/* Unified Lightbox */}
      {activeLightboxItem && activeLightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          onClick={() => setActiveLightboxIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#140307]/94 p-4 backdrop-blur-md md:p-8"
        >
          <div
            className="relative flex max-h-[94vh] w-full max-w-5xl flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <span className="font-[family-name:var(--font-mono)] text-xs text-[#f5ece0]/75 tabular-nums">
                {activeLightboxItem.label} · {activeLightboxIndex + 1} /{' '}
                {ALL_LIGHTBOX_ITEMS.length}
              </span>

              <button
                type="button"
                onClick={() => setActiveLightboxIndex(null)}
                aria-label="Đóng ảnh"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#f5ece0]/25 text-[#f5ece0] transition-colors hover:border-[#f5ece0]/60"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden border border-[#f5ece0]/15 bg-[#1b040a]">
              <img
                src={activeLightboxItem.image}
                alt={activeLightboxItem.alt}
                className="max-h-[72vh] w-auto object-contain"
              />

              <button
                type="button"
                onClick={() =>
                  setActiveLightboxIndex(
                    (activeLightboxIndex - 1 + ALL_LIGHTBOX_ITEMS.length) %
                      ALL_LIGHTBOX_ITEMS.length
                  )
                }
                aria-label="Ảnh trước"
                className="absolute left-3 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#f5ece0]/25 bg-[#24060d]/85 text-[#f5ece0] transition-colors hover:border-[#f5ece0]/65"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setActiveLightboxIndex(
                    (activeLightboxIndex + 1) % ALL_LIGHTBOX_ITEMS.length
                  )
                }
                aria-label="Ảnh tiếp theo"
                className="absolute right-3 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#f5ece0]/25 bg-[#24060d]/85 text-[#f5ece0] transition-colors hover:border-[#f5ece0]/65"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4">
              <p className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#f5ece0]">
                {activeLightboxItem.title}
              </p>

              <p className="mt-1 text-sm leading-relaxed text-[#f5ece0]/80">
                {activeLightboxItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
```

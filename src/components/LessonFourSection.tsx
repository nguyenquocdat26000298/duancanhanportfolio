import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const BASE_URL = import.meta.env.BASE_URL;

interface ToolDetail {
  id: string;
  tabLabel: string;
  title: string;
  role: string;
  paragraphs: string[];
  effectiveness: string;
}

const TOOL_DETAILS: ToolDetail[] = [
  {
    id: 'trello',
    tabLabel: '1. Trello',
    title: '1. Trello – Quản lý dự án và nhiệm vụ cá nhân',
    role: 'Quản lý bảng Kanban (Planned · In Progress · Done)',
    paragraphs: [
      'Trello được sử dụng để tổ chức công việc theo dạng bảng Kanban. Trong ảnh minh chứng ở phần trên của trang 1, bảng công việc có các cột “Planned”, “In Progress” và “Done”, thể hiện quy trình từ nhiệm vụ dự kiến, đang thực hiện đến đã hoàn thành. Các thẻ công việc được đặt trong từng cột, giúp nhóm quan sát tiến độ và hạn chế bỏ sót đầu việc.',
      'Ở vai trò cá nhân, tôi sử dụng bảng này để theo dõi những nhiệm vụ được phân công, kiểm tra trạng thái và xác định công việc cần ưu tiên. Khi bắt đầu một nhiệm vụ, tôi xem nội dung thẻ để nắm yêu cầu; trong quá trình thực hiện, tôi cập nhật trạng thái phù hợp; sau khi hoàn tất, tôi chuyển thẻ sang cột “Done” để các thành viên khác biết tiến độ. Cách làm này giúp công việc minh bạch hơn so với việc chỉ trao đổi bằng tin nhắn.',
    ],
    effectiveness:
      'Trello trực quan, dễ theo dõi và hỗ trợ chia nhỏ dự án thành các đầu việc. Hạn chế là nếu thành viên không cập nhật thẻ thường xuyên hoặc mô tả nhiệm vụ quá ngắn, người khác sẽ khó biết chính xác công việc đang ở bước nào. Vì vậy, cần ghi rõ nội dung, người phụ trách, thời hạn và kết quả cần bàn giao trong mỗi thẻ.',
  },
  {
    id: 'drive',
    tabLabel: '2. Google Drive',
    title: '2. Google Drive – Lưu trữ và chia sẻ tài liệu',
    role: 'Không gian lưu trữ tập trung (Bài tập 3)',
    paragraphs: [
      'Google Drive được sử dụng làm nơi lưu trữ tập trung cho các tệp của dự án. Ảnh minh chứng ở phần giữa trang 1 cho thấy một thư mục dùng chung có tên “Bài tập 3” cùng danh sách các tệp bên trong. Việc tập trung tài liệu tại một thư mục giúp các thành viên truy cập cùng nguồn dữ liệu, giảm tình trạng gửi nhiều phiên bản rời rạc qua tin nhắn.',
      'Nhiệm vụ cá nhân của tôi là truy cập thư mục chung, tìm đúng tài liệu liên quan đến phần việc được giao, lưu trữ tệp phụ trách đúng vị trí và đặt tên tệp dễ nhận biết. Khi chia sẻ tài liệu, cần kiểm tra quyền truy cập để các thành viên có thể xem hoặc chỉnh sửa theo đúng vai trò. Nên tổ chức thư mục theo cấu trúc như: “01_Tai_lieu_tham_khao”, “02_Noi_dung_thuc_hien”, “03_San_pham”, “04_Minh_chung” để thuận tiện tìm kiếm.',
    ],
    effectiveness:
      'Drive hỗ trợ truy cập tài liệu từ nhiều thiết bị, chia sẻ nhanh và giảm nguy cơ thất lạc tệp. Hạn chế là có thể xảy ra trùng tên, lưu nhầm thư mục hoặc cấp quyền chưa phù hợp. Tôi khắc phục bằng cách thống nhất quy tắc đặt tên, kiểm tra vị trí lưu và rà soát quyền chia sẻ trước khi gửi đường dẫn cho nhóm.',
  },
  {
    id: 'discord',
    tabLabel: '3. Discord',
    title: '3. Discord – Giao tiếp và phối hợp nhóm',
    role: 'Kênh trao đổi nhanh (#general)',
    paragraphs: [
      'Discord được sử dụng để trao đổi nhanh trong các kênh chung. Ảnh minh chứng ở phần dưới trang 1 thể hiện giao diện máy chủ nhóm và cuộc trò chuyện trong kênh “general”; tên hiển thị “Nguyễn Quốc Đạt” xuất hiện trong phần trao đổi. Đây là minh chứng cho việc tài khoản cá nhân có mặt trong không gian giao tiếp chung của nhóm.',
      'Trong quá trình phối hợp, tôi sử dụng kênh chung để theo dõi thông báo, phản hồi nội dung trao đổi và xác nhận thông tin liên quan đến công việc. Khi có vấn đề cần làm rõ, cách trao đổi hiệu quả là nêu cụ thể nhiệm vụ, phần chưa hiểu và thời điểm cần phản hồi; khi nhận được góp ý, cần xác nhận đã tiếp nhận và cập nhật lại tiến độ trên Trello hoặc tài liệu.',
    ],
    effectiveness:
      'Discord hỗ trợ trao đổi nhanh, thông báo tức thời và tạo không gian thảo luận tập trung. Hạn chế là tin nhắn có thể bị trôi khi kênh có nhiều nội dung, hoặc thông tin quan trọng bị phân tán ở nhiều cuộc trò chuyện. Tôi khắc phục bằng cách viết tin nhắn ngắn gọn, trích dẫn nội dung cần phản hồi và chuyển các quyết định quan trọng thành ghi chú hoặc cập nhật trên Trello/Google Drive.',
  },
];

const WEEKLY_LOG = [
  {
    day: 'Ngày 1',
    activity:
      'Truy cập bảng dự án, đọc các thẻ công việc, xác định nhiệm vụ và tiến độ cần theo dõi.',
    tool: 'Trello',
    output:
      'Nắm được các cột Planned, In Progress và Done; xác định đầu việc cá nhân.',
  },
  {
    day: 'Ngày 2',
    activity:
      'Trao đổi với nhóm để làm rõ yêu cầu, cách phối hợp và tài liệu cần sử dụng.',
    tool: 'Discord',
    output:
      'Thống nhất thông tin trước khi triển khai; hạn chế hiểu sai yêu cầu.',
  },
  {
    day: 'Ngày 3',
    activity:
      'Mở thư mục dùng chung, tìm và sắp xếp tài liệu liên quan đến phần việc phụ trách.',
    tool: 'Google Drive',
    output: 'Tài liệu được tập trung trong thư mục dự án.',
  },
  {
    day: 'Ngày 4',
    activity:
      'Thực hiện phần việc được giao; cập nhật tiến độ và phản hồi khi có thay đổi.',
    tool: 'Trello, Discord',
    output: 'Nhóm theo dõi được trạng thái và các vấn đề phát sinh.',
  },
  {
    day: 'Ngày 5',
    activity:
      'Bổ sung/chỉnh sửa nội dung trong tài liệu chung và lưu phiên bản cập nhật.',
    tool: 'Google Drive',
    output: 'Nội dung được cập nhật tại nơi lưu trữ chung.',
  },
  {
    day: 'Ngày 6',
    activity:
      'Kiểm tra lại đầu việc, rà soát tệp và phản hồi góp ý của thành viên.',
    tool: 'Trello, Drive, Discord',
    output: 'Phát hiện phần còn thiếu và hoàn thiện trước khi bàn giao.',
  },
  {
    day: 'Ngày 7',
    activity:
      'Tổng hợp kết quả, chuyển nhiệm vụ đã hoàn thành sang trạng thái phù hợp và lưu minh chứng.',
    tool: 'Trello, Google Drive',
    output: 'Theo dõi được tiến độ cuối tuần và có tài liệu phục vụ báo cáo.',
  },
];

const PERSONAL_IMPACTS = [
  {
    title: 'Quản lý tiến độ tốt hơn',
    detail:
      'Trello giúp nhìn thấy nhiệm vụ đang chờ, đang làm và đã hoàn thành trên cùng một bảng.',
  },
  {
    title: 'Giảm thất lạc dữ liệu',
    detail:
      'Google Drive cung cấp nơi lưu trữ tập trung, hỗ trợ chia sẻ và truy cập tệp thuận tiện.',
  },
  {
    title: 'Tăng tốc độ phối hợp',
    detail:
      'Discord giúp trao đổi và phản hồi nhanh khi cần làm rõ yêu cầu hoặc xử lý vấn đề.',
  },
  {
    title: 'Tăng tính chủ động và trách nhiệm',
    detail:
      'Khi trạng thái công việc và tài liệu được cập nhật công khai, cá nhân dễ tự kiểm tra tiến độ và bàn giao cho nhóm.',
  },
];

const CHALLENGES = [
  {
    issue: 'Nhiệm vụ trên bảng chưa mô tả đủ chi tiết.',
    solution:
      'Trao đổi lại trên Discord; đề nghị bổ sung yêu cầu, thời hạn và tiêu chí hoàn thành vào thẻ Trello.',
    outcome: 'Hạn chế hiểu sai và giảm việc phải làm lại.',
  },
  {
    issue: 'Tin nhắn quan trọng bị trôi trong kênh chung.',
    solution:
      'Trả lời trực tiếp vào tin nhắn liên quan; tóm tắt quyết định và đưa lên Trello/Drive.',
    outcome: 'Thông tin quan trọng dễ tìm và theo dõi.',
  },
  {
    issue: 'Tệp bị trùng tên hoặc lưu chưa đúng thư mục.',
    solution:
      'Thống nhất quy tắc đặt tên gồm ngày/thành viên/nội dung/phiên bản; kiểm tra thư mục trước khi tải lên.',
    outcome: 'Giảm nhầm lẫn và dễ truy xuất.',
  },
  {
    issue: 'Khó xác định ai đang chỉnh sửa hoặc chịu trách nhiệm phần nào.',
    solution:
      'Ghi rõ người phụ trách trên thẻ, phân quyền Drive và thông báo khi bắt đầu/kết thúc chỉnh sửa.',
    outcome: 'Tăng tính minh bạch và tránh ghi đè nội dung.',
  },
];

interface EvidenceImage {
  id: string;
  label: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
}

const EVIDENCE_IMAGES: EvidenceImage[] = [
  {
    id: 'trello',
    label: 'Minh chứng 01',
    title: 'Trello – Bảng quản lý dự án',
    caption:
      'Bảng “Bài 4 - Bài tập 3 - Sử dụng công cụ hợp tác trực tuyến” với các cột Planned, In Progress và Done.',
    image: `${BASE_URL}assets/aistudio/image_f273608b.png`,
    alt: 'Ảnh chụp bảng Trello Bài 4 - Bài tập 3 với các cột Planned, In Progress và Done',
  },
  {
    id: 'drive',
    label: 'Minh chứng 02',
    title: 'Google Drive – Thư mục dùng chung',
    caption:
      'Thư mục “Bài tập 3” gồm 6 thư mục con từ 00_QUAN_LY_DU_AN đến 05_MINH_CHUNG_CONG_TAC.',
    image: `${BASE_URL}assets/aistudio/image_417bbc04.png`,
    alt: 'Ảnh chụp thư mục Google Drive Bài tập 3 và các thư mục dự án con',
  },
  {
    id: 'discord',
    label: 'Minh chứng 03',
    title: 'Discord – Kênh trao đổi nhóm',
    caption:
      'Máy chủ QHT8_Nhóm 29, kênh #general hiển thị hoạt động của Nguyễn Quốc Đạt và các thành viên.',
    image: `${BASE_URL}assets/aistudio/image_cdc68bb1.png`,
    alt: 'Ảnh chụp máy chủ Discord QHT8_Nhóm 29 kênh general có Nguyễn Quốc Đạt',
  },
];

const EVIDENCE_LIST = [
  'Minh chứng 1 – Trello: bảng dự án với các cột Planned, In Progress và Done, cùng các thẻ công việc đã phân công.',
  'Minh chứng 2 – Google Drive: thư mục “Bài tập 3” và danh sách 6 thư mục con được lưu trong không gian dùng chung.',
  'Minh chứng 3 – Discord: máy chủ QHT8_Nhóm 29, kênh #general; tên hiển thị Nguyễn Quốc Đạt xuất hiện trong cuộc trò chuyện.',
];

export function LessonFourSection() {
  const [activeToolId, setActiveToolId] = useState(TOOL_DETAILS[0].id);
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeImageIndex === null) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveImageIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveImageIndex((prev) =>
          prev === null ? null : (prev + 1) % EVIDENCE_IMAGES.length
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveImageIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + EVIDENCE_IMAGES.length) % EVIDENCE_IMAGES.length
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
  }, [activeImageIndex]);

  const activeTool =
    TOOL_DETAILS.find((t) => t.id === activeToolId) ?? TOOL_DETAILS[0];

  const activeEvidence =
    activeImageIndex !== null
      ? EVIDENCE_IMAGES[activeImageIndex] ?? null
      : null;

  return (
    <article id="bai-4" className="scroll-mt-24 py-12">
      {/* Header & Objective */}
      <div className="max-w-4xl">
        <p className="font-[family-name:var(--font-mono)] text-xs text-[#f5ece0]/52 tabular-nums">
          04.
        </p>

        <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-[-0.02em] text-[#f5ece0] md:text-3xl">
          Bài 4: Giao tiếp và hợp tác số
        </h3>

        <div className="mt-6 border-y border-[#f5ece0]/14 py-5">
          <p className="text-[15px] leading-relaxed text-[#f5ece0]/90 md:text-base">
            <span className="font-semibold text-[#f5ece0]">I. Mục tiêu:</span>{' '}
            Thành thạo các công cụ hợp tác trực tuyến và thể hiện năng lực quản
            lý, điều phối cá nhân trong dự án nhóm.
          </p>
        </div>
      </div>

      {/* II. Results */}
      <div className="mt-10 space-y-12">
        <div className="max-w-4xl">
          <h4 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#f5ece0] md:text-xl">
            II. Kết quả
          </h4>

          <p className="mt-3 text-sm font-medium text-[#f5ece0]/90">
            Báo cáo cá nhân — Ứng dụng công cụ hợp tác trực tuyến trong dự án
            nhóm
          </p>

          <dl className="mt-5 grid grid-cols-1 gap-4 border-y border-[#f5ece0]/14 py-4 text-sm sm:grid-cols-3">
            <div>
              <dt className="text-xs text-[#f5ece0]/58">Sinh viên</dt>
              <dd className="mt-1 font-medium text-[#f5ece0]">
                Nguyễn Quốc Đạt
              </dd>
            </div>

            <div>
              <dt className="text-xs text-[#f5ece0]/58">Nhóm</dt>
              <dd className="mt-1 font-[family-name:var(--font-mono)] text-xs font-medium text-[#f5ece0] tabular-nums md:text-sm">
                Nhóm 1231231
              </dd>
            </div>

            <div>
              <dt className="text-xs text-[#f5ece0]/58">Công cụ sử dụng</dt>
              <dd className="mt-1 font-medium text-[#f5ece0]">
                Trello – Google Drive – Discord
              </dd>
            </div>
          </dl>

          <div className="mt-5 space-y-3 text-sm leading-relaxed text-[#f5ece0]/80">
            <p>
              Trong quá trình thực hiện dự án nhóm, việc phối hợp trực tuyến
              giúp các thành viên phân công công việc, cùng chỉnh sửa tài liệu,
              lưu trữ dữ liệu và trao đổi khi cần thiết. Báo cáo này tập trung
              trình bày vai trò và trải nghiệm cá nhân của Nguyễn Quốc Đạt khi
              sử dụng ba công cụ: Trello để quản lý nhiệm vụ, Google Drive để lưu
              trữ và chia sẻ tệp, và Discord để giao tiếp với các thành viên.
            </p>

            <p>
              Mục tiêu cá nhân là biết theo dõi công việc được giao, cập nhật
              tiến độ, đóng góp nội dung vào không gian làm việc chung, trao đổi
              chủ động và sắp xếp tệp phụ trách có hệ thống. Những thông tin
              không thể xác định rõ từ ảnh (chẳng hạn ngày giờ từng thao tác,
              nội dung toàn bộ lịch sử chỉnh sửa) được để ở dạng thông tin cần
              bổ sung, không tự tạo dữ liệu.
            </p>
          </div>
        </div>

        {/* Interactive Tool Tabs */}
        <div>
          <h5 className="font-[family-name:var(--font-display)] text-base font-semibold text-[#f5ece0] md:text-lg">
            Các công cụ hợp tác được sử dụng
          </h5>

          <div
            role="tablist"
            aria-label="Chọn công cụ hợp tác"
            className="mt-4 flex flex-wrap items-center gap-2"
          >
            {TOOL_DETAILS.map((tool) => {
              const selected = tool.id === activeTool.id;

              return (
                <button
                  key={tool.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveToolId(tool.id)}
                  className={`h-10 cursor-pointer rounded-full px-4 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    selected
                      ? 'bg-[#f5ece0] text-[#24060d]'
                      : 'border border-[#f5ece0]/22 text-[#f5ece0]/80 hover:border-[#f5ece0]/45 hover:text-[#f5ece0]'
                  }`}
                >
                  {tool.tabLabel}
                </button>
              );
            })}
          </div>

          <div className="mt-6 max-w-4xl border-y border-[#f5ece0]/14 py-6">
            <h6 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#f5ece0]">
              {activeTool.title}
            </h6>

            <p className="mt-1 font-[family-name:var(--font-mono)] text-xs text-[#f5ece0]/60">
              {activeTool.role}
            </p>

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#f5ece0]/82">
              {activeTool.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}

              <p className="border-t border-[#f5ece0]/12 pt-4 text-[#f5ece0]/78">
                <span className="font-semibold text-[#f5ece0]">Hiệu quả:</span>{' '}
                {activeTool.effectiveness}
              </p>
            </div>
          </div>
        </div>

        {/* Evidence Screenshots Gallery */}
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h5 className="font-[family-name:var(--font-display)] text-base font-semibold text-[#f5ece0] md:text-lg">
              Hình ảnh minh chứng thực tế
            </h5>

            <span className="font-[family-name:var(--font-mono)] text-xs text-[#f5ece0]/55 tabular-nums">
              3 ảnh · Nhấn vào ảnh để phóng to
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-3">
            {EVIDENCE_IMAGES.map((item, idx) => (
              <figure key={item.id} className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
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
        </div>

        {/* Weekly Log Table */}
        <div>
          <h5 className="font-[family-name:var(--font-display)] text-base font-semibold text-[#f5ece0] md:text-lg">
            Nhật ký hoạt động cá nhân trong một tuần
          </h5>

          <p className="mt-2 max-w-4xl text-sm leading-relaxed text-[#f5ece0]/72">
            Quy trình làm việc một tuần theo các bước phối hợp bằng ba công cụ
            (cần điền ngày cụ thể và bổ sung ảnh lịch sử hoạt động thực tế nếu
            giảng viên yêu cầu).
          </p>

          <div className="mt-4 w-full overflow-x-auto border-y border-[#f5ece0]/16">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#f5ece0]/20 text-xs font-medium text-[#f5ece0]/65">
                  <th className="w-24 py-3.5 pr-3">Thời điểm</th>
                  <th className="w-[40%] py-3.5 px-3">Hoạt động cá nhân</th>
                  <th className="w-36 py-3.5 px-3">Công cụ</th>
                  <th className="py-3.5 pl-3">Kết quả / đầu ra</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#f5ece0]/12">
                {WEEKLY_LOG.map((row) => (
                  <tr
                    key={row.day}
                    className="align-top transition-colors hover:bg-[#f5ece0]/[0.035]"
                  >
                    <td className="py-3.5 pr-3 font-[family-name:var(--font-mono)] text-xs text-[#f5ece0]/88 whitespace-nowrap">
                      {row.day}
                    </td>

                    <td className="py-3.5 px-3 text-[#f5ece0]/82">
                      {row.activity}
                    </td>

                    <td className="py-3.5 px-3 font-[family-name:var(--font-mono)] text-xs text-[#f5ece0]/72">
                      {row.tool}
                    </td>

                    <td className="py-3.5 pl-3 text-[#f5ece0]/76">
                      {row.output}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Impact & Challenges */}
        <div className="space-y-10 border-t border-[#f5ece0]/14 pt-10">
          <div>
            <h5 className="font-[family-name:var(--font-display)] text-base font-semibold text-[#f5ece0] md:text-lg">
              Phân tích hiệu quả đối với công việc cá nhân
            </h5>

            <div className="mt-4 grid grid-cols-1 gap-6 border-y border-[#f5ece0]/14 py-6 sm:grid-cols-2 lg:grid-cols-4">
              {PERSONAL_IMPACTS.map((item) => (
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

          <div>
            <h5 className="font-[family-name:var(--font-display)] text-base font-semibold text-[#f5ece0] md:text-lg">
              Khó khăn và hướng khắc phục
            </h5>

            <div className="mt-4 w-full overflow-x-auto border-y border-[#f5ece0]/16">
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#f5ece0]/20 text-xs font-medium text-[#f5ece0]/65">
                    <th className="w-[30%] py-3.5 pr-3">
                      Khó khăn có thể gặp
                    </th>
                    <th className="w-[42%] py-3.5 px-3">
                      Cách giải quyết
                    </th>
                    <th className="py-3.5 pl-3">Kết quả mong đợi</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#f5ece0]/12">
                  {CHALLENGES.map((row) => (
                    <tr
                      key={row.issue}
                      className="align-top transition-colors hover:bg-[#f5ece0]/[0.035]"
                    >
                      <td className="py-3.5 pr-3 text-[#f5ece0]/86">
                        {row.issue}
                      </td>

                      <td className="py-3.5 px-3 text-[#f5ece0]/78">
                        {row.solution}
                      </td>

                      <td className="py-3.5 pl-3 text-[#f5ece0]/74">
                        {row.outcome}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Conclusion & Evidence */}
        <div className="grid grid-cols-1 gap-10 border-t border-[#f5ece0]/14 pt-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h5 className="font-[family-name:var(--font-display)] text-base font-semibold text-[#f5ece0] md:text-lg">
              Kết luận và tự đánh giá
            </h5>

            <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#f5ece0]/80">
              <p>
                Qua việc sử dụng Trello, Google Drive và Discord, tôi nhận thấy
                ba công cụ hỗ trợ ba khía cạnh khác nhau nhưng có thể kết hợp
                thành một quy trình làm việc thống nhất: Trello quản lý nhiệm
                vụ, Drive quản lý tài liệu và Discord hỗ trợ trao đổi. Khi thông
                tin được cập nhật đồng bộ, cá nhân có thể chủ động theo dõi công
                việc, phối hợp với thành viên khác và giảm sai sót trong quá
                trình thực hiện dự án.
              </p>

              <p>
                Tôi tự đánh giá rằng việc sử dụng công cụ trực tuyến giúp nâng
                cao kỹ năng tổ chức công việc, giao tiếp và quản lý dữ liệu.
                Trong những dự án tiếp theo, tôi cần chủ động cập nhật trạng
                thái nhiệm vụ thường xuyên hơn, ghi lại nội dung thống nhất sau
                mỗi lần trao đổi và lưu minh chứng ngay khi hoàn thành từng phần
                việc.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <h5 className="font-[family-name:var(--font-display)] text-base font-semibold text-[#f5ece0] md:text-lg">
              Danh mục minh chứng đính kèm
            </h5>

            <ul className="mt-3 divide-y divide-[#f5ece0]/12 border-y border-[#f5ece0]/12 text-sm leading-relaxed text-[#f5ece0]/78">
              {EVIDENCE_LIST.map((item) => (
                <li key={item} className="py-3">
                  {item}
                </li>
              ))}
            </ul>

            <p className="mt-3 text-xs leading-relaxed text-[#f5ece0]/58">
              Lưu ý hoàn thiện trước khi nộp: nên bổ sung ảnh riêng có độ phân
              giải rõ cho từng công cụ (thẻ Trello có người phụ trách và lịch sử
              cập nhật; lịch sử phiên bản trên Drive/Docs; đoạn trao đổi cá nhân
              trên Discord) và điền ngày thực tế nếu cần.
            </p>
          </div>
        </div>
      </div>

      {/* Evidence Lightbox */}
      {activeEvidence && activeImageIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeEvidence.label}: ${activeEvidence.title}`}
          onClick={() => setActiveImageIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#140307]/94 p-4 backdrop-blur-md md:p-8"
        >
          <div
            className="relative flex max-h-[94vh] w-full max-w-5xl flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <span className="font-[family-name:var(--font-mono)] text-xs text-[#f5ece0]/75 tabular-nums">
                {activeEvidence.label} / 0{EVIDENCE_IMAGES.length}
              </span>

              <button
                type="button"
                onClick={() => setActiveImageIndex(null)}
                aria-label="Đóng ảnh"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#f5ece0]/25 text-[#f5ece0] transition-colors hover:border-[#f5ece0]/60"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden border border-[#f5ece0]/15 bg-[#1b040a]">
              <img
                src={activeEvidence.image}
                alt={activeEvidence.alt}
                className="max-h-[72vh] w-auto object-contain"
              />

              <button
                type="button"
                onClick={() =>
                  setActiveImageIndex(
                    (activeImageIndex - 1 + EVIDENCE_IMAGES.length) %
                      EVIDENCE_IMAGES.length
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
                  setActiveImageIndex(
                    (activeImageIndex + 1) % EVIDENCE_IMAGES.length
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
                {activeEvidence.title}
              </p>

              <p className="mt-1 text-sm leading-relaxed text-[#f5ece0]/80">
                {activeEvidence.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}

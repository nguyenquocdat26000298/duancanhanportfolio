import {
  ArrowDownRight,
  Check,
  Copy,
  ExternalLink,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';

const INFOGRAPHIC_SIX_IMAGE = '/assets/aistudio/image_3a82545e.png';

const INTRO_GOALS = [
  'Tìm hiểu chính sách về sử dụng AI trong môi trường đại học.',
  'Thực hành sử dụng AI để hỗ trợ một nhiệm vụ học tập cụ thể.',
  'Phân tích những vấn đề đạo đức khi sử dụng AI.',
  'Xây dựng bộ nguyên tắc cá nhân về sử dụng AI có trách nhiệm.',
  'Nâng cao nhận thức về tính minh bạch và trung thực trong học thuật.',
];

const HSB_POINTS = [
  {
    title: 'Thứ nhất, về tính trung thực học thuật:',
    detail:
      'Người học phải đảm bảo các sản phẩm học thuật phản ánh đúng năng lực và đóng góp của bản thân. Việc sử dụng bài viết, dữ liệu hoặc ý tưởng của người khác mà không trích dẫn phù hợp được xem là đạo văn.',
  },
  {
    title: 'Thứ hai, về hành vi vi phạm:',
    detail:
      'Quy định đề cập đến các hành vi như sao chép nội dung, tạo dữ liệu giả, sử dụng tài liệu không hợp lệ và gian lận trong học tập, nghiên cứu.',
  },
  {
    title: 'Thứ ba, về kiểm tra và giám sát:',
    detail:
      'HSB sử dụng Turnitin để hỗ trợ kiểm tra nội dung trùng lặp đối với văn bản tiếng Việt và tiếng Anh trong các chương trình đào tạo.',
  },
  {
    title: 'Thứ tư, về trách nhiệm của sinh viên:',
    detail:
      'Người học phải tuân thủ các quy định về liêm chính khoa học và pháp luật sở hữu trí tuệ. Việc sử dụng công cụ hỗ trợ không làm mất đi trách nhiệm của người học đối với sản phẩm cuối cùng.',
  },
];

const VINUNI_PRINCIPLES = [
  'AI cần hỗ trợ quá trình học tập chứ không thay thế tư duy và sáng tạo của sinh viên.',
  'Sinh viên phải công khai việc sử dụng AI khi được phép.',
  'Cần ghi nhận công cụ, prompt và cách tích hợp nội dung AI vào bài làm.',
  'Người học có trách nhiệm kiểm chứng thông tin, phát hiện sai lệch và đánh giá tính phù hợp của đầu ra.',
  'Việc sử dụng AI phải tuân thủ yêu cầu cụ thể của giảng viên và từng môn học.',
  'Không được tùy tiện tải tài liệu có bản quyền hoặc thông tin nội bộ lên công cụ AI khi chưa có sự cho phép.',
];

const TASK_GOALS = [
  'Hiểu những lợi ích và hạn chế của AI trong học tập.',
  'Tổng hợp các nguyên tắc sử dụng AI an toàn, hiệu quả.',
  'Xây dựng nội dung có bố cục rõ ràng.',
  'Phát triển khả năng đánh giá và chỉnh sửa thông tin do AI cung cấp.',
];

interface PromptEntry {
  id: string;
  tabLabel: string;
  title: string;
  prompt: string;
  outputIntro?: string;
  outputGroups: { heading?: string; items: string[]; ordered?: boolean }[];
}

const PROMPTS: PromptEntry[] = [
  {
    id: 'prompt-1',
    tabLabel: 'Prompt 1',
    title: 'Prompt 1: Tìm hiểu và tổng hợp kiến thức',
    prompt:
      'Bạn hãy tổng hợp những lợi ích, hạn chế và rủi ro khi sinh viên sử dụng trí tuệ nhân tạo trong học tập đại học. Chia nội dung thành các nhóm rõ ràng, giải thích bằng ngôn ngữ dễ hiểu và đưa ra ví dụ thực tế.',
    outputGroups: [
      {
        heading: 'AI xác định một số lợi ích quan trọng:',
        items: [
          'Giúp tìm kiếm và tổng hợp thông tin nhanh chóng.',
          'Hỗ trợ giải thích các khái niệm khó hiểu.',
          'Gợi ý ý tưởng cho bài tập và dự án.',
          'Hỗ trợ luyện tập ngoại ngữ và kiểm tra ngữ pháp.',
          'Cá nhân hóa quá trình học tập.',
        ],
      },
      {
        heading: 'AI cũng chỉ ra một số hạn chế:',
        items: [
          'Có thể tạo ra thông tin sai lệch.',
          'Có nguy cơ khiến sinh viên phụ thuộc vào công nghệ.',
          'Có thể làm giảm khả năng tự nghiên cứu nếu sử dụng không hợp lý.',
          'Tiềm ẩn rủi ro về quyền riêng tư và dữ liệu cá nhân.',
        ],
      },
    ],
  },
  {
    id: 'prompt-2',
    tabLabel: 'Prompt 2',
    title: 'Prompt 2: Phân tích vấn đề đạo đức',
    prompt:
      'Hãy phân tích ba vấn đề đạo đức khi sử dụng AI trong học thuật: gian lận học tập, quyền sở hữu trí tuệ và ảnh hưởng đến khả năng tư duy độc lập. Với mỗi vấn đề, hãy đưa ra ví dụ và đề xuất cách phòng tránh.',
    outputGroups: [
      {
        heading: 'AI phân tích ba vấn đề đạo đức:',
        items: [
          'Gian lận học tập: Sinh viên sử dụng toàn bộ nội dung AI tạo ra và nộp dưới tên mình mà không có sự đóng góp thực chất.',
          'Quyền sở hữu trí tuệ: Sử dụng tài liệu, hình ảnh hoặc nội dung của người khác mà không xin phép hoặc ghi nhận nguồn phù hợp.',
          'Tư duy độc lập: Phụ thuộc vào câu trả lời của AI có thể khiến sinh viên giảm khả năng tự phân tích và giải quyết vấn đề.',
        ],
      },
    ],
  },
  {
    id: 'prompt-3',
    tabLabel: 'Prompt 3',
    title: 'Prompt 3: Xây dựng nguyên tắc sử dụng AI',
    prompt:
      'Hãy đề xuất 6 nguyên tắc cụ thể giúp sinh viên sử dụng AI có trách nhiệm trong học tập. Các nguyên tắc phải dễ áp dụng, có tính thực tế và đảm bảo tính trung thực học thuật.',
    outputGroups: [
      {
        heading: 'AI đề xuất sáu nguyên tắc:',
        ordered: true,
        items: [
          'Sử dụng AI để hỗ trợ, không thay thế tư duy cá nhân.',
          'Kiểm chứng thông tin trước khi sử dụng.',
          'Công khai việc sử dụng AI khi được yêu cầu.',
          'Không sao chép nguyên văn nội dung AI mà không đánh giá.',
          'Tôn trọng bản quyền và bảo vệ dữ liệu cá nhân.',
          'Chịu trách nhiệm với sản phẩm học thuật cuối cùng.',
        ],
      },
    ],
  },
];

const EVALUATION_CRITERIA = [
  {
    label: 'Về độ chính xác:',
    detail:
      'Đối chiếu những nhận định về chính sách với tài liệu chính thức của các trường đại học và văn bản liên quan.',
  },
  {
    label: 'Về tính đầy đủ:',
    detail:
      'Bổ sung các nội dung còn thiếu như trách nhiệm công khai việc sử dụng AI, vấn đề bảo mật dữ liệu và quyền sở hữu trí tuệ.',
  },
  {
    label: 'Về cách diễn đạt:',
    detail:
      'Chỉnh sửa những câu quá chung chung, sắp xếp lại nội dung theo từng mục để phù hợp với cấu trúc báo cáo.',
  },
  {
    label: 'Về tính ứng dụng:',
    detail:
      'Chuyển những lời khuyên chung thành các nguyên tắc cụ thể mà sinh viên có thể áp dụng trong học tập hằng ngày.',
  },
  {
    label: 'Về nguồn tham khảo:',
    detail:
      'Không sử dụng những tài liệu hoặc đường dẫn do AI đề xuất nếu chưa kiểm tra tính xác thực.',
  },
];

const INTEGRATION_STAGES = [
  {
    stage: 'Giai đoạn 1',
    detail: 'Hỗ trợ hình thành ý tưởng và xác định cấu trúc báo cáo.',
  },
  {
    stage: 'Giai đoạn 2',
    detail: 'Hỗ trợ tổng hợp các vấn đề đạo đức và đề xuất nguyên tắc.',
  },
  {
    stage: 'Giai đoạn 3',
    detail: 'Hỗ trợ rà soát cách trình bày và xây dựng nội dung infographic.',
  },
];

const IP_AVOID_LIST = [
  'Sao chép nội dung học thuật mà không ghi nguồn.',
  'Sử dụng hình ảnh hoặc tài liệu có bản quyền trái phép.',
  'Tải tài liệu nội bộ, dữ liệu cá nhân lên AI khi chưa được phép.',
  'Sử dụng nguồn tham khảo do AI tạo ra nhưng không kiểm chứng.',
];

const POSITIVE_IMPACTS = [
  'Tiết kiệm thời gian tìm kiếm và tổng hợp thông tin.',
  'Tăng khả năng tiếp cận kiến thức.',
  'Hỗ trợ cá nhân hóa việc học.',
  'Khuyến khích người học khám phá những chủ đề mới.',
];

const NEGATIVE_IMPACTS = [
  'Dễ hình thành thói quen phụ thuộc vào câu trả lời có sẵn.',
  'Giảm khả năng tư duy độc lập nếu không tự giải quyết vấn đề.',
  'Khó phân biệt thông tin chính xác và thông tin sai lệch.',
  'Có nguy cơ làm suy giảm kỹ năng viết, nghiên cứu và lập luận nếu lạm dụng.',
];

const PERSONAL_PRINCIPLES = [
  {
    index: '01',
    title: 'Nguyên tắc 1: AI hỗ trợ, không thay thế tư duy.',
    detail:
      'Luôn tự suy nghĩ và xác định hướng giải quyết trước khi yêu cầu AI hỗ trợ. Không giao toàn bộ nhiệm vụ học tập cho công cụ.',
  },
  {
    index: '02',
    title: 'Nguyên tắc 2: Kiểm chứng mọi thông tin.',
    detail:
      'Không mặc nhiên tin tưởng câu trả lời của AI. Luôn kiểm tra số liệu, thông tin và nguồn tham khảo bằng tài liệu đáng tin cậy.',
  },
  {
    index: '03',
    title: 'Nguyên tắc 3: Minh bạch trong sử dụng AI.',
    detail:
      'Chủ động công khai công cụ và phạm vi sử dụng AI khi giảng viên hoặc quy định môn học yêu cầu.',
  },
  {
    index: '04',
    title: 'Nguyên tắc 4: Tôn trọng quyền sở hữu trí tuệ.',
    detail:
      'Không sao chép tài liệu, hình ảnh hoặc ý tưởng của người khác mà không ghi nhận nguồn. Không sử dụng AI để che giấu hành vi đạo văn.',
  },
  {
    index: '05',
    title: 'Nguyên tắc 5: Bảo vệ thông tin cá nhân.',
    detail:
      'Không cung cấp mật khẩu, dữ liệu cá nhân, thông tin nội bộ hoặc tài liệu mật cho các công cụ AI khi chưa được phép.',
  },
  {
    index: '06',
    title: 'Nguyên tắc 6: Chịu trách nhiệm về sản phẩm cuối cùng.',
    detail:
      'Luôn đọc lại, chỉnh sửa và hiểu rõ nội dung trước khi nộp. Chịu trách nhiệm về tính chính xác, trung thực và chất lượng của sản phẩm học thuật.',
  },
];

const INFOGRAPHIC_POINTS = [
  'Kiểm tra quy định của môn học trước khi sử dụng AI.',
  'Dùng AI để hỗ trợ, không thay thế tư duy.',
  'Kiểm chứng thông tin và nguồn tham khảo.',
  'Không nhập dữ liệu mật hoặc dữ liệu cá nhân.',
  'Tự chỉnh sửa và chịu trách nhiệm.',
  'Công khai prompt và mức độ sử dụng AI khi được yêu cầu.',
];

const REFERENCES = [
  {
    text: '1. Trường Quản trị và Kinh doanh – Đại học Quốc gia Hà Nội (2025), Regulations on Academic Integrity, ban hành kèm Quyết định số 62/QĐ-QT&KD-ĐBCL ngày 13/01/2025.',
    url: 'https://www.hsb.edu.vn/recruitment-policy/academic-integrity',
  },
  {
    text: '2. VinUniversity (2024), Guidelines on Student Use of Generative Artificial Intelligence.',
    url: 'https://policy.vinuni.edu.vn/all-policies/guidelines-on-student-use-of-generative-artificial-intelligence/',
  },
  {
    text: '3. Bộ Khoa học và Công nghệ (2026), Từ 15/8, sử dụng AI trong giáo dục phải bảo đảm liêm chính học thuật, ngày 12/08/2026.',
    url: 'https://mst.gov.vn/tu-15-8-su-dung-ai-trong-giao-duc-phai-bao-dam-liem-chinh-hoc-thuat',
  },
  {
    text: '4. OpenAI (2026), ChatGPT [Công cụ trí tuệ nhân tạo tạo sinh]. Công cụ được sử dụng để hỗ trợ xây dựng ý tưởng, tổng hợp nội dung, phân tích và chỉnh sửa báo cáo. Truy cập ngày 20/12/2026.',
    url: 'https://chatgpt.com/',
  },
];

interface LessonSixSectionProps {
  onJumpToProducts?: () => void;
}

export function LessonSixSection({
  onJumpToProducts,
}: LessonSixSectionProps = {}) {
  const [activePromptId, setActivePromptId] = useState(PROMPTS[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activePrompt =
    PROMPTS.find((p) => p.id === activePromptId) ?? PROMPTS[0];

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxOpen]);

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

  const handleCopyPrompt = async (entry: PromptEntry) => {
    try {
      await navigator.clipboard.writeText(entry.prompt);
      setCopiedId(entry.id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Fallback ignored if clipboard permissions are blocked
    }
  };

  return (
    <article id="bai-6" className="scroll-mt-24 py-12">
      {/* Header & Preserved Link */}
      <div className="max-w-4xl">
        <p className="font-[family-name:var(--font-mono)] text-xs text-[#f5ece0]/52 tabular-nums">
          06.
        </p>
        <div className="mt-2 flex flex-wrap items-baseline justify-between gap-4">
          <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-[-0.02em] text-[#f5ece0] md:text-3xl">
            Bài 6: An toàn và trách nhiệm số
          </h3>
          <button
            type="button"
            onClick={scrollToInfographic}
            className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#f5ece0]/90 underline underline-offset-4 decoration-[#f5ece0]/35 transition-colors hover:text-[#f5ece0] hover:decoration-[#f5ece0]"
          >
            <span>Xem Infographic Bài 6</span>
            <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 border-y border-[#f5ece0]/14 py-5">
          <p className="text-[15px] leading-relaxed text-[#f5ece0]/90 md:text-base">
            <span className="font-semibold text-[#f5ece0]">I. Mục tiêu:</span>{' '}
            Phát triển kỹ năng sử dụng AI có trách nhiệm và đạo đức trong học
            tập và nghiên cứu.
          </p>
        </div>
      </div>

      <div className="mt-10 space-y-12">
        {/* II. Mở đầu */}
        <section className="max-w-4xl">
          <h4 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#f5ece0] md:text-xl">
            II. Mở đầu
          </h4>
          <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#f5ece0]/80">
            <p>
              Sự phát triển nhanh chóng của trí tuệ nhân tạo (AI) đã tạo ra
              nhiều thay đổi trong lĩnh vực giáo dục. Các công cụ như ChatGPT,
              Gemini và Copilot có thể hỗ trợ sinh viên tìm kiếm thông tin, tổng
              hợp tài liệu, giải thích kiến thức và xây dựng nội dung học tập.
            </p>
            <p>
              Tuy nhiên, bên cạnh những lợi ích, việc sử dụng AI cũng đặt ra
              nhiều vấn đề liên quan đến đạo đức, tính trung thực học thuật,
              quyền sở hữu trí tuệ và khả năng phát triển tư duy độc lập.
            </p>
            <p className="font-medium text-[#f5ece0]">
              Báo cáo được thực hiện nhằm:
            </p>
            <ul className="space-y-1.5 text-[#f5ece0]/80">
              {INTRO_GOALS.map((goal) => (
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
        </section>

        {/* III. Nghiên cứu chính sách */}
        <section className="space-y-8 border-t border-[#f5ece0]/14 pt-10">
          <h4 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#f5ece0] md:text-xl">
            III. Nghiên cứu chính sách sử dụng AI trong trường đại học
          </h4>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div>
              <h5 className="text-sm font-semibold text-[#f5ece0]">
                1. Nghiên cứu chính sách của Trường Quản trị và Kinh doanh – Đại
                học Quốc gia Hà Nội
              </h5>
              <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#f5ece0]/80">
                <p>
                  Trong phạm vi bài tập, em lựa chọn Trường Quản trị và Kinh
                  doanh (HSB), thuộc Đại học Quốc gia Hà Nội, làm trường đại học
                  tham chiếu.
                </p>
                <p>
                  Theo Quy định về liêm chính học thuật được ban hành kèm Quyết
                  định số 62/QĐ-QT&amp;KD-ĐBCL ngày 13/01/2025, nhà trường nhấn
                  mạnh tính trung thực, trách nhiệm và sự minh bạch trong hoạt
                  động học tập, giảng dạy và nghiên cứu khoa học.
                </p>
              </div>
              <dl className="mt-4 divide-y divide-[#f5ece0]/12 border-y border-[#f5ece0]/12 text-sm">
                {HSB_POINTS.map((item) => (
                  <div key={item.title} className="py-3">
                    <dt className="font-semibold text-[#f5ece0]">
                      {item.title}
                    </dt>
                    <dd className="mt-1 leading-relaxed text-[#f5ece0]/78">
                      {item.detail}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-sm leading-relaxed text-[#f5ece0]/76">
                Nhà trường cũng quy định các hình thức xử lý tùy theo mức độ vi
                phạm, có thể bao gồm trừ điểm, hủy kết quả bài tập hoặc yêu cầu
                thực hiện lại sản phẩm học thuật.
              </p>
            </div>

            <div>
              <h5 className="text-sm font-semibold text-[#f5ece0]">
                2. So sánh với chính sách của VinUniversity
              </h5>
              <p className="mt-3 text-sm leading-relaxed text-[#f5ece0]/80">
                VinUniversity có hướng dẫn riêng về việc sử dụng trí tuệ nhân
                tạo tạo sinh trong học tập. Một số nguyên tắc nổi bật:
              </p>
              <ul className="mt-4 divide-y divide-[#f5ece0]/12 border-y border-[#f5ece0]/12 text-sm leading-relaxed text-[#f5ece0]/80">
                {VINUNI_PRINCIPLES.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 py-3">
                    <span
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#f5ece0]/50"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="max-w-4xl border-t border-[#f5ece0]/14 pt-6">
            <h5 className="text-sm font-semibold text-[#f5ece0]">
              3. Nhận xét và đánh giá cá nhân
            </h5>
            <div className="mt-2.5 space-y-2.5 text-sm leading-relaxed text-[#f5ece0]/80">
              <p>
                Qua nghiên cứu, em nhận thấy các trường đại học đều hướng đến
                việc sử dụng AI như một công cụ hỗ trợ thay vì phương tiện thay
                thế hoàn toàn năng lực của sinh viên.
              </p>
              <p>
                HSB nhấn mạnh quy định về liêm chính học thuật, đạo văn và trách
                nhiệm của người học. Trong khi đó, VinUniversity trình bày cụ
                thể hơn các nguyên tắc sử dụng AI tạo sinh, đặc biệt là việc
                công khai prompt, kiểm chứng thông tin và bảo vệ quyền sở hữu
                trí tuệ.
              </p>
              <p>
                Theo em, cách tiếp cận phù hợp nhất là kết hợp cả hai: vừa có
                quy định rõ ràng để ngăn chặn gian lận, vừa khuyến khích sinh
                viên khai thác AI một cách sáng tạo và có trách nhiệm.
              </p>
              <p>
                Ngoài ra, theo thông tin về Thông tư 49/2026/TT-BGDĐT được Bộ
                Khoa học và Công nghệ công bố, việc sử dụng AI để gian lận trong
                học tập, kiểm tra, đánh giá và nghiên cứu được xác định là vi
                phạm liêm chính học thuật. Điều này cho thấy trách nhiệm sử dụng
                AI đang ngày càng được chú trọng trong hệ thống giáo dục Việt
                Nam.
              </p>
            </div>
          </div>
        </section>

        {/* IV. Thực hiện nhiệm vụ với AI */}
        <section className="space-y-8 border-t border-[#f5ece0]/14 pt-10">
          <div className="max-w-4xl">
            <h4 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#f5ece0] md:text-xl">
              IV. Thực hiện nhiệm vụ học tập với sự hỗ trợ của AI
            </h4>

            <div className="mt-4">
              <h5 className="text-sm font-semibold text-[#f5ece0]">
                1. Lựa chọn nhiệm vụ
              </h5>
              <p className="mt-2 text-sm leading-relaxed text-[#f5ece0]/80">
                Nhiệm vụ được lựa chọn là: Tổng hợp tài liệu và xây dựng nội
                dung học tập về chủ đề sử dụng AI có trách nhiệm trong môi
                trường đại học.{' '}
                <span className="font-[family-name:var(--font-mono)] text-xs text-[#f5ece0]/70">
                  Công cụ sử dụng: ChatGPT.
                </span>
              </p>
              <ul className="mt-3 grid grid-cols-1 gap-2 text-sm text-[#f5ece0]/78 sm:grid-cols-2">
                {TASK_GOALS.map((goal) => (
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
          </div>

          {/* 2 & 3 Interactive Prompts & AI Outputs */}
          <div>
            <h5 className="text-sm font-semibold text-[#f5ece0]">
              2 &amp; 3. Các prompt đã sử dụng và đầu ra của AI
            </h5>

            <div
              role="tablist"
              aria-label="Chọn prompt"
              className="mt-4 flex flex-wrap items-center gap-2"
            >
              {PROMPTS.map((entry) => {
                const selected = entry.id === activePrompt.id;
                return (
                  <button
                    key={entry.id}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    onClick={() => setActivePromptId(entry.id)}
                    className={`h-10 cursor-pointer rounded-full px-4 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      selected
                        ? 'bg-[#f5ece0] text-[#24060d]'
                        : 'border border-[#f5ece0]/22 text-[#f5ece0]/80 hover:border-[#f5ece0]/45 hover:text-[#f5ece0]'
                    }`}
                  >
                    {entry.tabLabel}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 max-w-4xl border-y border-[#f5ece0]/14 py-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h6 className="font-[family-name:var(--font-display)] text-base font-semibold text-[#f5ece0]">
                  {activePrompt.title}
                </h6>
                <button
                  type="button"
                  onClick={() => handleCopyPrompt(activePrompt)}
                  className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-[#f5ece0]/22 px-3 text-xs font-medium text-[#f5ece0]/85 transition-colors hover:border-[#f5ece0]/55 hover:text-[#f5ece0]"
                >
                  {copiedId === activePrompt.id ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Đã sao chép</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Sao chép prompt</span>
                    </>
                  )}
                </button>
              </div>

              <blockquote className="mt-3 border-l-2 border-[#f5ece0]/35 bg-[#1b040a]/60 px-4 py-3 text-sm leading-relaxed text-[#f5ece0]/88">
                &ldquo;{activePrompt.prompt}&rdquo;
              </blockquote>

              <div className="mt-5 space-y-4">
                {activePrompt.outputGroups.map((group, gIdx) => (
                  <div key={gIdx}>
                    {group.heading && (
                      <p className="text-xs font-semibold text-[#f5ece0]/90">
                        {group.heading}
                      </p>
                    )}
                    {group.ordered ? (
                      <ol className="mt-2 space-y-1.5 text-sm leading-relaxed text-[#f5ece0]/80">
                        {group.items.map((item, idx) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span className="font-[family-name:var(--font-mono)] text-xs text-[#f5ece0]/55 tabular-nums">
                              {idx + 1}.
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ol>
                    ) : (
                      <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-[#f5ece0]/80">
                        {group.items.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#f5ece0]/50"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 4, 5, 6 Evaluation, Integration & Disclosure */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div>
              <h5 className="text-sm font-semibold text-[#f5ece0]">
                4. Đánh giá và chỉnh sửa đầu ra của AI
              </h5>
              <p className="mt-2 text-sm leading-relaxed text-[#f5ece0]/76">
                Sau khi nhận được kết quả, em không sử dụng toàn bộ nội dung AI
                tạo ra một cách máy móc mà tiến hành đánh giá theo các tiêu chí:
              </p>
              <dl className="mt-3 divide-y divide-[#f5ece0]/12 border-y border-[#f5ece0]/12 text-sm">
                {EVALUATION_CRITERIA.map((item) => (
                  <div key={item.label} className="py-2.5">
                    <dt className="font-semibold text-[#f5ece0]">
                      {item.label}
                    </dt>
                    <dd className="mt-0.5 text-[#f5ece0]/78">{item.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="space-y-6">
              <div>
                <h5 className="text-sm font-semibold text-[#f5ece0]">
                  5. Cách tích hợp đầu ra AI vào sản phẩm cuối cùng
                </h5>
                <div className="mt-3 space-y-2.5 border-y border-[#f5ece0]/12 py-3 text-sm">
                  {INTEGRATION_STAGES.map((item) => (
                    <p key={item.stage} className="text-[#f5ece0]/80">
                      <span className="font-[family-name:var(--font-mono)] text-xs font-medium text-[#f5ece0]">
                        {item.stage}:
                      </span>{' '}
                      {item.detail}
                    </p>
                  ))}
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#f5ece0]/72">
                  Phần lựa chọn tài liệu, kiểm chứng thông tin, đánh giá nội
                  dung và chịu trách nhiệm về sản phẩm cuối cùng thuộc về người
                  học.
                </p>
              </div>

              <div>
                <h5 className="text-sm font-semibold text-[#f5ece0]">
                  6. Công khai việc sử dụng AI
                </h5>
                <blockquote className="mt-2.5 border-l-2 border-[#f5ece0]/35 bg-[#1b040a]/60 px-4 py-3 text-sm leading-relaxed text-[#f5ece0]/82">
                  &ldquo;Công cụ ChatGPT được sử dụng để hỗ trợ tìm kiếm ý
                  tưởng, xây dựng dàn ý, tổng hợp các vấn đề đạo đức và đề xuất
                  nội dung cho báo cáo. Các kết quả do AI tạo ra đã được người
                  học xem xét, chỉnh sửa và đối chiếu với tài liệu tham khảo. AI
                  không thay thế hoàn toàn quá trình nghiên cứu và đánh giá của
                  người học. Người học chịu trách nhiệm về nội dung cuối cùng
                  của báo cáo.&rdquo;
                </blockquote>
              </div>
            </div>
          </div>
        </section>

        {/* V. Phân tích vấn đề đạo đức */}
        <section className="space-y-8 border-t border-[#f5ece0]/14 pt-10">
          <h4 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#f5ece0] md:text-xl">
            V. Phân tích các vấn đề đạo đức khi sử dụng AI trong học thuật
          </h4>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div>
              <h5 className="text-sm font-semibold text-[#f5ece0]">
                1. Ranh giới giữa hỗ trợ hợp lý và gian lận học thuật
              </h5>
              <div className="mt-2.5 space-y-2.5 text-sm leading-relaxed text-[#f5ece0]/80">
                <p>
                  AI có thể hỗ trợ sinh viên giải thích kiến thức, gợi ý ý
                  tưởng, kiểm tra lỗi ngữ pháp và xây dựng dàn ý. Đây là những
                  hình thức hỗ trợ hợp lý nếu được giảng viên cho phép.
                </p>
                <p>
                  Ngược lại, việc yêu cầu AI hoàn thành toàn bộ bài luận, sau đó
                  nộp sản phẩm như công sức nghiên cứu của bản thân mà không
                  công khai việc sử dụng AI có thể bị xem là gian lận học thuật.
                </p>
                <p>
                  Ví dụ: Sinh viên có thể sử dụng ChatGPT để giải thích một khái
                  niệm khó trong môn học. Tuy nhiên, nếu sử dụng AI để làm toàn
                  bộ bài kiểm tra cá nhân khi giảng viên không cho phép thì hành
                  vi này vi phạm quy định học tập.
                </p>
                <p className="text-[#f5ece0]/88">
                  Theo em, ranh giới quan trọng nằm ở mục đích sử dụng, mức độ
                  đóng góp thực tế của người học và quy định cụ thể của từng
                  nhiệm vụ.
                </p>
              </div>
            </div>

            <div>
              <h5 className="text-sm font-semibold text-[#f5ece0]">
                2. Quyền sở hữu trí tuệ và trích dẫn
              </h5>
              <div className="mt-2.5 space-y-2.5 text-sm leading-relaxed text-[#f5ece0]/80">
                <p>
                  AI có thể tạo ra nội dung dựa trên những mẫu dữ liệu đã học,
                  nhưng điều đó không có nghĩa người dùng được phép tùy ý sử
                  dụng mọi tài liệu của người khác. Những hành vi cần tránh:
                </p>
                <ul className="space-y-1.5 text-[#f5ece0]/78">
                  {IP_AVOID_LIST.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#f5ece0]/50"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="pt-1 text-[#f5ece0]/86">
                  Theo em, sinh viên cần phân biệt rõ giữa việc công khai sử
                  dụng AI và việc trích dẫn tài liệu học thuật. Khai báo ChatGPT
                  không thay thế việc trích dẫn tác giả của tài liệu gốc.
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-[#f5ece0]/14 pt-6">
            <h5 className="text-sm font-semibold text-[#f5ece0]">
              3. Tác động đến quá trình học tập và phát triển kỹ năng
            </h5>
            <div className="mt-4 grid grid-cols-1 gap-6 border-y border-[#f5ece0]/12 py-5 md:grid-cols-2">
              <div>
                <p className="font-[family-name:var(--font-mono)] text-xs font-medium text-[#f5ece0]">
                  Tác động tích cực
                </p>
                <ul className="mt-2.5 space-y-1.5 text-sm text-[#f5ece0]/80">
                  {POSITIVE_IMPACTS.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#f5ece0]/50"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-[family-name:var(--font-mono)] text-xs font-medium text-[#f5ece0]">
                  Tác động tiêu cực
                </p>
                <ul className="mt-2.5 space-y-1.5 text-sm text-[#f5ece0]/80">
                  {NEGATIVE_IMPACTS.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#f5ece0]/50"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="mt-3 max-w-4xl text-sm leading-relaxed text-[#f5ece0]/80">
              Theo quan điểm cá nhân, AI chỉ thực sự có giá trị khi giúp sinh
              viên hiểu vấn đề sâu hơn và cải thiện năng lực của bản thân. Nếu
              sử dụng AI để né tránh việc học, công cụ này có thể đem lại lợi
              ích trước mắt nhưng gây ảnh hưởng tiêu cực về lâu dài.
            </p>
          </div>
        </section>

        {/* VI. Bộ nguyên tắc cá nhân */}
        <section className="space-y-5 border-t border-[#f5ece0]/14 pt-10">
          <h4 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#f5ece0] md:text-xl">
            VI. Bộ nguyên tắc cá nhân về sử dụng AI có trách nhiệm
          </h4>
          <div className="grid grid-cols-1 gap-6 border-y border-[#f5ece0]/14 py-6 sm:grid-cols-2 lg:grid-cols-3">
            {PERSONAL_PRINCIPLES.map((item) => (
              <div key={item.index}>
                <p className="font-[family-name:var(--font-mono)] text-[11px] text-[#f5ece0]/55 tabular-nums">
                  {item.index}.
                </p>
                <p className="mt-1 text-sm font-semibold text-[#f5ece0]">
                  {item.title}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#f5ece0]/76">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
          <p className="max-w-4xl text-sm leading-relaxed text-[#f5ece0]/76">
            Những nguyên tắc này không chỉ giúp hạn chế các hành vi vi phạm mà
            còn đảm bảo AI trở thành công cụ hỗ trợ phát triển năng lực lâu dài.
          </p>
        </section>

        {/* VII. Thiết kế Infographic */}
        <section className="grid grid-cols-1 gap-8 border-t border-[#f5ece0]/14 pt-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <h4 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#f5ece0] md:text-xl">
              VII. Thiết kế Infographic
            </h4>
            <p className="mt-3 text-sm font-medium text-[#f5ece0]/92">
              &ldquo;SỬ DỤNG AI CÓ TRÁCH NHIỆM TRONG HỌC THUẬT&rdquo;
            </p>
            <ol className="mt-4 divide-y divide-[#f5ece0]/12 border-y border-[#f5ece0]/12 text-sm text-[#f5ece0]/82">
              {INFOGRAPHIC_POINTS.map((point, idx) => (
                <li key={point} className="flex items-start gap-3 py-2.5">
                  <span className="font-[family-name:var(--font-mono)] text-xs text-[#f5ece0]/55 tabular-nums">
                    0{idx + 1}.
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-sm leading-relaxed text-[#f5ece0]/78">
              Infographic sử dụng tông màu xanh dương, vàng và trắng để tạo cảm
              giác hiện đại, phù hợp với chủ đề công nghệ và giáo dục. Các biểu
              tượng minh họa giúp người xem dễ ghi nhớ các nguyên tắc quan
              trọng.
            </p>
            <p className="mt-2.5 text-sm text-[#f5ece0]/88">
              <span className="font-semibold text-[#f5ece0]">
                Thông điệp chính:
              </span>{' '}
              &ldquo;AI là trợ lý – Tư duy và trách nhiệm là của bạn!&rdquo;
            </p>
            <button
              type="button"
              onClick={scrollToInfographic}
              className="mt-4 inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#f5ece0]/90 underline underline-offset-4 decoration-[#f5ece0]/35 transition-colors hover:text-[#f5ece0] hover:decoration-[#f5ece0]"
            >
              <span>Xem Infographic Bài 6</span>
              <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <figure className="lg:col-span-5">
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Phóng to Infographic Bài 6"
              className="group w-full cursor-pointer text-left focus-visible:outline-offset-4"
            >
              <div className="overflow-hidden border border-[#f5ece0]/18 bg-[#1b040a] p-2 transition-colors hover:border-[#f5ece0]/45">
                <img
                  src={INFOGRAPHIC_SIX_IMAGE}
                  alt="Infographic: Sử dụng AI có trách nhiệm trong học thuật"
                  className="h-auto w-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.015]"
                />
              </div>
              <figcaption className="mt-2.5 flex items-center justify-between text-xs text-[#f5ece0]/62">
                <span>Infographic Bài 6</span>
                <span className="font-[family-name:var(--font-mono)] text-[11px]">
                  Nhấn để phóng to
                </span>
              </figcaption>
            </button>
          </figure>
        </section>

        {/* VIII. Kết luận & IX. Tài liệu tham khảo */}
        <section className="grid grid-cols-1 gap-10 border-t border-[#f5ece0]/14 pt-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h4 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#f5ece0] md:text-xl">
              VIII. Kết luận
            </h4>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#f5ece0]/80">
              <p>
                Qua quá trình nghiên cứu và thực hành, em nhận thấy trí tuệ nhân
                tạo là một công cụ có tiềm năng lớn trong giáo dục và nghiên cứu
                khoa học. AI giúp sinh viên tiếp cận kiến thức nhanh chóng, tiết
                kiệm thời gian và hỗ trợ giải quyết nhiều nhiệm vụ học tập.
              </p>
              <p>
                Tuy nhiên, việc sử dụng AI cần đi kèm với trách nhiệm, tính minh
                bạch và sự trung thực. Người học không nên phụ thuộc hoàn toàn
                vào nội dung do AI tạo ra mà cần chủ động kiểm chứng, đánh giá
                và phát triển quan điểm cá nhân.
              </p>
              <p>
                Bản thân em nhận thức rằng việc sử dụng AI đúng cách không chỉ
                giúp nâng cao hiệu quả học tập mà còn góp phần hình thành tư duy
                phản biện, kỹ năng số và ý thức trách nhiệm trong môi trường học
                thuật.
              </p>
              <p className="border-t border-[#f5ece0]/12 pt-3 text-[#f5ece0]/90">
                <span className="font-semibold text-[#f5ece0]">
                  Thông điệp kết luận:
                </span>{' '}
                AI có thể hỗ trợ tạo ra tri thức, nhưng tư duy, sự trung thực và
                trách nhiệm vẫn phải thuộc về con người.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <h4 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#f5ece0] md:text-xl">
              IX. Tài liệu tham khảo
            </h4>
            <ul className="mt-3 divide-y divide-[#f5ece0]/12 border-y border-[#f5ece0]/12 text-xs leading-relaxed text-[#f5ece0]/78">
              {REFERENCES.map((ref) => (
                <li key={ref.url} className="py-3">
                  <p>{ref.text}</p>
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 break-all text-[#f5ece0]/85 underline underline-offset-4 decoration-[#f5ece0]/30 transition-colors hover:text-[#f5ece0] hover:decoration-[#f5ece0]"
                  >
                    <span>{ref.url}</span>
                    <ExternalLink
                      className="h-3 w-3 shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      {/* Infographic Lightbox */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Infographic Bài 6"
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#140307]/94 p-6 backdrop-blur-md"
        >
          <div
            className="relative flex max-h-[92vh] max-w-4xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Đóng ảnh"
              className="absolute -top-11 right-0 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#f5ece0]/25 text-[#f5ece0] transition-colors hover:border-[#f5ece0]/60"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={INFOGRAPHIC_SIX_IMAGE}
              alt="Infographic: Sử dụng AI có trách nhiệm trong học thuật"
              className="max-h-[84vh] w-auto border border-[#f5ece0]/15 object-contain"
            />
            <p className="mt-3 font-[family-name:var(--font-display)] text-base font-medium text-[#f5ece0]">
              Infographic Bài 6 — Sử dụng AI có trách nhiệm trong học thuật
            </p>
          </div>
        </div>
      )}
    </article>
  );
}

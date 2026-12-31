import { Check, Copy } from 'lucide-react';
import { useState } from 'react';

interface PromptVariant {
  level: 'Cơ bản' | 'Cải tiến' | 'Nâng cao';
  prompt: string;
  comment: string;
}

interface TaskGroup {
  id: string;
  shortLabel: string;
  title: string;
  contextLabel: string;
  context: string;
  variants: PromptVariant[];
}

const PROMPT_TASKS: TaskGroup[] = [
  {
    id: 'task-1',
    shortLabel: 'Tác vụ 1: Tóm tắt',
    title: '1. Tác vụ 1 – Tóm tắt một tài liệu học thuật',
    contextLabel: 'Tình huống',
    context:
      'Người học có một bài báo/đoạn tài liệu về công nghệ GaN và cần nắm nhanh mục tiêu, phương pháp, kết quả và hạn chế.',
    variants: [
      {
        level: 'Cơ bản',
        prompt:
          'Hãy tóm tắt tài liệu sau về GaN trong điện tử công suất: [dán tài liệu].',
        comment:
          'Yêu cầu ngắn, dễ sử dụng nhưng chưa quy định độ dài, cấu trúc hoặc nội dung cần ưu tiên.',
      },
      {
        level: 'Cải tiến',
        prompt:
          'Bạn là trợ lý học thuật. Hãy tóm tắt tài liệu sau trong 200–250 từ bằng tiếng Việt. Chia thành 4 mục: (1) vấn đề nghiên cứu và mục tiêu; (2) phương pháp; (3) kết quả chính; (4) hạn chế và hướng nghiên cứu tiếp theo. Giữ nguyên các thuật ngữ kỹ thuật quan trọng, không tự thêm dữ kiện ngoài tài liệu. Nếu tài liệu không nêu thông tin nào, hãy ghi rõ ‘không đề cập’. Tài liệu: [dán tài liệu].',
        comment:
          'Bổ sung vai trò, ngôn ngữ, độ dài, cấu trúc, nguyên tắc chống bịa và cách xử lý thông tin thiếu.',
      },
      {
        level: 'Nâng cao',
        prompt:
          'Đóng vai giảng viên hướng dẫn nghiên cứu trong lĩnh vực bán dẫn công suất. Hãy đọc tài liệu được cung cấp và tạo bản tóm tắt phục vụ sinh viên năm đầu. Trước khi viết, xác định câu hỏi nghiên cứu, loại nghiên cứu và các kết quả có bằng chứng trực tiếp trong văn bản. Trình bày kết quả cuối cùng theo bảng gồm: Thành phần – Nội dung – Bằng chứng/trích đoạn ngắn từ tài liệu. Sau bảng, viết đoạn tổng kết 120–150 từ và nêu 3 điều người học cần ghi nhớ. Ví dụ định dạng: ‘Mục tiêu | Đánh giá tổn hao đóng cắt của transistor GaN | Tác giả đo/so sánh…’. Không suy đoán khi thiếu dữ liệu; phân biệt rõ kết quả của tác giả với nhận xét của bạn. Tài liệu: [dán tài liệu].',
        comment:
          'Kết hợp role prompting, hướng dẫn quy trình phân tích, few-shot về định dạng đầu ra và yêu cầu dẫn bằng chứng; không yêu cầu mô hình tiết lộ suy nghĩ nội bộ.',
      },
    ],
  },
  {
    id: 'task-2',
    shortLabel: 'Tác vụ 2: Giải thích',
    title: '2. Tác vụ 2 – Giải thích một khái niệm phức tạp',
    contextLabel: 'Khái niệm được chọn',
    context:
      'Vì sao GaN được gọi là vật liệu bán dẫn vùng cấm rộng và lợi thế này có ý nghĩa gì trong linh kiện công suất?',
    variants: [
      {
        level: 'Cơ bản',
        prompt:
          'Giải thích vật liệu bán dẫn vùng cấm rộng và liên hệ với GaN.',
        comment:
          'Có thể nhận được câu trả lời khái quát nhưng mức độ và cách diễn đạt chưa được kiểm soát.',
      },
      {
        level: 'Cải tiến',
        prompt:
          'Hãy giải thích khái niệm ‘vùng cấm rộng’ trong vật lý bán dẫn cho sinh viên mới học điện tử. Trình bày theo thứ tự: định nghĩa vùng cấm; so sánh định tính GaN với silicon; ảnh hưởng đến điện trường đánh thủng, nhiệt độ và tổn hao; ví dụ ứng dụng trong bộ nguồn. Dùng ngôn ngữ đơn giản, giải thích thuật ngữ ngay khi xuất hiện và kết thúc bằng 3 ý chính. Không đưa ra số liệu nếu không chắc chắn nguồn.',
        comment:
          'Xác định đối tượng, trình tự, mức độ chi tiết và yêu cầu kết thúc giúp nội dung sư phạm hơn.',
      },
      {
        level: 'Nâng cao',
        prompt:
          'Bạn là giảng viên môn Linh kiện bán dẫn. Hãy dạy khái niệm ‘vùng cấm rộng’ theo phương pháp từ trực quan đến kỹ thuật cho sinh viên năm nhất. Cấu trúc: (1) ví dụ/ẩn dụ đời thường và nêu rõ giới hạn của phép so sánh; (2) định nghĩa chính xác; (3) so sánh GaN và Si trong bảng với các thuộc tính: độ rộng vùng cấm, điện trường đánh thủng tới hạn, khả năng làm việc ở tần số cao; (4) giải thích chuỗi nguyên nhân–kết quả từ đặc tính vật liệu đến lợi ích của bộ biến đổi; (5) một ví dụ ứng dụng; (6) 2 câu hỏi kiểm tra hiểu biết kèm đáp án. Ví dụ cách giải thích: ‘Vùng cấm là năng lượng cần thiết để electron chuyển từ vùng hóa trị lên vùng dẫn’. Phân biệt rõ xu hướng vật lý với thông số cụ thể; nếu nêu số liệu, ghi nguồn hoặc đánh dấu cần kiểm chứng.',
        comment:
          'Áp dụng role prompting, scaffolding (từ dễ đến khó), ví dụ mẫu few-shot và kiểm soát độ chính xác của số liệu.',
      },
    ],
  },
  {
    id: 'task-3',
    shortLabel: 'Tác vụ 3: Ôn tập',
    title: '3. Tác vụ 3 – Tạo bộ câu hỏi ôn tập',
    contextLabel: 'Tình huống',
    context:
      'Sau khi học về GaN HEMT và ứng dụng trong điện tử công suất, sinh viên cần câu hỏi để tự kiểm tra kiến thức.',
    variants: [
      {
        level: 'Cơ bản',
        prompt: 'Tạo câu hỏi ôn tập về GaN trong điện tử công suất.',
        comment:
          'Chưa xác định số lượng, dạng câu hỏi, độ khó hoặc đáp án nên kết quả có thể thiếu cân đối.',
      },
      {
        level: 'Cải tiến',
        prompt:
          'Tạo 10 câu hỏi ôn tập về GaN trong điện tử công suất cho sinh viên đại học: 5 câu trắc nghiệm, 3 câu trả lời ngắn và 2 câu vận dụng. Bao phủ các nội dung: vùng cấm rộng, GaN HEMT, ưu điểm so với Si, tổn hao đóng cắt và thách thức khi thiết kế mạch. Sắp xếp từ dễ đến khó, cung cấp đáp án và giải thích ngắn sau phần câu hỏi.',
        comment:
          'Quy định số lượng, loại câu, phạm vi kiến thức và độ khó giúp bộ câu hỏi cân đối hơn.',
      },
      {
        level: 'Nâng cao',
        prompt:
          'Bạn là giảng viên thiết kế đề kiểm tra môn Điện tử công suất. Hãy tạo bộ ôn tập 12 câu về GaN, dành cho sinh viên đã học kiến thức bán dẫn cơ bản. Phân bố: 4 câu nhận biết, 4 câu thông hiểu, 3 câu vận dụng và 1 câu phân tích tình huống; gồm 8 trắc nghiệm 4 lựa chọn và 4 câu tự luận ngắn. Mỗi câu phải kiểm tra một mục tiêu học tập cụ thể, tránh lặp ý và tránh phương án nhiễu vô lý. Sau câu hỏi, lập đáp án riêng kèm giải thích, mức độ khó và chủ đề kiến thức. Ví dụ câu vận dụng: ‘Vì sao tốc độ đóng cắt cao của GaN có thể giúp giảm kích thước một số phần tử thụ động trong bộ nguồn?’. Cuối cùng, kiểm tra lại để bảo đảm chỉ có một đáp án đúng cho mỗi câu trắc nghiệm.',
        comment:
          'Kết hợp vai trò chuyên môn, phân tầng Bloom, ràng buộc cấu trúc, few-shot và bước tự rà soát chất lượng.',
      },
    ],
  },
];

const COMPARISON_ROWS = [
  {
    task: 'Tóm tắt',
    level: 'Cơ bản',
    output: 'Tóm tắt tổng quát, độ dài và trọng tâm thay đổi theo tài liệu.',
    pros: 'Nhanh, ít thao tác.',
    cons: 'Có thể bỏ sót phương pháp/hạn chế; khó kiểm chứng.',
  },
  {
    task: 'Tóm tắt',
    level: 'Cải tiến',
    output: 'Tóm tắt theo 4 mục, có giới hạn từ và ghi rõ phần thiếu.',
    pros: 'Có cấu trúc, dễ học.',
    cons: 'Chưa bắt buộc chỉ ra bằng chứng cụ thể.',
  },
  {
    task: 'Tóm tắt',
    level: 'Nâng cao',
    output: 'Bảng bằng chứng, tổng kết và ý ghi nhớ.',
    pros: 'Dễ đối chiếu với văn bản gốc, giảm suy diễn.',
    cons: 'Prompt dài; cần cung cấp tài liệu đầy đủ.',
  },
  {
    task: 'Giải thích',
    level: 'Cơ bản',
    output: 'Định nghĩa và giải thích khái quát.',
    pros: 'Dễ hỏi.',
    cons: 'Có thể quá hàn lâm hoặc quá sơ lược.',
  },
  {
    task: 'Giải thích',
    level: 'Cải tiến',
    output: 'Giải thích theo trình tự, có so sánh và ví dụ.',
    pros: 'Phù hợp người mới học.',
    cons: 'Có thể vẫn thiếu kiểm tra mức độ hiểu.',
  },
  {
    task: 'Giải thích',
    level: 'Nâng cao',
    output: 'Bài giảng có ví dụ, bảng so sánh và câu hỏi kiểm tra.',
    pros: 'Có tính sư phạm, nhiều lớp kiến thức.',
    cons: 'Có nguy cơ đưa số liệu sai nếu không kiểm chứng.',
  },
  {
    task: 'Ôn tập',
    level: 'Cơ bản',
    output: 'Danh sách câu hỏi không đồng đều.',
    pros: 'Tạo nhanh.',
    cons: 'Thiếu đáp án, độ khó và phạm vi.',
  },
  {
    task: 'Ôn tập',
    level: 'Cải tiến',
    output: 'Bộ câu hỏi đa dạng, có đáp án.',
    pros: 'Bao phủ chủ đề rõ hơn.',
    cons: 'Chưa gắn từng câu với mục tiêu học tập.',
  },
  {
    task: 'Ôn tập',
    level: 'Nâng cao',
    output: 'Câu hỏi phân tầng, đáp án giải thích và tự rà soát.',
    pros: 'Có thể dùng tự kiểm tra có hệ thống.',
    cons: 'Cần giáo viên/người học rà soát đáp án chuyên môn.',
  },
];

const EFFECTIVENESS_REASONS = [
  'Rõ mục tiêu: mô hình hiểu chính xác người dùng muốn tóm tắt, giảng giải hay kiểm tra kiến thức.',
  'Có ngữ cảnh và đối tượng: cùng một nội dung nhưng cách giải thích cho sinh viên năm nhất khác với chuyên gia.',
  'Có ràng buộc đầu ra: độ dài, số lượng, bảng biểu, tiêu đề và thứ tự trình bày giúp giảm câu trả lời lan man.',
  'Có tiêu chí chất lượng: yêu cầu nêu bằng chứng, không tự bịa, đánh dấu phần thiếu và kiểm tra đáp án giúp tăng khả năng kiểm soát.',
  'Kỹ thuật nâng cao được dùng đúng chỗ: role prompting định hướng vai trò; few-shot minh họa định dạng mong muốn; chia nhiệm vụ thành bước giúp mô hình xử lý có hệ thống. Nên yêu cầu tóm tắt các bước và căn cứ chính, không yêu cầu tiết lộ suy nghĩ nội bộ.',
  'Prompt quá dài hoặc chứa yêu cầu mâu thuẫn có thể làm giảm hiệu quả. Cần ưu tiên những chỉ dẫn thực sự liên quan đến mục tiêu.',
];

const PROMPT_PRINCIPLES = [
  'Bắt đầu bằng động từ hành động cụ thể: tóm tắt, so sánh, giải thích, phân loại, tạo câu hỏi.',
  'Nêu rõ vai trò và người đọc khi điều đó ảnh hưởng đến độ sâu hoặc giọng văn.',
  'Cung cấp tài liệu, dữ kiện và bối cảnh cần thiết; không yêu cầu AI đoán phần thông tin còn thiếu.',
  'Chỉ định định dạng đầu ra: bảng, gạch đầu dòng, số câu, số từ, cấu trúc các mục.',
  'Đưa ví dụ mẫu ngắn khi cần mô hình bắt chước một định dạng hoặc phong cách cụ thể.',
  'Yêu cầu nêu giả định, giới hạn và nguồn cần kiểm chứng; kiểm tra lại dữ kiện quan trọng bằng tài liệu gốc.',
  'Chia nhiệm vụ lớn thành các bước nhỏ; sau câu trả lời đầu tiên, tiếp tục yêu cầu chỉnh sửa hoặc đào sâu phần chưa đạt.',
  'Không sao chép nguyên văn câu trả lời AI mà không kiểm tra. Người học chịu trách nhiệm về độ chính xác và tính trung thực học thuật.',
];

const EVIDENCE_SLOTS = [
  'Ảnh 1: Tác vụ tóm tắt – lần lượt chạy prompt cơ bản, cải tiến và nâng cao; chụp prompt và phần đầu kết quả.',
  'Ảnh 2: Tác vụ giải thích khái niệm – chụp prompt và câu trả lời, đặc biệt phần so sánh GaN với Si.',
  'Ảnh 3: Tác vụ tạo câu hỏi ôn tập – chụp bộ câu hỏi và đáp án do ChatGPT tạo.',
];

export function LessonThreeSection() {
  const [activeTaskId, setActiveTaskId] = useState(PROMPT_TASKS[0].id);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const activeTask =
    PROMPT_TASKS.find((t) => t.id === activeTaskId) ?? PROMPT_TASKS[0];

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((curr) => (curr === key ? null : curr));
      }, 1800);
    } catch {
      // Clipboard API may be blocked in restricted contexts.
    }
  };

  return (
    <article id="bai-3" className="scroll-mt-24 py-12">
      {/* Header & Objective */}
      <div className="max-w-4xl">
        <p className="font-[family-name:var(--font-mono)] text-xs text-[#f5ece0]/52 tabular-nums">
          03.
        </p>
        <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-[-0.02em] text-[#f5ece0] md:text-3xl">
          Bài 3: Tổng quan về trí tuệ nhân tạo
        </h3>

        <div className="mt-6 border-y border-[#f5ece0]/14 py-5">
          <p className="text-[15px] leading-relaxed text-[#f5ece0]/90 md:text-base">
            <span className="font-semibold text-[#f5ece0]">I. Mục tiêu:</span>{' '}
            Phát triển kỹ năng viết prompt hiệu quả để tận dụng tối đa khả năng
            của các mô hình ngôn ngữ lớn trong học tập.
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
            Báo cáo thực hành kỹ thuật viết Prompt — Ứng dụng Prompt Engineering
            trong học tập với ChatGPT
          </p>
          <p className="mt-1.5 font-[family-name:var(--font-mono)] text-xs text-[#f5ece0]/62">
            Chủ đề minh họa: Gallium Nitride (GaN) trong điện tử công suất · Công
            cụ: ChatGPT
          </p>
          <p className="mt-4 text-sm leading-relaxed text-[#f5ece0]/80">
            Báo cáo thực hành cách thiết kế prompt để khai thác hiệu quả mô hình
            ngôn ngữ lớn trong ba hoạt động học tập phổ biến: (1) tóm tắt tài
            liệu học thuật; (2) giải thích khái niệm phức tạp; và (3) tạo câu
            hỏi ôn tập. Mỗi hoạt động được xây dựng theo ba mức độ: cơ bản, cải
            tiến và nâng cao. Tiêu chí so sánh gồm độ đúng trọng tâm, mức độ
            đầy đủ, cấu trúc và dễ hiểu, khả năng kiểm soát đầu ra, mức độ hữu
            ích cho học tập.
          </p>
        </div>

        {/* Interactive Prompt Design Tabs */}
        <div>
          <h5 className="font-[family-name:var(--font-display)] text-base font-semibold text-[#f5ece0] md:text-lg">
            Thiết kế Prompt cho ba tác vụ học tập
          </h5>

          <div
            role="tablist"
            aria-label="Chọn tác vụ Prompt"
            className="mt-4 flex flex-wrap items-center gap-2"
          >
            {PROMPT_TASKS.map((task) => {
              const selected = task.id === activeTask.id;
              return (
                <button
                  key={task.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveTaskId(task.id)}
                  className={`h-10 cursor-pointer rounded-full px-4 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    selected
                      ? 'bg-[#f5ece0] text-[#24060d]'
                      : 'border border-[#f5ece0]/22 text-[#f5ece0]/80 hover:border-[#f5ece0]/45 hover:text-[#f5ece0]'
                  }`}
                >
                  {task.shortLabel}
                </button>
              );
            })}
          </div>

          <div className="mt-6 border-t border-[#f5ece0]/14 pt-6">
            <h6 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#f5ece0]">
              {activeTask.title}
            </h6>
            <p className="mt-2 max-w-4xl text-sm leading-relaxed text-[#f5ece0]/78">
              <span className="font-semibold text-[#f5ece0]">
                {activeTask.contextLabel}:
              </span>{' '}
              {activeTask.context}
            </p>

            <div className="mt-6 divide-y divide-[#f5ece0]/14 border-y border-[#f5ece0]/14">
              {activeTask.variants.map((variant) => {
                const copyKey = `${activeTask.id}-${variant.level}`;
                const copied = copiedKey === copyKey;
                return (
                  <div key={copyKey} className="py-6">
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-[family-name:var(--font-mono)] text-xs font-medium tracking-[0.04em] text-[#f5ece0]">
                        Prompt {variant.level.toLowerCase()}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy(copyKey, variant.prompt)}
                        className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-[#f5ece0]/20 px-3 text-[11px] font-medium text-[#f5ece0]/80 transition-colors hover:border-[#f5ece0]/50 hover:text-[#f5ece0]"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3 w-3" aria-hidden="true" />
                            <span>Đã chép</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" aria-hidden="true" />
                            <span>Sao chép</span>
                          </>
                        )}
                      </button>
                    </div>

                    <blockquote className="mt-3 max-w-4xl bg-[#1b040a] p-4 text-sm leading-relaxed text-[#f5ece0]/90">
                      “{variant.prompt}”
                    </blockquote>

                    <p className="mt-3 max-w-4xl text-sm leading-relaxed text-[#f5ece0]/72">
                      <span className="font-medium text-[#f5ece0]/88">
                        Nhận xét:
                      </span>{' '}
                      {variant.comment}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Comparison Table */}
        <div>
          <h5 className="font-[family-name:var(--font-display)] text-base font-semibold text-[#f5ece0] md:text-lg">
            Bảng so sánh Prompt và kết quả
          </h5>

          <div className="mt-4 w-full overflow-x-auto border-y border-[#f5ece0]/16">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#f5ece0]/20 text-xs font-medium text-[#f5ece0]/65">
                  <th className="py-3.5 pr-3">Tác vụ</th>
                  <th className="py-3.5 px-3">Mức prompt</th>
                  <th className="py-3.5 px-3">Đầu ra dự kiến / quan sát</th>
                  <th className="py-3.5 px-3">Ưu điểm</th>
                  <th className="py-3.5 pl-3">Hạn chế</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f5ece0]/12">
                {COMPARISON_ROWS.map((row) => (
                  <tr
                    key={`${row.task}-${row.level}`}
                    className="align-top transition-colors hover:bg-[#f5ece0]/[0.035]"
                  >
                    <td className="py-3.5 pr-3 font-medium text-[#f5ece0]/92 whitespace-nowrap">
                      {row.task}
                    </td>
                    <td className="py-3.5 px-3 font-[family-name:var(--font-mono)] text-xs text-[#f5ece0]/82 whitespace-nowrap">
                      {row.level}
                    </td>
                    <td className="py-3.5 px-3 text-[#f5ece0]/82">
                      {row.output}
                    </td>
                    <td className="py-3.5 px-3 text-[#f5ece0]/78">{row.pros}</td>
                    <td className="py-3.5 pl-3 text-[#f5ece0]/70">{row.cons}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-4 max-w-4xl text-sm leading-relaxed text-[#f5ece0]/80">
            <span className="font-semibold text-[#f5ece0]">
              Kết quả so sánh:
            </span>{' '}
            Prompt nâng cao thường cho đầu ra ổn định và sát mục tiêu hơn vì nêu
            rõ vai trò, đối tượng, ngữ cảnh, cấu trúc, tiêu chí chất lượng và
            cách xử lý thông tin không chắc chắn. Prompt cải tiến đạt hiệu quả
            tốt với các nhiệm vụ thường ngày vì cân bằng giữa độ chi tiết và độ
            ngắn. Prompt cơ bản phù hợp khi cần gợi ý nhanh hoặc khi người dùng
            muốn khám phá chủ đề, nhưng không nên dùng cho nhiệm vụ đòi hỏi độ
            chính xác và cấu trúc cao.
          </p>
        </div>

        {/* Analysis & Principles */}
        <div className="grid grid-cols-1 gap-12 border-t border-[#f5ece0]/14 pt-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h5 className="font-[family-name:var(--font-display)] text-base font-semibold text-[#f5ece0] md:text-lg">
              Phân tích vì sao Prompt hiệu quả hơn
            </h5>
            <ul className="mt-4 divide-y divide-[#f5ece0]/12 border-y border-[#f5ece0]/12 text-sm leading-relaxed text-[#f5ece0]/80">
              {EFFECTIVENESS_REASONS.map((reason) => (
                <li key={reason} className="py-3.5">
                  {reason}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <h5 className="font-[family-name:var(--font-display)] text-base font-semibold text-[#f5ece0] md:text-lg">
              Nguyên tắc và mẹo viết Prompt hiệu quả
            </h5>
            <ol className="mt-4 divide-y divide-[#f5ece0]/12 border-y border-[#f5ece0]/12 text-sm leading-relaxed text-[#f5ece0]/80">
              {PROMPT_PRINCIPLES.map((tip, i) => (
                <li key={tip} className="flex items-baseline gap-4 py-3.5">
                  <span className="font-[family-name:var(--font-mono)] text-xs text-[#f5ece0]/52 tabular-nums">
                    {String(i + 1).padStart(2, '0')}.
                  </span>
                  <span>{tip}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Conclusion & Evidence */}
        <div className="max-w-4xl border-t border-[#f5ece0]/14 pt-10">
          <h5 className="font-[family-name:var(--font-display)] text-base font-semibold text-[#f5ece0] md:text-lg">
            Kết luận và minh chứng thực hiện
          </h5>
          <p className="mt-3 text-sm leading-relaxed text-[#f5ece0]/82">
            Qua ba tác vụ, có thể thấy chất lượng đầu ra phụ thuộc đáng kể vào
            chất lượng chỉ dẫn. Prompt cơ bản giúp bắt đầu nhanh; prompt cải
            tiến làm rõ yêu cầu; prompt nâng cao tăng khả năng kiểm soát và tính
            phù hợp với mục tiêu học tập. Tuy nhiên, prompt tốt không bảo đảm
            mọi thông tin đều chính xác. Người học cần đối chiếu nội dung chuyên
            môn với giáo trình, bài báo khoa học hoặc nguồn đáng tin cậy trước
            khi sử dụng.
          </p>

          <p className="mt-5 text-xs font-medium tracking-[0.04em] text-[#f5ece0]/62">
            Vị trí chèn ảnh minh chứng thực tế (chụp màn hình khi chạy 9 prompt
            trên ChatGPT):
          </p>
          <ul className="mt-2.5 space-y-1.5 text-sm text-[#f5ece0]/76">
            {EVIDENCE_SLOTS.map((slot) => (
              <li key={slot}>• {slot}</li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-[#f5ece0]/58">
            Ghi chú: Các vị trí trên là chỗ để chèn ảnh chụp màn hình thật sau
            khi thực hiện. Không sử dụng ảnh minh họa giả làm bằng chứng thử
            nghiệm.
          </p>
        </div>
      </div>
    </article>
  );
}

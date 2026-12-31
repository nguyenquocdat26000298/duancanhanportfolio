import { ExternalLink } from 'lucide-react';
import { useMemo, useState } from 'react';

type ReliabilityRank = 'Rất cao' | 'Cao' | 'Khá';

interface SourceEntry {
  stt: number;
  citation: string;
  link?: { label: string; href: string };
  analysis: string;
  rank: ReliabilityRank;
}

const SEARCH_PROCESS_STEPS = [
  {
    number: '1',
    title: 'Xác định phạm vi',
    detail:
      'Đặc tính vật liệu GaN, transistor công suất, ứng dụng trong bộ biến đổi điện và độ tin cậy.',
  },
  {
    number: '2',
    title: 'Tìm kiếm',
    detail:
      'Google Scholar, IEEE Xplore, ScienceDirect, IOPscience, PubMed/PMC và trang nhà xuất bản Wiley.',
  },
  {
    number: '3',
    title: 'Sàng lọc',
    detail:
      'Ưu tiên bài báo bình duyệt, bài tổng quan có DOI, sách chuyên khảo và tài liệu kỹ thuật có đơn vị phát hành rõ ràng.',
  },
  {
    number: '4',
    title: 'Đối chiếu',
    detail:
      'Kiểm tra tên tác giả, năm, tạp chí/nhà xuất bản, tập-số-trang và DOI/URL.',
  },
  {
    number: '5',
    title: 'Đánh giá',
    detail:
      'Xem xét 5 tiêu chí; ưu tiên nguồn học thuật độc lập hơn tài liệu quảng bá doanh nghiệp.',
  },
];

const SOURCE_ENTRIES: SourceEntry[] = [
  {
    stt: 1,
    citation:
      'Mishra, U.K., Shen, L., Kazior, T.E. and Wu, Y. (2008), “GaN-Based RF Power Devices and Amplifiers”, Proceedings of the IEEE, 96(2), pp. 287–305. DOI: 10.1109/JPROC.2007.911060.',
    link: {
      label: 'https://doi.org/10.1109/JPROC.2007.911060',
      href: 'https://doi.org/10.1109/JPROC.2007.911060',
    },
    analysis:
      'Tác giả là chuyên gia GaN; IEEE uy tín. Bài tổng quan về HEMT, vật liệu, cấu trúc linh kiện và khuếch đại RF. Có DOI, được trích dẫn rộng; phạm vi nghiêng về RF hơn điện tử công suất chuyển đổi.',
    rank: 'Cao',
  },
  {
    stt: 2,
    citation:
      'Baliga, B.J. (2013), “Gallium nitride devices for power electronic applications”, Semiconductor Science and Technology, 28(7), 074011. DOI: 10.1088/0268-1242/28/7/074011.',
    link: {
      label: 'https://doi.org/10.1088/0268-1242/28/7/074011',
      href: 'https://doi.org/10.1088/0268-1242/28/7/074011',
    },
    analysis:
      'Tác giả có chuyên môn sâu về bán dẫn công suất; IOP Publishing uy tín. Tổng quan đặc tính GaN, HFET và thiết bị công suất đứng. Có DOI, nội dung chuyên môn rõ; cần bổ sung nghiên cứu mới hơn do năm xuất bản 2013.',
    rank: 'Cao',
  },
  {
    stt: 3,
    citation:
      'Chen, K.J. et al. (2017), “GaN-on-Si Power Technology: Devices and Applications”, IEEE Transactions on Electron Devices, 64(3), pp. 779–795. DOI: 10.1109/TED.2017.2657579.',
    link: {
      label: 'https://doi.org/10.1109/TED.2017.2657579',
      href: 'https://doi.org/10.1109/TED.2017.2657579',
    },
    analysis:
      'Nhóm tác giả thuộc nghiên cứu và công nghiệp bán dẫn; IEEE uy tín. Tổng quan cấu trúc GaN-on-Si, giải pháp normally-off và ứng dụng mạch. Có DOI và thông tin xuất bản đầy đủ; nguồn nền tảng có giá trị cao.',
    rank: 'Rất cao',
  },
  {
    stt: 4,
    citation:
      'Hu, J. et al. (2018), “Materials and processing issues in vertical GaN power electronics”, Materials Science in Semiconductor Processing, 78, pp. 75–84. DOI: 10.1016/j.mssp.2017.09.033.',
    link: {
      label: 'https://doi.org/10.1016/j.mssp.2017.09.033',
      href: 'https://doi.org/10.1016/j.mssp.2017.09.033',
    },
    analysis:
      'Nhóm nghiên cứu có liên hệ MIT; Elsevier uy tín. Tổng quan vật liệu, quy trình chế tạo và linh kiện GaN công suất đứng. Có DOI và nội dung học thuật; phạm vi tập trung vào cấu trúc đứng.',
    rank: 'Cao',
  },
  {
    stt: 5,
    citation:
      'Dalla Vecchia, M., Ravyts, S., Van den Broeck, G. and Driesen, J. (2019), “Gallium-Nitride Semiconductor Technology and Its Practical Design Challenges in Power Electronics Applications: An Overview”, Energies, 12(14), 2663. DOI: 10.3390/en12142663.',
    link: {
      label: 'https://doi.org/10.3390/en12142663',
      href: 'https://doi.org/10.3390/en12142663',
    },
    analysis:
      'Tác giả thuộc lĩnh vực kỹ thuật điện; tạp chí Energies có thông tin xuất bản và DOI. Tổng quan các thách thức thiết kế bộ biến đổi, linh kiện thụ động, quản lý nhiệt và thử nghiệm. Tính phù hợp chủ đề cao.',
    rank: 'Cao',
  },
  {
    stt: 6,
    citation:
      'De Santi, C. et al. (2021), “Review on the degradation of GaN-based lateral power transistors”, e-Prime, 1, 100018. DOI: 10.1016/j.prime.2021.100018.',
    link: {
      label: 'https://doi.org/10.1016/j.prime.2021.100018',
      href: 'https://doi.org/10.1016/j.prime.2021.100018',
    },
    analysis:
      'Nhóm tác giả nghiên cứu linh kiện GaN; Elsevier phát hành. Bài tổng quan cơ chế suy giảm, đánh thủng, rò điện và độ tin cậy transistor. Có DOI, nội dung chuyên sâu và cập nhật.',
    rank: 'Cao',
  },
  {
    stt: 7,
    citation:
      'Zhong, Y. et al. (2022), “A review on the GaN-on-Si power electronic devices”, Fundamental Research, 2(3), pp. 462–475. DOI: 10.1016/j.fmre.2021.11.028.',
    link: {
      label: 'https://doi.org/10.1016/j.fmre.2021.11.028',
      href: 'https://doi.org/10.1016/j.fmre.2021.11.028',
    },
    analysis:
      'Nhóm tác giả từ các cơ sở nghiên cứu/đại học; bài được lập chỉ mục PubMed/PMC. Tổng quan epitaxy, cấu trúc normally-off, chế tạo và độ tin cậy. Có DOI và tài liệu tham khảo; tương đối cập nhật.',
    rank: 'Rất cao',
  },
  {
    stt: 8,
    citation:
      'Musumeci, S. and Barba, V. (2023), “Gallium Nitride Power Devices in Power Electronics Applications: State of Art and Perspectives”, Energies, 16(9), 3894. DOI: 10.3390/en16093894.',
    link: {
      label: 'https://doi.org/10.3390/en16093894',
      href: 'https://doi.org/10.3390/en16093894',
    },
    analysis:
      'Tác giả thuộc Politecnico di Torino; bài có lịch sử xuất bản công khai. So sánh ưu/nhược điểm GaN HEMT với Si và SiC, phân tích ứng dụng điện áp thấp/cao. Có DOI, năm xuất bản mới.',
    rank: 'Rất cao',
  },
  {
    stt: 9,
    citation:
      'Kozak, J.P. et al. (2023), “Stability, Reliability, and Robustness of GaN Power Devices: A Review”, IEEE Transactions on Power Electronics, 38(7), pp. 8442–8471. DOI: 10.1109/TPEL.2023.3266365.',
    link: {
      label: 'https://doi.org/10.1109/TPEL.2023.3266365',
      href: 'https://doi.org/10.1109/TPEL.2023.3266365',
    },
    analysis:
      'Nhóm tác giả chuyên sâu về độ tin cậy thiết bị; IEEE uy tín. Tổng quan ổn định khi đóng cắt, quá áp, ngắn mạch, tuổi thọ và điều kiện nhiệt độ/bức xạ. Có DOI, tính cập nhật và phù hợp rất cao.',
    rank: 'Rất cao',
  },
  {
    stt: 10,
    citation:
      'Wellmann, P., Ohtani, N. and Rupp, R. (eds.) (2021), Wide Bandgap Semiconductors for Power Electronics: Materials, Devices, Applications. Weinheim: Wiley-VCH. DOI: 10.1002/9783527824724.',
    link: {
      label: 'https://doi.org/10.1002/9783527824724',
      href: 'https://doi.org/10.1002/9783527824724',
    },
    analysis:
      'Sách chuyên khảo của Wiley-VCH, biên tập bởi chuyên gia vật liệu bán dẫn. Bao quát GaN, SiC và ứng dụng linh kiện công suất. Có tính hệ thống, phù hợp kiến thức nền; cần kết hợp bài báo mới cho kết quả cập nhật.',
    rank: 'Rất cao',
  },
  {
    stt: 11,
    citation:
      'Deboy, G., Kasper, M. and Sanchez, J. (2022), Gallium nitride technology in server and telecom applications. Infineon Technologies, White Paper.',
    analysis:
      'Tác giả là kỹ sư/chuyên gia của Infineon; tài liệu có đơn vị phát hành và tác giả rõ. Trình bày e-mode GaN HEMT trong nguồn máy chủ/viễn thông. Có giá trị ứng dụng nhưng có thể mang góc nhìn nhà sản xuất.',
    rank: 'Khá',
  },
  {
    stt: 12,
    citation:
      'Infineon Technologies (n.d.), “What is Gallium Nitride (GaN) and what is it good for?”. Available at: https://www.infineon.com/product-information/what-is-gan (Accessed: 30 December 2026).',
    link: {
      label: 'https://www.infineon.com/product-information/what-is-gan',
      href: 'https://www.infineon.com/product-information/what-is-gan',
    },
    analysis:
      'Nguồn từ nhà sản xuất bán dẫn lớn, giải thích khái niệm, đặc tính và ứng dụng. Dễ tiếp cận nhưng không trình bày phương pháp nghiên cứu hay phản biện học thuật; chỉ nên dùng bổ trợ.',
    rank: 'Khá',
  },
];

const RANK_FILTERS: Array<'Tất cả' | ReliabilityRank> = [
  'Tất cả',
  'Rất cao',
  'Cao',
  'Khá',
];

function rankColorClass(rank: ReliabilityRank): string {
  if (rank === 'Rất cao') return 'text-[#f5ece0] font-semibold';
  if (rank === 'Cao') return 'text-[#f5ece0]/85 font-medium';
  return 'text-[#f5ece0]/62 font-normal';
}

export function LessonTwoSection() {
  const [filter, setFilter] = useState<'Tất cả' | ReliabilityRank>('Tất cả');

  const filteredEntries = useMemo(() => {
    if (filter === 'Tất cả') return SOURCE_ENTRIES;
    return SOURCE_ENTRIES.filter((entry) => entry.rank === filter);
  }, [filter]);

  const counts = useMemo(
    () => ({
      'Tất cả': SOURCE_ENTRIES.length,
      'Rất cao': SOURCE_ENTRIES.filter((e) => e.rank === 'Rất cao').length,
      Cao: SOURCE_ENTRIES.filter((e) => e.rank === 'Cao').length,
      Khá: SOURCE_ENTRIES.filter((e) => e.rank === 'Khá').length,
    }),
    []
  );

  return (
    <article id="bai-2" className="scroll-mt-24 py-12">
      {/* Header & Objective */}
      <div className="max-w-4xl">
        <p className="font-[family-name:var(--font-mono)] text-xs text-[#f5ece0]/52 tabular-nums">
          02.
        </p>
        <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-[-0.02em] text-[#f5ece0] md:text-3xl">
          Bài 2: Khai thác dữ liệu và thông tin
        </h3>

        <div className="mt-6 border-y border-[#f5ece0]/14 py-5">
          <p className="text-[15px] leading-relaxed text-[#f5ece0]/90 md:text-base">
            <span className="font-semibold text-[#f5ece0]">I. Mục tiêu:</span>{' '}
            Phát triển kỹ năng tìm kiếm và đánh giá thông tin học thuật từ các
            nguồn đáng tin cậy.
          </p>
        </div>
      </div>

      {/* II. Search Process */}
      <div className="mt-10 max-w-4xl">
        <h4 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#f5ece0] md:text-xl">
          II. Quy trình tìm kiếm dữ liệu thông tin
        </h4>

        <div className="mt-5 space-y-3 border-b border-[#f5ece0]/14 pb-6 text-sm leading-relaxed text-[#f5ece0]/85">
          <p>
            <span className="font-semibold text-[#f5ece0]">
              Từ khóa tìm kiếm (Search Strings):
            </span>{' '}
            <code className="font-[family-name:var(--font-mono)] text-xs text-[#f5ece0] md:text-[13px]">
              (&quot;Gallium Nitride&quot; OR &quot;GaN&quot;) AND
              (&quot;semiconductor&quot; OR &quot;power electronics&quot;)
            </code>
          </p>
          <p>
            <span className="font-semibold text-[#f5ece0]">
              Từ khóa mở rộng:
            </span>{' '}
            &quot;GaN HEMT&quot;, &quot;GaN-on-Si&quot;, &quot;power device
            reliability&quot;, &quot;wide bandgap semiconductor&quot;,
            &quot;power converter&quot;.
          </p>
        </div>

        <ol className="divide-y divide-[#f5ece0]/12 border-b border-[#f5ece0]/14">
          {SEARCH_PROCESS_STEPS.map((step) => (
            <li
              key={step.number}
              className="grid grid-cols-1 gap-1 py-4 text-sm sm:grid-cols-12 sm:gap-4"
            >
              <span className="font-semibold text-[#f5ece0] sm:col-span-3">
                {step.number}. {step.title}:
              </span>
              <span className="leading-relaxed text-[#f5ece0]/80 sm:col-span-9">
                {step.detail}
              </span>
            </li>
          ))}
        </ol>
      </div>

      {/* III. Reliability Table */}
      <div className="mt-12">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h4 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#f5ece0] md:text-xl">
            III. Bảng tổng hợp và đánh giá độ tin cậy
          </h4>

          <div
            role="tablist"
            aria-label="Lọc theo mức độ tin cậy"
            className="flex flex-wrap items-center gap-1.5"
          >
            {RANK_FILTERS.map((rank) => {
              const selected = filter === rank;
              return (
                <button
                  key={rank}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setFilter(rank)}
                  className={`h-9 cursor-pointer rounded-full px-3.5 text-xs font-medium whitespace-nowrap shrink-0 tabular-nums transition-colors ${
                    selected
                      ? 'bg-[#f5ece0] text-[#24060d]'
                      : 'border border-[#f5ece0]/20 text-[#f5ece0]/78 hover:border-[#f5ece0]/45 hover:text-[#f5ece0]'
                  }`}
                >
                  {rank} ({counts[rank]})
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 w-full overflow-x-auto border-y border-[#f5ece0]/16">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#f5ece0]/20 text-xs font-medium text-[#f5ece0]/65">
                <th className="w-12 py-3.5 pr-3 font-[family-name:var(--font-mono)]">
                  STT
                </th>
                <th className="w-[42%] py-3.5 px-3">
                  Tài liệu &amp; nguồn gốc (Harvard style)
                </th>
                <th className="w-[42%] py-3.5 px-3">
                  Phân tích tiêu chí &amp; độ tin cậy
                </th>
                <th className="w-24 py-3.5 pl-3 text-right">Xếp hạng</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f5ece0]/12">
              {filteredEntries.map((entry) => (
                <tr
                  key={entry.stt}
                  className="align-top transition-colors hover:bg-[#f5ece0]/[0.035]"
                >
                  <td className="py-4 pr-3 font-[family-name:var(--font-mono)] text-xs text-[#f5ece0]/60 tabular-nums">
                    {entry.stt}
                  </td>
                  <td className="py-4 px-3 leading-relaxed text-[#f5ece0]/90">
                    <p>{entry.citation}</p>
                    {entry.link && (
                      <a
                        href={entry.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1.5 inline-flex items-center gap-1 font-[family-name:var(--font-mono)] text-[11px] text-[#f5ece0]/65 underline underline-offset-4 decoration-[#f5ece0]/25 transition-colors hover:text-[#f5ece0] hover:decoration-[#f5ece0]"
                      >
                        <span>Mở nguồn</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </td>
                  <td className="py-4 px-3 leading-relaxed text-[#f5ece0]/78">
                    {entry.analysis}
                  </td>
                  <td
                    className={`py-4 pl-3 text-right text-xs whitespace-nowrap ${rankColorClass(
                      entry.rank
                    )}`}
                  >
                    {entry.rank}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </article>
  );
}

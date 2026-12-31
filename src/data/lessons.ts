export interface CourseLesson {
  id: string;
  index: string;
  shortLabel: string;
  dropdownLabel: string;
  title: string;
  summary: string;
  highlights: string[];
  linkedProductId?: string;
  linkedProductLabel?: string;
}

export interface PracticeStep {
  step: number;
  title: string;
  caption: string;
  image: string;
}

// Tự động lấy đường dẫn gốc phù hợp với GitHub Pages
const BASE_URL = import.meta.env.BASE_URL;

export const LESSON_ONE_OBJECTIVE =
  'Rèn luyện kỹ năng tạo, đổi tên, sao chép, di chuyển, xóa tệp tin và thư mục một cách thành thạo trên hệ điều hành Windows (có thể điều chỉnh cho macOS/Linux)';

export const LESSON_ONE_STEPS: PracticeStep[] = [
  {
    step: 1,
    title: 'Mở File Explorer (Windows + E)',
    caption:
      'Nhấn tổ hợp phím Windows + E để mở cửa sổ File Explorer (giao diện Home hiển thị Quick access và các tệp gần đây).',
    image: `${BASE_URL}assets/aistudio/image_07da6118.png`,
  },
  {
    step: 2,
    title: 'Chọn ổ đĩa làm việc (D:)',
    caption:
      'Chọn ổ đĩa DU LIEU LAM VIEC (D:) trong mục This PC để bắt đầu tổ chức thư mục thực hành.',
    image: `${BASE_URL}assets/aistudio/image_d7662a31.png`,
  },
  {
    step: 3,
    title: 'Kiểm tra nội dung trong ổ D:',
    caption:
      'Mở ổ D: để quan sát các tệp tin và thư mục hiện có trước khi tạo thư mục thực hành mới.',
    image: `${BASE_URL}assets/aistudio/image_fd8c7f03.png`,
  },
  {
    step: 4,
    title: 'Tạo thư mục ThucHanh_NguyenQuocDat',
    caption:
      'Tạo thư mục mới đặt tên ThucHanh_NguyenQuocDat ngay trong ổ DU LIEU LAM VIEC (D:).',
    image: `${BASE_URL}assets/aistudio/image_60af2522.png`,
  },
  {
    step: 5,
    title: 'Tạo mục GhiChu.txt',
    caption:
      'Mở thư mục ThucHanh_NguyenQuocDat và tạo mục mới đặt tên GhiChu.txt.',
    image: `${BASE_URL}assets/aistudio/image_7194a5a5.png`,
  },
  {
    step: 6,
    title: 'Đổi tên thành GhiChuQuanTrong.txt',
    caption:
      'Đổi tên mục GhiChu.txt thành GhiChuQuanTrong.txt bằng chuột phải (Rename) hoặc phím F2.',
    image: `${BASE_URL}assets/aistudio/image_c90b936a.png`,
  },
  {
    step: 7,
    title: 'Tạo thư mục con TaiLieu',
    caption:
      'Bên trong GhiChuQuanTrong.txt, tạo thư mục con mới tên TaiLieu.',
    image: `${BASE_URL}assets/aistudio/image_2cac3e79.png`,
  },
  {
    step: 8,
    title: 'Sao chép bằng tổ hợp phím Ctrl + C',
    caption:
      'Chọn GhiChuQuanTrong.txt trong ThucHanh_NguyenQuocDat và nhấn Ctrl + C để sao chép.',
    image: `${BASE_URL}assets/aistudio/image_95f753c9.png`,
  },
  {
    step: 9,
    title: 'Mở TaiLieu và nhấn Ctrl + V để dán',
    caption:
      'Đi vào thư mục TaiLieu (đang trống) rồi nhấn Ctrl + V để dán bản sao vừa chép.',
    image: `${BASE_URL}assets/aistudio/image_75ce9480.png`,
  },
  {
    step: 10,
    title: 'Hoàn tất sao chép vào TaiLieu',
    caption:
      'Mục GhiChuQuanTrong.txt đã xuất hiện bên trong thư mục TaiLieu trong khi bản gốc vẫn giữ nguyên.',
    image: `${BASE_URL}assets/aistudio/image_c0b21820.png`,
  },
  {
    step: 11,
    title: 'Cắt DiChuyen.txt bằng Ctrl + X',
    caption:
      'Quay lại ổ D:, chọn DiChuyen.txt và nhấn Ctrl + X để cắt chuẩn bị di chuyển sang vị trí mới.',
    image: `${BASE_URL}assets/aistudio/image_9cc2c85a.png`,
  },
  {
    step: 12,
    title: 'Dán DiChuyen.txt vào TaiLieu (Ctrl + V)',
    caption:
      'Mở lại thư mục TaiLieu và nhấn Ctrl + V — DiChuyen.txt được di chuyển vào cạnh GhiChuQuanTrong.txt.',
    image: `${BASE_URL}assets/aistudio/image_e0fd79af.png`,
  },
  {
    step: 13,
    title: 'Xóa tạm thời bằng phím Delete',
    caption:
      'Chọn GhiChuQuanTrong.txt trong TaiLieu và nhấn Delete để xóa mục này vào Recycle Bin.',
    image: `${BASE_URL}assets/aistudio/image_0b47863d.png`,
  },
  {
    step: 14,
    title: 'Kiểm tra kết quả sau khi xóa tạm',
    caption:
      'GhiChuQuanTrong.txt đã được đưa vào Thùng rác, trong thư mục TaiLieu chỉ còn lại DiChuyen.txt.',
    image: `${BASE_URL}assets/aistudio/image_5a8000d4.png`,
  },
  {
    step: 15,
    title: 'Xóa vĩnh viễn bằng Shift + Delete',
    caption:
      'Chọn DiChuyen.txt và nhấn tổ hợp phím Shift + Delete để xóa trực tiếp không qua Recycle Bin.',
    image: `${BASE_URL}assets/aistudio/image_37e2aac1.png`,
  },
  {
    step: 16,
    title: 'Xác nhận hộp thoại xóa vĩnh viễn',
    caption:
      'Hộp thoại cảnh báo xuất hiện; chọn Yes để xác nhận xóa vĩnh viễn DiChuyen.txt.',
    image: `${BASE_URL}assets/aistudio/image_6c68e840.png`,
  },
  {
    step: 17,
    title: 'Khôi phục từ Recycle Bin (Restore)',
    caption:
      'Mở Recycle Bin, nhấp chuột phải vào GhiChuQuanTrong và chọn Restore để khôi phục về vị trí ban đầu.',
    image: `${BASE_URL}assets/aistudio/image_ca8f8d17.png`,
  },
];

export const COURSE_LESSONS: CourseLesson[] = [
  {
    id: 'bai-1',
    index: '01',
    shortLabel: 'Bài 1',
    dropdownLabel: 'Bài 1: Máy tính và thiết bị số',
    title: 'Bài 1: Máy tính và thiết bị số',
    summary: '',
    highlights: [],
  },
  {
    id: 'bai-2',
    index: '02',
    shortLabel: 'Bài 2',
    dropdownLabel: 'Bài 2: Khai thác dữ liệu và thông tin',
    title: 'Bài 2: Khai thác dữ liệu và thông tin',
    summary:
      'Thực hành kỹ năng tìm kiếm nâng cao, đánh giá độ tin cậy của nguồn thông tin và xử lý bảng dữ liệu cơ bản.',
    highlights: [
      'Lọc, kiểm chứng và trích dẫn nguồn thông tin chính xác.',
      'Chuẩn hóa và phân tích dữ liệu sơ bộ phục vụ học tập.',
    ],
  },
  {
    id: 'bai-3',
    index: '03',
    shortLabel: 'Bài 3',
    dropdownLabel: 'Bài 3: Tổng quan về trí tuệ nhân tạo',
    title: 'Bài 3: Tổng quan về trí tuệ nhân tạo',
    summary:
      'Nắm vững khái niệm nền tảng về trí tuệ nhân tạo (AI), cách đặt câu hỏi (prompt) hiệu quả và nhận diện giới hạn của mô hình.',
    highlights: [
      'Hiểu nguyên lý hoạt động cơ bản của công cụ AI tạo sinh.',
      'Ứng dụng AI có chọn lọc để hỗ trợ nghiên cứu và tổng hợp.',
    ],
  },
  {
    id: 'bai-4',
    index: '04',
    shortLabel: 'Bài 4',
    dropdownLabel: 'Bài 4: Giao tiếp và hợp tác số',
    title: 'Bài 4: Giao tiếp và hợp tác số',
    summary:
      'Sử dụng thành thạo công cụ làm việc nhóm trực tuyến, giao tiếp chuyên nghiệp và chia sẻ tài liệu an toàn trên môi trường mạng.',
    highlights: [
      'Thực hành phối hợp nhóm qua nền tảng đám mây.',
      'Tuân thủ quy tắc ứng xử lịch sự và minh bạch trực tuyến.',
    ],
  },
  {
    id: 'bai-5',
    index: '05',
    shortLabel: 'Bài 5',
    dropdownLabel: 'Bài 5: Sáng tạo nội dung số',
    title: 'Bài 5: Sáng tạo nội dung số',
    summary:
      'Thiết kế infographic và nội dung số trực quan kết hợp AI hỗ trợ ý tưởng nhằm truyền đạt kiến thức rõ ràng, sinh động.',
    highlights: [
      'Xây dựng bố cục thông tin súc tích và dễ theo dõi.',
      'Chủ động biên tập, chỉnh sửa nội dung sau khi tham khảo AI.',
    ],
    linkedProductId: 'method',
    linkedProductLabel: 'Xem Infographic Bài 5',
  },
  {
    id: 'bai-6',
    index: '06',
    shortLabel: 'Bài 6',
    dropdownLabel: 'Bài 6: An toàn và trách nhiệm số',
    title: 'Bài 6: An toàn và trách nhiệm số',
    summary:
      'Bảo vệ dữ liệu cá nhân, tôn trọng bản quyền và thực hành sử dụng AI có trách nhiệm trong học thuật.',
    highlights: [
      'Không chia sẻ thông tin mật hoặc dữ liệu nhạy cảm lên công cụ AI.',
      'Kiểm chứng nguồn và minh bạch mức độ sử dụng AI trong bài làm.',
    ],
    linkedProductId: 'method',
    linkedProductLabel: 'Xem Infographic Bài 6',
  },
];

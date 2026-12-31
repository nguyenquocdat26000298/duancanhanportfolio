export function InquireSection() {
  return (
    <section
      id="inquire"
      aria-labelledby="inquire-heading"
      className="mx-auto max-w-7xl border-t border-[#f5ece0]/15 px-6 py-24 md:px-10 md:py-32"
    >
      <div className="border-b border-[#f5ece0]/15 pb-8">
        <h2
          id="inquire-heading"
          className="font-[family-name:var(--font-display)] text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.1] font-semibold tracking-[-0.025em] text-[#f5ece0]"
        >
          Tổng Kết
        </h2>
      </div>

      <div className="mt-10 max-w-3xl space-y-6 text-[15px] leading-[1.75] text-[#f5ece0]/85 md:text-base">
        <p>
          Sau khi hoàn thành Portfolio, em đã có cơ hội nhìn lại toàn bộ quá
          trình học tập, thực hiện các nhiệm vụ và phát triển kỹ năng của bản
          thân. Đây là một trải nghiệm bổ ích, giúp em hiểu rõ hơn về khả năng
          của mình cũng như những kiến thức và kỹ năng cần tiếp tục cải thiện.
        </p>

        <p>
          Trong quá trình thực hiện, em đã học được cách tìm kiếm, chọn lọc và
          trình bày thông tin một cách khoa học. Bên cạnh đó, việc sử dụng các
          công cụ công nghệ số và trí tuệ nhân tạo (AI) đã giúp em tiết kiệm
          thời gian, phát triển ý tưởng và nâng cao hiệu quả công việc. Em cũng
          nhận ra rằng các công cụ AI chỉ thực sự hữu ích khi người sử dụng biết
          cách đặt câu hỏi, đánh giá kết quả và chủ động chỉnh sửa nội dung.
        </p>

        <p>
          Khó khăn lớn nhất của em là việc sắp xếp nội dung, lựa chọn thông tin
          phù hợp và bảo đảm tính thống nhất giữa các phần trong Portfolio. Tuy
          nhiên, thông qua quá trình thực hiện và điều chỉnh, em đã dần cải
          thiện khả năng tổ chức công việc, tư duy sáng tạo và giải quyết vấn
          đề.
        </p>
      </div>

      <div className="mt-14 max-w-3xl border-t border-[#f5ece0]/15 pt-10">
        <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold tracking-[-0.015em] text-[#f5ece0]">
          Các công cụ AI được sử dụng
        </h3>
        <dl className="mt-5 divide-y divide-[#f5ece0]/14 border-y border-[#f5ece0]/14">
          <div className="grid grid-cols-1 gap-1 py-4 text-sm sm:grid-cols-12 sm:gap-4">
            <dt className="font-medium text-[#f5ece0]/92 sm:col-span-4">
              Google AI Studio
            </dt>
            <dd className="text-[#f5ece0]/78 sm:col-span-8">Làm website</dd>
          </div>
          <div className="grid grid-cols-1 gap-1 py-4 text-sm sm:grid-cols-12 sm:gap-4">
            <dt className="font-medium text-[#f5ece0]/92 sm:col-span-4">
              ChatGPT
            </dt>
            <dd className="text-[#f5ece0]/78 sm:col-span-8">
              Hỗ trợ về thông tin
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

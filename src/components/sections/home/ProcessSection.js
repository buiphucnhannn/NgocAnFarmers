import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Icon from "@/components/ui/Icon";

/** Quy trình 4 bước (từ Chính sách bán hàng). */
export const STEPS = [
  { icon: "cart", t: "Chọn & đặt hàng", d: "Đặt trên web, gọi hoặc nhắn Zalo. Ghi lời nhắn, nội dung thiệp, ngày giờ giao mong muốn." },
  { icon: "camera", t: "Duyệt mẫu qua Zalo", d: "Ngọc An chụp ảnh/quay video thành phẩm thực tế để bạn kiểm tra trước khi xuất kho." },
  { icon: "truck", t: "Giao hỏa tốc", d: "Nội thành TP.HCM 120 – 180 phút với mẫu có sẵn. Đóng gói chống sốc, giữ nhiệt." },
  { icon: "check", t: "Xác nhận đã giao", d: "Nhân viên chụp ảnh tại điểm nhận gửi lại cho người đặt. An tâm trọn vẹn." },
];

export default function ProcessSection() {
  return (
    <section className="section-y bg-linen">
      <div className="container-frame">
        <SectionHeading align="center" eyebrow="Đặt hàng an tâm" title={<>Từ cửa hàng đến tay người nhận <em>trọn vẹn</em></>} />

        <ol className="relative mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <span className="absolute top-8 right-[12%] left-[12%] hidden h-px border-t border-dashed border-brown/25 lg:block" />
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.t} delay={i * 110} className="relative text-center">
              <span className="relative mx-auto flex size-16 items-center justify-center rounded-full bg-ivory text-terracotta shadow-[0_10px_30px_-12px_rgba(121,78,47,0.4)]">
                <Icon name={s.icon} className="size-6" />
                <span className="absolute -top-1 -right-1 flex size-6 items-center justify-center rounded-full bg-brown text-[11px] font-bold text-cream">{i + 1}</span>
              </span>
              <h3 className="mt-6 font-display text-xl text-brown-deep">{s.t}</h3>
              <p className="mx-auto mt-2 max-w-[260px] text-[14px] text-muted">{s.d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

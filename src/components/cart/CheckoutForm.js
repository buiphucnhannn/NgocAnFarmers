"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/providers/CartProvider";
import { SITE } from "@/constants/site";
import { cn, formatPrice } from "@/lib/utils";
import { todayStore } from "@/lib/cartStore";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import StickyCenter from "@/components/ui/StickyCenter";
import { useLenis } from "lenis/react";
import { revealError } from "@/lib/revealError";
import FreeShipProgress from "./FreeShipProgress";

const SLOTS = ["7:00 – 9:00", "9:00 – 11:00", "11:00 – 13:00", "13:00 – 15:00", "15:00 – 17:00", "17:00 – 19:00", "19:00 – 21:00"];

const METHODS = [
  { key: "express", label: "Giao hỏa tốc", note: SITE.shipping.expressMinutes + " (mẫu có sẵn)", icon: "truck" },
  { key: "schedule", label: "Hẹn ngày giờ", note: "Chọn ngày & khung giờ giao", icon: "calendar" },
  { key: "pickup", label: "Nhận tại cửa hàng", note: "Số 70 An Mỹ – Phú Mỹ", icon: "pin" },
];

const PAYMENTS = [
  { key: "cod", label: "Tiền mặt khi nhận hàng" },
  { key: "bank", label: "Chuyển khoản ngân hàng" },
  { key: "momo", label: "Ví MoMo" },
  { key: "zalopay", label: "ZaloPay" },
];

const WISHES = [
  { label: "Sinh nhật", text: "Chúc mừng sinh nhật! Chúc bạn tuổi mới luôn bình an, mạnh khỏe và ngập tràn niềm vui." },
  { label: "20/11", text: "Kính chúc Thầy/Cô luôn mạnh khỏe, hạnh phúc. Con xin tri ân công ơn dạy dỗ của Thầy/Cô." },
  { label: "Khai trương", text: "Chúc mừng khai trương! Chúc quý vị hồng phát, vạn sự hanh thông, khách đến như mây." },
  { label: "Yêu thương", text: "Gửi trọn yêu thương – thay lời muốn nói. Cảm ơn vì đã luôn ở bên." },
];

function Field({ label, required, error, className, children }) {
  return (
    <label data-invalid={error ? "" : undefined} className={cn("block", className)}>
      <span className="label">
        {label} {required && <span className="text-rust">*</span>}
      </span>
      {children}
      {error && <span className="mt-1.5 block text-xs text-rust">{error}</span>}
    </label>
  );
}

function Block({ n, title, children }) {
  return (
    <fieldset>
      <legend className="sr-only">{title}</legend>
      {/* Tiêu đề bước: số · tên · đường kẻ kéo dài — nằm sát nội dung bên dưới (không còn khoảng hở lớn của legend) */}
      <div aria-hidden className="flex items-center gap-3">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brown text-[13px] font-semibold text-cream">
          {n}
        </span>
        <span className="font-display text-2xl text-brown-deep">{title}</span>
        <span className="ml-2 h-px flex-1 bg-line" />
      </div>
      <div className="mt-6">{children}</div>
    </fieldset>
  );
}

export default function CheckoutForm() {
  const { items, subtotal, ready, clear } = useCart();
  const minDate = useSyncExternalStore(todayStore.subscribe, todayStore.getSnapshot, todayStore.getServerSnapshot);
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(null);
  const [f, setF] = useState({
    name: "",
    phone: "",
    self: false,
    rName: "",
    rPhone: "",
    address: "",
    method: "express",
    date: "",
    slot: SLOTS[2],
    card: true,
    cardText: "",
    note: "",
    payment: "cod",
  });

  const lenis = useLenis();
  const set = (k) => (e) => {
    setF((s) => ({ ...s, [k]: e?.target ? (e.target.type === "checkbox" ? e.target.checked : e.target.value) : e }));
    setErrors((er) => (er[k] ? { ...er, [k]: undefined } : er)); // sửa ô nào thì ẩn lỗi ô đó
  };

  const freeShip = subtotal >= SITE.shipping.freeThreshold;
  const deposit = subtotal >= SITE.shipping.depositThreshold;

  const submit = (e) => {
    e.preventDefault();
    const err = {};
    if (!f.name.trim()) err.name = "Vui lòng nhập họ tên";
    if (!/^0\d{9,10}$/.test(f.phone.replace(/\s/g, ""))) err.phone = "Số điện thoại chưa đúng";
    if (!f.self) {
      if (!f.rName.trim()) err.rName = "Vui lòng nhập tên người nhận";
      if (!/^0\d{9,10}$/.test(f.rPhone.replace(/\s/g, ""))) err.rPhone = "Số điện thoại chưa đúng";
    }
    if (f.method !== "pickup" && !f.address.trim()) err.address = "Vui lòng nhập địa chỉ giao";
    if (f.method !== "express" && !(f.date || minDate)) err.date = "Chọn ngày giao";
    setErrors(err);
    if (Object.keys(err).length) {
      revealError(document.querySelector(`[name="${Object.keys(err)[0]}"]`), lenis);
      return;
    }
    const code = "NA" + Date.now().toString().slice(-6);
    setDone({ code, total: subtotal, lines: items.map((i) => `${i.qty} × ${i.product.name}`), form: f });
    clear();
    window.scrollTo({ top: 0 });
  };

  if (!ready) return <div className="min-h-[50vh]" />;

  if (done) {
    const summary = `Đơn ${done.code} – ${done.lines.join(", ")} – Tổng ${formatPrice(done.total)}`;
    return (
      <div className="py-6">
        <span className="flex size-16 items-center justify-center rounded-full bg-leaf text-white">
          <Icon name="check" className="size-8" strokeWidth={2.2} />
        </span>
        <h2 className="display-lg mt-8 text-brown-deep">Cảm ơn {done.form.name.split(" ").pop()}!</h2>
        <p className="mt-4 max-w-xl text-[15px] text-ink/75">
          Ngọc An đã nhận đơn <strong className="text-terracotta">{done.code}</strong>. Shop sẽ gọi xác nhận giá trị đơn, thời gian giao và
          gửi ảnh thành phẩm qua Zalo trước khi giao. Đơn được xem là xác nhận khi Ngọc An phản hồi.
        </p>
        <ul className="mt-8 max-w-xl divide-y divide-line border-y border-line text-sm">
          {done.lines.map((l) => (
            <li key={l} className="py-3">
              {l}
            </li>
          ))}
          <li className="flex justify-between py-3 font-semibold">
            <span>Tổng tạm tính</span>
            <span>{formatPrice(done.total)}</span>
          </li>
        </ul>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href={SITE.contact.zalo} variant="accent" onClick={() => navigator.clipboard?.writeText(summary)}>
            Gửi đơn qua Zalo
          </Button>
          <Button href="/san-pham" variant="outline">
            Tiếp tục mua sắm
          </Button>
        </div>
        <p className="mt-4 text-xs text-muted">Bấm “Gửi đơn qua Zalo” — nội dung đơn đã được sao chép sẵn để bạn dán vào tin nhắn.</p>
      </div>
    );
  }

  if (!items.length) {
    return (
      <div className="py-6">
        <p className="font-display text-3xl text-brown-deep">Chưa có sản phẩm để đặt</p>
        <p className="mt-3 text-muted">Thêm sản phẩm vào giỏ trước khi đặt hàng nhé.</p>
        <Button href="/san-pham" className="mt-8">
          Mua sắm ngay
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-12 xl:grid-cols-[1fr_360px] xl:gap-14">
      <div className="space-y-11">
        <Block n="1" title="Người đặt">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Họ tên" required error={errors.name}>
              <input name="name" className="field" value={f.name} onChange={set("name")} placeholder="Nguyễn Văn A" autoComplete="name" />
            </Field>
            <Field label="Số điện thoại / Zalo" required error={errors.phone}>
              <input
                name="phone"
                className="field"
                value={f.phone}
                onChange={set("phone")}
                placeholder="09xx xxx xxx"
                inputMode="tel"
                autoComplete="tel"
              />
            </Field>
          </div>
        </Block>

        <Block n="2" title="Người nhận & giao hàng">
          <label className="mb-5 flex cursor-pointer items-center gap-3 text-sm text-brown">
            <input type="checkbox" checked={f.self} onChange={set("self")} className="size-4 accent-[#794e2f]" />
            Tôi là người nhận
          </label>
          {!f.self && (
            <div className="mb-5 grid gap-5 sm:grid-cols-2">
              <Field label="Tên người nhận" required error={errors.rName}>
                <input name="rName" className="field" value={f.rName} onChange={set("rName")} />
              </Field>
              <Field label="SĐT người nhận" required error={errors.rPhone}>
                <input name="rPhone" className="field" value={f.rPhone} onChange={set("rPhone")} inputMode="tel" />
              </Field>
            </div>
          )}

          <div className="grid gap-3 sm:grid-cols-3">
            {METHODS.map((m) => (
              <button
                type="button"
                key={m.key}
                onClick={() => set("method")(m.key)}
                className={cn(
                  "flex flex-col items-start gap-2 rounded-xl border p-4 text-left transition-colors",
                  // Điện thoại: thẻ ngang gọn — biểu tượng trái, chữ phải
                  "max-sm:grid max-sm:grid-cols-[auto_1fr] max-sm:items-center max-sm:gap-x-3.5 max-sm:gap-y-0.5 max-sm:py-3.5",
                  f.method === m.key ? "border-brown bg-linen" : "border-line bg-white hover:border-brown/40",
                )}
              >
                <Icon name={m.icon} className={cn("size-5 max-sm:row-span-2", f.method === m.key ? "text-terracotta" : "text-muted")} />
                <span className="text-sm font-semibold text-brown-deep">{m.label}</span>
                <span className="text-[12px] text-muted">{m.note}</span>
              </button>
            ))}
          </div>

          {f.method !== "pickup" && (
            <Field label="Địa chỉ giao" required error={errors.address} className="mt-5">
              <input
                name="address"
                className="field"
                value={f.address}
                onChange={set("address")}
                placeholder="Số nhà, đường, phường, TP.HCM"
                autoComplete="street-address"
              />
            </Field>
          )}

          {f.method !== "express" && (
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <Field label={f.method === "pickup" ? "Ngày nhận" : "Ngày giao"} required error={errors.date}>
                <input name="date" type="date" min={minDate} className="field" value={f.date || minDate} onChange={set("date")} />
              </Field>
              <Field label="Khung giờ">
                <select className="field" value={f.slot} onChange={set("slot")}>
                  {SLOTS.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </Field>
            </div>
          )}
          <p className="mt-4 text-[12.5px] text-muted">Hoa, giỏ trái cây, hộp quà thiết kế riêng vui lòng đặt trước tối thiểu 1 ngày.</p>
        </Block>

        <Block n="3" title="Thiệp & lời nhắn">
          <label className="mb-4 flex cursor-pointer items-center gap-3 text-sm text-brown">
            <input type="checkbox" checked={f.card} onChange={set("card")} className="size-4 accent-[#794e2f]" />
            Tặng kèm thiệp viết tay (miễn phí)
          </label>
          {f.card && (
            <>
              <div className="mb-3 flex flex-wrap gap-2">
                <span className="self-center text-[12px] text-muted">Gợi ý lời chúc:</span>
                {WISHES.map((w) => (
                  <button
                    key={w.label}
                    type="button"
                    onClick={() => set("cardText")(w.text)}
                    className="rounded-full border border-brown/20 px-3 py-1 text-[12px] text-brown hover:border-brown hover:bg-linen"
                  >
                    {w.label}
                  </button>
                ))}
              </div>
              <Field label="Nội dung thiệp">
                <textarea
                  className="field"
                  rows={4}
                  maxLength={240}
                  value={f.cardText}
                  onChange={set("cardText")}
                  placeholder="Viết lời chúc của bạn…"
                />
                <span className="mt-1 block text-right text-[11px] text-muted">{f.cardText.length}/240</span>
              </Field>
            </>
          )}
          <Field label="Ghi chú cho shop" className="mt-4">
            <textarea
              className="field"
              rows={3}
              value={f.note}
              onChange={set("note")}
              placeholder="Màu sắc mong muốn, giao giấu tên, gọi trước khi giao…"
            />
          </Field>
        </Block>

        <Block n="4" title="Thanh toán">
          <div className="grid gap-3 sm:grid-cols-2">
            {PAYMENTS.map((p) => (
              <label
                key={p.key}
                className={cn(
                  "flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-4 text-sm transition-colors",
                  f.payment === p.key ? "border-brown bg-linen" : "border-line bg-white",
                )}
              >
                <input
                  type="radio"
                  name="payment"
                  value={p.key}
                  checked={f.payment === p.key}
                  onChange={set("payment")}
                  className="accent-[#794e2f]"
                />
                <Icon name="wallet" className="size-4 text-terracotta" />
                {p.label}
              </label>
            ))}
          </div>
          {deposit && (
            <p className="mt-5 rounded-r-xl border-l-2 border-sand bg-linen p-4 text-[13px] text-brown">
              Đơn từ 2.000.000₫ áp dụng <strong>đặt cọc 30–50%</strong>. Ngọc An chỉ tiến hành chuẩn bị sau khi nhận tiền cọc.
            </p>
          )}
        </Block>
      </div>

      {/* Tóm tắt đơn: dính và luôn nằm giữa chiều cao vùng nhìn (dưới header) khi cuộn — giống trang giỏ hàng */}
      <StickyCenter className="max-xl:static">
        <aside className="space-y-4 rounded-2xl bg-linen p-6">
          <p className="flex items-baseline justify-between font-display text-[1.4rem] text-brown-deep">
            Đơn hàng <span className="font-sans text-[12px] text-muted">{items.length} sản phẩm</span>
          </p>
          {/* ≥1280px: danh sách cuộn riêng (ẩn thanh cuộn, mờ dần mép dưới); Lenis tự cuộn mượt vùng lồng (allowNestedScroll).
              KHÔNG đặt data-lenis-prevent: ở điện thoại / tablet danh sách không cuộn riêng → thuộc tính đó làm trang
              chuyển sang cuộn native giật cục mỗi khi lăn / vuốt qua vùng này. */}
          <ul
            className={cn(
              // Chỉ giới hạn chiều cao khi thẻ dính bên phải (≥1280px); điện thoại / tablet hiện đủ danh sách
              "no-scrollbar -mx-1 space-y-3 px-1 pt-1.5 xl:max-h-[clamp(8rem,calc(100svh-var(--header-height)-27.5rem),13.75rem)] xl:overflow-y-auto xl:overscroll-contain",
              items.length > 2 && "xl:pb-2 xl:[mask-image:linear-gradient(to_bottom,#000_calc(100%-22px),transparent)]",
            )}
          >
            {items.map(({ slug, qty, product }) => (
              <li key={slug} className="flex items-center gap-3">
                <span className="relative shrink-0">
                  <span className="relative block size-14 overflow-hidden rounded-lg bg-ivory">
                    <Image src={product.image} alt="" fill sizes="56px" className="object-cover" />
                  </span>
                  <span className="absolute -top-1.5 -right-1.5 grid size-5 place-items-center rounded-full bg-brown text-[10px] font-bold text-cream ring-2 ring-linen">
                    {qty}
                  </span>
                </span>
                <span className="line-clamp-2 flex-1 text-[13.5px] leading-snug text-brown-deep">{product.name}</span>
                <span className="text-[13px] font-semibold whitespace-nowrap">{formatPrice(qty * product.price)}</span>
              </li>
            ))}
          </ul>
          <FreeShipProgress subtotal={subtotal} />
          <dl className="space-y-2 border-t border-brown/10 pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">Tạm tính</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Phí giao</dt>
              <dd>{f.method === "pickup" ? "0₫" : freeShip ? "Miễn phí ≤ 5km" : "Báo khi xác nhận"}</dd>
            </div>
          </dl>
          <div className="flex items-baseline justify-between border-t border-brown/10 pt-4">
            <span className="text-sm text-muted">Tổng</span>
            <span className="font-display text-[1.6rem] leading-none text-brown-deep">{formatPrice(subtotal)}</span>
          </div>
          <button
            type="submit"
            className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-rust font-semibold text-white transition-colors hover:bg-terracotta"
          >
            Gửi đơn hàng <Icon name="arrow" className="size-4" />
          </button>
          <p className="-mt-1 text-center text-[12px] leading-relaxed text-balance text-muted">
            Đặt hàng là bạn đồng ý với{" "}
            <Link href="/chinh-sach" className="font-medium text-terracotta transition-colors hover:text-rust">
              chính sách bán hàng
            </Link>{" "}
            · Giá được xác nhận trước khi chốt đơn.
          </p>
        </aside>
      </StickyCenter>
    </form>
  );
}

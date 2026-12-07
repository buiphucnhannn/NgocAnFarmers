"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import useScrollLock from "@/hooks/useScrollLock";
import { SITE } from "@/constants/site";
import Icon from "@/components/ui/Icon";
import { usePresence } from "@/hooks/usePresence";
import { revealError } from "@/lib/revealError";
import { cn } from "@/lib/utils";

/** Ảnh cột trái của popup */
const MODAL_IMAGE = "/images/services/flowers.jpg";

const NEEDS = ["Đặt hoa tươi", "Giỏ quà trái cây", "Mâm lễ – mâm cúng", "Đặc sản OCOP", "Cây xanh phong thủy", "Đơn doanh nghiệp"];

const BULLETS = ["Tư vấn mẫu theo dịp & ngân sách", "Báo giá nhanh qua Zalo trong ít phút", "Giao hỏa tốc nội thành 120 – 180 phút"];

const initial = { name: "", phone: "", needs: [], note: "", agree: false };
const isPhone = (v) => /^(\+?84|0)\d{9,10}$/.test(v.replace(/[\s.-]/g, ""));

function ConsultForm({ onDone }) {
  const [v, setV] = useState(initial);
  const [errors, setErrors] = useState({});
  const set = (k, val) => {
    setV((s) => ({ ...s, [k]: val }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (v.name.trim().length < 2) next.name = "Vui lòng nhập họ tên";
    if (!isPhone(v.phone)) next.phone = "Số điện thoại chưa hợp lệ";
    // Nghị định 13/2023/NĐ-CP: cần sự đồng ý rõ ràng (chủ động tick, không tick sẵn) trước khi xử lý dữ liệu cá nhân
    if (!v.agree) next.agree = "Vui lòng đồng ý để Ngọc An liên hệ tư vấn";
    setErrors(next);
    if (Object.keys(next).length) {
      revealError(document.getElementById(`consult-${Object.keys(next)[0]}`));
      return;
    }
    // TODO: nối API / Google Sheet nhận yêu cầu tư vấn
    onDone();
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-[clamp(8px,1.6svh,14px)] sm:space-y-3.5">
      <div className="grid grid-cols-2 gap-3 lg:gap-4">
        {[
          { k: "name", ph: "Họ tên *", ac: "name" },
          { k: "phone", ph: "Điện thoại / Zalo *", ac: "tel", type: "tel" },
        ].map((f) => (
          <div key={f.k} className="relative pb-1">
            <label htmlFor={`consult-${f.k}`} className="sr-only">
              {f.ph}
            </label>
            <input
              id={`consult-${f.k}`}
              type={f.type || "text"}
              inputMode={f.type === "tel" ? "tel" : undefined}
              autoComplete={f.ac}
              placeholder={f.ph}
              value={v[f.k]}
              onChange={(e) => set(f.k, e.target.value)}
              aria-invalid={!!errors[f.k]}
              className={cn("field h-10 text-[14px] max-sm:px-3 max-sm:text-[13.5px] sm:h-11", errors[f.k] && "border-rust")}
            />
            {errors[f.k] && (
              <p className="pointer-events-none absolute -bottom-1.5 left-3 bg-ivory px-1.5 text-[11.5px] leading-4 text-rust">
                {errors[f.k]}
              </p>
            )}
          </div>
        ))}
      </div>

      <fieldset>
        <legend className="mb-[clamp(6px,1svh,8px)] pl-1 text-[12.5px] sm:mb-2 sm:text-[13px] font-medium text-muted">
          Bạn quan tâm <span className="font-normal text-muted/70">(chọn một hoặc nhiều)</span>
        </legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {NEEDS.map((n, i) => (
            <button
              key={n}
              type="button"
              aria-pressed={v.needs.includes(i)}
              onClick={() => setV((s) => ({ ...s, needs: s.needs.includes(i) ? s.needs.filter((x) => x !== i) : [...s.needs, i] }))}
              className={cn(
                "flex min-h-[clamp(34px,5svh,40px)] items-center justify-center rounded-xl border px-2 py-1 text-center text-[12.5px] sm:min-h-10 sm:py-1.5 leading-snug transition-colors lg:text-[13px]",
                v.needs.includes(i) ? "border-brown bg-brown text-cream" : "border-line bg-white text-ink/80 hover:border-brown/40",
              )}
            >
              {n}
            </button>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="consult-note" className="sr-only">
          Lời nhắn
        </label>
        <textarea
          id="consult-note"
          rows={2}
          placeholder="Dịp tặng, ngân sách, thời gian giao mong muốn…"
          value={v.note}
          onChange={(e) => set("note", e.target.value)}
          className="field resize-none text-[14px] leading-snug max-sm:py-2"
        />
      </div>

      {/* Đồng ý xử lý dữ liệu cá nhân (bắt buộc) */}
      <div>
        <label
          htmlFor="consult-agree"
          className="flex cursor-pointer items-start gap-2.5 text-[12px] leading-snug text-muted sm:text-[12.5px]"
        >
          <input
            id="consult-agree"
            type="checkbox"
            checked={v.agree}
            onChange={(e) => set("agree", e.target.checked)}
            aria-invalid={!!errors.agree}
            className={cn("mt-px size-4 shrink-0 cursor-pointer rounded accent-brown", errors.agree && "outline outline-1 outline-rust")}
          />
          <span>
            Tôi đồng ý để Ngọc An thu thập và sử dụng họ tên, số điện thoại của tôi nhằm liên hệ tư vấn, theo{" "}
            <a href="/chinh-sach#bao-mat" target="_blank" className="font-medium text-terracotta transition-colors hover:text-rust">
              Chính sách bảo mật
            </a>{" "}
            (Nghị định 13/2023/NĐ-CP). *
          </span>
        </label>
        {errors.agree && <p className="mt-1 pl-6.5 text-[11.5px] text-rust">{errors.agree}</p>}
      </div>

      <button
        type="submit"
        className="group flex h-[clamp(42px,6svh,48px)] w-full items-center justify-center gap-2.5 rounded-xl bg-brown sm:h-12 text-[14.5px] font-semibold text-cream transition-colors hover:bg-rust"
      >
        Nhận tư vấn miễn phí <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
      </button>
    </form>
  );
}

/**
 * Popup đăng ký tư vấn dùng chung toàn site (thay cho trang Liên hệ).
 * Mở bằng BẤT KỲ phần tử nào có thuộc tính data-consult.
 */
export default function ConsultModal() {
  const [open, setOpen] = useState(false);
  const [session, setSession] = useState(0);
  const [done, setDone] = useState(false);
  const { mounted, closing } = usePresence(open, 380);
  useScrollLock(open);
  const closeRef = useRef(null);
  const openerRef = useRef(null);
  const close = useCallback(() => setOpen(false), []);

  // Mở bằng [data-consult] ở bất kỳ đâu
  useEffect(() => {
    const onClick = (e) => {
      const el = e.target.closest?.("[data-consult]");
      if (!el) return;
      e.preventDefault();
      openerRef.current = el;
      setDone(false);
      setSession((n) => n + 1);
      setOpen(true);
    };
    // Link có #tu-van (VD: /#tu-van) cũng mở popup
    const fromHash = () => {
      if (window.location.hash !== "#tu-van") return;
      history.replaceState(null, "", window.location.pathname + window.location.search);
      setOpen(true);
    };
    const raf = requestAnimationFrame(fromHash);
    document.addEventListener("click", onClick);
    window.addEventListener("hashchange", fromHash);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("click", onClick);
      window.removeEventListener("hashchange", fromHash);
    };
  }, []);

  // Khóa cuộn + Esc + focus
  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    const raf = requestAnimationFrame(() => closeRef.current?.focus({ preventScroll: true }));
    const opener = openerRef.current;
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      opener?.focus?.({ preventScroll: true });
    };
  }, [open, close]);

  if (!mounted) return null;

  const quick = [
    { href: `tel:${SITE.contact.phone}`, label: SITE.contact.phoneDisplay, icon: "phone" },
    { href: SITE.contact.zalo, label: "Zalo", icon: "chat", ext: true },
    { href: SITE.socials.messenger, label: "Messenger", icon: "facebook", ext: true },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="consult-title"
      className={cn("fixed inset-0 z-[150] flex items-center justify-center p-3 sm:p-6", closing && "pointer-events-none")}
    >
      <div
        onClick={close}
        className={cn(
          "absolute inset-0 bg-brown-deep/55 backdrop-blur-[3px]",
          closing ? "animate-[modal-fade-out_.38s_ease-in_both]" : "animate-[modal-fade-in_.4s_ease-out_both]",
        )}
      />

      <div
        className={cn(
          "relative grid max-h-[calc(100svh-24px)] w-full max-w-[560px] grid-rows-[minmax(0,1fr)] overflow-hidden rounded-[22px] bg-ivory shadow-[0_40px_90px_-30px_rgba(47,33,24,0.6)] lg:max-w-[1040px] lg:grid-cols-[0.42fr_0.58fr]",
          closing
            ? "animate-[modal-sheet-out_.36s_cubic-bezier(.4,0,1,1)_both]"
            : "animate-[modal-sheet-in_.6s_cubic-bezier(.22,1,.36,1)_both]",
        )}
      >
        {/* Cột ảnh (desktop) */}
        <div className="relative hidden lg:block">
          <Image src={MODAL_IMAGE} alt="" fill sizes="440px" quality={90} className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-brown-deep/90 via-brown-deep/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 px-9 pt-10 pb-10 text-cream">
            <p className="font-display text-[30px] leading-[1.32]">
              Trao gửi yêu thương,
              <br />
              <em className="text-sand">đong đầy Bình An</em>
            </p>
            <ul className="mt-5 space-y-2.5">
              {BULLETS.map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-[14.5px] leading-snug text-cream/90">
                  <Icon name="check" className="mt-0.5 size-4 shrink-0 text-sand" strokeWidth={2.2} />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Cột form */}
        <div
          data-lenis-prevent
          className="no-scrollbar relative min-h-0 overflow-y-auto overscroll-contain px-4 pt-[clamp(14px,2.6svh,24px)] pb-[clamp(12px,2svh,20px)] sm:px-9 sm:pt-8 sm:pb-6 lg:flex lg:flex-col lg:justify-center lg:px-12 lg:py-8"
        >
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            aria-label="Đóng"
            className="absolute top-3 right-3 grid size-10 place-items-center rounded-full text-brown/70 outline-none focus-visible:ring-2 focus-visible:ring-terracotta/50 transition-colors hover:bg-linen hover:text-brown-deep sm:top-4 sm:right-4"
          >
            <Icon name="close" className="size-5" />
          </button>

          {done ? (
            <div className="flex min-h-[420px] flex-col items-center justify-center text-center" role="status">
              <span className="grid size-16 place-items-center rounded-full bg-leaf/15 text-leaf">
                <Icon name="check" className="size-8" strokeWidth={2.2} />
              </span>
              <p className="mt-5 font-display text-3xl text-brown-deep">Cảm ơn bạn!</p>
              <p className="mt-2 max-w-sm text-[15px] text-muted">
                Ngọc An đã nhận yêu cầu và sẽ gọi lại sớm nhất. Cần gấp, hãy gọi hotline {SITE.contact.phoneDisplay}.
              </p>
              <button
                type="button"
                onClick={close}
                className="mt-7 h-11 rounded-xl border border-brown/30 px-6 text-sm font-semibold text-brown transition-colors hover:bg-brown hover:text-cream"
              >
                Đóng
              </button>
            </div>
          ) : (
            <>
              <div className="flex flex-col items-center text-center">
                <Image
                  src="/images/brand/logo-wordmark.png"
                  alt={SITE.name}
                  width={1609}
                  height={486}
                  className="h-[clamp(22px,3.6svh,32px)] w-auto sm:h-8"
                />
                <h3
                  id="consult-title"
                  className="mt-[clamp(6px,1.2svh,10px)] font-display text-[clamp(21px,3.4svh,26px)] leading-tight text-brown-deep sm:mt-2.5 sm:text-[30px]"
                >
                  Nhận tư vấn <em className="text-terracotta">miễn phí</em>
                </h3>
                <p className="mt-1.5 max-w-md text-[12.5px] leading-relaxed text-pretty text-muted sm:text-[13.5px]">
                  Để lại thông tin — Ngọc An gọi lại tư vấn mẫu hoa, giỏ quà, mâm lễ phù hợp dịp và ngân sách của bạn.
                </p>
              </div>

              <div className="mt-[clamp(10px,2.2svh,20px)] sm:mt-5">
                <ConsultForm key={session} onDone={() => setDone(true)} />
              </div>

              <div className="mt-[clamp(10px,1.8svh,16px)] flex flex-wrap items-center justify-center gap-x-4 gap-y-1 border-t border-line pt-[clamp(8px,1.6svh,14px)] text-[12.5px] text-muted sm:mt-4 sm:gap-x-5 sm:pt-3.5 sm:text-[13px]">
                <span>Hoặc liên hệ nhanh</span>
                {quick.map((q) => (
                  <a
                    key={q.label}
                    href={q.href}
                    {...(q.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="inline-flex items-center gap-1.5 font-semibold text-brown transition-colors hover:text-terracotta"
                  >
                    <Icon name={q.icon} className="size-4" /> {q.label}
                  </a>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

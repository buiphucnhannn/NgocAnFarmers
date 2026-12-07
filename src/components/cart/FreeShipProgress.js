import { SITE } from "@/constants/site";
import { formatPrice } from "@/lib/utils";
import Icon from "@/components/ui/Icon";

/** Thanh tiến độ miễn phí giao hàng (đơn từ 600.000đ trong 5km). */
export default function FreeShipProgress({ subtotal }) {
  const { freeThreshold, freeRadiusKm } = SITE.shipping;
  const pct = Math.min(100, (subtotal / freeThreshold) * 100);
  const left = freeThreshold - subtotal;

  return (
    <div>
      <p className="flex items-center gap-2 text-[13px] text-brown">
        <Icon name="truck" className="size-4 shrink-0 text-terracotta" />
        {left > 0 ? (
          <span className="text-balance">
            Thêm <strong className="text-rust">{formatPrice(left)}</strong> để được miễn phí giao <span className="whitespace-nowrap">trong {freeRadiusKm}km</span>
          </span>
        ) : (
          <span className="font-semibold text-balance text-leaf">
            Đơn được miễn phí giao <span className="whitespace-nowrap">trong {freeRadiusKm}km 🎉</span>
          </span>
        )}
      </p>
      <div className="mt-2.5 h-1 w-full overflow-hidden bg-line">
        <div className="h-full bg-gradient-to-r from-sand to-terracotta transition-[width] duration-700 ease-soft" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

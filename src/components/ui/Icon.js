/**
 * Bộ icon SVG nét mảnh, dùng chung: <Icon name="phone" className="size-5" />
 */
const PATHS = {
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2",
  cart: "M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6.2M9 20.5h.01M17 20.5h.01",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm9 3-4.3-4.3",
  arrow: "M5 12h14m-6-6 6 6-6 6",
  "arrow-left": "M19 12H5m6 6-6-6 6-6",
  chevron: "m6 9 6 6 6-6",
  truck: "M3 6h11v10H3zM14 9h4l3 3v4h-7M7.5 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm10 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z",
  leaf: "M5 19c0-8 5-14 15-14 0 10-6 15-14 15M5 19l7-7",
  gift: "M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7S10.5 3 8 3.5 7 7 12 7Zm0 0s1.5-4 4-3.5S17 7 12 7Z",
  shield: "M12 3 4.5 6v5.5c0 4.5 3.2 8 7.5 9.5 4.3-1.5 7.5-5 7.5-9.5V6L12 3Zm-3.5 9 2.5 2.5 4.5-5",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v4.5l3 2",
  pin: "M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  camera: "M4 8h3l2-3h6l2 3h3v11H4zM12 16.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z",
  card: "M5 4h14v16H5zM9 9h6M9 13h6M9 17h3",
  menu: "M4 7h16M4 12h16M4 17h10",
  filter: "M4 6.5h16M7 12h10M10 17.5h4",
  expand: "M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7",
  close: "M6 6l12 12M18 6 6 18",
  plus: "M12 5v14M5 12h14",
  minus: "M5 12h14",
  trash: "M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3",
  check: "m5 12.5 4.5 4.5L19 7.5",
  star: "m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.8L12 3.5Z",
  heart: "M12 20s-8-4.6-8-10.4A4.6 4.6 0 0 1 12 6.8a4.6 4.6 0 0 1 8 2.8C20 15.4 12 20 12 20Z",
  sparkle: "M12 3v4m0 10v4M3 12h4m10 0h4M6 6l2.5 2.5m7 7L18 18M6 18l2.5-2.5m7-7L18 6",
  calendar: "M4 6h16v15H4zM4 10h16M8 3v5m8-5v5",
  wallet: "M4 7h15v13H4zM4 7l11-3v3M15 13.5h.01",
  chat: "M12 4.5c4.7 0 8.5 3.1 8.5 7s-3.8 7-8.5 7c-1.1 0-2.1-.2-3.1-.5L4.5 19.5l1.2-3.4C4.4 14.8 3.5 13.2 3.5 11.5c0-3.9 3.8-7 8.5-7Z",
  clipboard: "M9 3.5h6v3H9zM7.5 5H5.5v15.5h13V5h-2M8.5 11h7M8.5 14.5h7M8.5 18h4",
  facebook: "M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v7h4v-7h3l1-4h-4V8Z",
  tiktok: "M15 3c.4 2.6 2 4.2 4.5 4.5v3.3a8 8 0 0 1-4.5-1.4v6.1A5.6 5.6 0 1 1 9.4 10v3.4a2.3 2.3 0 1 0 2.3 2.3V3H15Z",
};

export default function Icon({ name, className = "size-5", strokeWidth = 1.6, filled = false }) {
  if (name === "zalo") {
    return (
      <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
        <path fill="#0068ff" d="M24 4C12.4 4 3 12.3 3 22.6c0 5.9 3.1 11.2 8 14.6l-1.3 6.3 6.6-3.6c2.4.7 5 1.1 7.7 1.1 11.6 0 21-8.3 21-18.5S35.6 4 24 4Z" />
        <text x="24" y="27.5" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff" fontFamily="Arial, sans-serif">Zalo</text>
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={PATHS[name]} />
    </svg>
  );
}

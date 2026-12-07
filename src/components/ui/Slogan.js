/**
 * Slogan dạng "vế 1 – vế 2": xuống dòng ngay sau dấu gạch để mỗi vế nằm trọn một dòng (không ngắt giữa cụm từ).
 * `quoted`: thêm ngoặc kép “…”.
 */
export default function Slogan({ text, quoted = false }) {
  const [a, b] = text.split(/\s+–\s+/);
  const open = quoted ? "“" : "";
  const close = quoted ? "”" : "";
  if (!b) return <>{open + text + close}</>;
  return (
    <>
      <span className="whitespace-nowrap">
        {open}
        {a} –
      </span>
      <br />
      <span className="whitespace-nowrap">
        {b}
        {close}
      </span>
    </>
  );
}

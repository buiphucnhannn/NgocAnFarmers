/**
 * Nội dung mô tả theo nhóm — trích từ Chính sách bán hàng (docs/).
 */
export const CARE_GUIDE = {
  "hoa-tuoi":
    "Đặt hoa nơi thoáng mát, tránh ánh nắng trực tiếp, nguồn nhiệt và gió mạnh. Bổ sung nước theo hướng dẫn của shop; với hoa cắm bình, vệ sinh bình và thay nước định kỳ.",
  "trai-cay":
    "Bảo quản theo hướng dẫn riêng của từng loại: loại để nhiệt độ phòng và loại cần bảo quản lạnh. Rửa trái cây trước khi dùng, hạn chế để nơi nhiệt độ cao.",
  "qua-tang-mam-le":
    "Trái cây trong giỏ/mâm bảo quản nơi thoáng mát. Sản phẩm đóng gói giữ nơi khô ráo, tránh nắng trực tiếp, độ ẩm cao và va đập.",
  nutrition:
    "Bảo quản nơi khô ráo, sạch sẽ, tránh ánh nắng trực tiếp và độ ẩm cao. Thực hiện theo hạn sử dụng và hướng dẫn trên nhãn sản phẩm.",
  "cay-xanh":
    "Đặt nơi có ánh sáng tán xạ, tưới khi mặt đất khô. Ngọc An hướng dẫn chi tiết cách chăm từng loại cây khi giao.",
  "nha-ngoc-an":
    "Sản phẩm nhà làm trong ngày, không chất bảo quản. Giữ lạnh 2–6°C và dùng ngon nhất trong 24 giờ.",
  "vat-tu-khac": "Bảo quản nơi khô ráo, tránh mưa nắng trực tiếp.",
};

export const COMPLAINT_WINDOW = {
  "hoa-tuoi": "Tiếp nhận phản hồi ngay tại thời điểm nhận hàng.",
  default: "Tiếp nhận phản hồi trong vòng 24 giờ kể từ khi nhận hàng.",
};

export function describe(product, category) {
  const base = {
    "hoa-tuoi": `${product.name} được cắm từ hoa tuyển chọn nhập mới mỗi ngày tại ${product.origin}. Mẫu thực tế giống 80–90% ảnh do độ nở tự nhiên của hoa và mùa vụ; Ngọc An gửi ảnh thành phẩm qua Zalo để bạn duyệt trước khi giao.`,
    "trai-cay": `${product.name} có nguồn gốc rõ ràng từ ${product.origin}, tuyển chọn kỹ lưỡng, tươi ngon, không dập nát. Ưu tiên nông sản đạt chuẩn VietGAP/GlobalGAP và trái cây nhập khẩu chính ngạch.`,
    nutrition: `${product.name} — đặc sản ${product.origin}, tinh hoa nông sản Việt được Ngọc An tuyển chọn tận tâm. Phù hợp làm quà biếu, bồi bổ sức khỏe và chế độ ăn thực dưỡng, eat clean.`,
    "qua-tang-mam-le": `${product.name} được thiết kế tại Ngọc An, đóng gói chỉn chu, đúng định lượng và chủng loại như tư vấn. Tặng kèm thiệp thiết kế riêng và hỗ trợ soạn lời chúc theo từng dịp.`,
    "cay-xanh": `${product.name} từ ${product.origin}, cây khỏe, dáng đẹp, hợp đặt bàn làm việc, phòng khách hay làm quà khai trương. Mang ý nghĩa khơi nguồn sinh khí, đong đầy tài lộc.`,
    "nha-ngoc-an": `${product.name} nhà làm trong ngày từ trái cây và nguyên liệu tươi tại quầy Ngọc An. Vị lành tự nhiên, không chất bảo quản.`,
    "vat-tu-khac": `${product.name} — vật tư chọn lọc cho khu vườn nhỏ và góc cây xanh trong nhà.`,
  };
  return base[category] ?? "";
}

/** Điểm nổi bật hiển thị cạnh tên sản phẩm (theo nhóm) — chỉ nêu cam kết dịch vụ có thật của cửa hàng */
export const HIGHLIGHTS = {
  "hoa-tuoi": ["Hoa nhập mới mỗi sáng", "Cắm & gói trong ngày", "Gửi ảnh thành phẩm trước khi giao", "Tặng thiệp viết tay"],
  "trai-cay": ["Nguồn gốc rõ ràng", "Tuyển chọn từng trái, không dập", "Ưu tiên chuẩn VietGAP/GlobalGAP", "Gói quà theo yêu cầu"],
  "qua-tang-mam-le": ["Thiết kế tại cửa hàng", "Đúng định lượng như tư vấn", "Tặng thiệp & hỗ trợ lời chúc", "Duyệt mẫu qua Zalo"],
  nutrition: ["Đặc sản vùng miền tuyển chọn", "Nhãn mác, hạn dùng rõ ràng", "Hợp làm quà biếu", "Gói quà miễn phí"],
  "cay-xanh": ["Cây khỏe, dáng đẹp", "Hướng dẫn chăm sóc khi giao", "Hợp quà khai trương", "Thay chậu theo yêu cầu"],
  "nha-ngoc-an": ["Làm trong ngày", "Không chất bảo quản", "Nguyên liệu tươi tại quầy", "Giữ lạnh khi giao"],
  "vat-tu-khac": ["Vật tư chọn lọc", "Tư vấn cách dùng", "Giao cùng cây xanh", "Hàng có sẵn tại cửa hàng"],
};

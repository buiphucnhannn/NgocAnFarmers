/**
 * Thông tin chung của website — sửa ở đây, mọi nơi khác tự cập nhật.
 * Nguồn: docs/demo.docx + logo. Các mục TODO cần xác nhận lại với chủ cửa hàng.
 * Lưu ý: KHÔNG đưa thông tin cá nhân trong giấy chứng nhận hộ kinh doanh lên web.
 */
const ADDRESS =
  "Số 70 đường An Mỹ – Phú Mỹ, khu phố Phú Mỹ 3, phường Bình Dương, TP. Hồ Chí Minh";

export const SITE = {
  name: "Ngọc An Farmers Market",
  shortName: "Ngọc An",
  tagline: "Trao gửi yêu thương, đong đầy Bình An",
  description:
    "Hoa tươi, trái cây Việt chất lượng cao, đặc sản OCOP, quà tặng – mâm lễ và cây xanh phong thủy. Tất cả ở một nơi, tuyển chọn tận tâm tại Ngọc An Farmers Market.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  locale: "vi_VN",
  contact: {
    phone: "0945188819",
    phoneDisplay: "0945 188 819", // TODO: xác nhận đây là hotline chính thức
    zalo: "https://zalo.me/0945188819",
    address: ADDRESS,
    openingHours: "7:00 – 21:00 hằng ngày", // TODO: xác nhận giờ mở cửa
    mapUrl: "https://maps.app.goo.gl/pnTLPBGm2A9Aydju9",
    mapEmbed: `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`,
  },
  socials: {
    facebook: "https://www.facebook.com/share/1522FuuKesn/",
    tiktok: "https://www.tiktok.com/@ngc.an.fruit.bnh",
    tiktokHandle: "@ngc.an.fruit.bnh",
    messenger: "https://www.facebook.com/share/1522FuuKesn/", // TODO: đổi sang https://m.me/<tên-trang> khi có username Fanpage
  },
  shipping: {
    freeThreshold: 600000, // miễn phí giao đơn từ 600.000đ trong bán kính 5km
    freeRadiusKm: 5,
    expressMinutes: "120 – 180 phút",
    depositThreshold: 2000000, // đơn từ 2 triệu: cọc 30–50%
  },
};

/** 6 slogan chính thức của thương hiệu */
export const SLOGANS = {
  welcome: "Vào Ngọc An – chạm Bình An",
  ritual: "Giữ trọn lễ nghi – tâm an thành kính",
  love: "Gửi trọn yêu thương – thay lời muốn nói",
  ocop: "Tinh hoa nông sản Việt – đặc sản chuẩn OCOP – tuyển chọn tận tâm",
  fresh: "Vị lành tự nhiên – tươi mới mỗi ngày",
  fortune: "Khơi nguồn sinh khí – đong đầy tài lộc",
};

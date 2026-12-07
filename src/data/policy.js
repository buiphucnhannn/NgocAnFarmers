/**
 * Chính sách bán hàng — chuyển nguyên văn từ
 * "docs/Chính sách bán hàng - Shop Trái Cây - Hoa Tươi - Quà Tặng Ngọc An.docx".
 * Mỗi item: chuỗi, hoặc { lead, text } để in đậm phần đầu, hoặc { lead, sub: [] } cho danh sách con.
 */
export const POLICY = [
  {
    id: "chat-luong",
    title: "Cam kết chất lượng sản phẩm",
    items: [
      { lead: "Hoa tươi:", text: "100% hoa tuyển chọn nhập mới mỗi ngày. Các mẫu thiết kế đảm bảo tính thẩm mỹ và giống mẫu từ 80% – 90% (sự chênh lệch nhỏ phụ thuộc vào độ nở tự nhiên của hoa và đặc thù mùa vụ; Ngọc An Farmers Market sẽ thay thế một số sản phẩm, chi tiết nhỏ có chất lượng tương đương)." },
      { lead: "Trái cây:", text: "Nguồn gốc rõ ràng (trái cây nhập khẩu chính ngạch và nông sản đạt chuẩn VietGAP/GlobalGAP, OCOP, sản xuất sạch, an toàn), tuyển chọn kỹ lưỡng, tươi ngon, không dập nát." },
      { lead: "Quà tặng & bao bì:", text: "Đóng gói chỉn chu, sang trọng, đảm bảo đúng định lượng, chủng loại và thương hiệu như đã tư vấn." },
    ],
  },
  {
    id: "giao-hang",
    title: "Quy trình xác nhận & giao hàng",
    items: [
      { lead: "Duyệt mẫu trước khi giao:", text: "Ngọc An Farmers Market luôn chụp ảnh hoặc quay video thành phẩm thực tế gửi qua Zalo/Viber để quý khách kiểm tra trước khi xuất kho. Đối với các đơn hỏa tốc, nếu sau 15 phút gửi ảnh quý khách chưa phản hồi, shop xin phép tiến hành giao hàng để đảm bảo đúng tiến độ." },
      {
        lead: "Thời gian giao hàng:",
        sub: [
          "Giao hỏa tốc: nội thành TP.HCM trong vòng 120 – 180 phút đối với các mẫu có sẵn.",
          "Hàng thiết kế riêng, đơn hàng lớn: các mẫu hoa, giỏ trái cây hoặc hộp quà thiết kế theo yêu cầu vui lòng đặt trước tối thiểu 1 ngày.",
        ],
      },
    ],
    table: [
      ["Miễn phí giao hàng", "Áp dụng cho đơn hàng từ 600.000đ trong bán kính 5km."],
      ["Khu vực ngoài bán kính", "Tính phí theo biểu phí thực tế của đối tác vận chuyển (Grab, Ahamove...)."],
      ["Quy định giao nhận", "Đơn hàng được vận chuyển bằng quy trình chống sốc và giữ nhiệt chuyên biệt."],
      ["Xác nhận giao quà", "Nhân viên giao hàng chụp ảnh xác nhận tại điểm nhận gửi lại cho người đặt. Chữ ký hoặc xác nhận của người nhận hộ được tính là hoàn tất giao hàng về mặt ngoại quan."],
    ],
  },
  {
    id: "dat-hang",
    title: "Quy định đặt hàng & xác nhận đơn hàng",
    items: [
      "Khách hàng vui lòng cung cấp đầy đủ thông tin gồm: sản phẩm, số lượng, nội dung thiệp (nếu có), thời gian giao, địa chỉ và số điện thoại người nhận.",
      "Đơn hàng được xem là xác nhận khi Ngọc An Farmers Market đã phản hồi xác nhận thông tin, giá trị đơn hàng và thời gian giao dự kiến. Đối với đơn hàng thuộc diện đặt cọc, shop chỉ tiến hành chuẩn bị sau khi nhận được tiền cọc.",
      "Khách hàng vui lòng kiểm tra kỹ nội dung thiệp, thông tin người nhận và địa chỉ giao hàng trước khi xác nhận. Ngọc An Farmers Market không chịu trách nhiệm đối với sai sót phát sinh từ thông tin khách hàng đã cung cấp và xác nhận.",
    ],
  },
  {
    id: "gia-ban",
    title: "Chính sách giá bán & thay thế sản phẩm",
    items: [
      "Giá bán được thông báo và xác nhận với khách hàng trước khi chốt đơn. Các khoản phí phát sinh (nếu có), bao gồm phí giao hàng, phụ phí giao gấp hoặc yêu cầu đặc biệt, sẽ được thông tin rõ trước khi thực hiện.",
      "Do đặc thù hoa tươi và trái cây phụ thuộc mùa vụ, nguồn cung và thời điểm nhập hàng, giá bán có thể thay đổi. Ngọc An Farmers Market sẽ thông báo và chỉ áp dụng mức giá mới sau khi khách hàng đồng ý.",
      "Trường hợp sản phẩm hoặc nguyên liệu đã chọn tạm hết hàng, Ngọc An Farmers Market sẽ liên hệ đề xuất sản phẩm thay thế có giá trị và chất lượng tương đương hoặc phương án điều chỉnh phù hợp, và chỉ thực hiện thay thế sau khi được khách hàng xác nhận.",
    ],
  },
  {
    id: "giao-khong-thanh-cong",
    title: "Quy định giao hàng không thành công",
    items: [
      "Khách hàng vui lòng đảm bảo người nhận có mặt hoặc có người nhận thay tại địa chỉ và khung giờ đã thống nhất; đồng thời cung cấp số điện thoại liên hệ chính xác.",
      "Trường hợp giao hàng không thành công do người nhận không nghe máy, không có mặt, từ chối nhận hoặc địa chỉ/thông tin liên hệ không chính xác, Ngọc An Farmers Market sẽ liên hệ người đặt để thống nhất phương án giao lại hoặc nhận hàng tại cửa hàng.",
      "Chi phí giao lại, thời gian giao lại và cách xử lý đối với sản phẩm tươi sẽ được trao đổi với khách hàng tùy tình trạng thực tế. Trường hợp phát sinh chi phí do thông tin hoặc việc tiếp nhận từ phía khách hàng, khách hàng vui lòng thanh toán khoản phí hợp lý đã được thông báo.",
    ],
  },
  {
    id: "thanh-toan",
    title: "Thanh toán & hủy / thay đổi đơn hàng",
    items: [
      { lead: "Hình thức thanh toán:", text: "Tiền mặt, chuyển khoản ngân hàng, ví điện tử (MoMo, ZaloPay) hoặc quẹt thẻ trực tiếp tại cửa hàng." },
      { lead: "Quy định đặt cọc:", text: "Áp dụng đặt cọc trước 30% – 50% giá trị đơn hàng có giá trị từ 2 triệu đồng trở lên, đối với lẵng hoa sự kiện lớn, giỏ quà thiết kế riêng hoặc đơn hàng doanh nghiệp số lượng nhiều." },
      {
        lead: "Hủy hoặc thay đổi đơn hàng:",
        sub: [
          "Thông báo trước giờ giao từ 6 tiếng: hỗ trợ đổi mẫu, dời lịch giao miễn phí hoặc bảo lưu tiền cọc cho đơn hàng kế tiếp.",
          "Thông báo khi shop đã hoàn thiện cắm hoa / lên giỏ quà: không áp dụng hoàn cọc do đặc thù nguyên vật liệu tươi đã cắt gọt theo yêu cầu riêng.",
        ],
      },
    ],
  },
  {
    id: "doi-tra",
    title: "Bảo hành, đổi trả & hoàn tiền",
    intro: "Ngọc An Farmers Market áp dụng cơ chế xử lý khiếu nại nhanh chóng để bảo vệ tối đa quyền lợi khách hàng.",
    items: [
      { lead: "Thời hạn tiếp nhận khiếu nại:", sub: ["Đối với hoa tươi: tiếp nhận ngay tại thời điểm nhận hàng.", "Đối với trái cây & thực phẩm: trong vòng 24 giờ kể từ khi nhận hàng."] },
      { lead: "Điều kiện áp dụng:", text: "Sản phẩm bị hư hỏng, dập nát do vận chuyển, trái cây bị lỗi chất lượng từ bên trong hoặc giao sai mẫu đã chốt. Quý khách vui lòng chụp ảnh/quay video tình trạng sản phẩm ngay khi phát hiện để shop làm cơ sở xác minh." },
      { lead: "Trường hợp miễn trừ:", text: "Không áp dụng đổi trả nếu sản phẩm hư hỏng do bảo quản sai hướng dẫn sau khi nhận (để hoa/trái cây trực tiếp dưới nắng gắt, trong cốp xe nóng hoặc không cấp nước/làm mát đúng cách)." },
      { lead: "Phương thức xử lý:", text: "Đổi mới sản phẩm tương đương trong thời gian sớm nhất hoặc hoàn tiền 100% giá trị sản phẩm lỗi qua chuyển khoản trong vòng 12 giờ." },
    ],
  },
  {
    id: "uu-dai",
    title: "Ưu đãi khách hàng thân thiết & doanh nghiệp",
    items: [
      { lead: "Tích điểm đổi quà:", text: "Tích lũy 1% giá trị trên mỗi hóa đơn (quy đổi trực tiếp cho các lần mua sắm tiếp theo)." },
      { lead: "Đặc quyền thành viên:", text: "Giảm ngay 5% cho đơn hàng thứ 3 trở đi với giá trị đơn hàng từ 3 triệu đồng trở lên; giảm 10% đơn hàng trong tháng sinh nhật của quý khách." },
      { lead: "Dịch vụ cộng thêm miễn phí:", text: "Tặng kèm thiệp thiết kế riêng, bảng chúc mừng và hỗ trợ biên soạn lời chúc theo từng dịp tặng." },
      { lead: "Khách hàng doanh nghiệp (B2B), cơ quan, tổ chức:", text: "Hỗ trợ xuất hóa đơn VAT đầy đủ, chiết khấu hấp dẫn theo số lượng và cung cấp dịch vụ giao hàng đa điểm theo danh sách yêu cầu." },
    ],
  },
  {
    id: "bao-quan",
    title: "Hướng dẫn bảo quản sản phẩm",
    items: [
      { lead: "Hoa tươi:", text: "Nên đặt hoa ở nơi thoáng mát, tránh ánh nắng trực tiếp, nguồn nhiệt và gió mạnh; bổ sung nước hoặc cấp nước cho hoa theo hướng dẫn của shop. Đối với hoa cắm bình, nên vệ sinh bình và thay nước định kỳ." },
      { lead: "Trái cây:", text: "Bảo quản theo hướng dẫn riêng của từng loại trái cây; phân loại trái cây cần để ở nhiệt độ phòng và loại cần bảo quản lạnh. Rửa trái cây trước khi sử dụng và hạn chế để sản phẩm ở nơi có nhiệt độ cao." },
      { lead: "Quà tặng và sản phẩm đóng gói:", text: "Bảo quản nơi khô ráo, sạch sẽ, tránh ánh nắng trực tiếp, độ ẩm cao và va đập. Với sản phẩm có hạn sử dụng hoặc yêu cầu bảo quản riêng, khách hàng vui lòng thực hiện theo thông tin trên nhãn hoặc hướng dẫn đi kèm." },
    ],
  },
  {
    id: "bao-mat",
    title: "Bảo mật thông tin & tiếp nhận phản hồi",
    items: [
      "Thông tin cá nhân và thông tin đơn hàng của khách hàng được Ngọc An Farmers Market sử dụng nhằm mục đích tư vấn, xác nhận, giao nhận và chăm sóc khách hàng; không tự ý cung cấp cho bên thứ ba, trừ trường hợp cần thiết để thực hiện giao hàng hoặc theo yêu cầu của cơ quan có thẩm quyền theo quy định pháp luật.",
      "Mọi góp ý hoặc khiếu nại, khách hàng vui lòng liên hệ trực tiếp với Ngọc An Farmers Market qua kênh tư vấn đã sử dụng khi đặt hàng, cung cấp mã đơn hàng (nếu có) và hình ảnh/video liên quan để shop kiểm tra, hỗ trợ.",
      "Ngọc An Farmers Market ưu tiên giải quyết phản hồi trên tinh thần thiện chí, minh bạch và bảo đảm quyền lợi hợp lý của khách hàng.",
    ],
  },
];

export const POLICY_HIGHLIGHTS = [
  { v: "120′", t: "Giao hỏa tốc nội thành", d: "120 – 180 phút với mẫu có sẵn" },
  { v: "600k", t: "Miễn phí giao trong 5km", d: "Cho đơn từ 600.000đ" },
  { v: "12h", t: "Hoàn tiền 100%", d: "Nếu sản phẩm lỗi, giao sai mẫu" },
  { v: "1%", t: "Tích điểm mỗi hóa đơn", d: "Giảm 10% tháng sinh nhật" },
];

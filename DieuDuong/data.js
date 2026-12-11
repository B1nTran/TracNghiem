window.QUIZ_CHAPTERS = [
  { id: 1, name: "Hồi sinh tim phổi & Ngừng tuần hoàn", short: "Hồi sinh tim phổi" },
  { id: 2, name: "Suy hô hấp & Hỗ trợ hô hấp", short: "Suy hô hấp" },
  { id: 3, name: "Phù phổi cấp & Suy tim cấp", short: "Phù phổi cấp" },
  { id: 4, name: "Sốc & Hồi sức huyết động", short: "Sốc & Huyết động" },
  { id: 5, name: "Đột quỵ não cấp", short: "Đột quỵ" },
  { id: 6, name: "Hôn mê & Chăm sóc thần kinh", short: "Hôn mê" },
  { id: 7, name: "Ngộ độc cấp & Phơi nhiễm", short: "Ngộ độc cấp" },
  { id: 8, name: "Rắn độc cắn", short: "Rắn độc cắn" }
];

window.QUIZ_QUESTIONS = [
  {
    id: 1,
    ch: 2,
    q: "Người bệnh viêm phổi thở 35 lần/phút, co kéo, SpO₂ 85% khí phòng. Ưu tiên?",
    opts: [
      "Gọi hỗ trợ, đánh giá đường thở và hỗ trợ oxy theo quy trình.",
      "Hỏi đủ tiền sử tiêm chủng trước.",
      "Chờ phim ngực trước cấp oxy.",
      "Bắt đầu tập đi bộ để đánh giá."
    ],
    ans: 0,
    exp: "Nhịp thở 35 lần/phút, co kéo cơ hô hấp và SpO₂ 85% là dấu hiệu suy hô hấp cấp đe dọa tính mạng. Theo nguyên tắc ABC, ưu tiên hàng đầu là gọi hỗ trợ, kiểm soát đường thở và cung cấp oxy ngay lập tức thay vì trì hoãn để hỏi bệnh hay chờ cận lâm sàng."
  },
  {
    id: 2,
    ch: 4,
    q: "Người bệnh xuất huyết tiêu hóa, da lạnh, mạch 124, huyết áp 112/72. Nhận định?",
    opts: [
      "Mạch nhanh xác nhận do lo âu.",
      "Chỉ có nguy cơ nếu đã vô niệu.",
      "Có thể giảm tưới máu dù chưa tụt huyết áp.",
      "Không thể có sốc vì huyết áp tâm thu trên 100."
    ],
    ans: 2,
    exp: "Ở giai đoạn sốc còn bù, cơ thể co mạch ngoại vi (da lạnh) và tăng nhịp tim (mạch 124 lần/phút) để duy trì huyết áp. Do đó, người bệnh đã có giảm tưới máu mô dù huyết áp tâm thu vẫn trên 100 mmHg."
  },
  {
    id: 3,
    ch: 3,
    q: "Người bệnh suy tim thức giấc vì khó thở, ngồi dậy mới dễ thở, ran ẩm hai bên. Bệnh cảnh gợi ý nhất?",
    opts: [
      "Phù phổi cấp do tim.",
      "Tắc đường thở trên do dị vật.",
      "Xẹp phổi nhẹ ngoài cuộc mổ.",
      "Tràn khí màng phổi đơn độc."
    ],
    ans: 0,
    exp: "Cơn khó thở kịch phát về đêm, phải ngồi dậy để thở (orthopnea) kèm ran ẩm hai phế trường ở người bệnh suy tim là biểu hiện điển hình của xung huyết phổi nặng / phù phổi cấp do tim."
  },
  {
    id: 4,
    ch: 1,
    q: "Người lớn đột ngột gục, không đáp ứng, chỉ thở ngáp, không chắc mạch sau tối đa 10 giây. Điều dưỡng làm gì?",
    opts: [
      "Kích hoạt cấp cứu và bắt đầu ép tim ngay.",
      "Chờ điện tâm đồ xác nhận.",
      "Đo huyết áp đủ ba lần.",
      "Theo dõi thở ngáp thêm một phút."
    ],
    ans: 0,
    exp: "Thở ngáp (agonal breathing) là dấu hiệu của ngừng tuần hoàn, không phải thở bình thường. Khi không đáp ứng và không chắc chắn có mạch trong tối đa 10 giây, phải kích hoạt hệ thống cấp cứu và ép tim ngoài lồng ngực ngay."
  },
  {
    id: 5,
    ch: 6,
    q: "Người bệnh không đáp ứng, thở khò khè, còn mạch. Việc đầu tiên?",
    opts: [
      "Hỏi tiền sử thuốc rồi mới khám.",
      "Gọi hỗ trợ và đánh giá, khai thông đường thở.",
      "Lập bảng chăm sóc da trước.",
      "Đợi đặt sonde dạ dày."
    ],
    ans: 1,
    exp: "Người bệnh không đáp ứng kèm tiếng thở khò khè gợi ý tắc nghẽn đường thở (thường do tụt lưỡi hoặc dịch tiết). Dù còn mạch, ưu tiên đầu tiên là gọi hỗ trợ và đánh giá, khai thông đường thở ngay (ngửa đầu – nâng cằm hoặc đẩy hàm nếu nghi chấn thương cổ)."
  },
  {
    id: 6,
    ch: 5,
    q: "Người bệnh đột ngột méo miệng, yếu tay phải và nói khó. Việc ưu tiên?",
    opts: [
      "Cho ăn đường để thử nuốt.",
      "Cho uống aspirin trước khi chụp.",
      "Đợi triệu chứng tự hết rồi đánh giá.",
      "Kích hoạt quy trình đột quỵ và ghi mốc thời gian."
    ],
    ans: 3,
    exp: "Méo miệng, yếu chi, nói khó khởi phát đột ngột (dấu hiệu FAST) gợi ý đột quỵ não cấp. Cần kích hoạt quy trình cấp cứu đột quỵ và xác định mốc thời gian khởi phát (hoặc lần cuối bình thường) để đánh giá cửa sổ tái tưới máu; tuyệt đối không cho uống thuốc hay ăn uống trước khi chụp CT và sàng lọc nuốt."
  },
  {
    id: 7,
    ch: 8,
    q: "Nông dân vừa bị rắn cắn ở cổ chân. Trước vận chuyển nên làm gì?",
    opts: [
      "Bắt chạy để mau đến đường lớn.",
      "Rạch vết cắn để tháo nọc.",
      "Cho nghỉ, bất động chi và chuyển viện sớm.",
      "Hút nọc bằng miệng."
    ],
    ans: 2,
    exp: "Sơ cứu đúng khi bị rắn cắn là trấn an, cho nạn nhân nằm/ngồi yên, bất động chi bị cắn bằng nẹp ở tư thế thấp hơn hoặc ngang tim để làm chậm hấp thu nọc qua bạch huyết, và chuyển viện sớm. Cấm rạch, hút nọc hoặc chạy nhảy vì làm tăng nguy cơ nhiễm trùng, chảy máu và phát tán nọc nhanh hơn."
  },
  {
    id: 8,
    ch: 7,
    q: "Phòng cấp cứu nhận người ngủ gà cạnh vỉ thuốc ngủ, thở 6 lần/phút. Ưu tiên điều dưỡng?",
    opts: [
      "Lấy máu định lượng thuốc trước.",
      "Khai thác đủ số viên rồi hỗ trợ thở.",
      "Hỗ trợ đường thở, thông khí và gọi cấp cứu.",
      "Xác định loại thuốc qua màu viên."
    ],
    ans: 2,
    exp: "Nhịp thở 6 lần/phút kèm ngủ gà là tình trạng ức chế hô hấp nặng đe dọa ngừng thở. Ưu tiên số một luôn là bảo đảm đường thở, hỗ trợ thông khí (bóp bóng có oxy nếu cần) và gọi cấp cứu trước khi tìm hiểu chi tiết thuốc."
  },
  {
    id: 9,
    ch: 8,
    q: "Người bị cắn vào bàn tay đang đeo nhẫn. Hành động?",
    opts: [
      "Đặt vật lạnh trực tiếp quanh nhẫn.",
      "Siết thêm vòng để hạn chế sưng.",
      "Chờ ngón tím mới tháo.",
      "Tháo nhẫn và vật chật sớm nếu an toàn."
    ],
    ans: 3,
    exp: "Vết cắn (đặc biệt rắn độc) thường gây sưng nề tiến triển nhanh. Cần tháo bỏ sớm nhẫn, đồng hồ, vòng tay hoặc quần áo chật quanh chi bị cắn để tránh chèn ép mạch máu và hoại tử ngón khi chi phù to."
  },
  {
    id: 10,
    ch: 5,
    q: "Người bệnh thức dậy lúc 6 giờ với yếu nửa người, lần cuối được thấy bình thường lúc 22 giờ. Mốc cuối bình thường?",
    opts: [
      "Giờ vào viện.",
      "6 giờ sáng phát hiện.",
      "Giờ chụp CT.",
      "22 giờ hôm trước."
    ],
    ans: 3,
    exp: "Với đột quỵ thức giấc (wake-up stroke), thời điểm người bệnh lần cuối được nhìn thấy bình thường (Last Known Well) là 22 giờ hôm trước, không phải lúc phát hiện triệu chứng (6 giờ sáng)."
  },
  {
    id: 11,
    ch: 4,
    q: "Người bệnh nôn và tiêu chảy nhiều, tĩnh mạch cổ xẹp và chi lạnh. Cơ chế sốc phù hợp?",
    opts: [
      "Tắc nghẽn ngoài tim.",
      "Giảm thể tích tuần hoàn.",
      "Sốc do tăng áp lực nội sọ.",
      "Tăng thể tích do tim."
    ],
    ans: 1,
    exp: "Mất dịch nặng qua nôn và tiêu chảy làm giảm thể tích lòng mạch, biểu hiện bằng tĩnh mạch cổ xẹp, co mạch ngoại vi (chi lạnh). Đây là bệnh cảnh điển hình của sốc giảm thể tích."
  },
  {
    id: 12,
    ch: 7,
    q: "Một người được đưa ra khỏi gara kín, đau đầu, chóng mặt; người đi cùng cũng đau đầu. Nghi ngờ nào cần báo?",
    opts: [
      "Ngộ độc paracetamol.",
      "Ngộ độc carbon monoxide (CO).",
      "Ngộ độc opioid đơn độc.",
      "Phản vệ do thực phẩm."
    ],
    ans: 1,
    exp: "Triệu chứng thần kinh không đặc hiệu (đau đầu, chóng mặt) xảy ra ở nhiều người cùng ở trong không gian kín (gara xe) gợi ý mạnh ngộ độc khí carbon monoxide (CO)."
  },
  {
    id: 13,
    ch: 3,
    q: "Phù phổi cấp có SpO₂ 84%, người bệnh còn tỉnh và huyết áp cao. Ưu tiên chăm sóc ban đầu?",
    opts: [
      "Nằm phẳng và chờ kết quả BNP.",
      "Cho uống nước trước để giảm lo.",
      "Cho đi bộ để kiểm tra mức khó thở.",
      "Ngồi đầu cao nếu dung nạp, hỗ trợ oxy và gọi ê-kíp."
    ],
    ans: 3,
    exp: "Tư thế ngồi đầu cao (chân thõng nếu dung nạp) giúp giảm tiền gánh về tim và cải thiện cơ học hô hấp. Kết hợp hỗ trợ oxy ngay và gọi ê-kíp xử trí phù phổi cấp."
  },
  {
    id: 14,
    ch: 1,
    q: "Khi tập ép tim người lớn, thiết bị ghi tần số 85 lần/phút. Đích phù hợp?",
    opts: [
      "130–150 lần/phút.",
      "80–90 lần/phút.",
      "100–120 lần/phút.",
      "60–80 lần/phút."
    ],
    ans: 2,
    exp: "Theo hướng dẫn hồi sinh tim phổi chất lượng cao (AHA), tần số ép tim ở người lớn phải đạt từ 100 đến 120 lần/phút. Ép quá chậm (85 lần/phút) không đảm bảo cung lượng tim tối ưu."
  },
  {
    id: 15,
    ch: 6,
    q: "Người bệnh hôn mê chưa rõ nguyên nhân. Xét nghiệm tại giường nào cần sớm?",
    opts: [
      "Đường huyết.",
      "Albumin.",
      "Cholesterol.",
      "HbA1c."
    ],
    ans: 0,
    exp: "Hạ đường huyết là nguyên nhân gây hôn mê phổ biến, nguy hiểm nhưng có thể đảo ngược nhanh chóng. Do đó cần đo đường huyết mao mạch tại giường ngay cho mọi người bệnh rối loạn tri giác chưa rõ nguyên nhân."
  },
  {
    id: 16,
    ch: 2,
    q: "Khí máu PaO₂ 51 mmHg, PaCO₂ 34 mmHg trên khí phòng. Kiểu rối loạn chính?",
    opts: [
      "Toan chuyển hóa đã bù hoàn toàn.",
      "Kiềm chuyển hóa đơn thuần.",
      "Suy hô hấp tăng CO₂ đơn thuần.",
      "Suy hô hấp giảm oxy máu."
    ],
    ans: 3,
    exp: "PaO₂ < 60 mmHg (51 mmHg) trên khí phòng là tiêu chuẩn suy hô hấp giảm oxy máu (type I), trong khi PaCO₂ 34 mmHg không tăng (thậm chí hơi giảm do tăng thông khí bù trừ)."
  },
  {
    id: 17,
    ch: 8,
    q: "Người nhà muốn mang con rắn sống vào cấp cứu. Nên dặn?",
    opts: [
      "Bắt lại rắn để bắt buộc nhận dạng.",
      "Không bắt hoặc mang rắn sống; dùng ảnh sẵn có nếu chụp an toàn.",
      "Cầm đầu rắn chết để kiểm tra nanh.",
      "Chờ tìm được rắn mới đến viện."
    ],
    ans: 1,
    exp: "Việc cố bắt hoặc mang rắn sống vào bệnh viện có nguy cơ cắn thêm người khác (kể cả rắn vừa chết vẫn có thể còn phản xạ cắn). Chỉ nên dùng ảnh chụp sẵn nếu an toàn và đưa người bệnh đi cấp cứu ngay."
  },
  {
    id: 18,
    ch: 4,
    q: "Sau nhồi máu cơ tim, người bệnh tụt áp, ran ẩm, lạnh chi. Cơ chế cần nghĩ?",
    opts: [
      "Sốc tim do giảm khả năng bơm.",
      "Giảm thể tích đơn thuần.",
      "Phản vệ do thức ăn.",
      "Sốc thần kinh do tủy cổ."
    ],
    ans: 0,
    exp: "Tụt huyết áp, giảm tưới máu ngoại vi (lạnh chi) kèm dấu hiệu sung huyết phổi (ran ẩm) sau nhồi máu cơ tim là bệnh cảnh điển hình của sốc tim do suy giảm sức co bóp cơ tim."
  },
  {
    id: 19,
    ch: 7,
    q: "Người phun thuốc trừ sâu có quần áo ướt hóa chất. Nhân viên chuẩn bị tiếp cận nên làm gì?",
    opts: [
      "Chỉ đeo khẩu trang thường, bỏ qua bảo vệ da.",
      "Đưa thẳng vào khu chung rồi hỏi tên thuốc.",
      "Mang phương tiện bảo hộ phù hợp và tổ chức khử nhiễm.",
      "Dùng tay trần cởi quần áo để tiết kiệm thời gian."
    ],
    ans: 2,
    exp: "Thuốc trừ sâu có thể hấp thu qua da và đường hô hấp, gây ngộ độc thứ phát cho nhân viên y tế và người bệnh khác. Phải mang PPE phù hợp trước khi tiếp cận, cách ly và khử nhiễm đúng quy trình."
  },
  {
    id: 20,
    ch: 6,
    q: "Người bệnh mở mắt khi gọi, nói lẫn lộn, làm đúng yêu cầu. Glasgow là?",
    opts: [
      "11 điểm.",
      "14 điểm.",
      "12 điểm.",
      "13 điểm."
    ],
    ans: 3,
    exp: "Ghi chú tính toán: Mở mắt khi gọi (E = 3) + Nói lẫn lộn (V = 4) + Làm đúng yêu cầu (M = 6) = 13 điểm."
  },
  {
    id: 21,
    ch: 3,
    q: "Người bệnh ho bọt hồng kèm khó thở dữ dội và vã mồ hôi. Cần làm gì?",
    opts: [
      "Coi là dấu hiệu cấp cứu, đánh giá hô hấp và báo ngay.",
      "Hẹn khám ngoại trú khi ho kéo dài.",
      "Chỉ lấy mẫu đờm rồi chuyển về giường.",
      "Xem như ho lành tính vì không sốt."
    ],
    ans: 0,
    exp: "Ho khạc bọt hồng kèm khó thở dữ dội và vã mồ hôi là dấu hiệu kinh điển của phù phổi cấp tiến triển nặng, cần xử trí cấp cứu tối khẩn."
  },
  {
    id: 22,
    ch: 2,
    q: "Người bệnh COPD ngủ gà có pH 7,26 và PaCO₂ 68 mmHg. Thành phần chính?",
    opts: [
      "Kiềm chuyển hóa do tăng CO₂.",
      "Toan hô hấp do tăng CO₂.",
      "Kiềm hô hấp do giảm CO₂.",
      "Toan do thiếu bicarbonate đơn độc."
    ],
    ans: 1,
    exp: "pH giảm (< 7,35) kết hợp PaCO₂ tăng cao (> 45 mmHg, ở đây là 68 mmHg) cho thấy tình trạng toan hô hấp mất bù do ứ CO₂ (giảm thông khí phế nang)."
  },
  {
    id: 23,
    ch: 1,
    q: "Người lớn ngừng tuần hoàn, ép 3 cm trên bề mặt cứng. Điều chỉnh?",
    opts: [
      "Chỉ tăng tần số, không chỉnh sâu.",
      "Ép ít nhất khoảng 5 cm, tránh quá 6 cm.",
      "Giữ 3 cm để bảo vệ xương.",
      "Ép khoảng 7–8 cm thường quy."
    ],
    ans: 1,
    exp: "Theo khuyến cáo AHA cho người lớn, độ sâu ép tim hiệu quả là ít nhất 5 cm và không vượt quá 6 cm để vừa tạo đủ áp lực tưới máu vừa hạn chế chấn thương lồng ngực."
  },
  {
    id: 24,
    ch: 5,
    q: "Người bệnh nghi đột quỵ kèm toát mồ hôi. Xét nghiệm tại giường nào cần nhanh?",
    opts: [
      "Cholesterol lúc đói.",
      "Men gan toàn bộ.",
      "Đường huyết.",
      "HbA1c."
    ],
    ans: 2,
    exp: "Hạ đường huyết có thể biểu hiện giống hệt đột quỵ (yếu liệt khu trú, nói khó) kèm vã mồ hôi. Kiểm tra đường huyết mao mạch tại giường là bắt buộc để loại trừ nguyên nhân giả đột quỵ."
  },
  {
    id: 25,
    ch: 1,
    q: "Người cấp cứu tì tay liên tục lên ngực giữa các nhát ép. Sửa thế nào?",
    opts: [
      "Tăng lực ép giữ liên tục.",
      "Giữ tì để không mất vị trí.",
      "Để lồng ngực nở lại hoàn toàn sau mỗi nhát.",
      "Bỏ ép và chỉ thông khí."
    ],
    ans: 2,
    exp: "Tì tay lên ngực giữa các lần ép cản trở lồng ngực nở ra hoàn toàn, làm giảm lượng máu tĩnh mạch hồi lưu về tim và giảm hiệu quả tưới máu vành/não."
  },
  {
    id: 26,
    ch: 4,
    q: "Người bệnh nhiễm trùng, lơ mơ, da nổi bông và thiểu niệu mới. Hành động?",
    opts: [
      "Báo động, đánh giá ABC và kích hoạt đánh giá sốc/nhiễm khuẩn.",
      "Chỉ cho uống nước vì da khô.",
      "Chờ đủ sốt và tăng bạch cầu mới báo.",
      "Đợi huyết áp tụt sâu để phân loại."
    ],
    ans: 0,
    exp: "Lơ mơ, da nổi bông (giảm tưới máu da) và thiểu niệu mới ở người bệnh nhiễm trùng là dấu hiệu suy chức năng cơ quan/sốc nhiễm khuẩn, cần báo động và kích hoạt hồi sức ngay mà không chờ tụt huyết áp."
  },
  {
    id: 27,
    ch: 7,
    q: "Người bệnh uống chất tẩy rửa, người nhà định móc họng. Điều dưỡng cần dặn gì?",
    opts: [
      "Uống chất đối kháng để trung hòa.",
      "Gây nôn nếu chưa quá 30 phút.",
      "Uống than hoạt ngay tại nhà.",
      "Không gây nôn; chuyển đánh giá cấp cứu."
    ],
    ans: 3,
    exp: "Chất tẩy rửa có thể chứa chất ăn mòn hoặc tạo bọt; gây nôn làm hóa chất đi ngược qua thực quản-hầu họng gây bỏng lần hai và tăng nguy cơ hít sặc vào phổi."
  },
  {
    id: 28,
    ch: 5,
    q: "Người bệnh nghi đột quỵ đòi uống nước khi chưa sàng lọc nuốt. Cần?",
    opts: [
      "Dùng viên thuốc uống để thử nuốt.",
      "Cho uống qua ống hút trước kiểm tra.",
      "Giữ chưa ăn uống qua miệng, thực hiện sàng lọc theo quy trình.",
      "Cho uống nếu trả lời đúng tên."
    ],
    ans: 2,
    exp: "Người bệnh đột quỵ cấp có nguy cơ cao rối loạn nuốt và viêm phổi hít. Phải nhịn ăn uống đường miệng hoàn toàn (NPO) cho đến khi hoàn tất sàng lọc nuốt đạt chuẩn."
  },
  {
    id: 29,
    ch: 8,
    q: "Sau bị cắn, người bệnh sụp mi hai bên và nói khó. Dấu hiệu gợi?",
    opts: [
      "Chỉ tổn thương da tại chỗ.",
      "Nhiễm độc thần kinh và nguy cơ suy hô hấp.",
      "Nhiễm độc tiêu hóa nhẹ.",
      "Không có dấu nguy hiểm nếu vết cắn nhỏ."
    ],
    ans: 1,
    exp: "Sụp mi hai bên và nói khó là dấu hiệu sớm của liệt thần kinh – cơ do nọc rắn họ Rắn hổ (như hổ mang, cạp nia, cạp nong), báo hiệu nguy cơ tiến triển liệt cơ hô hấp."
  },
  {
    id: 30,
    ch: 3,
    q: "Người bệnh mới truyền lượng dịch lớn và khó thở, ran ẩm tăng. Dữ kiện theo dõi nào hữu ích?",
    opts: [
      "Tổng dịch truyền, lượng nước tiểu, cân nặng và mức hỗ trợ oxy.",
      "Chỉ lượng nước uống tự khai.",
      "Chỉ chu vi vòng bụng sau ăn.",
      "Chỉ nhiệt độ nách lúc nhận ca."
    ],
    ans: 0,
    exp: "Khi nghi ngờ quá tải dịch gây phù phổi, các chỉ số cân bằng dịch (tổng dịch vào – nước tiểu ra), cân nặng và mức độ oxy hóa/hỗ trợ oxy là dữ kiện cốt lõi để đánh giá tình trạng sung huyết."
  },
  {
    id: 31,
    ch: 6,
    q: "Người bệnh không mở mắt khi gọi nhưng mở khi kích thích áp lực phù hợp. Thành phần mắt Glasgow?",
    opts: [
      "E3.",
      "E4.",
      "E2.",
      "E1."
    ],
    ans: 2,
    exp: "Thang điểm mở mắt (E) của Glasgow: E4 = tự nhiên, E3 = khi gọi, E2 = khi kích thích đau/áp lực, E1 = không mở."
  },
  {
    id: 32,
    ch: 2,
    q: "Người bệnh thở oxy qua gọng mũi, SpO₂ tụt ngay sau lúc tắm. Phát hiện dây rời nguồn. Làm gì?",
    opts: [
      "Chờ đổi nguồn oxy cuối ca.",
      "Chỉ chuyển đầu dò sang tay khác.",
      "Tăng mức giới hạn báo động.",
      "Nối lại đúng nguồn, đánh giá người bệnh và xác định đáp ứng."
    ],
    ans: 3,
    exp: "Khi phát hiện nguyên nhân cơ học (dây oxy tuột khỏi nguồn), cần kết nối lại ngay đúng lưu lượng chỉ định, đồng thời đánh giá trực tiếp người bệnh và theo dõi SpO₂ hồi phục."
  },
  {
    id: 33,
    ch: 2,
    q: "Người bệnh khó thở do viêm phổi còn tỉnh, huyết động ổn. Tư thế dễ dung nạp nhất thường là?",
    opts: [
      "Nằm đầu thấp thường quy.",
      "Ép ngực áp sát gối.",
      "Nâng đầu giường hoặc tư thế ngồi phù hợp.",
      "Nằm ngửa phẳng cố định."
    ],
    ans: 2,
    exp: "Tư thế đầu cao (Fowler hoặc bán Fowler) giúp cơ hoành hạ xuống dễ dàng, tăng dung tích cặn chức năng và giảm công thở cho người bệnh còn tỉnh, huyết động ổn."
  },
  {
    id: 34,
    ch: 6,
    q: "Người bệnh đang hôn mê, người nhà muốn cho uống nước. Cần giải thích gì?",
    opts: [
      "Chưa cho đường miệng đến khi đánh giá an toàn nuốt.",
      "Cho uống từng thìa để tỉnh.",
      "Cho uống qua ống hút nếu còn mạch.",
      "Đổi sang nước đặc tự pha để thử."
    ],
    ans: 0,
    exp: "Người bệnh hôn mê mất phản xạ bảo vệ đường thở; bất kỳ chất lỏng nào đưa qua miệng đều có nguy cơ cao gây sặc vào phổi và ngạt thở."
  },
  {
    id: 35,
    ch: 1,
    q: "Máy AED báo cần sốc. Sau đảm bảo không ai chạm, sốc xong phải làm gì?",
    opts: [
      "Đo huyết áp trước nối lại ép tim.",
      "Tiếp tục ép tim ngay, không dừng bắt mạch thường quy.",
      "Kiểm tra mạch kéo dài trước.",
      "Đợi máy nhắc sau một phút."
    ],
    ans: 1,
    exp: "Ngay sau khi phát sốc điện, phải tiếp tục ép tim ngoài lồng ngực lập tức (bắt đầu chu kỳ 2 phút) để duy trì tưới máu vành-não, không dừng lại kiểm tra mạch."
  },
  {
    id: 36,
    ch: 7,
    q: "Người bệnh nghi quá liều opioid, thở rất chậm nhưng còn mạch. Điều cần ưu tiên?",
    opts: [
      "Ép tim liên tục dù mạch rõ.",
      "Chuyển đi chụp CT trước thông khí.",
      "Chờ đồng tử giãn rồi hỗ trợ.",
      "Thông khí hỗ trợ và phối hợp dùng naloxone theo quy trình."
    ],
    ans: 3,
    exp: "Opioid gây ức chế trung tâm hô hấp. Vì người bệnh còn mạch nên không ép tim mà ưu tiên khai thông đường thở, thông khí hỗ trợ và dùng thuốc giải độc đặc hiệu naloxone."
  },
  {
    id: 37,
    ch: 8,
    q: "Sau rắn nghi nhóm lục cắn, người bệnh phù lan và chảy máu chân răng. Vấn đề nào nổi bật?",
    opts: [
      "Viêm miệng không liên quan.",
      "Tổn thương môi do thiếu nước.",
      "Hạ đường huyết do nhịn ăn đơn thuần.",
      "Rối loạn đông máu do nọc."
    ],
    ans: 3,
    exp: "Nọc rắn họ Lục (Viperidae) thường gây hoại tử tại chỗ, phù nề lan rộng và rối loạn đông máu tiêu thụ toàn thân, biểu hiện sớm qua chảy máu chân răng, vết chích."
  },
  {
    id: 38,
    ch: 5,
    q: "Người bệnh đột ngột thất ngôn. Điều dưỡng giao tiếp thế nào?",
    opts: [
      "Câu ngắn, cho thời gian, dùng câu hỏi dễ đáp và hỗ trợ phù hợp.",
      "Chỉ trao đổi với người nhà.",
      "Nói to liên tục và nhanh hơn.",
      "Mặc định không hiểu gì nên không giải thích."
    ],
    ans: 0,
    exp: "Thất ngôn là rối loạn ngôn ngữ, không phải mất thính lực hay mất hoàn toàn nhận thức. Giao tiếp hiệu quả cần nói chậm, câu ngắn gọn, câu hỏi đóng (có/không), kiên nhẫn chờ đáp ứng."
  },
  {
    id: 39,
    ch: 4,
    q: "Vài phút sau kháng sinh, người bệnh khó thở, tụt áp và mày đay. Nguy cơ ưu tiên?",
    opts: [
      "Phù do suy thận mạn.",
      "Hạ đường huyết đơn độc.",
      "Phản ứng da nhẹ, chỉ cần theo dõi.",
      "Phản vệ, kích hoạt cấp cứu ngay."
    ],
    ans: 3,
    exp: "Khởi phát cấp tính sau tiếp xúc dị nguyên (kháng sinh) với biểu hiện da niêm (mày đay) kèm tổn thương hô hấp (khó thở) hoặc tụt huyết áp là tiêu chuẩn chẩn đoán phản vệ, cần ngừng thuốc và cấp cứu ngay."
  },
  {
    id: 40,
    ch: 3,
    q: "Sau lợi tiểu tĩnh mạch theo y lệnh, theo dõi nào thiết yếu?",
    opts: [
      "Chỉ tăng cảm giác khát.",
      "Huyết áp, nước tiểu, điện giải và chức năng thận.",
      "Chỉ ngày bắt đầu uống thuốc lúc ở nhà.",
      "Chỉ thời điểm hết phù chân."
    ],
    ans: 1,
    exp: "Lợi tiểu quai tĩnh mạch có thể gây tụt huyết áp do giảm tiền gánh nhanh, rối loạn điện giải (đặc biệt hạ kali máu) và ảnh hưởng chức năng thận, do đó cần theo dõi sát nhóm thông số này."
  },
  {
    id: 41,
    ch: 8,
    q: "Người bị rắn cắn hỏi có chườm đá hay đắp lá không. Trả lời?",
    opts: [
      "Xoa bóp mạnh để phân tán nọc.",
      "Không chườm đá hay đắp lá; giữ bất động và đến cơ sở y tế.",
      "Đắp lá rồi chờ sưng giảm.",
      "Chườm đá đến khi chi tê."
    ],
    ans: 1,
    exp: "Chườm đá có thể làm nặng thêm tổn thương thiếu máu/hoại tử mô tại chỗ, còn đắp lá gây nhiễm trùng nặng (uốn ván, hoại thư). Cần bất động chi và chuyển cơ sở y tế sớm."
  },
  {
    id: 42,
    ch: 5,
    q: "Người bệnh yếu tay trái sau đột quỵ. Khi chuyển từ giường sang ghế?",
    opts: [
      "Nâng bằng vai yếu trực tiếp.",
      "Kéo tay yếu để đưa người bệnh dậy.",
      "Đỡ vai và tay yếu, dùng kỹ thuật chuyển đã đánh giá.",
      "Để tay yếu buông tự do."
    ],
    ans: 2,
    exp: "Cơ quanh khớp vai bên liệt bị yếu mất nâng đỡ; kéo trực tiếp vào tay yếu dễ gây bán trật khớp vai và tổn thương đám rối thần kinh. Phải nâng đỡ thân mình, vai và tay yếu đúng kỹ thuật."
  },
  {
    id: 43,
    ch: 6,
    q: "Điều dưỡng thấy người bệnh co giật trên giường. Dữ kiện nào nên ghi ngay?",
    opts: [
      "Mức ăn uống của tuần trước.",
      "Giờ khởi phát, kiểu cơn và thời lượng.",
      "Giờ thay ga giường cuối cùng.",
      "Chỉ tên người thấy cơn."
    ],
    ans: 1,
    exp: "Giờ khởi phát, hình thái cơn (cục bộ hay toàn thể, hướng nhìn của mắt) và thời lượng cơn co giật là thông tin quyết định để chẩn đoán trạng thái động kinh và xử trí cắt cơn kịp thời."
  },
  {
    id: 44,
    ch: 2,
    q: "Sau đặt ống nội khí quản, thấy đờm trong ống, ran thô, tăng sức cản. Chăm sóc phù hợp?",
    opts: [
      "Để đờm tới khi tự đi xuống phổi.",
      "Bơm NaCl thường quy vào ống trước mọi lần hút.",
      "Đánh giá chỉ định hút đờm và thực hiện theo quy trình.",
      "Hút định kỳ mỗi 15 phút dù không triệu chứng."
    ],
    ans: 2,
    exp: "Hút đờm ống nội khí quản chỉ thực hiện khi có chỉ định lâm sàng (đờm trong ống, ran ứ đọng, tăng áp lực đỉnh đường thở), không hút định kỳ máy móc và không bơm NaCl thường quy."
  },
  {
    id: 45,
    ch: 1,
    q: "Monitor thấy rung thất ở người không mạch. Nhóm nhịp nào?",
    opts: [
      "Nhịp có chỉ định sốc điện.",
      "Nhịp ổn định chỉ theo dõi.",
      "Nhịp tạo mạch hiệu quả.",
      "Nhịp không sốc được."
    ],
    ans: 0,
    exp: "Trong cấp cứu ngừng tuần hoàn, hai nhịp có chỉ định sốc điện là Rung thất (VF) và Nhịp nhanh thất vô mạch (pVT). Vô tâm thu và Hoạt động điện vô mạch (PEA) là nhóm không sốc được."
  },
  {
    id: 46,
    ch: 7,
    q: "Người bệnh mới đến, không nhớ tên hóa chất đã uống. Dữ kiện nào từ gia đình hữu ích nhất?",
    opts: [
      "Chỉ nghề nghiệp của người bệnh.",
      "Nơi mua sản phẩm và giá bán.",
      "Màu áo người bệnh lúc tiếp xúc.",
      "Nhãn hoặc ảnh bao bì, giờ, đường tiếp xúc và lượng ước tính."
    ],
    ans: 3,
    exp: "Nhãn/bao bì giúp xác định chính xác hoạt chất, nồng độ; giờ uống, đường tiếp xúc và số lượng giúp bác sĩ ước tính mức độ độc và quyết định phương pháp thải độc, dùng thuốc giải đặc hiệu."
  },
  {
    id: 47,
    ch: 4,
    q: "Người bệnh sốc đang theo dõi nước tiểu theo giờ. Điều dưỡng phát hiện túi thấp không có nước tiểu. Bước phù hợp?",
    opts: [
      "Tự bơm rửa bất kể quy trình.",
      "Kiểm tra gập/tắc hệ thống, đánh giá tưới máu và báo thiểu niệu.",
      "Cho nước uống ngay khi đang khó thở.",
      "Bỏ kiểm tra vì người bệnh mới nhập viện."
    ],
    ans: 1,
    exp: "Trước khi kết luận vô niệu/thiểu niệu do giảm tưới máu thận, cần loại trừ nguyên nhân cơ học (ống dẫn gập, kẹp, tắc) rồi đánh giá tổng thể tưới máu và báo bác sĩ."
  },
  {
    id: 48,
    ch: 3,
    q: "Người bệnh khó thở sau bỏ thuốc nhiều ngày. Điều dưỡng nên hỏi gì trước lập kế hoạch xuất viện?",
    opts: [
      "Chỉ hỏi có hứa uống thuốc lại không.",
      "Chỉ hỏi có thuộc tên bệnh bằng tiếng Anh không.",
      "Chỉ yêu cầu mua máy đo để thay tư vấn.",
      "Trở ngại cụ thể khi dùng thuốc và khả năng tiếp cận tái khám."
    ],
    ans: 3,
    exp: "Tìm hiểu nguyên nhân bỏ thuốc (chi phí, tác dụng phụ, quên liều, khó đi tái khám) giúp giải quyết tận gốc rào cản tuân thủ điều trị và ngăn ngừa tái nhập viện."
  },
  {
    id: 49,
    ch: 1,
    q: "Monitor có nhịp điện đều nhưng người bệnh không mạch. Phân loại?",
    opts: [
      "Nhịp xoang ổn định.",
      "Nhịp nhanh thất có mạch.",
      "Rung thất.",
      "Hoạt động điện vô mạch."
    ],
    ans: 3,
    exp: "Khi trên monitor vẫn có sóng điện tim có tổ chức (ngoài VF/VT) nhưng không sờ thấy mạch cảnh/đùi, tình trạng này được phân loại là Hoạt động điện vô mạch (PEA)."
  },
  {
    id: 50,
    ch: 4,
    q: "Người bệnh chấn thương mất máu đang chảy từ vết thương chi. Ưu tiên điều dưỡng?",
    opts: [
      "Chỉ theo dõi dấu sinh tồn.",
      "Kiểm soát chảy máu ngoài theo quy trình và phối hợp hồi sức.",
      "Cho người bệnh đi rửa vết thương.",
      "Chờ công thức máu trước cầm máu."
    ],
    ans: 1,
    exp: "Trong chấn thương mất máu ồ ạt, kiểm soát chảy máu ngoài (băng ép trực tiếp, nâng chi hoặc garô nếu chỉ định) là ưu tiên khẩn cấp để ngăn sốc mất máu không hồi phục."
  },
  {
    id: 51,
    ch: 7,
    q: "Người uống thuốc không rõ loại đang co giật. Hành động nào an toàn?",
    opts: [
      "Giữ chặt tay chân cho đến hết cơn.",
      "Cho uống nước đường trong cơn.",
      "Đặt vật vào miệng để chống cắn lưỡi.",
      "Bảo vệ khỏi chấn thương, đánh giá đường thở và gọi hỗ trợ."
    ],
    ans: 3,
    exp: "Trong cơn co giật, tuyệt đối không nhét vật vào miệng (gây gãy răng, tắc đường thở) và không ghì chặt tay chân (gây chấn thương cơ xương). Chỉ bảo vệ đầu/thân khỏi va đập, giữ đường thở và gọi hỗ trợ cắt cơn."
  },
  {
    id: 52,
    ch: 8,
    q: "Người bệnh được tiếp nhận sau rắn cắn. Dữ kiện cần ghi đầu tiên?",
    opts: [
      "Chỉ nghề nghiệp của người chăm sóc.",
      "Giờ/vị trí cắn, sơ cứu, diễn biến và dấu sinh tồn.",
      "Chỉ kích cỡ con rắn.",
      "Chỉ loài rắn do gia đình đoán."
    ],
    ans: 1,
    exp: "Thời điểm cắn, vị trí cắn, các biện pháp sơ cứu đã làm (như garô), diễn biến triệu chứng tại chỗ/toàn thân và dấu sinh tồn giúp đánh giá mức độ nhiễm độc và theo dõi tiến triển."
  },
  {
    id: 53,
    ch: 5,
    q: "Người bệnh đột quỵ có một chân yếu, lần đầu rời giường. Điều dưỡng làm gì?",
    opts: [
      "Giữ nằm tuyệt đối tới xuất viện.",
      "Khuyên gia đình tự kéo đứng.",
      "Cho tự đi thử để đo sức.",
      "Đánh giá nguy cơ ngã và hỗ trợ theo mức chức năng."
    ],
    ans: 3,
    exp: "Người bệnh đột quỵ lần đầu rời giường có nguy cơ té ngã và tụt huyết áp tư thế rất cao. Cần đánh giá thăng bằng, cơ lực, nguy cơ ngã và hỗ trợ phù hợp theo mức chức năng."
  },
  {
    id: 54,
    ch: 2,
    q: "Người bệnh HFNC nói tai nóng và mũi khô; mạch thở ổn. Cần kiểm tra gì?",
    opts: [
      "Thể tích khí lưu thông đặt sẵn.",
      "Áp lực cuff khí quản.",
      "Bộ làm ẩm, nhiệt độ và vị trí gọng theo cài đặt.",
      "Van một chiều của bóng chèn."
    ],
    ans: 2,
    exp: "HFNC cung cấp lưu lượng khí cao nên bắt buộc phải làm ấm và làm ẩm tốt. Cảm giác nóng hoặc khô mũi gợi ý sự cố ở bình làm ẩm, cảm biến nhiệt độ hoặc vị trí gọng mũi."
  },
  {
    id: 55,
    ch: 6,
    q: "Người bệnh hôn mê không nhắm kín hai mắt. Chăm sóc cần ưu tiên thêm?",
    opts: [
      "Rửa bằng chất sát khuẩn da mạnh.",
      "Nhỏ kháng sinh dự phòng cho mọi ca.",
      "Đánh giá giác mạc và bảo vệ, bôi trơn theo quy trình.",
      "Giữ mắt mở để dễ soi đồng tử."
    ],
    ans: 2,
    exp: "Hở mi kéo dài ở người bệnh hôn mê dẫn đến khô, trầy xước và loét giác mạc. Cần vệ sinh nhẹ nhàng, bôi trơn (nước mắt nhân tạo/mỡ tra mắt) và che/bảo vệ mắt kín theo quy trình."
  },
  {
    id: 56,
    ch: 3,
    q: "Người bệnh phù phổi nói không thành câu do khó thở. Giao tiếp ban đầu nên thế nào?",
    opts: [
      "Giảng đầy đủ về suy tim trước khi hỗ trợ.",
      "Dùng câu hỏi ngắn, giải thích bước đang làm, hoãn khai thác dài.",
      "Yêu cầu trả lời liên tục để đánh giá hợp tác.",
      "Để người bệnh tự kể hết rồi mới thăm khám."
    ],
    ans: 1,
    exp: "Người bệnh khó thở nặng không thể nói nhiều vì tốn công thở và tăng thiếu oxy. Giao tiếp ngắn gọn, trấn an và giải thích nhanh thao tác đang làm giúp giảm lo âu mà không làm nặng khó thở."
  },
  {
    id: 57,
    ch: 4,
    q: "Người bệnh được khởi norepinephrine theo y lệnh. Theo dõi nào cần nhất?",
    opts: [
      "Chỉ lượng ăn mỗi bữa.",
      "Chỉ chiều cao và vòng eo.",
      "Huyết áp, tưới máu, nhịp tim và vị trí đường truyền.",
      "Chỉ dấu hiệu táo bón cuối tuần."
    ],
    ans: 2,
    exp: "Norepinephrine là thuốc vận mạch mạnh cần chuẩn độ theo huyết áp (MAP), theo dõi nhịp tim (nguy cơ loạn nhịp), tưới máu ngoại vi và kiểm tra đường truyền liên tục vì thoát mạch gây hoại tử mô."
  },
  {
    id: 58,
    ch: 2,
    q: "Người bệnh đợt cấp COPD phải dùng oxy, có nguy cơ tăng CO₂, chưa có khí máu. Mức SpO₂ ban đầu thường hướng tới?",
    opts: [
      "80–84% để tránh tăng CO₂.",
      "94–98% bắt buộc bất kể bối cảnh.",
      "88–92% trong khi chờ khí máu, theo phác đồ.",
      "98–100% cho mọi mức độ."
    ],
    ans: 2,
    exp: "Với người bệnh COPD có nguy cơ suy hô hấp tăng CO₂, đích SpO₂ mục tiêu khuyến cáo là 88–92% nhằm tránh thiếu oxy nặng nhưng không cấp oxy quá mức gây tăng ứ CO₂."
  },
  {
    id: 59,
    ch: 1,
    q: "Người bệnh ngừng tuần hoàn chưa có đường thở nâng cao. Tỷ số ép–thổi cho người lớn?",
    opts: [
      "30:2.",
      "5:1.",
      "20:1.",
      "15:2."
    ],
    ans: 0,
    exp: "Khi chưa đặt đường thở nâng cao (ống nội khí quản/mask thanh quản), tỷ số ép tim – thông khí chuẩn ở người lớn là 30 lần ép : 2 lần thổi ngạt."
  },
  {
    id: 60,
    ch: 5,
    q: "Nhân viên phát hiện nói khó thoáng qua rồi hết trước lúc đến viện. Cần tư vấn?",
    opts: [
      "Không cần theo dõi nếu tự hồi phục.",
      "Tự dùng thuốc chống đông tại nhà.",
      "Chờ tái phát nhiều lần mới khám.",
      "Vẫn cần đánh giá cấp cứu nguy cơ cơn thiếu máu não thoáng qua/đột quỵ."
    ],
    ans: 3,
    exp: "Triệu chứng thần kinh khu trú tự hồi phục gợi ý cơn thiếu máu não thoáng qua (TIA) — dấu hiệu cảnh báo sớm nguy cơ cao xảy ra đột quỵ thực sự trong những giờ/ngày đầu, cần khám cấp cứu ngay."
  },
  {
    id: 61,
    ch: 6,
    q: "Người bệnh bất động có da vùng cùng đỏ không mất màu khi ấn. Hành động?",
    opts: [
      "Giảm tải vùng tì, đánh giá và ghi nhận tổn thương.",
      "Chườm nóng trực tiếp vùng đỏ.",
      "Giữ tư thế tới giờ thay ca.",
      "Xoa mạnh vùng đỏ để tăng tưới máu."
    ],
    ans: 0,
    exp: "Vùng da đỏ không mất màu khi ấn là tổn thương do tì đè độ I. Cần xoay trở giảm tải áp lực ngay, đánh giá và ghi nhận hồ sơ; không xoa bóp mạnh hay chườm nóng vì làm tổn thương thêm vi tuần hoàn."
  },
  {
    id: 62,
    ch: 7,
    q: "Sau uống thuốc, người bệnh hồi hộp và ngất thoáng qua. Theo dõi ban đầu nào có giá trị nhất?",
    opts: [
      "Đo vòng bụng và lượng ăn.",
      "Chỉ theo dõi bão hòa oxy khi nghỉ.",
      "Điện tâm đồ 12 chuyển đạo và monitor nhịp.",
      "Nhiệt độ nách mỗi giờ, không đo ECG."
    ],
    ans: 2,
    exp: "Hồi hộp và ngất sau uống thuốc gợi ý độc tính tim mạch gây rối loạn nhịp hoặc dẫn truyền. Cần làm ECG 12 chuyển đạo sớm và mắc monitor theo dõi nhịp tim liên tục."
  },
  {
    id: 63,
    ch: 3,
    q: "Người bệnh dùng mặt nạ NIV vì phù phổi. Dấu hiệu cải thiện trực tiếp?",
    opts: [
      "Nhịp thở và co kéo giảm, oxy hóa đạt với hỗ trợ phù hợp.",
      "Nhịp thở giảm kèm lơ mơ dần.",
      "SpO₂ tăng nhẹ nhưng phải tăng hỗ trợ và co kéo rõ hơn.",
      "Người bệnh ngủ sâu ngay sau an thần."
    ],
    ans: 0,
    exp: "Đáp ứng tốt với thông khí không xâm lấn (NIV) thể hiện qua việc giảm công thở (nhịp thở chậm lại, hết co kéo cơ hô hấp phụ), tỉnh táo và SpO₂ cải thiện ổn định."
  },
  {
    id: 64,
    ch: 8,
    q: "Người bị rắn cắn không thấy hai dấu răng rõ. Có thể loại nhiễm độc không?",
    opts: [
      "Có nếu không nhìn được rắn.",
      "Có nếu không đau ngay lập tức.",
      "Không; dựa thêm hội chứng và theo dõi nối tiếp.",
      "Có; mọi rắn độc đều để hai dấu."
    ],
    ans: 2,
    exp: "Vết cắn của rắn độc (như cạp nia) đôi khi rất nhỏ, mờ hoặc chỉ có một dấu răng, ít đau sưng tại chỗ nhưng vẫn có thể gây nhiễm độc thần kinh nặng. Không dựa vào dấu răng để loại trừ."
  },
  {
    id: 65,
    ch: 8,
    q: "Người bệnh phù cẳng chân sau cắn. Cách theo dõi diễn biến phù hữu ích?",
    opts: [
      "Đánh dấu bờ, ghi giờ, đo tại mốc cố định và theo dõi tưới máu chi.",
      "Chỉ hỏi tăng đau mà không khám.",
      "Chụp ảnh không ghi mốc hoặc giờ.",
      "Đo chu vi ở bất kỳ vị trí nào mỗi lần."
    ],
    ans: 0,
    exp: "Dùng bút đánh dấu ranh giới vùng phù kèm ghi giờ và đo chu vi chi tại một mốc giải phẫu cố định giúp đánh giá chính xác tốc độ lan của nọc và phát hiện sớm hội chứng khoang."
  },
  {
    id: 66,
    ch: 7,
    q: "Người bệnh dính hóa chất lỏng vào mắt. Việc ban đầu là gì?",
    opts: [
      "Bắt đầu rửa mắt theo quy trình, không chờ xác định đủ hóa chất.",
      "Nhỏ chất trung hòa mạnh rồi theo dõi.",
      "Chờ khám mắt trước khi rửa.",
      "Dán kín mắt và quan sát trong ca trực."
    ],
    ans: 0,
    exp: "Tổn thương mắt do hóa chất (đặc biệt kiềm/axit) diễn tiến cực nhanh. Phải rửa mắt liên tục với lượng nước sạch hoặc NaCl 0,9% dồi dào ngay lập tức, không chờ xác định tên hóa chất hay dùng chất trung hòa."
  },
  {
    id: 67,
    ch: 1,
    q: "Đang ép tim, người ép báo mỏi. Điều phối?",
    opts: [
      "Dừng một phút để tập lại.",
      "Thay sau 10 phút dù chất lượng giảm.",
      "Giữ một người tới cuối ca.",
      "Đổi người ép khoảng mỗi 2 phút hoặc sớm hơn khi mệt, hạn chế ngừng."
    ],
    ans: 3,
    exp: "Chất lượng ép tim giảm nhanh khi người ép mệt. Khuyến cáo đổi người ép mỗi 2 phút (trùng nhịp kiểm tra mạch/phân tích AED) hoặc sớm hơn nếu mệt, với thời gian gián đoạn ngắn nhất."
  },
  {
    id: 68,
    ch: 4,
    q: "Người bệnh sốc đang chuyển ICU. Dữ kiện nào thiết yếu?",
    opts: [
      "Diễn biến huyết động, dịch/thuốc đã dùng, đáp ứng và nguồn nghi ngờ.",
      "Chỉ thời điểm hoàn thành giấy tờ.",
      "Chỉ mức bảo hiểm và số người nhà.",
      "Chỉ chẩn đoán “sốc” và tên khoa."
    ],
    ans: 0,
    exp: "Bàn giao bệnh nhân sốc chuyển ICU cần đầy đủ diễn biến dấu sinh tồn, lượng dịch/vận mạch/kháng sinh đã dùng, đáp ứng lâm sàng và ổ nhiễm/nguồn gây sốc nghi ngờ để tiếp tục hồi sức liên tục."
  },
  {
    id: 69,
    ch: 2,
    q: "Người đeo NIV đau đỏ sống mũi. Can thiệp ưu tiên để phòng tổn thương?",
    opts: [
      "Bỏ theo dõi da nếu không rò khí.",
      "Kiểm tra áp lực giao diện, độ kín và dùng bảo vệ da phù hợp.",
      "Siết dây hơn để cố định vùng đỏ.",
      "Thoa cồn lên chỗ tì rồi giữ mặt nạ."
    ],
    ans: 1,
    exp: "Áp lực dây đeo mặt nạ NIV dễ gây loét tì đè sống mũi. Cần chỉnh độ căng dây vừa đủ kín, kiểm tra kích cỡ mặt nạ và dán miếng bảo vệ da chuyên dụng (hydrocolloid/foam mỏng)."
  },
  {
    id: 70,
    ch: 5,
    q: "Người bệnh vừa vào viện, yếu nửa người và đau đầu. Để phân biệt xuất huyết với thiếu máu não cần ưu tiên phối hợp gì?",
    opts: [
      "Chụp não cấp cứu theo quy trình.",
      "Dựa vào đau đầu để kết luận chắc xuất huyết.",
      "Chỉ khám đồng tử rồi phân loại.",
      "Cho aspirin để thử đáp ứng."
    ],
    ans: 0,
    exp: "Không thể phân biệt chắc chắn đột quỵ thiếu máu não và xuất huyết não chỉ qua lâm sàng. Chụp cắt lớp vi tính (CT) sọ não không cản quang cấp cứu là tiêu chuẩn bắt buộc trước khi dùng thuốc chống huyết khối."
  },
  {
    id: 71,
    ch: 6,
    q: "Người bệnh hôn mê có sonde tiểu, đang theo dõi lượng nước tiểu. Cách đặt túi?",
    opts: [
      "Mở hệ kín mỗi lần kiểm tra.",
      "Đặt trên giường cạnh hông.",
      "Cao hơn bàng quang để dễ đọc.",
      "Thấp hơn bàng quang, không chạm sàn."
    ],
    ans: 3,
    exp: "Túi chứa nước tiểu luôn phải đặt thấp hơn mức bàng quang để nước tiểu chảy theo trọng lực, tránh trào ngược gây nhiễm khuẩn tiết niệu, và không chạm sàn để đảm bảo vô khuẩn."
  },
  {
    id: 72,
    ch: 3,
    q: "Một người sau hít sặc có phù phổi kèm bệnh cảnh viêm nặng. Cơ chế khác phù phổi do tim là?",
    opts: [
      "Chỉ tăng áp lực keo trong huyết tương.",
      "Chỉ tăng áp lực thủy tĩnh do suy thất trái.",
      "Tăng tính thấm màng phế nang–mao mạch.",
      "Chỉ do tăng lượng dịch uống."
    ],
    ans: 2,
    exp: "Phù phổi không do tim (như ARDS sau hít sặc, nhiễm khuẩn) chủ yếu do tổn thương và tăng tính thấm màng phế nang–mao mạch, khác với cơ chế tăng áp lực thủy tĩnh trong phù phổi do tim."
  },
  {
    id: 73,
    ch: 1,
    q: "Sau hồi sinh mạch, điều dưỡng nhận thấy huyết áp thấp. Ưu tiên theo dõi?",
    opts: [
      "Đánh giá tưới máu, ECG và báo bất ổn huyết động ngay.",
      "Chuyển thường quy không monitor.",
      "Chỉ theo dõi một SpO₂ cuối giờ.",
      "Bỏ theo dõi vì mạch đã trở lại."
    ],
    ans: 0,
    exp: "Giai đoạn sau hồi sinh tuần hoàn tự nhiên (ROSC) rất dễ tái ngừng tim do tụt huyết áp và rối loạn nhịp. Cần đánh giá tưới máu, ghi ECG 12 chuyển đạo và báo ngay để ổn định huyết động."
  },
  {
    id: 74,
    ch: 5,
    q: "Gia đình chuẩn bị xuất viện hỏi dấu hiệu tái phát. Nội dung cần nhấn mạnh?",
    opts: [
      "Chỉ đau nhức khớp kéo dài cần báo.",
      "Yếu mặt/tay, rối loạn lời nói hoặc dấu thần kinh đột ngột cần gọi cấp cứu.",
      "Chỉ chóng mặt khi đứng dậy lâu ngày.",
      "Đợi ngủ qua đêm nếu yếu nhẹ."
    ],
    ans: 1,
    exp: "Giáo dục người bệnh và gia đình nhận biết các dấu hiệu cảnh báo đột quỵ tái phát (méo mặt, yếu tay chân, nói khó đột ngột) và gọi cấp cứu ngay mà không trì hoãn."
  },
  {
    id: 75,
    ch: 7,
    q: "Sau cấp cứu ngộ độc do tự uống thuốc, người bệnh ổn định và xin về ngay. Điều dưỡng nên phối hợp gì?",
    opts: [
      "Chỉ dặn bảo quản thuốc rồi cho về.",
      "Yêu cầu người nhà cam kết thay mọi đánh giá.",
      "Đánh giá an toàn và nguy cơ tái tự hại trước quyết định xuất viện.",
      "Tránh hỏi về ý định vì sợ gây thêm căng thẳng."
    ],
    ans: 2,
    exp: "Người bệnh ngộ độc do cố ý tự hại có nguy cơ cao tái diễn. Trước khi cho xuất viện, bắt buộc phải đánh giá tâm lý, mức độ an toàn và kế hoạch giám sát chuyên khoa."
  },
  {
    id: 76,
    ch: 2,
    q: "Người bệnh đang thở máy, điều dưỡng bàn giao ca. Thông số nào cần nêu cùng SpO₂?",
    opts: [
      "Chỉ nhiệt độ phòng và kích cỡ giường.",
      "FiO₂, PEEP, chế độ và diễn biến thông khí.",
      "Chỉ số phòng và hãng máy.",
      "Chỉ loại băng cố định."
    ],
    ans: 1,
    exp: "Giá trị SpO₂ chỉ có ý nghĩa khi đặt cùng mức hỗ trợ máy thở (FiO₂, PEEP, chế độ thở và diễn biến thông khí/áp lực) để đánh giá đúng tình trạng trao đổi khí."
  },
  {
    id: 77,
    ch: 3,
    q: "Người bệnh suy tim ra viện hỏi dấu hiệu nào cần tìm cấp cứu. Chọn gì?",
    opts: [
      "Khó thở cấp khi nghỉ, tím tái hoặc ngất.",
      "Ăn ít hơn trong một bữa không khó thở.",
      "Hơi mỏi chân khi đi xa như thường lệ.",
      "Một lần quên giờ cân nhưng không triệu chứng."
    ],
    ans: 0,
    exp: "Khó thở cấp ngay cả khi nghỉ ngơi, tím tái hoặc ngất là dấu hiệu mất bù tim mạch/rối loạn nhịp nguy hiểm, cần đi cấp cứu ngay lập tức."
  },
  {
    id: 78,
    ch: 4,
    q: "Người bệnh sốc, tay chân ấm ở giai đoạn đầu nhiễm trùng. Nhận định?",
    opts: [
      "Da ấm xác nhận không suy cơ quan.",
      "Da ấm chỉ điểm sốc tắc nghẽn.",
      "Mọi sốc đều phải có chi lạnh.",
      "Chi ấm không loại trừ sốc phân bố."
    ],
    ans: 3,
    exp: "Trong sốc nhiễm khuẩn (sốc phân bố) giai đoạn sớm, giãn mạch ngoại vi có thể làm tay chân ấm (“sốc ấm”) dù người bệnh đang tụt huyết áp và rối loạn tưới máu mô."
  },
  {
    id: 79,
    ch: 8,
    q: "Người bệnh được dùng huyết thanh kháng nọc theo y lệnh. Điều dưỡng nên chuẩn bị gì?",
    opts: [
      "Chỉ dụng cụ băng vết thương.",
      "Theo dõi sát, phương tiện và thuốc xử trí phản ứng cấp theo phác đồ.",
      "Không cần monitor nếu chưa dị ứng bao giờ.",
      "Chỉ thuốc uống mang về."
    ],
    ans: 1,
    exp: "Huyết thanh kháng nọc có nguồn gốc dị loại nên mang nguy cơ cao gây phản ứng phản vệ khi truyền. Phải chuẩn bị sẵn sàng hộp chống sốc (adrenaline), monitor theo dõi sát suốt quá trình truyền."
  },
  {
    id: 80,
    ch: 6,
    q: "Khi bàn giao người bệnh giảm tri giác, ghi hồ sơ thế nào hữu ích?",
    opts: [
      "Chỉ tổng Glasgow ước lượng.",
      "Ghi E, V, M, đồng tử và mốc đánh giá.",
      "Chỉ ghi “hôn mê sâu” không mốc.",
      "Ghi tính cách người bệnh lúc bình thường."
    ],
    ans: 1,
    exp: "Ghi chi tiết từng thành phần (E, V, M), kích thước và phản xạ đồng tử hai bên kèm thời điểm đánh giá giúp phát hiện chính xác xu hướng cải thiện hay xấu đi của thần kinh."
  },
  {
    id: 81,
    ch: 8,
    q: "Sau cắn về đêm, người bệnh sụp mi và yếu cơ nhưng vết cắn ít sưng. Nhận định?",
    opts: [
      "Vết tại chỗ nhẹ không loại trừ liệt do nọc, cần theo dõi hô hấp sát.",
      "Chỉ cần thuốc giảm đau tại chỗ.",
      "Vết ít sưng loại trừ nhiễm độc.",
      "Theo dõi chi là đủ để dự đoán hô hấp."
    ],
    ans: 0,
    exp: "Rắn cạp nia hoạt động về đêm thường gây vết cắn rất nhẹ, ít đau sưng tại chỗ nhưng nọc độc thần kinh mạnh gây sụp mi, yếu cơ và suy hô hấp nhanh. Phải theo dõi hô hấp sát sao."
  },
  {
    id: 82,
    ch: 6,
    q: "Người bệnh đặt nội khí quản nhưng làm đúng lệnh, mở mắt khi gọi. Đánh giá lời nói thế nào?",
    opts: [
      "Ghi V5 vì người bệnh hợp tác.",
      "Bỏ toàn bộ đánh giá Glasgow.",
      "Ghi không đánh giá được do ống và báo riêng E, M.",
      "Ghi V1 rồi coi tổng là có thể so trực tiếp."
    ],
    ans: 2,
    exp: "Ống nội khí quản ngăn người bệnh phát âm, do đó không chấm điểm V bằng số thông thường mà ghi nhận không đánh giá được (NT/T) kèm điểm E và M cụ thể."
  },
  {
    id: 83,
    ch: 2,
    q: "Người bệnh giảm tri giác sau uống chất lạ, SpO₂ 98% với oxy nhưng thở nông 7 lần/phút. Diễn giải đúng?",
    opts: [
      "Có thể giảm thông khí nặng dù SpO₂ còn cao.",
      "Oxy hóa tốt loại trừ nguy cơ suy hô hấp.",
      "Chỉ khi tím mới cần báo bác sĩ.",
      "Thở chậm chứng minh hô hấp đang hồi phục."
    ],
    ans: 0,
    exp: "Cung cấp oxy bổ sung có thể giữ SpO₂ cao giả tạo trong khi người bệnh đang thở rất chậm và nông (7 lần/phút), dẫn đến ứ đọng CO₂ và toan hô hấp nặng."
  },
  {
    id: 84,
    ch: 2,
    q: "Từ thở 36 xuống 12 lần/phút, người bệnh lơ mơ, ngực di động yếu. Diễn giải?",
    opts: [
      "Có thể giảm theo dõi vì ít thở hơn.",
      "Kiệt sức cơ hô hấp, cần báo động hỗ trợ ngay.",
      "Đáp ứng tốt vì nhịp thở gần bình thường.",
      "Khó thở tâm lý đã hết."
    ],
    ans: 1,
    exp: "Nhịp thở giảm đột ngột từ nhanh sang chậm kèm lơ mơ và biên độ thở yếu ở người bệnh suy hô hấp là dấu hiệu kiệt sức cơ hô hấp báo hiệu sắp ngừng thở, cần hỗ trợ thông khí khẩn."
  },
  {
    id: 85,
    ch: 5,
    q: "Sau sàng lọc nuốt, người bệnh ho và giọng ướt. Bước tiếp theo?",
    opts: [
      "Ngừng đường miệng, báo và phối hợp đánh giá nuốt chuyên sâu.",
      "Kết luận đạt vì vẫn nói được.",
      "Đổi sang uống bằng ống hút rồi cho thuốc.",
      "Tiếp tục cho uống ít hơn để tập."
    ],
    ans: 0,
    exp: "Ho và giọng ướt (wet voice) sau thử nước là dấu hiệu không đạt sàng lọc nuốt (nguy cơ hít sặc cao). Phải ngừng ngay đường miệng và phối hợp đánh giá nuốt chuyên sâu."
  },
  {
    id: 86,
    ch: 1,
    q: "Máy monitor có đường thẳng ở người vô mạch, điện cực vừa xê dịch. Hành động?",
    opts: [
      "Chỉ bắt mạch mỗi 2 giây.",
      "Sốc điện ngay vì mọi đường thẳng là rung thất.",
      "Tiếp tục CPR, kiểm tra điện cực/độ khuếch đại nhanh và xác nhận nhịp.",
      "Dừng CPR đến khi màn hình hoàn hảo."
    ],
    ans: 2,
    exp: "Khi thấy đường đẳng điện, phải vừa duy trì ép tim liên tục vừa kiểm tra nhanh dây điện cực, kết nối, độ khuếch đại (gain) và đổi chuyển đạo để loại trừ giả vô tâm thu hoặc rung thất biên độ nhỏ."
  },
  {
    id: 87,
    ch: 3,
    q: "Người bệnh phù phổi có huyết áp 192/110, nhịp thở 34 và SpO₂ 86%, có thể hợp tác. Hỗ trợ nào cần trao đổi sớm?",
    opts: [
      "Cho nằm ngửa chờ hạ áp tự nhiên.",
      "Thông khí áp lực dương không xâm lấn nếu phù hợp, theo dõi sát huyết động.",
      "Chỉ oxy mức thấp dù công thở rất cao.",
      "Chờ lợi tiểu có tác dụng rồi mới xem xét hỗ trợ thở."
    ],
    ans: 1,
    exp: "Với người bệnh phù phổi cấp còn tỉnh hợp tác, huyết áp cao và suy hô hấp nặng, thông khí không xâm lấn (CPAP/BiPAP) giúp giảm công thở, huy động phế nang và giảm tiền/hậu gánh hiệu quả."
  },
  {
    id: 88,
    ch: 4,
    q: "Sau lượng dịch đầu theo phác đồ, MAP tăng nhưng thời gian làm đầy mao mạch vẫn kéo dài. Lượng giá?",
    opts: [
      "Đánh giá tiếp tưới máu, không xem MAP đạt là hồi sức hoàn tất.",
      "Chỉ tăng thuốc dựa vào màu da đơn độc.",
      "Dừng theo dõi nước tiểu và tri giác.",
      "Kết luận sốc đã hết vì MAP tăng."
    ],
    ans: 0,
    exp: "Huyết áp trung bình (MAP) chỉ là áp lực đẩy máu, không đồng nghĩa tưới máu vi tuần hoàn đã đủ. Thời gian làm đầy mao mạch kéo dài cho thấy mô vẫn thiếu tưới máu, cần đánh giá tiếp."
  },
  {
    id: 89,
    ch: 2,
    q: "Người bệnh đợt cấp COPD toan hô hấp cấp, tỉnh hợp tác, huyết động ổn. Hỗ trợ nào phù hợp để phối hợp?",
    opts: [
      "Oxy gọng mũi kéo dài dù toan tiến triển.",
      "An thần sâu rồi tiếp tục tự thở.",
      "Thông khí không xâm lấn hai mức áp lực theo chỉ định.",
      "CPAP mặc định với mọi mức tăng CO₂."
    ],
    ans: 2,
    exp: "Thông khí không xâm lấn hai mức áp lực (BiPAP) là lựa chọn hàng đầu cho đợt cấp COPD có toan hô hấp cấp ở người bệnh còn tỉnh hợp tác, giúp tăng thải CO₂ và giảm đặt nội khí quản."
  },
  {
    id: 90,
    ch: 3,
    q: "Người bệnh phù phổi có huyết áp 76/48, lạnh đầu chi và lơ mơ. Nhận định ưu tiên?",
    opts: [
      "Có thể dùng giãn mạch như ca tăng áp không cần xem lại.",
      "Nghi giảm tưới máu hoặc sốc; báo khẩn và cá thể hóa hỗ trợ.",
      "Phù phổi nào cũng tăng huyết áp; bỏ trị số này.",
      "Chỉ tập trung giãn mạch để làm hết ran."
    ],
    ans: 1,
    exp: "Phù phổi kèm tụt huyết áp (76/48 mmHg), lạnh chi và lơ mơ là dấu hiệu sốc tim/giảm tưới máu nặng. Tuyệt đối không tự ý dùng thuốc giãn mạch hay lợi tiểu mạnh mà phải báo khẩn."
  },
  {
    id: 91,
    ch: 4,
    q: "Người bệnh nghi sốc nhiễm khuẩn, lấy mẫu cấy gặp khó. Khi có chỉ định kháng sinh khẩn, phối hợp thế nào?",
    opts: [
      "Chờ kết quả cấy dương mới truyền.",
      "Đợi đủ mọi mẫu dù làm chậm đáng kể.",
      "Bỏ ghi thời điểm kháng sinh vì chỉ cần kết quả cấy.",
      "Lấy cấy sớm nếu không gây trì hoãn đáng kể; bảo đảm kháng sinh kịp thời."
    ],
    ans: 3,
    exp: "Trong sốc nhiễm khuẩn, mỗi giờ chậm kháng sinh làm tăng tỷ lệ tử vong. Nên lấy mẫu cấy máu trước nếu thực hiện nhanh, nhưng không được làm trì hoãn đáng kể việc dùng liều kháng sinh đầu tiên."
  },
  {
    id: 92,
    ch: 8,
    q: "Sau rắn biển nghi ngờ, người bệnh đau cơ lan tỏa, nước tiểu sẫm. Dữ kiện cần báo?",
    opts: [
      "Chỉ đo vòng chi vì không có nguy cơ toàn thân.",
      "Chỉ nhiễm trùng tiểu không liên quan.",
      "Nghi tổn thương cơ vân; theo dõi kali, chức năng thận và nước tiểu theo chỉ định.",
      "Chỉ mất nước, không cần xét nghiệm."
    ],
    ans: 2,
    exp: "Nọc rắn biển gây tiêu cơ vân cấp (myoglobin niệu làm nước tiểu sẫm màu như nước xá xị), kéo theo nguy cơ tăng kali máu gây ngừng tim và tổn thương thận cấp."
  },
  {
    id: 93,
    ch: 5,
    q: "Người bệnh nghi đột quỵ, SpO₂ 98% khí phòng, hô hấp ổn định. Cần oxy thường quy không?",
    opts: [
      "Có, oxy tối đa mọi trường hợp.",
      "Oxy thay cho chụp não.",
      "Không mặc định; theo dõi, dùng khi giảm oxy hoặc có chỉ định riêng.",
      "Chỉ cần oxy, không cần theo dõi đường thở."
    ],
    ans: 2,
    exp: "Hướng dẫn xử trí đột quỵ cấp không khuyến cáo thở oxy thường quy khi người bệnh không thiếu oxy (SpO₂ > 94%) vì thừa oxy có thể gây co mạch não."
  },
  {
    id: 94,
    ch: 1,
    q: "Kíp ép tim đã đặt đường thở nâng cao ở người lớn. Phối hợp thông khí?",
    opts: [
      "Thông khí 25–30 lần/phút thường quy.",
      "Ép liên tục và khoảng một nhịp thở mỗi 6 giây.",
      "Bóp bóng nhanh nhất có thể.",
      "Dừng ép mỗi khi bóp bóng."
    ],
    ans: 1,
    exp: "Khi đã có đường thở nâng cao (ống nội khí quản hoặc trên thanh môn), người ép tim ép liên tục 100–120 lần/phút không dừng, người thông khí bóp 1 nhịp mỗi 6 giây (10 lần/phút)."
  },
  {
    id: 95,
    ch: 6,
    q: "Người bệnh Glasgow giảm từ E3 V4 M6 xuống E2 V3 M5 trong 30 phút. Cần?",
    opts: [
      "Đánh giá ABC, kiểm tra lại yếu tố nhiễu và báo khẩn diễn biến.",
      "Đợi ca sau để tránh đo quá nhiều.",
      "Ghi trung bình hai lần vào hồ sơ.",
      "Chỉ thay đổi nếu giảm trên 5 điểm."
    ],
    ans: 0,
    exp: "Điểm Glasgow giảm nhanh 3 điểm (từ 13 xuống 10) trong 30 phút là dấu hiệu thần kinh xấu đi cấp tính. Cần đánh giá lại đường thở/hô hấp/tuần hoàn (ABC), loại trừ hạ đường huyết và báo bác sĩ ngay."
  },
  {
    id: 96,
    ch: 7,
    q: "Bệnh nhân uống nhiều paracetamol khoảng 3 giờ trước, chưa có triệu chứng. Kế hoạch thích hợp?",
    opts: [
      "Chờ đau gan rõ mới lấy xét nghiệm.",
      "Dùng kết quả men gan bình thường để loại trừ ngộ độc.",
      "Xác minh mốc uống, báo sớm và phối hợp định lượng đúng thời điểm.",
      "Lấy nồng độ trước 4 giờ để loại trừ nguy cơ."
    ],
    ans: 2,
    exp: "Ngộ độc paracetamol giai đoạn đầu thường không triệu chứng và men gan chưa tăng. Cần xác minh chính xác giờ uống để định lượng nồng độ paracetamol máu từ mốc 4 giờ trở đi (áp dụng biểu đồ Rumack–Matthew)."
  },
  {
    id: 97,
    ch: 8,
    q: "Người bệnh có chảy máu nhiều vị trí, xét nghiệm đông máu bất thường. Chăm sóc nào phù hợp?",
    opts: [
      "Không cần kiểm tra chảy máu sau chọc ven.",
      "Lấy khí máu động mạch lặp lại không chỉ định.",
      "Tiêm bắp thuốc thường quy tại nhiều vị trí.",
      "Hạn chế thủ thuật chọc không thiết yếu, ép vị trí lấy máu và báo chảy máu mới."
    ],
    ans: 3,
    exp: "Khi có rối loạn đông máu nặng, mọi thủ thuật xâm lấn (tiêm bắp, chọc động mạch) đều có nguy cơ tạo khối máu tụ hoặc chảy máu khó cầm. Cần hạn chế tối đa và băng ép kỹ vị trí chọc."
  },
  {
    id: 98,
    ch: 5,
    q: "Khi chuẩn bị tiêu huyết khối, người nhà không nhớ giờ uống thuốc chống đông cuối. Điều dưỡng nên?",
    opts: [
      "Chọn mốc 24 giờ theo mặc định.",
      "Báo dữ kiện chưa rõ, xác minh tên thuốc, giờ liều cuối và nguồn thông tin.",
      "Không hỏi thuốc vì chỉ cần biết huyết áp.",
      "Ghi “không dùng” nếu không nhớ giờ."
    ],
    ans: 1,
    exp: "Thuốc chống đông là chống chỉ định quan trọng của tiêu huyết khối tĩnh mạch. Nếu thông tin chưa rõ, phải báo ngay cho bác sĩ và tìm cách xác minh (toa thuốc, người chăm sóc khác) tuyệt đối không tự suy đoán."
  },
  {
    id: 99,
    ch: 2,
    q: "Người bệnh nôn nhiều và không bảo vệ đường thở khi đang đeo NIV. Ưu tiên?",
    opts: [
      "Ngừng áp dụng NIV không an toàn, báo ngay ê-kíp bảo vệ đường thở.",
      "Tăng áp lực hỗ trợ và cho uống chống nôn.",
      "Nằm đầu thấp tiếp tục NIV.",
      "Siết mặt nạ chặt để ngăn dịch vào."
    ],
    ans: 0,
    exp: "Đeo mặt nạ áp lực dương (NIV) khi người bệnh đang nôn và mất phản xạ bảo vệ đường thở sẽ đẩy dịch nôn thẳng vào phổi gây hít sặc nặng. Phải tháo mặt nạ ngay và báo ê-kíp đặt đường thở bảo vệ."
  },
  {
    id: 100,
    ch: 7,
    q: "Người bệnh nghi ngộ độc CO có SpO₂ 100%. Dữ kiện nào giúp đánh giá phù hợp hơn?",
    opts: [
      "Lặp lại SpO₂ qua ngón chân.",
      "Carboxyhemoglobin qua đồng oxy kế (co-oximetry).",
      "PaO₂ đơn độc làm xét nghiệm loại trừ.",
      "Độ bão hòa tính toán từ PaO₂ đơn độc."
    ],
    ans: 1,
    exp: "Máy đo SpO₂ thông thường không phân biệt được oxyhemoglobin và carboxyhemoglobin (HbCO), nên hiển thị giả tạo 100%. Cần xét nghiệm khí máu bằng máy đồng oxy kế (co-oximetry) để đo trực tiếp %HbCO."
  },
  {
    id: 101,
    ch: 3,
    q: "Người bệnh khó thở, ran ẩm nhưng SpO₂ 97% khí phòng, ổn định. Nhận định về oxy?",
    opts: [
      "Dùng oxy để thay điều trị nguyên nhân.",
      "Dùng oxy tối đa vì mọi trường hợp phù phổi đều cần.",
      "Giảm theo dõi vì không thể xấu khi SpO₂ 97%.",
      "Không mặc định oxy lưu lượng cao; tiếp tục theo dõi và đánh giá."
    ],
    ans: 3,
    exp: "Khi SpO₂ đã đạt 97% khí phòng và huyết động/hô hấp ổn định, không cần thở oxy lưu lượng cao thường quy (tránh tăng oxy máu không cần thiết), nhưng vẫn phải theo dõi sát diễn biến."
  },
  {
    id: 102,
    ch: 6,
    q: "Sau dùng thuốc an thần theo y lệnh, Glasgow thấp hơn. Cách ghi phù hợp?",
    opts: [
      "Không báo mức tri giác vì đã dùng thuốc.",
      "Cộng điểm tùy ý để bù ảnh hưởng thuốc.",
      "Ghi thời điểm, thuốc, liều theo hồ sơ và mức đáp ứng, tiếp tục đánh giá.",
      "Kết luận chắc chắn tổn thương não mới."
    ],
    ans: 2,
    exp: "Thuốc an thần làm giảm điểm Glasgow. Điều dưỡng cần ghi nhận trung thực mức đáp ứng hiện tại kèm rõ thời điểm, tên thuốc và liều an thần đã dùng để bác sĩ đánh giá chính xác bối cảnh."
  },
  {
    id: 103,
    ch: 1,
    q: "Đang hồi sức, màn hình hiển thị EtCO₂ thấp kéo dài. Việc ưu tiên?",
    opts: [
      "Kiểm tra đường thở, chất lượng ép và yếu tố hồi sức; không dùng trị số đơn độc để dừng.",
      "Tắt capnography để tránh phân tâm.",
      "Dừng theo một ngưỡng EtCO₂ bất kể bối cảnh.",
      "Tăng tần số thông khí để ép EtCO₂ xuống thêm."
    ],
    ans: 0,
    exp: "EtCO₂ phản ánh cung lượng tim tạo ra khi ép tim và thông khí. Khi EtCO₂ thấp kéo dài, ưu tiên kiểm tra vị trí ống, chất lượng ép tim, các nguyên nhân đảo ngược, chứ không dùng một con số đơn độc để quyết định ngừng hồi sức."
  },
  {
    id: 104,
    ch: 4,
    q: "Người bệnh sốc nhiễm khuẩn có lactate 4,0 rồi 3,1 mmol/L, vẫn lơ mơ và thiểu niệu. Nhận định?",
    opts: [
      "Coi mọi rối loạn do máy đo sai.",
      "Dừng theo dõi vì thiểu niệu đáp ứng chậm.",
      "Lactate cải thiện nhưng cần đánh giá giảm tưới máu còn tồn tại.",
      "Lactate giảm đủ để kết thúc hồi sức."
    ],
    ans: 2,
    exp: "Xu hướng giảm lactate là tín hiệu tích cực nhưng mức 3,1 mmol/L vẫn còn cao và lâm sàng vẫn còn lơ mơ, thiểu niệu (dấu hiệu giảm tưới máu cơ quan đích), nên hồi sức vẫn chưa hoàn tất."
  },
  {
    id: 105,
    ch: 7,
    q: "Người phơi nhiễm phospho hữu cơ có chảy nước bọt, khò khè và ran ướt nhiều. Theo dõi đáp ứng atropine ưu tiên?",
    opts: [
      "Dịch tiết hô hấp, thông khí và huyết động.",
      "Chỉ mức khô da vùng ngực.",
      "Chỉ đường kính đồng tử.",
      "Chỉ tần số tiểu tiện trong 24 giờ."
    ],
    ans: 0,
    exp: "Mục tiêu chính của atropine trong ngộ độc phospho hữu cơ là làm khô dịch tiết phế quản (hết ran ướt, thông khí tốt) và ổn định nhịp tim/huyết áp, không dựa đơn độc vào giãn đồng tử."
  },
  {
    id: 106,
    ch: 4,
    q: "Sau đặt đường truyền lớn, norepinephrine ngoại vi đang chạy, vị trí truyền đau, tái và lạnh. Ưu tiên?",
    opts: [
      "Bơm xả mạnh để làm tan thuốc.",
      "Rút bỏ ngay rồi không báo diễn biến.",
      "Ngừng truyền tại vị trí nghi thoát mạch theo quy trình, báo và duy trì hỗ trợ qua đường an toàn.",
      "Tiếp tục tại chỗ, chỉ theo dõi nếu sưng nhiều."
    ],
    ans: 2,
    exp: "Đau, tái, lạnh tại vị trí truyền norepinephrine là dấu hiệu thoát mạch thuốc vận mạch, có thể gây hoại tử mô nặng. Phải ngừng truyền đường đó ngay (không bơm xả), chuyển vận mạch sang đường truyền an toàn khác và xử trí thoát mạch theo quy trình."
  },
  {
    id: 107,
    ch: 8,
    q: "Ở nơi không có xét nghiệm đông máu nhanh, quy trình dùng thử đông máu toàn phần 20 phút. Dụng cụ phù hợp?",
    opts: [
      "Ống đã tráng heparin.",
      "Ống thủy tinh sạch, khô, không chất chống đông, theo quy trình.",
      "Ống EDTA để máu không vón.",
      "Ống nhựa bất kỳ còn ẩm."
    ],
    ans: 1,
    exp: "Nghiệm pháp đông máu toàn phần 20 phút (20WBCT) đánh giá khả năng tự đông của máu nên bắt buộc dùng ống thủy tinh mới, sạch, khô và hoàn toàn không có chất chống đông."
  },
  {
    id: 108,
    ch: 6,
    q: "Hôn mê sau té có nguy cơ chấn thương cột sống cổ, miệng nhiều dịch. Cách tiếp cận?",
    opts: [
      "Không hỗ trợ thở vì sợ di động cổ.",
      "Hạ người bệnh ngồi dậy không hỗ trợ.",
      "Hỗ trợ đường thở đồng thời hạn chế di động cổ theo quy trình chấn thương.",
      "Ưỡn cổ tối đa rồi mới xét nguy cơ."
    ],
    ans: 2,
    exp: "Ưu tiên đường thở nhưng vẫn phải bảo vệ cột sống cổ: dùng kỹ thuật đẩy hàm (jaw thrust), hút sạch dịch miệng và giữ thẳng trục đầu–cổ thay vì ngửa cổ tối đa."
  },
  {
    id: 109,
    ch: 5,
    q: "Sau thuốc tiêu huyết khối tĩnh mạch, người bệnh đau đầu dữ dội, nôn và xấu thần kinh. Ưu tiên?",
    opts: [
      "Coi nôn là phản ứng lành tính thường gặp.",
      "Đợi lần đánh giá định kỳ tiếp theo.",
      "Cho thuốc uống giảm đau trước rồi chờ.",
      "Báo động nghi xuất huyết, phối hợp xử trí khẩn và chụp theo quy trình."
    ],
    ans: 3,
    exp: "Đau đầu dữ dội, nôn và suy giảm thần kinh trong hoặc sau truyền tiêu huyết khối (rt-PA) là dấu hiệu nghi ngờ biến chứng xuất huyết nội sọ, cần ngừng truyền (nếu đang truyền), báo khẩn và chụp CT sọ não cấp cứu."
  },
  {
    id: 110,
    ch: 3,
    q: "Sau truyền nitroglycerin theo y lệnh, huyết áp tụt và chóng mặt. Ưu tiên?",
    opts: [
      "Tiêm thêm lợi tiểu chỉ dựa vào khó thở.",
      "Tăng tốc truyền vì phù phổi chưa tan.",
      "Bỏ theo dõi huyết áp để tránh nhiễu đo.",
      "Đánh giá tưới máu, báo ngay và xử trí thuốc theo quy trình."
    ],
    ans: 3,
    exp: "Nitroglycerin gây giãn mạch làm giảm tiền/hậu gánh mạnh nên có thể gây tụt huyết áp quá mức. Cần đánh giá tưới máu ngay, báo bác sĩ và giảm/tạm ngừng tốc độ truyền theo quy trình."
  },
  {
    id: 111,
    ch: 2,
    q: "SpO₂ 82% trên máy nhưng tín hiệu mạch yếu, đầu chi lạnh, mạch monitor khác mạch sờ. Cách xác minh?",
    opts: [
      "Đánh giá ngay người bệnh và kiểm tra tín hiệu, đổi vị trí đầu dò nếu phù hợp.",
      "Xóa báo động vì đầu lạnh giải thích được.",
      "Đợi một giờ để tay ấm rồi xử trí.",
      "Coi 82% chính xác tuyệt đối và bỏ khám."
    ],
    ans: 0,
    exp: "Đầu chi lạnh, co mạch làm sóng mạch (pleth) yếu khiến máy đo SpO₂ đọc sai thấp. Tuy nhiên luôn phải đánh giá trực tiếp người bệnh trước để loại trừ thiếu oxy thật, đồng thời kiểm tra tín hiệu/đổi vị trí đầu dò (dái tai, trán hoặc ngón ấm hơn)."
  },
  {
    id: 112,
    ch: 1,
    q: "Trong ép tim, EtCO₂ tăng đột ngột và duy trì. Diễn giải?",
    opts: [
      "Có thể hồi sinh tuần hoàn; xác minh mạch hoặc huyết động lúc thích hợp.",
      "Đủ để dừng mọi hỗ trợ ngay.",
      "Chắc chắn máy hỏng nên bỏ theo dõi.",
      "Chứng minh quá liều oxy."
    ],
    ans: 0,
    exp: "EtCO₂ tăng vọt (thường > 35–40 mmHg) và duy trì trong khi đang CPR là dấu hiệu sớm gợi ý tim đã đập lại (ROSC) giúp tăng lưu lượng máu lên phổi; cần kiểm tra mạch ở thời điểm đánh giá nhịp thích hợp."
  },
  {
    id: 113,
    ch: 1,
    q: "Trước sốc, ê-kíp chuẩn bị pad nhưng người ép định dừng từ lúc gắn pad. Điều phối?",
    opts: [
      "Ngừng ép suốt thời gian đặt pad.",
      "Gắn pad và chuẩn bị trong khi duy trì ép an toàn, chỉ ngừng ngắn khi cần.",
      "Đợi đủ nhân lực mới gắn pad dù đang rung thất.",
      "Tháo oxy toàn bộ và đợi nhiều phút."
    ],
    ans: 1,
    exp: "Để tối ưu tỷ lệ phân suất ép tim (CCF), cần dán bản cực (pad) và sạc máy trong khi người khác vẫn tiếp tục ép tim, chỉ ngừng ngắn vài giây lúc phân tích nhịp và phát sốc."
  },
  {
    id: 114,
    ch: 8,
    q: "Kết quả thử đông máu 20 phút lần đầu bình thường nhưng xuất huyết mới. Nên làm gì?",
    opts: [
      "Không loại trừ rối loạn đông; báo diễn biến, hỗ trợ xét nghiệm và đánh giá lại.",
      "Coi kết quả đầu loại trừ độc tính về sau.",
      "Chỉ đánh giá chi bị cắn.",
      "Dừng theo dõi vì thử tại giường có độ chính xác tuyệt đối."
    ],
    ans: 0,
    exp: "Rối loạn đông máu do nọc rắn có thể tiến triển chậm sau nhiều giờ. Một kết quả 20WBCT bình thường ban đầu không loại trừ nhiễm độc muộn; khi có chảy máu mới phải báo ngay và xét nghiệm lại."
  },
  {
    id: 115,
    ch: 4,
    q: "Người bệnh nghi phản vệ, tụt áp và khò khè nhưng không có phát ban. Nhận định?",
    opts: [
      "Chẩn đoán sốc tim vì không có mày đay.",
      "Không có ban nên loại trừ phản vệ.",
      "Vẫn có thể phản vệ và cần kích hoạt phác đồ.",
      "Chỉ cho kháng histamine và chờ."
    ],
    ans: 2,
    exp: "Khoảng 10–20% ca phản vệ không có biểu hiện da niêm (mày đay, ban đỏ) ở giai đoạn đầu, đặc biệt khi tụt huyết áp nặng. Không có phát ban không loại trừ được phản vệ."
  },
  {
    id: 116,
    ch: 2,
    q: "Khí máu sau hỗ trợ: pH 7,31 thành 7,36; PaCO₂ 68 thành 55; người bệnh tỉnh hơn. Lượng giá?",
    opts: [
      "NIV thất bại vì PaCO₂ chưa về 40.",
      "Dừng mọi hỗ trợ ngay vì pH đã bình thường.",
      "Oxy hóa chắc chắn xấu hơn vì PaCO₂ giảm.",
      "Hỗ trợ thông khí đang có đáp ứng, tiếp tục theo dõi."
    ],
    ans: 3,
    exp: "pH cải thiện về mức bình thường (7,31 → 7,36), PaCO₂ giảm (68 → 55 mmHg) và tri giác tỉnh táo hơn chứng tỏ hỗ trợ thông khí (NIV) đang có hiệu quả rõ rệt, cần tiếp tục theo dõi và cai dần phù hợp."
  },
  {
    id: 117,
    ch: 5,
    q: "Sau dùng tiêu huyết khối, người bệnh sưng môi/lưỡi và thay đổi giọng. Phải nghĩ gì?",
    opts: [
      "Phù mạch đe dọa đường thở; báo khẩn và hỗ trợ đánh giá.",
      "Tác dụng mong muốn của thuốc.",
      "Chỉ khó chịu do nhịn ăn.",
      "Thất ngôn nhẹ, chờ tập nói."
    ],
    ans: 0,
    exp: "Sưng môi, lưỡi, hầu họng và khàn tiếng sau truyền alteplase là biểu hiện của phù mạch miệng-lưỡi (orolingual angioedema), biến chứng hiếm nhưng có thể gây tắc nghẽn đường thở cấp."
  },
  {
    id: 118,
    ch: 3,
    q: "Sau lợi tiểu, kali giảm, xuất hiện ngoại tâm thu. Bước điều dưỡng phù hợp?",
    opts: [
      "Chỉ ghi cân nặng giảm là thành công.",
      "Báo kết quả điện giải và nhịp, duy trì theo dõi và phối hợp bù theo y lệnh.",
      "Tự thay thế thuốc lợi tiểu bằng kali không cần xác minh.",
      "Ngừng ECG vì ngoại tâm thu hay gặp."
    ],
    ans: 1,
    exp: "Hạ kali máu do lợi tiểu làm tăng tính kích thích cơ tim, gây ngoại tâm thu và nguy cơ loạn nhịp nặng hơn. Cần báo ngay bác sĩ kết quả điện giải, theo dõi monitor liên tục và bù kali theo y lệnh."
  },
  {
    id: 119,
    ch: 6,
    q: "Người bệnh đang hôn mê đột ngột đồng tử một bên to, phản xạ ánh sáng kém, vận động xấu hơn. Làm gì?",
    opts: [
      "Báo cấp cứu thần kinh và đánh giá lại hô hấp, tuần hoàn đồng thời.",
      "Đánh giá lại sau khi tắm giường.",
      "Chờ kết quả soi đáy mắt ngày mai.",
      "Nghĩ do thiếu ngủ rồi ghi nhận."
    ],
    ans: 0,
    exp: "Giãn đồng tử một bên kèm giảm phản xạ ánh sáng và suy giảm vận động ở người bệnh hôn mê là dấu hiệu báo động thoát vị não / chèn ép dây thần kinh sọ III, đòi hỏi báo cấp cứu thần kinh và bảo đảm ABC ngay."
  },
  {
    id: 120,
    ch: 7,
    q: "Người uống xăng đang ho, người nhà mang than hoạt tới. Nên làm gì?",
    opts: [
      "Không cho uống; đánh giá hô hấp và báo nguy cơ hít sặc.",
      "Cho uống nếu người bệnh vẫn tỉnh.",
      "Gây nôn trước rồi mới dùng than.",
      "Đặt sonde để đưa than ngay."
    ],
    ans: 0,
    exp: "Than hoạt không hấp phụ được hydrocarbon (xăng, dầu hỏa) mà còn làm tăng nguy cơ nôn và hít sặc gây viêm phổi hóa chất rất nặng. Người bệnh đã có ho (dấu hiệu hít sặc) nên tuyệt đối không dùng than hoạt."
  },
  {
    id: 121,
    ch: 7,
    q: "Người lớn nghi uống thuốc có khả năng hấp phụ, đường thở chưa bảo vệ. Y lệnh than hoạt cần xác minh gì trước?",
    opts: [
      "Tăng gấp đôi liều để rút ngắn thời gian.",
      "An toàn đường thở và chỉ định với ê-kíp trước khi dùng.",
      "Chỉ chọn loại nước pha cho dễ uống.",
      "Dùng đường uống chậm dù tri giác giảm."
    ],
    ans: 1,
    exp: "Than hoạt chống chỉ định ở người bệnh giảm tri giác, mất phản xạ ho/nuốt mà chưa được đặt nội khí quản bảo vệ đường thở, vì hít sặc than hoạt gây tổn thương phổi nghiêm trọng."
  },
  {
    id: 122,
    ch: 3,
    q: "Người bệnh phù phổi kèm đau ngực mới và biến đổi ST. Cần phối hợp ưu tiên?",
    opts: [
      "Coi ST thay đổi là do tư thế ngồi.",
      "Báo nguy cơ hội chứng vành cấp và duy trì hỗ trợ hô hấp song song.",
      "Chỉ ghi đau ngực vào bảng theo dõi dịch.",
      "Đợi hết khó thở mới đánh giá đau ngực."
    ],
    ans: 1,
    exp: "Đau ngực mới kèm biến đổi đoạn ST ở người bệnh phù phổi cấp gợi ý hội chứng vành cấp (nhồi máu cơ tim cấp) là nguyên nhân khởi phát. Cần báo khẩn để xử trí tái tưới máu song song với hỗ trợ hô hấp."
  },
  {
    id: 123,
    ch: 5,
    q: "Người bệnh đột quỵ thiếu máu não chưa tái tưới máu, huyết áp tăng. Đề nghị áp cùng một đích với xuất huyết não. Phản hồi?",
    opts: [
      "Cần đối chiếu thể đột quỵ, tái tưới máu và y lệnh, không gộp mục tiêu.",
      "Không cần đo lại khi chưa có triệu chứng.",
      "Mọi thể đột quỵ cùng một đích huyết áp.",
      "Hạ huyết áp càng nhanh càng tốt cho mọi người."
    ],
    ans: 0,
    exp: "Đích kiểm soát huyết áp ở đột quỵ thiếu máu não (chưa tái tưới máu thường dung nạp huyết áp cao hơn, chỉ hạ khi > 220/120 mmHg) khác hoàn toàn với xuất huyết não (thường cần hạ sớm hơn). Không được gộp chung một đích."
  },
  {
    id: 124,
    ch: 8,
    q: "Vết cắn đang phù nhanh, có hoại tử và chưa rõ loài. Huyết thanh được chọn dựa vào đâu?",
    opts: [
      "Chọn bất kỳ huyết thanh nào sẵn có.",
      "Dùng một loại cho mọi loài rắn.",
      "Hội chứng, dịch tễ, loại huyết thanh phù hợp và đánh giá chuyên gia.",
      "Dựa vào hình dạng vết cắn đơn độc."
    ],
    ans: 2,
    exp: "Khi không thấy rắn, việc lựa chọn huyết thanh kháng nọc dựa vào hội chứng lâm sàng (hoại tử, rối loạn đông máu, hay liệt thần kinh), đặc điểm dịch tễ địa phương, loại huyết thanh đặc hiệu/đa giá sẵn có và hội chẩn chuyên gia chống độc."
  },
  {
    id: 125,
    ch: 4,
    q: "Trong phản vệ có khò khè và tụt áp, thuốc nào là lựa chọn đầu tay để phối hợp theo phác đồ?",
    opts: [
      "Corticosteroid tiêm thay adrenaline.",
      "Adrenaline tiêm bắp.",
      "Kháng histamine uống.",
      "Salbutamol khí dung đơn độc."
    ],
    ans: 1,
    exp: "Adrenaline (epinephrine) tiêm bắp (mặt trước ngoài đùi) là thuốc thiết yếu hàng đầu và duy nhất giúp đảo ngược nhanh tụt huyết áp, co thắt phế quản và phù nề thanh quản trong phản vệ."
  },
  {
    id: 126,
    ch: 6,
    q: "Người bệnh tụt tri giác, glucose 42 mg/dL và không nuốt được. Hành động?",
    opts: [
      "Chỉ bù nước qua miệng chậm.",
      "Cho uống nước đường ngay.",
      "Để nhịn hoàn toàn cho đến khám sau.",
      "Kích hoạt xử trí hạ đường huyết không qua miệng theo quy trình và theo dõi lại."
    ],
    ans: 3,
    exp: "Người bệnh hạ đường huyết nặng (< 54 mg/dL) kèm tụt tri giác và không nuốt được tuyệt đối không cho uống qua miệng vì nguy cơ sặc; phải truyền glucose tĩnh mạch (hoặc tiêm glucagon theo quy trình) và đo lại đường huyết."
  },
  {
    id: 127,
    ch: 2,
    q: "Trên HFNC, SpO₂ ổn nhờ FiO₂ tăng nhưng nhịp thở tăng và cơ hô hấp gắng sức. Điều cần làm?",
    opts: [
      "Tập ăn uống trước khi báo bất thường.",
      "Báo nguy cơ thất bại hỗ trợ, đánh giá lại và chuẩn bị leo thang.",
      "Hạ tần suất theo dõi vì độ bão hòa đạt.",
      "Giữ nguyên cho đến khi SpO₂ giảm hẳn."
    ],
    ans: 1,
    exp: "SpO₂ duy trì được nhưng phải tăng FiO₂ kèm nhịp thở tăng và gắng sức (chỉ số ROX giảm) là dấu hiệu sớm thất bại HFNC. Cần báo ngay để cân nhắc leo thang hỗ trợ (NIV hoặc đặt nội khí quản) trước khi kiệt sức."
  },
  {
    id: 128,
    ch: 1,
    q: "Người bệnh có máy tạo nhịp cấy dưới da. Vị trí pad thế nào?",
    opts: [
      "Không sốc cho bất kỳ người có máy cấy.",
      "Đặt chính giữa lên máy cấy để truyền điện.",
      "Không đặt trực tiếp lên thiết bị; bố trí phù hợp, không trì hoãn sốc.",
      "Chờ tháo máy cấy trước khi hồi sức."
    ],
    ans: 2,
    exp: "Tránh dán bản cực (pad) trực tiếp lên khối máy tạo nhịp cấy dưới da (đặt cách ít nhất vài cm hoặc chọn vị trí trước–sau), nhưng tuyệt đối không trì hoãn việc sốc điện khi có chỉ định."
  },
  {
    id: 129,
    ch: 3,
    q: "Người bệnh suy tim tăng 2 kg nhanh, phù chân hơn và khó thở khi nằm. Tư vấn theo dõi nào phù hợp?",
    opts: [
      "Dùng vòng bụng làm chỉ số duy nhất.",
      "Chờ đủ một tuần rồi cân lại.",
      "Báo sớm theo kế hoạch cá nhân và đối chiếu cân nặng hằng ngày cùng điều kiện.",
      "Tự tăng gấp đôi thuốc không cần kế hoạch."
    ],
    ans: 2,
    exp: "Tăng cân nhanh (ví dụ ≥ 2 kg trong 2–3 ngày) kèm phù và khó thở khi nằm là dấu hiệu ứ dịch mất bù sớm; người bệnh cần cân mỗi sáng cùng điều kiện và liên hệ cơ sở y tế theo kế hoạch hành động cá nhân."
  },
  {
    id: 130,
    ch: 4,
    q: "Sau chấn thương ngực, người bệnh tụt áp, giảm âm thở một bên, trở nặng nhanh. Cần báo nghi?",
    opts: [
      "Sốc do mất nước mạn.",
      "Hạ đường huyết đơn thuần.",
      "Phản vệ chỉ vì có khó thở.",
      "Tràn khí màng phổi áp lực, nguyên nhân sốc tắc nghẽn."
    ],
    ans: 3,
    exp: "Chấn thương ngực kèm tụt áp nhanh và mất/giảm âm thở một bên là bệnh cảnh điển hình của tràn khí màng phổi áp lực gây sốc tắc nghẽn (cản trở máu tĩnh mạch về tim), cần giải áp ngay."
  },
  {
    id: 131,
    ch: 6,
    q: "Sau chỉnh glucose, người bệnh vẫn hôn mê. Nhận định?",
    opts: [
      "Tiếp tục tìm nguyên nhân khác trong khi duy trì chức năng sống.",
      "Đợi đến ngày sau mới đánh giá thần kinh.",
      "Cho xuất viện vì đã xử trí yếu tố đảo ngược.",
      "Loại trừ mọi nguyên nhân vì glucose đã bình thường."
    ],
    ans: 0,
    exp: "Nếu đã đưa đường huyết về bình thường mà tri giác không cải thiện, cần tiếp tục tầm soát các nguyên nhân hôn mê khác (đột quỵ, ngộ độc, nhiễm khuẩn, tổn thương não do hạ đường huyết kéo dài) song song duy trì ABC."
  },
  {
    id: 132,
    ch: 7,
    q: "Người bệnh thức sau naloxone rồi buồn ngủ trở lại, nhịp thở giảm. Nhận định tốt nhất?",
    opts: [
      "Triệu chứng chứng minh thêm ngộ độc CO.",
      "Buồn ngủ thường quy, có thể dừng theo dõi.",
      "Đáp ứng lần đầu loại trừ tái ngộ độc.",
      "Tái ức chế hô hấp, cần hỗ trợ và đánh giá lại theo quy trình."
    ],
    ans: 3,
    exp: "Thời gian bán thải của naloxone (30–90 phút) ngắn hơn nhiều so với đa số opioid. Khi hết tác dụng naloxone, người bệnh dễ bị tái ngộ độc và ức chế hô hấp trở lại, cần hỗ trợ thở và lặp lại/truyền duy trì naloxone."
  },
  {
    id: 133,
    ch: 4,
    q: "Người bệnh sau can thiệp nội mạch qua động mạch đùi, vị trí chọc sưng to, huyết áp giảm. Việc ngay?",
    opts: [
      "Báo nghi chảy máu, đánh giá và phối hợp cầm máu theo quy trình.",
      "Chỉ thay băng rồi chờ.",
      "Xoa vùng chọc để phân tán máu.",
      "Cho đi bộ để giảm sưng."
    ],
    ans: 0,
    exp: "Khối sưng to tại vị trí chọc động mạch đùi kèm tụt huyết áp là dấu hiệu chảy máu / tụ máu sau chọc mạch hoặc xuất huyết sau phúc mạc, cần ép cầm máu tại chỗ (nếu chảy máu ngoài/tụ máu nông), báo bác sĩ và hồi sức ngay."
  },
  {
    id: 134,
    ch: 8,
    q: "Đang truyền huyết thanh, người bệnh nổi mày đay, khó thở và tụt áp. Ưu tiên?",
    opts: [
      "Chỉ lau da và giữ tốc độ.",
      "Tạm ngừng truyền, gọi cấp cứu và phối hợp xử trí phản vệ theo phác đồ.",
      "Chờ hết truyền mới báo.",
      "Tăng tốc để sớm hoàn tất."
    ],
    ans: 1,
    exp: "Đây là phản vệ nặng trong khi truyền huyết thanh kháng nọc. Phải ngừng ngay dịch truyền huyết thanh, gọi cấp cứu và tiêm bắp adrenaline theo phác đồ xử trí phản vệ."
  },
  {
    id: 135,
    ch: 2,
    q: "Sau thay dây máy thở, báo động áp lực thấp và thể tích thở ra giảm đột ngột. Khả năng ban đầu?",
    opts: [
      "Tăng sức cản đường thở do co thắt.",
      "Độ giãn nở giảm trong thì hít vào.",
      "Tràn khí màng phổi áp lực chắc chắn.",
      "Hở hoặc tuột kết nối vòng thở."
    ],
    ans: 3,
    exp: "Báo động áp lực thấp kết hợp giảm thể tích khí thở ra (Vte) ngay sau thao tác thay dây máy thở là dấu hiệu điển hình của tuột khớp nối, hở hệ thống dây thở hoặc xì bóng chèn (cuff)."
  },
  {
    id: 136,
    ch: 1,
    q: "Người bệnh nghi hạ thể tích, ECG có hoạt động điện nhưng không mạch. Phối hợp?",
    opts: [
      "Sốc lặp lại chỉ vì có sóng điện.",
      "CPR, xử trí nhịp không sốc và tìm nguyên nhân có thể đảo ngược.",
      "Đợi ECG mất hẳn mới ép.",
      "Chỉ theo dõi SpO₂."
    ],
    ans: 1,
    exp: "Hoạt động điện vô mạch (PEA) là nhịp không sốc được. Cần ép tim liên tục, dùng adrenaline theo phác đồ nhịp không sốc và xử trí khẩn nguyên nhân đảo ngược (ở đây là giảm thể tích – 5H/5T)."
  },
  {
    id: 137,
    ch: 7,
    q: "Người uống chất ăn mòn đau sau xương ức nhưng môi không bỏng. Điều dưỡng nên báo gì?",
    opts: [
      "Cho ăn thử để phân mức độ tổn thương.",
      "Đặt sonde mù để kiểm tra tổn thương.",
      "Vẫn có thể có tổn thương tiêu hóa đáng kể.",
      "Không bỏng môi loại trừ tổn thương thực quản."
    ],
    ans: 2,
    exp: "Không có vết bỏng ở môi hoặc khoang miệng không loại trừ được bỏng thực quản hoặc dạ dày. Triệu chứng đau sau xương ức là dấu hiệu cảnh báo tổn thương thực quản nặng."
  },
  {
    id: 138,
    ch: 8,
    q: "Một giờ sau huyết thanh, phù vẫn còn dù xuất huyết giảm. Đánh giá nào đúng?",
    opts: [
      "Tự tăng liều huyết thanh chỉ vì chi còn phù.",
      "Huyết thanh thất bại vì phù không biến mất tức thời.",
      "Có thể dừng theo dõi vì chảy máu giảm.",
      "Lượng giá riêng biểu hiện tại chỗ và toàn thân, tiếp tục theo dõi theo phác đồ."
    ],
    ans: 3,
    exp: "Huyết thanh kháng nọc giúp trung hòa nọc tự do và chặn chảy máu toàn thân, nhưng tình trạng phù nề tại chỗ do tổn thương mô trước đó cần nhiều ngày mới xẹp dần, không dùng phù tại chỗ đơn độc để đánh giá thất bại."
  },
  {
    id: 139,
    ch: 1,
    q: "Điều dưỡng ghi thời gian cấp cứu. Dữ kiện nào đáng ghi nhất?",
    opts: [
      "Chỉ tổng số người đến hỗ trợ.",
      "Chỉ nguyên nhân dự đoán của người nhà.",
      "Chỉ giờ nhập viện, bỏ các can thiệp.",
      "Giờ phát hiện, bắt đầu CPR, sốc, thuốc, thay đổi nhịp và hồi sinh mạch."
    ],
    ans: 3,
    exp: "Hồ sơ cấp cứu ngừng tuần hoàn chuẩn phải ghi chính xác từng mốc thời gian: phát hiện ngừng tim, bắt đầu ép tim, các lần sốc điện, thời điểm dùng thuốc, diễn biến nhịp tim và lúc có mạch trở lại (ROSC)."
  },
  {
    id: 140,
    ch: 6,
    q: "Người bệnh sau co giật không trở lại mức tri giác nền. Cần phối hợp gì?",
    opts: [
      "Báo bác sĩ, đánh giá chuyển hóa và khả năng trạng thái động kinh không co giật.",
      "Gọi người nhà đánh thức thay đánh giá.",
      "Kết luận ngủ hậu cơn dù kéo dài bất thường.",
      "Cho ăn để kích thích tỉnh."
    ],
    ans: 0,
    exp: "Nếu người bệnh không hồi tỉnh như dự kiến sau cơn co giật, cần báo bác sĩ để loại trừ rối loạn chuyển hóa (hạ đường huyết, hạ natri) và trạng thái động kinh không co giật (NCSE)."
  },
  {
    id: 141,
    ch: 5,
    q: "Người bệnh so với lần trước nói khó hơn, tay liệt hơn, glucose bình thường. Xử trí?",
    opts: [
      "Chờ vì glucose đã bình thường.",
      "Báo khẩn, lặp đánh giá thần kinh và ABC, ghi thời điểm biến đổi.",
      "Chỉ tăng vận động tay yếu.",
      "Ghi vào hồ sơ cuối ca, không báo."
    ],
    ans: 1,
    exp: "Thiếu sót thần kinh khu trú nặng lên (nói khó hơn, tay liệt hơn) dù đường huyết bình thường gợi ý đột quỵ tiến triển, tắc mạch tái phát, phù não hoặc chuyển dạng xuất huyết. Cần báo khẩn ngay."
  },
  {
    id: 142,
    ch: 2,
    q: "Máy thở báo áp lực cao. Người bệnh có đờm, dây không gập, Ppeak tăng nhưng áp lực bình nguyên không đổi. Gợi ý?",
    opts: [
      "Độ giãn nở giảm là cơ chế duy nhất.",
      "Rò lớn ở vòng thở.",
      "Cảm biến huyết áp sai mốc.",
      "Sức cản đường thở tăng."
    ],
    ans: 3,
    exp: "Chênh lệch giữa áp lực đỉnh (Ppeak) tăng cao trong khi áp lực bình nguyên (Pplat) không đổi chứng tỏ tăng sức cản đường thở (thường do đờm tắc ống, co thắt phế quản hoặc cắn ống)."
  },
  {
    id: 143,
    ch: 4,
    q: "Người bệnh chấn thương tủy cổ, tụt áp và nhịp chậm; cũng có vết thương bụng. Nhận định?",
    opts: [
      "Tụt áp do đau nên không cần hồi sức.",
      "Nhịp chậm loại trừ hoàn toàn mất máu.",
      "Nghĩ sốc thần kinh nhưng vẫn phải loại trừ xuất huyết.",
      "Chỉ chấn thương tủy mới cần đánh giá."
    ],
    ans: 2,
    exp: "Tụt áp kèm nhịp chậm ở bệnh nhân chấn thương tủy cổ gợi ý sốc thần kinh (mất trương lực giao cảm). Tuy nhiên trên bệnh nhân đa chấn thương có vết thương bụng, bắt buộc phải loại trừ sốc mất máu kèm theo."
  },
  {
    id: 144,
    ch: 3,
    q: "Trong phù phổi cấp, người nhà đề nghị cho morphine thường quy vì người bệnh lo. Phản hồi phù hợp?",
    opts: [
      "Lo âu đủ để chỉ định an thần sâu.",
      "Dùng thuốc an thần tại nhà trước khi đến viện.",
      "Mọi bệnh nhân phù phổi đều cần morphine trước oxy.",
      "Không dùng thường quy; ưu tiên đánh giá hô hấp và xử trí theo chỉ định."
    ],
    ans: 3,
    exp: "Các khuyến cáo hiện đại không sử dụng morphine thường quy trong phù phổi cấp vì nguy cơ ức chế hô hấp, tăng đặt nội khí quản và biến cố bất lợi; ưu tiên hỗ trợ oxy/NIV và thuốc giãn mạch/lợi tiểu theo chỉ định."
  },
  {
    id: 145,
    ch: 8,
    q: "Người bệnh tỉnh sau rắn cắn, lực ho giảm và phải ngắt câu khi nói. Dấu ưu tiên?",
    opts: [
      "Có thể cho ăn để đánh giá nuốt.",
      "Yếu cơ hô hấp hoặc hành não cần báo đánh giá khẩn.",
      "Không nguy hiểm vì còn nói được.",
      "Chỉ mệt do đến viện muộn."
    ],
    ans: 1,
    exp: "Lực ho yếu và nói ngắt quãng ở người bị rắn cắn là dấu hiệu cảnh báo liệt cơ hô hấp và liệt hành não đang tiến triển, có thể dẫn đến suy hô hấp cấp và hít sặc bất cứ lúc nào."
  },
  {
    id: 146,
    ch: 5,
    q: "Đang đánh giá người bệnh thất ngôn, người nhà muốn thay toàn bộ câu trả lời. Cần làm gì?",
    opts: [
      "Hỗ trợ người bệnh giao tiếp và cho họ tham gia, dùng gia đình bổ trợ.",
      "Coi thất ngôn luôn đồng nghĩa mất khả năng quyết định.",
      "Chỉ hỏi người nhà, không xác định ý người bệnh.",
      "Tăng tốc hỏi để hoàn thành phiếu."
    ],
    ans: 0,
    exp: "Cần tôn trọng và tạo điều kiện cho người bệnh tham gia giao tiếp tối đa bằng câu hỏi đơn giản, cử chỉ hoặc bảng chữ; thông tin từ gia đình chỉ đóng vai trò hỗ trợ bổ sung."
  },
  {
    id: 147,
    ch: 4,
    q: "Người bệnh chảy máu nặng đang truyền máu theo phác đồ. Theo dõi bổ sung quan trọng?",
    opts: [
      "Chỉ đếm số đơn vị mà không ghi giờ.",
      "Ưu tiên cân người bệnh giữa mỗi đơn vị.",
      "Chỉ đo huyết áp khi kết thúc toàn bộ.",
      "Nhiệt độ, đông máu, canxi và dấu phản ứng truyền theo chỉ định."
    ],
    ans: 3,
    exp: "Truyền máu khối lượng lớn dễ gây hạ thân nhiệt, rối loạn đông máu pha loãng, hạ canxi máu (do chất chống đông citrate) và phản ứng truyền máu, nên cần theo dõi chặt các yếu tố này."
  },
  {
    id: 148,
    ch: 3,
    q: "Người bệnh phù phổi dùng NIV, còn tỉnh, huyết áp ổn; mặt nạ rò nhiều, khó chịu và máy không đồng bộ. Xử trí điều dưỡng phù hợp nhất?",
    opts: [
      "Kiểm tra vị trí và cỡ mặt nạ, giải thích, phối hợp điều chỉnh rồi đánh giá đáp ứng sớm.",
      "Siết dây tối đa và tiếp tục mà không kiểm tra da hoặc độ kín.",
      "Ngưng hỗ trợ ngay dù công thở còn cao, chờ người bệnh tự ổn.",
      "Tăng ngay áp lực hít vào trước khi đánh giá rò và đồng bộ."
    ],
    ans: 0,
    exp: "Rò khí lớn làm máy thở không nhận biết nhịp tự thở gây mất đồng bộ và khó chịu. Điều dưỡng cần kiểm tra lại cỡ và vị trí mặt nạ, điều chỉnh dây vừa vặn, trấn an giải thích và phối hợp chỉnh thông số."
  },
  {
    id: 149,
    ch: 7,
    q: "Sau hóa chất bột vương trên da, nhân viên vừa mặc bảo hộ. Cách giảm phơi nhiễm hợp lý nhất?",
    opts: [
      "Tưới ồ ạt mọi loại bột ngay, không xem tính phản ứng.",
      "Chà xát bột sâu vào da trong lúc rửa.",
      "Chuyển nguyên trạng qua các khu chăm sóc.",
      "Loại bột khô và quần áo an toàn rồi khử nhiễm theo loại chất/quy trình."
    ],
    ans: 3,
    exp: "Với hóa chất dạng bột khô, bước đầu tiên là cởi bỏ quần áo nhiễm bẩn và phủi sạch bột khô nhẹ nhàng (vì một số hóa chất phản ứng tỏa nhiệt hoặc ăn mòn mạnh khi gặp nước), sau đó mới rửa theo đúng quy trình."
  },
  {
    id: 150,
    ch: 6,
    q: "Đang nuôi ăn qua sonde, ống vừa bị kéo, vạch ngoài thay đổi. Cần?",
    opts: [
      "Bơm khí và nghe là đủ để dùng lại.",
      "Tiếp tục với tốc độ chậm hơn.",
      "Tạm ngừng nuôi ăn và xác nhận vị trí đúng quy trình.",
      "Đẩy ống lại theo ước lượng rồi tiếp tục."
    ],
    ans: 2,
    exp: "Thay đổi vạch đánh dấu ngoài cho thấy ống sonde có thể đã tuột lên thực quản hoặc hầu họng. Phải ngừng nuôi ăn ngay lập tức và kiểm tra xác nhận lại vị trí an toàn theo quy trình (pH dịch dạ dày hoặc X-quang) trước khi dùng lại."
  },
  {
    id: 151,
    ch: 1,
    q: "Sau hồi sinh, chưa có SpO₂ đáng tin do tưới máu kém. Kế hoạch oxy theo AHA?",
    opts: [
      "Giữ oxy tối đa suốt thời gian nằm viện bất kể dữ kiện.",
      "Ban đầu duy trì hỗ trợ oxy phù hợp, điều chỉnh khi đo đáng tin và tránh cả thiếu lẫn thừa oxy.",
      "Hạ oxy theo trị số tín hiệu kém.",
      "Không cho oxy vì đã có mạch."
    ],
    ans: 1,
    exp: "Theo khuyến cáo AHA sau ngừng tim, ban đầu dùng FiO₂ cao khi chưa đo được SpO₂ tin cậy; ngay khi đo được SpO₂ chính xác hoặc có khí máu thì giảm dần FiO₂ để giữ SpO₂ 92–98%, tránh cả thiếu oxy lẫn tăng oxy quá mức."
  },
  {
    id: 152,
    ch: 2,
    q: "Người bệnh thở máy xuất hiện tụt oxy kèm ngực không nâng sau di chuyển. Ưu tiên?",
    opts: [
      "Chuyển chế độ máy mà không kiểm tra người bệnh.",
      "Đánh giá ngay đường thở, kết nối, thông khí và gọi hỗ trợ.",
      "Vào màn hình máy xem lịch sử báo động trước.",
      "Đợi khí máu để xác nhận có suy hô hấp."
    ],
    ans: 1,
    exp: "Sau di chuyển người bệnh thở máy, tụt oxy kèm lồng ngực không nâng gợi ý tuột ống nội khí quản, tắc ống hoặc tuột dây thở (nguyên tắc DOPE). Phải kiểm tra ngay người bệnh, đường thở, kết nối và gọi hỗ trợ."
  },
  {
    id: 153,
    ch: 4,
    q: "Điều dưỡng nhận MAP 62 ở monitor động mạch nhưng băng quấn 75, sóng động mạch bẹt. Làm gì?",
    opts: [
      "Xóa đường động mạch khỏi theo dõi.",
      "Tăng vận mạch ngay chỉ dựa vào số thấp nhất.",
      "Lấy trung bình hai trị số làm chuẩn.",
      "Đánh giá người bệnh và kiểm tra hệ thống, mốc cảm biến, đối chiếu cách đo."
    ],
    ans: 3,
    exp: "Sóng động mạch bẹt (overdamped) làm trị số huyết áp xâm lấn sai lệch. Trước khi điều chỉnh vận mạch, cần đánh giá lâm sàng người bệnh, kiểm tra đường dây (bọt khí, cục máu đông, gập), điểm zero ở mức trục nhĩ phải và đối chiếu đo tay."
  },
  {
    id: 154,
    ch: 7,
    q: "Người bệnh vã mồ hôi, lơ mơ sau nhầm thuốc đái tháo đường. Xét nghiệm tại giường ưu tiên?",
    opts: [
      "Men gan lúc đói trước can thiệp.",
      "Độ bão hòa oxy khi gắng sức.",
      "Đường huyết mao mạch kịp thời.",
      "Định lượng lipid máu."
    ],
    ans: 2,
    exp: "Vã mồ hôi, lơ mơ sau dùng nhầm thuốc đái tháo đường là biểu hiện kinh điển của hạ đường huyết cấp, cần đo đường huyết mao mạch tại giường ngay để xử trí kịp thời."
  },
  {
    id: 155,
    ch: 1,
    q: "Sau ngừng tim, người bệnh chưa làm theo lệnh. Chăm sóc nhiệt độ?",
    opts: [
      "Dùng một lần nhiệt nách để loại đảm bảo tăng nhiệt.",
      "Tự hạ thân nhiệt rất sâu cho mọi ca.",
      "Phối hợp kiểm soát nhiệt theo chiến lược chỉ định và theo dõi liên tục.",
      "Để tự sốt vì là phản ứng bình thường."
    ],
    ans: 2,
    exp: "Người bệnh hôn mê sau hồi sinh tuần hoàn cần kiểm soát thân nhiệt mục tiêu (TTM), theo dõi nhiệt độ trung tâm liên tục và tích cực phòng chống sốt để bảo vệ não."
  },
  {
    id: 156,
    ch: 5,
    q: "Người bệnh bất động sau xuất huyết não, hỏi cách dự phòng huyết khối sớm. Phối hợp nào phù hợp?",
    opts: [
      "Mang tất đàn hồi đơn độc như biện pháp tương đương.",
      "Tự khởi chống đông ngay khi vào viện.",
      "Chỉ xoa bóp mạnh hai bắp chân.",
      "Dùng ép hơi ngắt quãng nếu phù hợp và theo chỉ định; không tự khởi thuốc."
    ],
    ans: 3,
    exp: "Trong xuất huyết não giai đoạn đầu, thuốc chống đông bị chống chỉ định nên biện pháp dự phòng huyết khối tĩnh mạch sâu ưu tiên là hệ thống ép hơi ngắt quãng (IPC) theo chỉ định."
  },
  {
    id: 157,
    ch: 6,
    q: "Người bệnh có nguy cơ tăng áp lực nội sọ, huyết động cho phép. Tư thế hỗ trợ phù hợp?",
    opts: [
      "Đầu giường nâng phù hợp, đầu cổ trung tính nếu không chống chỉ định.",
      "Kê cằm sát ngực để giữ đầu.",
      "Gập cổ sâu về một bên.",
      "Nằm đầu thấp thường quy."
    ],
    ans: 0,
    exp: "Nâng đầu giường khoảng 30 độ và giữ đầu–cổ ở tư thế trung tính (không xoay gập) giúp tối ưu hóa hồi lưu tĩnh mạch cảnh từ não, góp phần hạ áp lực nội sọ."
  },
  {
    id: 158,
    ch: 8,
    q: "Người bị rắn cắn còn garô chặt lâu ở tuyến trước. Khi tiếp nhận nên?",
    opts: [
      "Báo ê-kíp, đánh giá tưới máu và xử trí tháo có chuẩn bị theo quy trình.",
      "Siết thêm rồi cho về theo dõi.",
      "Xoa bóp dưới garô để giảm phù.",
      "Tự tháo ngay ở hành lang không theo dõi."
    ],
    ans: 0,
    exp: "Tháo garô đột ngột có thể giải phóng ồ ạt nọc độc, kali và chất chuyển hóa toan vào tuần hoàn gây sốc hoặc ngừng thở cấp. Phải chuẩn bị sẵn phương tiện hồi sức, đường truyền (và huyết thanh nếu có chỉ định) trước khi tháo."
  },
  {
    id: 159,
    ch: 2,
    q: "Điều dưỡng hút đờm, SpO₂ tụt và mạch chậm rõ khi thao tác. Cần làm gì?",
    opts: [
      "Lặp lại ngay với áp lực hút cao hơn.",
      "Giảm âm báo và giữ nguyên thao tác.",
      "Hút tiếp đến khi hết đờm bất kể mạch.",
      "Dừng hút, phục hồi oxy hóa và đánh giá lại trước khi tiếp tục."
    ],
    ans: 3,
    exp: "Hút đờm gây thiếu oxy cấp và kích thích dây thần kinh phế vị làm nhịp tim chậm. Phải rút ống hút ra ngay, tăng oxy/thông khí hỗ trợ để hồi phục SpO₂ và nhịp tim trước khi cân nhắc hút tiếp."
  },
  {
    id: 160,
    ch: 2,
    q: "Mục tiêu chăm sóc ghi “bớt khó thở sớm”. Cách viết đo được hơn?",
    opts: [
      "Người nhà hài lòng về mọi mặt.",
      "Sức khỏe cải thiện tối đa.",
      "Bệnh nhân không cần xét nghiệm nữa.",
      "Trong thời gian đánh giá lại, công thở giảm và SpO₂ đạt mục tiêu với hỗ trợ ghi rõ."
    ],
    ans: 3,
    exp: "Mục tiêu điều dưỡng chuẩn (SMART) phải cụ thể, đo lường được và có khung thời gian: nêu rõ thời điểm lượng giá lại, dấu hiệu công thở giảm và mức SpO₂ mục tiêu tương ứng với hỗ trợ oxy."
  },
  {
    id: 161,
    ch: 6,
    q: "Người bệnh hôn mê có nhịp thở bất thường mới kèm tụt oxy. Khi bàn giao qua điện thoại, mở đầu bằng gì?",
    opts: [
      "Nêu biến đổi nguy cấp và yêu cầu hỗ trợ ngay.",
      "Nêu họ tên người nhà và giờ vào viện trước.",
      "Đọc đủ chi tiết chăm sóc da trước.",
      "Tóm tắt chế độ ăn trong ngày."
    ],
    ans: 0,
    exp: "Theo mô hình bàn giao khẩn cấp SBAR, khi người bệnh diễn biến nguy kịch (nhịp thở bất thường, tụt oxy), phải nêu ngay tình trạng cấp bách và yêu cầu hỗ trợ lập tức ở câu mở đầu."
  },
  {
    id: 162,
    ch: 7,
    q: "Gia đình nói uống thuốc 2 giờ trước, hồ sơ tiếp nhận ghi 8 giờ. Cách bàn giao tốt nhất?",
    opts: [
      "Lấy trung bình làm mốc chính thức.",
      "Tự chọn mốc ngắn hơn để thuận phác đồ.",
      "Ghi từng nguồn, thời điểm khác nhau và báo chưa xác nhận.",
      "Bỏ mốc uống vì không thống nhất."
    ],
    ans: 2,
    exp: "Khi thông tin mốc thời gian phơi nhiễm có mâu thuẫn giữa các nguồn, điều dưỡng phải ghi nhận trung thực cả hai mốc kèm nguồn cung cấp và báo rõ là chưa xác nhận để bác sĩ đánh giá thận trọng."
  },
  {
    id: 163,
    ch: 5,
    q: "Người bệnh nhìn bỏ sót đồ bên trái sau đột quỵ. Chăm sóc nào phù hợp?",
    opts: [
      "Cấm quay đầu về phía trái.",
      "Bảo đảm vật thiết yếu dễ tìm, tập quét nhìn về bên bỏ quên theo kế hoạch phục hồi.",
      "Coi người bệnh cố tình không hợp tác.",
      "Để mọi thứ phía trái ngay khi không giám sát."
    ],
    ans: 1,
    exp: "Hội chứng bỏ quên nửa không gian (hemispatial neglect) là tổn thương nhận thức sau đột quỵ bán cầu phải. Cần đặt vật thiết yếu ở phía dễ thấy để bảo đảm an toàn, đồng thời khuyến khích tập quét mắt về bên trái."
  },
  {
    id: 164,
    ch: 3,
    q: "Người bệnh thở gắng sức đỡ sau NIV, nhưng huyết áp giảm từ 145 xuống 90 mmHg kèm da lạnh. Đánh giá?",
    opts: [
      "Tăng áp lực NIV chỉ dựa trên tình trạng ran.",
      "Cải thiện hô hấp không đồng nghĩa huyết động ổn; báo và đánh giá tưới máu.",
      "Chỉ để ý SpO₂ trong giờ đầu.",
      "Ghi thành công toàn diện vì ran giảm."
    ],
    ans: 1,
    exp: "Áp lực dương trong lồng ngực từ NIV làm giảm máu tĩnh mạch hồi lưu về tim, có thể gây tụt huyết áp (145 → 90 mmHg) và giảm tưới máu mô dù hô hấp có vẻ cải thiện."
  },
  {
    id: 165,
    ch: 2,
    q: "Người bệnh thở máy đang nuôi ăn qua sonde, huyết động ổn. Biện pháp phù hợp để giảm hít sặc?",
    opts: [
      "Cố định nằm một bên suốt ca.",
      "Giữ đầu phẳng để dễ hút đờm.",
      "Thay dây thở hằng ngày không phụ thuộc chỉ định.",
      "Nâng đầu giường phù hợp nếu không chống chỉ định."
    ],
    ans: 3,
    exp: "Nâng đầu giường 30–45 độ ở người bệnh thở máy đang nuôi ăn qua sonde (khi huyết động ổn và không chống chỉ định) giúp giảm trào ngược dạ dày và nguy cơ viêm phổi hít."
  },
  {
    id: 166,
    ch: 1,
    q: "Người bệnh sau hồi sinh có giật cơ và còn an thần. Cần làm gì?",
    opts: [
      "Tự ngưng an thần bất kể chỉ định.",
      "Báo bác sĩ để đánh giá co giật/EEG và yếu tố nhiễu.",
      "Kết luận chắc chắn tiên lượng vô vọng.",
      "Ngừng theo dõi vì giật là thường quy."
    ],
    ans: 1,
    exp: "Giật cơ (myoclonus) sau ngừng tim cần được báo bác sĩ để đánh giá phân biệt cơn động kinh qua điện não đồ (EEG) và loại trừ yếu tố nhiễu, không tự ý kết luận tiên lượng xấu quá sớm."
  },
  {
    id: 167,
    ch: 4,
    q: "Người bệnh sốc do nhiễm khuẩn, MAP 53 sau can thiệp đầu, da nổi bông. Khi liên hệ bác sĩ, câu mở đầu nào tốt?",
    opts: [
      "Chỉ hỏi “bác sĩ rảnh không?”.",
      "Chờ điền hết bảng điểm sàng lọc.",
      "Kể diễn biến tất cả ngày nằm viện trước.",
      "Nêu còn tụt MAP và giảm tưới máu, đề nghị đánh giá ngay."
    ],
    ans: 3,
    exp: "MAP 53 mmHg (< 65 mmHg) kèm da nổi bông sau bước can thiệp đầu cho thấy sốc chưa kiểm soát. Câu mở đầu cần đi thẳng vào tình trạng bất ổn hiện tại và yêu cầu đánh giá ngay."
  },
  {
    id: 168,
    ch: 8,
    q: "Người bệnh đau và căng chi tăng nhanh, mạch ngoại vi còn. Nhận định?",
    opts: [
      "Chỉ dùng băng ép vòng để giảm áp.",
      "Mọi chi phù phải rạch giải áp ngay.",
      "Mạch còn không loại trừ hội chứng khoang; báo đánh giá, không kết luận chỉ từ phù.",
      "Mạch còn loại trừ hoàn toàn chèn ép khoang."
    ],
    ans: 2,
    exp: "Mất mạch là dấu hiệu muộn của hội chứng chèn ép khoang. Đau dữ dội và căng cứng khoang tăng nhanh dù mạch ngoại vi còn bắt được vẫn phải báo ngay để đánh giá hội chứng khoang."
  },
  {
    id: 169,
    ch: 1,
    q: "Người bệnh sau hồi sinh đột ngột ECG đều nhưng mất sóng động mạch và không mạch. Bước tiếp theo?",
    opts: [
      "Kích hoạt lại hồi sức như ngừng tuần hoàn.",
      "Truyền thuốc theo kế hoạch cũ rồi đánh giá sau.",
      "Chờ nhịp chuyển rung thất mới ép.",
      "Chỉ kiểm tra lại vị trí monitor."
    ],
    ans: 0,
    exp: "Mất sóng huyết áp động mạch kèm mất mạch trong khi ECG vẫn còn nhịp đều là tình trạng tái ngừng tuần hoàn dạng hoạt động điện vô mạch (PEA). Phải kích hoạt lại hồi sức và ép tim ngay."
  },
  {
    id: 170,
    ch: 5,
    q: "Trước khi chuyển người bệnh nghi đột quỵ cho trung tâm can thiệp, gói bàn giao nào thiết yếu?",
    opts: [
      "Chỉ bản phim không có thời gian.",
      "Chỉ tên khoa và chẩn đoán nghi ngờ.",
      "Giờ cuối bình thường, mức thiếu sót, hình ảnh, chống đông, điều trị và huyết động.",
      "Giờ đến viện là mốc duy nhất cần báo."
    ],
    ans: 2,
    exp: "Trung tâm can thiệp đột quỵ cần đủ dữ kiện để quyết định lấy huyết khối/tiêu huyết khối ngay: mốc cuối bình thường, điểm/mức độ thiếu sót thần kinh, kết quả chụp não, tiền sử chống đông, thuốc đã dùng và huyết động."
  },
  {
    id: 171,
    ch: 6,
    q: "Điều dưỡng cần đánh giá vận động Glasgow: tay trái định vị kích thích, tay phải duỗi bất thường. Ghi thế nào?",
    opts: [
      "M3 do lấy trung bình hai bên.",
      "M5 theo đáp ứng tốt nhất và mô tả bất đối xứng.",
      "M2 vì luôn lấy bên kém hơn.",
      "M6 vì cả hai bên đều cử động."
    ],
    ans: 1,
    exp: "Quy tắc chấm thang điểm Glasgow là lấy đáp ứng vận động tốt nhất (tay trái định vị đau = M5), đồng thời phải ghi rõ sự bất đối xứng (tay phải duỗi cứng = M2) để theo dõi tổn thương khu trú."
  },
  {
    id: 172,
    ch: 4,
    q: "Người bệnh đang sốc và xuất hiện ran ẩm sau bù dịch. Kế hoạch nào tốt nhất?",
    opts: [
      "Dùng CVP đơn lẻ để khẳng định cần nhiều dịch.",
      "Tiếp tục tất cả bolus dù hô hấp xấu.",
      "Báo và đánh giá lại đáp ứng dịch, oxy hóa và nguy cơ sung huyết trước truyền thêm.",
      "Ngừng theo dõi vì đã đủ lượng dự kiến."
    ],
    ans: 2,
    exp: "Xuất hiện ran ẩm mới sau truyền dịch là dấu hiệu cảnh báo quá tải dịch / phù phổi. Cần báo bác sĩ, đánh giá lại tình trạng oxy hóa và các chỉ số đáp ứng dịch động trước khi truyền thêm."
  },
  {
    id: 173,
    ch: 8,
    q: "Sau rắn cắn, người bệnh chảy máu nơi lấy mẫu; băng đã thấm. Can thiệp?",
    opts: [
      "Xoa vùng chọc ven để máu thông.",
      "Bóc băng liên tục để xem chảy máu.",
      "Ép trực tiếp phù hợp, đánh giá xuất huyết và báo ê-kíp.",
      "Chọc thêm nhiều vị trí để thống kê."
    ],
    ans: 2,
    exp: "Chảy máu kéo dài tại vị trí lấy máu tĩnh mạch là dấu hiệu rối loạn đông máu do nọc rắn. Cần băng ép trực tiếp giữ ổn định (không bóc đi bóc lại làm vỡ cục máu đông), theo dõi và báo ê-kíp."
  },
  {
    id: 174,
    ch: 2,
    q: "SpO₂ ổn sau khởi NIV cho đợt cấp COPD nhưng người bệnh tăng ngủ gà trong 45 phút. Theo dõi bổ sung nào ưu tiên?",
    opts: [
      "Đo sắc tố da thay khí máu.",
      "Chỉ ghi người bệnh ngủ được.",
      "Đợi SpO₂ tụt mới đo PaCO₂.",
      "Đánh giá đường thở và lặp khí máu theo chỉ định để xem thông khí."
    ],
    ans: 3,
    exp: "Tăng ngủ gà khi đang thở NIV gợi ý tăng CO₂ máu tiến triển (toan hô hấp nặng lên) dù SpO₂ còn ổn. Cần đánh giá đường thở, độ kín/đồng bộ máy và làm lại khí máu động mạch để kiểm tra thông khí."
  },
  {
    id: 175,
    ch: 7,
    q: "Người bệnh nghi quá liều thuốc chống trầm cảm ba vòng, ECG QRS giãn và huyết áp giảm. Chuẩn bị theo y lệnh hướng nào hợp lý?",
    opts: [
      "Chỉ chuẩn bị thuốc hạ huyết áp.",
      "Chuẩn bị than uống trước bất kể đường thở.",
      "Báo độc tính tim, chuẩn bị bicarbonate natri và theo dõi ECG.",
      "Hoãn báo đến khi có nồng độ thuốc."
    ],
    ans: 2,
    exp: "QRS giãn rộng (> 100 ms) và tụt huyết áp trong ngộ độc thuốc chống trầm cảm ba vòng (TCA) là dấu hiệu độc tính tim nặng do chẹn kênh natri. Thuốc giải độc đặc hiệu ưu tiên là natri bicarbonat tĩnh mạch."
  },
  {
    id: 176,
    ch: 3,
    q: "Khi bàn giao người bệnh đang truyền lợi tiểu và nitrate, dữ kiện nào giúp tránh sai sót nhất?",
    opts: [
      "Chỉ chẩn đoán và giường mới.",
      "Tên/nồng độ/tốc độ truyền, huyết áp, lượng nước tiểu, đáp ứng và dấu hiệu cần báo.",
      "Chỉ tổng số bơm tiêm đã dùng.",
      "Chỉ giờ bắt đầu khó thở."
    ],
    ans: 1,
    exp: "Bàn giao thuốc vận mạch/giãn mạch và lợi tiểu truyền tĩnh mạch phải nêu chính xác tên thuốc, nồng độ pha, tốc độ hiện tại (mL/giờ hoặc mcg/phút), huyết áp, nước tiểu và ngưỡng cần báo bác sĩ."
  },
  {
    id: 177,
    ch: 2,
    q: "Hai bệnh nhân cùng SpO₂ 93%: một thở khí phòng, một cần FiO₂ 0,80 và có co kéo. So sánh?",
    opts: [
      "Cả hai ổn ngang nhau vì cùng SpO₂.",
      "Người cần FiO₂ cao và co kéo đáng lo hơn.",
      "Chỉ so sánh sau khi dừng oxy cả hai.",
      "Người thở khí phòng luôn nặng hơn."
    ],
    ans: 1,
    exp: "Cùng đạt SpO₂ 93%, nhưng người bệnh phải thở FiO₂ rất cao (80%) và đang co kéo cơ hô hấp có tình trạng trao đổi khí và công thở nặng hơn nhiều, nguy cơ suy hô hấp mất bù cao."
  },
  {
    id: 178,
    ch: 3,
    q: "Hai người cùng ran ẩm: người A sốt, sốc nhiễm khuẩn sau viêm phổi; người B tăng huyết áp nặng, tiền sử suy tim. Nhận định phù hợp?",
    opts: [
      "Cần phân biệt cơ chế tăng tính thấm và tăng áp lực thủy tĩnh, có thể phối hợp.",
      "Ran ẩm xác định cơ chế do tim ở cả hai.",
      "Chỉ SpO₂ phân biệt chắc chắn hai cơ chế.",
      "Mọi phù phổi phải bù dịch giống nhau."
    ],
    ans: 0,
    exp: "Ran ẩm ở người A gợi ý tổn thương phổi tăng tính thấm (ARDS/viêm phổi kèm sốc nhiễm khuẩn), còn người B gợi ý phù phổi tăng áp lực thủy tĩnh do suy tim/tăng huyết áp. Hai cơ chế xử trí dịch và thuốc khác nhau."
  },
  {
    id: 179,
    ch: 5,
    q: "Sau tái tưới máu, chân phía chọc mạch lạnh và mạch xa yếu hơn trước. Ưu tiên?",
    opts: [
      "Cho vận động tự do để tăng mạch.",
      "Báo ngay và đánh giá tưới máu xa so với nền.",
      "Chườm nóng rồi đánh giá cuối ca.",
      "Xem là bình thường nếu không đau."
    ],
    ans: 1,
    exp: "Chi phía chọc mạch can thiệp lạnh và mạch mu chân/chày sau yếu hơn nền trước thủ thuật gợi ý biến chứng tắc mạch, huyết khối hoặc bóc tách động mạch đùi, cần báo ngay để xử trí cứu chi."
  },
  {
    id: 180,
    ch: 6,
    q: "Người bệnh bị phù mi hai mắt do sang chấn, không thể quan sát mở mắt. Xử lý điểm?",
    opts: [
      "Ghi E4 nếu vẫn còn tự thở.",
      "Tự mở mi rồi chấm E4.",
      "Ghi thành phần mắt không đánh giá được và nguyên nhân.",
      "Ghi E1 rồi kết luận thần kinh xấu."
    ],
    ans: 2,
    exp: "Khi phù nề nặng làm người bệnh không thể mở mắt về mặt cơ học, không chấm E1 (vì sẽ đánh giá sai mức độ hôn mê) mà ghi không đánh giá được (NT) kèm lý do phù mi."
  },
  {
    id: 181,
    ch: 4,
    q: "Người bệnh sốc nhiễm khuẩn có MAP 65 theo mục tiêu cá thể hóa, nước tiểu 10 mL/giờ kéo dài. Gói xem xét?",
    opts: [
      "Bỏ thiểu niệu vì đạt mục tiêu MAP.",
      "Chỉ tăng norepinephrine cho mọi thiểu niệu.",
      "Tự dùng lợi tiểu để đạt chỉ số.",
      "Đối chiếu tưới máu, dịch, chức năng thận, thông sonde và xu hướng."
    ],
    ans: 3,
    exp: "Dù MAP đạt 65 mmHg, thiểu niệu kéo dài (10 mL/giờ) vẫn là dấu hiệu giảm tưới máu thận hoặc tổn thương thận cấp. Cần kiểm tra thông thoáng sonde tiểu, đánh giá thể tích dịch, tưới máu và chức năng thận."
  },
  {
    id: 182,
    ch: 8,
    q: "Khi bàn giao người bệnh rắn hổ nghi ngờ có nhiễm độc, thông tin nào quan trọng nhất?",
    opts: [
      "Diễn biến sụp mi, nói/nuốt, lực ho, hỗ trợ hô hấp và các mốc dùng huyết thanh.",
      "Chỉ chiều dài con rắn ước tính.",
      "Chỉ màu vết cắn và ngày nhập viện.",
      "Chỉ tên loại giảm đau đã dùng."
    ],
    ans: 0,
    exp: "Bàn giao ca rắn hổ nhiễm độc thần kinh phải tập trung vào tiến triển liệt (sụp mi, nói khó, nuốt khó, lực ho), mức độ hỗ trợ hô hấp và thời điểm/liều lượng huyết thanh đã truyền."
  },
  {
    id: 183,
    ch: 7,
    q: "Một người uống thuốc bị nôn, BMI thấp, không sụt tri giác. Hồ sơ ghi “nguy cơ hít sặc”. Chỉ số lượng giá tức thời nào phù hợp nhất?",
    opts: [
      "Số lần nhân viên đã giáo dục trong tuần.",
      "Da vùng cùng không đỏ vào cuối ngày.",
      "Lượng ăn bằng khẩu phần bình thường từ giờ đầu.",
      "Không sặc thêm; nhịp thở, tri giác và oxy hóa ổn định."
    ],
    ans: 3,
    exp: "Chỉ số lượng giá trực tiếp cho chẩn đoán “nguy cơ hít sặc” phải phản ánh việc phòng ngừa sặc thành công và hô hấp/oxy hóa ổn định (không hít sặc thêm, nhịp thở và SpO₂ bình thường)."
  },
  {
    id: 184,
    ch: 1,
    q: "Đội viên nhận lệnh chuẩn bị thuốc nhưng không nghe rõ nồng độ. Giao tiếp tốt nhất?",
    opts: [
      "Trao đổi sau khi tiêm.",
      "Đợi trưởng nhóm hỏi mới nói.",
      "Lấy theo thói quen mà không hỏi.",
      "Nhắc lại tên, nồng độ và xác nhận người ra lệnh trước khi thực hiện."
    ],
    ans: 3,
    exp: "Trong hồi sức cấp cứu, giao tiếp khép kín (closed-loop communication) yêu cầu người nhận lệnh đọc lại rõ tên thuốc, liều lượng/nồng độ và chờ trưởng nhóm xác nhận trước khi tiêm."
  },
  {
    id: 185,
    ch: 4,
    q: "Người bệnh sốc, huyết áp tăng thoáng qua sau truyền rồi tụt, xuất huyết tiêu hóa vẫn tiếp tục. Ưu tiên?",
    opts: [
      "Xem một lần huyết áp tăng là ổn định.",
      "Lặp dịch liên tục mà không báo nguồn.",
      "Báo đáp ứng thoáng qua và phối hợp kiểm soát nguồn chảy máu.",
      "Hẹn đánh giá xuất huyết sau chuyển khoa."
    ],
    ans: 2,
    exp: "Đáp ứng huyết áp thoáng qua rồi tụt lại (transient responder) khi truyền dịch chứng tỏ đang mất máu tiếp diễn. Phải báo ngay để phối hợp kiểm soát nguồn xuất huyết (nội soi, can thiệp, truyền máu) thay vì chỉ truyền dịch tinh thể."
  },
  {
    id: 186,
    ch: 2,
    q: "Người bệnh ARDS cao 160 cm, béo phì. Khi đối chiếu thể tích khí lưu thông, cân nặng nào dùng cho chiến lược bảo vệ phổi?",
    opts: [
      "Cân nặng dự đoán từ chiều cao và giới tính.",
      "Cân nặng mục tiêu giảm béo tự chọn.",
      "Cân nặng thực tế lúc phù nhiều nhất.",
      "Cân nặng sau truyền dịch trong ngày."
    ],
    ans: 0,
    exp: "Kích thước phổi tỷ lệ theo chiều cao và giới tính chứ không tăng theo lượng mỡ thừa. Do đó thông khí bảo vệ phổi (4–8 mL/kg) trong ARDS bắt buộc tính theo cân nặng dự đoán (PBW)."
  },
  {
    id: 187,
    ch: 1,
    q: "Sau sốc, người ép vừa tiếp tục thì đồng đội nhận thấy thời gian ngừng trước sốc kéo dài do chờ sạc. Cải tiến?",
    opts: [
      "Chỉ thống kê số người có mặt.",
      "Bỏ đánh giá an toàn trước sốc.",
      "Chờ nhịp tự đổi để giảm sốc.",
      "Luyện phối hợp chuẩn bị sạc và ép theo quy trình, đo khoảng ngừng quanh sốc."
    ],
    ans: 3,
    exp: "Khoảng ngừng ép tim trước và sau sốc (peri-shock pause) càng ngắn thì tỷ lệ thành công càng cao. Cần thực hành ép tim trong lúc sạc máy và đo thời gian ngừng quanh sốc để cải tiến chất lượng."
  },
  {
    id: 188,
    ch: 7,
    q: "Người bệnh uống paracetamol nhiều lần trong hai ngày, giờ uống không rõ. Kíp định dùng biểu đồ Rumack–Matthew như uống một lần. Điều dưỡng báo gì?",
    opts: [
      "Không áp biểu đồ uống cấp một lần cho uống lặp hoặc không rõ giờ.",
      "Chỉ cần không đau bụng là có thể loại nguy cơ.",
      "Dùng lần uống cuối để thay toàn bộ lịch phơi nhiễm.",
      "Dùng giờ vào viện như giờ uống chắc chắn."
    ],
    ans: 0,
    exp: "Biểu đồ Rumack–Matthew chỉ có giá trị cho trường hợp uống cấp một lần (trong vòng 4–24 giờ) biết rõ giờ uống; không áp dụng cho ngộ độc mạn, uống nhiều lần hoặc không rõ thời điểm."
  },
  {
    id: 189,
    ch: 8,
    q: "Người bệnh rắn cắn chỉ phù nhẹ lúc vào, vài giờ sau nước tiểu giảm và sẫm. Kế hoạch?",
    opts: [
      "Chỉ theo dõi vết tại chỗ vì ban đầu nhẹ.",
      "Dùng màu tiểu đơn độc để chẩn đoán mất nước.",
      "Kiểm tra lượng theo giờ, tưới máu, đánh giá thận và thảo luận tiêu cơ/tan máu.",
      "Cho uống nước để đổi màu rồi kết thúc theo dõi."
    ],
    ans: 2,
    exp: "Nước tiểu ít và sẫm màu sau rắn cắn gợi ý tiêu cơ vân cấp hoặc tan máu nội mạch dẫn đến tổn thương thận cấp. Cần theo dõi nước tiểu từng giờ, đánh giá huyết động và xét nghiệm chức năng thận, CK."
  },
  {
    id: 190,
    ch: 6,
    q: "Một người đang liệt cơ theo y lệnh, không cử động khi kích thích. Nhận định?",
    opts: [
      "Đánh giá lại bằng kích thích mạnh hơn nhiều lần.",
      "Ghi vận động bình thường vì mạch ổn.",
      "Chấm M1 rồi coi đó là tiên lượng xác định.",
      "Không dùng đáp ứng vận động bị chặn để kết luận tổn thương thần kinh."
    ],
    ans: 3,
    exp: "Thuốc giãn cơ (liệt cơ) ức chế hoàn toàn vận động cơ vân. Không được dùng tình trạng không đáp ứng vận động khi đang dùng thuốc giãn cơ để đánh giá điểm Glasgow hay kết luận tổn thương não."
  },
  {
    id: 191,
    ch: 5,
    q: "Người bệnh có yếu chi nhẹ nhưng mất khả năng sử dụng tay thuận để làm việc. Ý nghĩa bàn giao?",
    opts: [
      "Khả năng làm việc không cần biết trong đánh giá.",
      "Mô tả ảnh hưởng chức năng cụ thể, không gọi là không đáng kể vì điểm thấp.",
      "Điểm thấp loại trừ thiếu sót gây tàn tật.",
      "Chỉ mô tả vận động khi có liệt hoàn toàn."
    ],
    ans: 1,
    exp: "Một thiếu sót có điểm NIHSS thấp (như yếu nhẹ tay thuận hoặc mất khéo léo bàn tay) vẫn có thể gây tàn tật nặng nề trong sinh hoạt/nghề nghiệp và có ý nghĩa quyết định trong chỉ định điều trị tái tưới máu."
  },
  {
    id: 192,
    ch: 3,
    q: "Người suy thận vô niệu có phù phổi, không đáp ứng điều trị ban đầu. Điều dưỡng cần ưu tiên báo?",
    opts: [
      "Tự tăng liều lợi tiểu liên tục.",
      "Vô niệu, tiến triển oxy hóa, dịch/thuốc đã dùng và dấu hiệu quá tải để hội chẩn.",
      "Chỉ việc đã dùng hết một bơm thuốc.",
      "Chờ có nước tiểu rồi mới báo không đáp ứng."
    ],
    ans: 1,
    exp: "Người bệnh vô niệu kèm phù phổi cấp kháng trị với lợi tiểu/thuốc giãn mạch thường cần lọc máu cấp cứu (siêu lọc) để rút dịch; cần báo đầy đủ tình trạng vô niệu và oxy hóa xấu để hội chẩn sớm."
  },
  {
    id: 193,
    ch: 1,
    q: "Trong hồi sức lâu, phần mềm đánh giá tần số đạt nhưng độ sâu không đạt sau 90 giây. Điều phối?",
    opts: [
      "Phản hồi trực tiếp và đổi người ép sớm nếu không duy trì chất lượng.",
      "Chờ đủ hai phút bất kể độ sâu.",
      "Dừng ép để họp nhóm.",
      "Tăng tần số để bù độ sâu mà không sửa kỹ thuật."
    ],
    ans: 0,
    exp: "Độ sâu ép tim không đạt làm giảm mạnh tưới máu mạch vành. Khi thiết bị phản hồi báo suy giảm chất lượng sau 90 giây (do mệt), cần nhắc điều chỉnh ngay hoặc đổi người ép sớm hơn mốc 2 phút."
  },
  {
    id: 194,
    ch: 6,
    q: "Người bệnh hôn mê được gom chăm sóc; mỗi lần xoay/hút đờm có biến động huyết áp và oxy. Kế hoạch tốt nhất?",
    opts: [
      "Hoãn chăm sóc vô thời hạn vì mọi thao tác nguy hiểm.",
      "Ưu tiên thủ thuật cần thiết, theo dõi đáp ứng từng bước và cá thể hóa thời điểm.",
      "Gom toàn bộ thủ thuật dù huyết động không dung nạp.",
      "Áp dụng một tần suất cho mọi ca."
    ],
    ans: 1,
    exp: "Gom nhiều thủ thuật cùng lúc có thể gây tăng áp lực nội sọ hoặc tụt oxy/huyết áp nặng ở người bệnh không ổn định. Cần ưu tiên việc thiết yếu, giãn cách thao tác và theo dõi đáp ứng từng bước."
  },
  {
    id: 195,
    ch: 8,
    q: "Sau cải thiện đông máu, người bệnh xuất huyết tái phát. Ưu tiên?",
    opts: [
      "Báo ngay, phối hợp kiểm tra đông máu và đánh giá tái nhiễm độc theo phác đồ.",
      "Dừng theo dõi vì đã dùng huyết thanh.",
      "Chờ đến xuất viện mới xét nghiệm lại.",
      "Coi không thể do nọc vì xét nghiệm từng bình thường."
    ],
    ans: 0,
    exp: "Hiện tượng tái nhiễm độc (nọc tiếp tục hấp thu từ vết cắn sau khi huyết thanh ban đầu đã thải trừ) có thể làm rối loạn đông máu và chảy máu tái phát, cần báo ngay để xét nghiệm lại và cân nhắc liều huyết thanh bổ sung."
  },
  {
    id: 196,
    ch: 7,
    q: "Người bệnh nhịp chậm, tụt huyết áp sau uống thuốc tim mạch, bao bì gồm nhiều nhóm thuốc. Ưu tiên phối hợp?",
    opts: [
      "Chọn thuốc giải theo hộp mở gần nhất rồi mới theo dõi.",
      "Dựa đơn độc vào đồng tử để xác định thuốc.",
      "Hồi sức, theo dõi ECG và đường huyết, chuyển thông tin cho chuyên gia chống độc.",
      "Chờ xét nghiệm tất cả hoạt chất trước hồi sức."
    ],
    ans: 2,
    exp: "Ngộ độc thuốc tim mạch (như chẹn beta, chẹn kênh canxi, digoxin) gây trụy mạch và nhịp chậm nặng. Ưu tiên ổn định ABC/hồi sức, theo dõi ECG, đường huyết và cung cấp toàn bộ bao bì cho chuyên gia chống độc."
  },
  {
    id: 197,
    ch: 2,
    q: "Trong thử thở tự nhiên, người bệnh vã mồ hôi, thở nhanh, SpO₂ giảm. Hành động nào phù hợp?",
    opts: [
      "Giữ thử tới đủ giờ mặc dù xấu rõ.",
      "Rút ống ngay vì đã kích hoạt nhịp tự thở.",
      "Tăng FiO₂ để che giảm SpO₂ rồi tính là đạt.",
      "Báo ê-kíp, dừng thử theo quy trình và phục hồi hỗ trợ trước đó."
    ],
    ans: 3,
    exp: "Vã mồ hôi, thở nhanh nông và tụt SpO₂ là tiêu chuẩn thất bại thử nghiệm thở tự nhiên (SBT). Phải dừng SBT ngay, chuyển lại chế độ thở máy hỗ trợ trước đó để tránh kiệt sức và báo bác sĩ."
  },
  {
    id: 198,
    ch: 5,
    q: "Người bệnh đột quỵ cấp giảm tri giác, ứ đọng dịch tiết và SpO₂ giảm. Trình tự ưu tiên?",
    opts: [
      "Bảo vệ đường thở và oxy hóa song song kích hoạt quy trình đột quỵ.",
      "Cho uống để kiểm tra mức sặc.",
      "Đo đủ thang điểm trước mọi hỗ trợ.",
      "Chờ chụp xong mới gọi kíp đường thở."
    ],
    ans: 0,
    exp: "Luôn bảo đảm nguyên tắc ABC (hút đờm, khai thông/bảo vệ đường thở và cấp oxy khi SpO₂ giảm) trước và song song với việc kích hoạt quy trình cấp cứu đột quỵ."
  },
  {
    id: 199,
    ch: 4,
    q: "Nâng chân thụ động được thực hiện để đánh giá khả năng đáp ứng dịch, chỉ thấy huyết áp dao động. Dữ kiện nào có giá trị hơn?",
    opts: [
      "Tần số thở đơn độc sau 30 phút.",
      "CVP một lần trước thao tác.",
      "Biến đổi cung lượng tim hoặc thể tích nhát bóp đo kịp thời nếu có.",
      "Số lượng dịch đã truyền từ hôm qua."
    ],
    ans: 2,
    exp: "Nghiệm pháp nâng chân thụ động (PLR) có độ chính xác cao nhất khi theo dõi biến đổi trực tiếp của cung lượng tim (CO) hoặc thể tích nhát bóp (SV/VTI) trong vòng 30–90 giây, hơn là chỉ nhìn huyết áp."
  },
  {
    id: 200,
    ch: 3,
    q: "Ở người bệnh đang truyền dịch, khó thở xuất hiện trong khi truyền máu, tăng huyết áp và cân bằng dương. Xử trí điều dưỡng đầu tiên?",
    opts: [
      "Dừng truyền, báo khẩn theo quy trình phản ứng truyền máu và hỗ trợ hô hấp.",
      "Truyền hết đơn vị rồi lấy mẫu.",
      "Bỏ báo ngân hàng máu vì chắc chắn do suy tim nền.",
      "Tiếp tục chậm hơn vì tăng huyết áp không nguy hiểm."
    ],
    ans: 0,
    exp: "Khó thở, tăng huyết áp và cân bằng dịch dương khi đang truyền máu gợi ý quá tải tuần hoàn liên quan truyền máu (TACO) hoặc phản ứng truyền máu. Bước đầu tiên luôn là dừng truyền ngay, báo khẩn và hỗ trợ hô hấp."
  },
  {
    id: 201,
    ch: 7,
    q: "Người bệnh ngộ độc phospho hữu cơ đã kiểm soát tiết dịch; hai ngày sau yếu gốc chi, gập cổ kém, thở yếu. Cần nghĩ gì?",
    opts: [
      "Chỉ lo âu khi không còn co đồng tử.",
      "Hồi phục bình thường do đã hết tăng tiết.",
      "Biến chứng yếu cơ muộn và nguy cơ suy hô hấp.",
      "Chỉ thiếu thể tích do uống ít nước."
    ],
    ans: 2,
    exp: "Hội chứng trung gian (intermediate syndrome) thường xuất hiện 24–96 giờ sau ngộ độc phospho hữu cơ khi triệu chứng tăng tiết đã ổn, biểu hiện bằng yếu cơ gốc chi, yếu cơ gập cổ và liệt cơ hô hấp."
  },
  {
    id: 202,
    ch: 6,
    q: "Người hôn mê nghi tăng áp lực nội sọ, đầu cao phù hợp, đột ngột tụt huyết áp. Nguy cơ nào cần báo?",
    opts: [
      "Báo khẩn vì huyết áp giảm có thể làm giảm tưới máu não.",
      "Chỉ ghi huyết áp mà không đối chiếu tri giác.",
      "Tăng độ dốc đầu giường tối đa rồi đợi.",
      "Bỏ qua hạ áp nếu đồng tử chưa đổi."
    ],
    ans: 0,
    exp: "Áp lực tưới máu não (CPP) = MAP − ICP. Khi áp lực nội sọ (ICP) đang cao, tụt huyết áp động mạch (MAP giảm) sẽ làm sụt giảm nghiêm trọng dòng máu nuôi não gây thiếu máu não thứ phát, phải báo khẩn ngay."
  },
  {
    id: 203,
    ch: 4,
    q: "Người bệnh sốc, đột ngột tụt áp đồng thời bơm vận mạch báo tắc. Ưu tiên?",
    opts: [
      "Bỏ báo tắc vì huyết áp có thể tự hồi.",
      "Đổi nồng độ thuốc nhưng giữ đường tắc.",
      "Tự tiêm nhanh phần thuốc còn trong dây.",
      "Kiểm tra ngay người bệnh và hệ truyền, bảo đảm thuốc được cấp liên tục an toàn, báo ê-kíp."
    ],
    ans: 3,
    exp: "Thuốc vận mạch có thời gian bán thải cực ngắn (vài phút); khi bơm báo tắc, huyết áp tụt ngay lập tức. Phải kiểm tra ngay vị trí tắc trên dây/catheter (không tự đẩy bolus thuốc tích tụ trong dây), bảo đảm đường truyền thông suốt khác và báo ê-kíp."
  },
  {
    id: 204,
    ch: 2,
    q: "Người bệnh chỉ định nằm sấp do ARDS nặng. Việc chuẩn bị điều dưỡng quan trọng nhất?",
    opts: [
      "Phân vai giữ đường thở, bảo vệ thiết bị và điểm tì trước khi xoay.",
      "Rút bỏ mọi đường truyền để xoay thuận lợi.",
      "Xoay tự phát nhanh rồi kiểm tra ống sau.",
      "Ưu tiên chuyển tư thế hơn việc bàn giao vai trò."
    ],
    ans: 0,
    exp: "Xoay nằm sấp trong ARDS có nguy cơ cao tuột ống nội khí quản và đường truyền trung tâm. Chuẩn bị trước khi xoay cần phân công rõ vai trò (người giữ đầu/ống nội khí quản), bảo vệ mắt, điểm tì và sắp xếp dây nối."
  },
  {
    id: 205,
    ch: 5,
    q: "Người bệnh sau tiêu huyết khối 8 giờ, có y lệnh aspirin thường quy chưa rõ. Điều dưỡng làm gì?",
    opts: [
      "Cho uống để đồng thời thử nuốt.",
      "Tự đổi sang chống đông đường tiêm.",
      "Tạm xác minh với bác sĩ về thời điểm, hình ảnh kiểm tra và ngoại lệ trước khi dùng.",
      "Dùng ngay vì mọi đột quỵ cần aspirin sớm."
    ],
    ans: 2,
    exp: "Thường tránh dùng aspirin/chống kết tập tiểu cầu trong 24 giờ đầu sau truyền tiêu huyết khối (rt-PA) cho đến khi phim chụp não kiểm tra loại trừ xuất huyết. Cần xác minh lại y lệnh với bác sĩ trước khi thực hiện."
  },
  {
    id: 206,
    ch: 3,
    q: "Sau truyền máu, người bệnh suy hô hấp; cân bằng không dương và tụt áp. Cách lập luận phù hợp?",
    opts: [
      "Mọi phù phổi sau truyền đều do quá tải.",
      "Cho lợi tiểu ngay như điều trị duy nhất.",
      "Tụt áp loại trừ biến cố truyền máu.",
      "Báo phản ứng truyền máu, đánh giá phân biệt tổn thương phổi cấp và quá tải."
    ],
    ans: 3,
    exp: "Suy hô hấp cấp sau truyền máu kèm cân bằng dịch không dương và tụt huyết áp gợi ý tổn thương phổi cấp liên quan truyền máu (TRALI) hơn là quá tải dịch (TACO, vốn thường tăng huyết áp). Cần báo phản ứng truyền máu để đánh giá phân biệt và tránh dùng lợi tiểu không phù hợp."
  },
  {
    id: 207,
    ch: 1,
    q: "Sau hồi sinh có ST chênh lên và huyết động bất ổn. Nhiệm vụ điều dưỡng?",
    opts: [
      "Chỉ chuẩn bị dinh dưỡng.",
      "Báo kíp tim mạch khẩn, ghi ECG và duy trì ổn định để phối hợp can thiệp.",
      "Chuyển khoa không báo trước vì đã có mạch.",
      "Chờ tỉnh mới báo thay đổi ECG."
    ],
    ans: 1,
    exp: "ST chênh lên sau hồi sinh tuần hoàn là chỉ định chụp và can thiệp mạch vành cấp cứu (PCI). Điều dưỡng cần báo kíp tim mạch can thiệp khẩn, lưu ECG và duy trì huyết động/hô hấp ổn định để chuyển can thiệp."
  },
  {
    id: 208,
    ch: 8,
    q: "Nhiều ngày sau huyết thanh, người bệnh sốt, đau khớp và phát ban. Cần giải thích?",
    opts: [
      "Chắc chắn rắn cắn lần hai.",
      "Có thể phản ứng muộn kiểu bệnh huyết thanh; cần đánh giá y tế.",
      "Có thể tự dừng mọi thuốc mà không đánh giá.",
      "Là dấu hiệu huyết thanh đang bảo vệ thêm."
    ],
    ans: 1,
    exp: "Sốt, đau khớp, nổi ban hoặc sưng hạch xuất hiện sau truyền huyết thanh kháng nọc khoảng 5–21 ngày là biểu hiện điển hình của bệnh huyết thanh (phản ứng quá mẫn muộn type III), cần được bác sĩ đánh giá và điều trị."
  },
  {
    id: 209,
    ch: 2,
    q: "Sau nằm sấp, người bệnh giảm SpO₂ và áp lực đường thở tăng. Tổ hợp đánh giá đầu tiên?",
    opts: [
      "Chỉ kiểm tra miếng bảo vệ gót chân.",
      "Chỉ tăng áp lực cài đặt trước khám.",
      "Ống có gập/di lệch, dây nối, thông khí, huyết động và chèn ép tư thế.",
      "Coi đây là diễn biến dự kiến, không cần báo."
    ],
    ans: 2,
    exp: "Khi vừa xoay nằm sấp mà SpO₂ tụt kèm tăng áp lực đường thở, phải kiểm tra ngay ống nội khí quản (gập, tuột, tắc đờm), dây nối, thông khí phổi hai bên, huyết động và xem bụng/ngực có bị chèn ép không."
  },
  {
    id: 210,
    ch: 4,
    q: "Đổi bơm vận mạch có nồng độ khác. Xác minh gì trước chuyển?",
    opts: [
      "Chỉ lấy cùng số mL/giờ.",
      "Chỉ tên thuốc trên hai bơm.",
      "Nồng độ, đơn vị liều, tốc độ tương ứng, mồi dây và quy trình đổi bơm.",
      "Chỉ đọc liều tối đa theo trí nhớ."
    ],
    ans: 2,
    exp: "Khi thay bơm tiêm vận mạch có nồng độ pha khác, tuyệt đối không giữ nguyên tốc độ mL/giờ cũ mà phải quy đổi chính xác theo nồng độ/đơn vị liều, mồi đầy dây mới và thực hiện quy trình đổi bơm (double-pumping) để tránh tụt áp đột ngột."
  },
  {
    id: 211,
    ch: 8,
    q: "Một người chỉ có vết cắn, chưa có dấu nhiễm độc hay bất thường. Có nên dùng huyết thanh ngay để dự phòng?",
    opts: [
      "Chỉ điều trị nếu bắt đúng con rắn.",
      "Dùng cho mọi vết cắn bất kể nguy cơ.",
      "Bắt buộc thử da rồi dùng liều dự phòng.",
      "Không tự động; quan sát và đánh giá chỉ định dựa trên nhiễm độc theo quy trình."
    ],
    ans: 3,
    exp: "Một tỷ lệ đáng kể vết rắn cắn là “cắn khô” (không bơm nọc). Huyết thanh kháng nọc có nguy cơ phản vệ và bệnh huyết thanh nên không dùng dự phòng thường quy mà chỉ định khi có bằng chứng nhiễm độc toàn thân hoặc tại chỗ nặng."
  },
  {
    id: 212,
    ch: 7,
    q: "Người bệnh được tìm thấy hôn mê, chưa rõ uống gì, có tiền sử động kinh. Vì sao không dùng flumazenil theo kinh nghiệm?",
    opts: [
      "Không có tác dụng trong bất kỳ ngộ độc benzodiazepine nào.",
      "Luôn gây ngừng tim ngay ở người lớn.",
      "Làm mất giá trị của xét nghiệm glucose.",
      "Có thể khởi phát co giật, nhất là khi ngộ độc phối hợp hoặc lệ thuộc."
    ],
    ans: 3,
    exp: "Flumazenil đối kháng benzodiazepine có thể gây cơn co giật khó kiểm soát hoặc trạng thái động kinh ở người lệ thuộc benzodiazepine, người có tiền sử động kinh hoặc ngộ độc phối hợp thuốc gây co giật (như TCA)."
  },
  {
    id: 213,
    ch: 5,
    q: "Người bệnh đột quỵ dễ sặc, đã đổi độ đặc thức ăn theo chuyên viên nhưng hôm nay tri giác xấu. Hành động?",
    opts: [
      "Tạm dừng đường miệng và báo đánh giá lại an toàn nuốt.",
      "Thay bằng nước trong cho dễ nuốt.",
      "Tiếp tục vì đã đạt hôm qua.",
      "Tăng lượng thức ăn đặc để kích thích."
    ],
    ans: 0,
    exp: "Khả năng nuốt an toàn phụ thuộc chặt chẽ vào mức độ tỉnh táo. Khi tri giác người bệnh xấu đi, đánh giá nuốt cũ không còn giá trị; phải tạm dừng đường miệng ngay và đánh giá lại."
  },
  {
    id: 214,
    ch: 6,
    q: "Gia đình nói người bệnh thất ngôn nền trước khi nhập viện. Khi ghi Glasgow cần làm gì?",
    opts: [
      "Chấm V5 tự động để bù thất ngôn.",
      "Ghi hạn chế ngôn ngữ nền, mô tả đáp ứng và so với trước.",
      "Quy mọi giảm điểm lời nói cho hôn mê sâu hơn.",
      "Bỏ hỏi tình trạng nền vì có tổng điểm."
    ],
    ans: 1,
    exp: "Khi người bệnh có khiếm khuyết ngôn ngữ (thất ngôn) từ trước, cần ghi chú rõ tình trạng nền này, mô tả đáp ứng lời nói hiện tại và so sánh với mức bình thường trước đây để tránh đánh giá nhầm tiến triển nặng."
  },
  {
    id: 215,
    ch: 3,
    q: "Người bệnh đợt cấp suy tim đang đỡ, creatinine tăng và nước tiểu ít đi. Điều cần trình bày?",
    opts: [
      "Chỉ cân nặng một lần cuối ca.",
      "Bỏ creatinine vì ho đã hết.",
      "Xu hướng thận cùng mức sung huyết, huyết áp, dịch vào–ra và thuốc.",
      "Chỉ creatinine vì có thể ngừng điều trị mọi trường hợp."
    ],
    ans: 2,
    exp: "Tăng creatinine và giảm nước tiểu khi điều trị suy tim cấp cần đặt trong bức tranh tổng thể: mức độ sung huyết còn lại, huyết áp tưới máu thận, cân bằng dịch vào–ra và các thuốc đang dùng (lợi tiểu, ức chế men chuyển)."
  },
  {
    id: 216,
    ch: 1,
    q: "Người bệnh vẫn hôn mê vài giờ sau hồi sinh, có thuốc an thần. Gia đình hỏi có chắc không hồi phục. Phản hồi?",
    opts: [
      "Dùng thời gian CPR tự ước tính thay thăm khám.",
      "Giải thích chưa đủ cơ sở; tiên lượng đa phương thức sau xem xét yếu tố nhiễu.",
      "Dựa vào đồng tử lúc cấp cứu để kết luận duy nhất.",
      "Khẳng định dựa vào Glasgow sớm."
    ],
    ans: 1,
    exp: "Tiên lượng thần kinh sau ngừng tuần hoàn không được kết luận sớm trong vài giờ đầu (đặc biệt khi còn thuốc an thần/hạ thân nhiệt), mà phải đánh giá đa phương thức (khám lâm sàng, EEG, SSEP, chẩn đoán hình ảnh, biomarker) sau khi loại trừ yếu tố nhiễu."
  },
  {
    id: 217,
    ch: 5,
    q: "Một ca yếu nửa người có glucose thấp; sau xử trí glucose vẫn còn yếu. Điều dưỡng cần?",
    opts: [
      "Cho thuốc chống huyết khối trước hình ảnh.",
      "Tiếp tục kích hoạt quy trình đột quỵ và ghi đáp ứng sau hiệu chỉnh.",
      "Chờ 24 giờ để đánh giá trở lại.",
      "Loại đột quỵ vì từng có hạ đường huyết."
    ],
    ans: 1,
    exp: "Nếu triệu chứng yếu liệt khu trú vẫn tồn tại sau khi đã bù đường huyết về bình thường, không được chủ quan mà phải tiếp tục quy trình đột quỵ cấp (chụp não khẩn) để không bỏ lỡ cửa sổ điều trị."
  },
  {
    id: 218,
    ch: 8,
    q: "Người bệnh chảy máu từ răng và tiểu máu sau cắn; người nhà muốn tự mua thuốc cầm máu. Ứng xử?",
    opts: [
      "Hẹn khám lại nếu hết chảy máu răng.",
      "Tự dùng thuốc cầm máu thay huyết thanh.",
      "Giải thích cần đánh giá độc tính nọc và điều trị chuyên khoa, không tự dùng thuốc.",
      "Bỏ qua tiểu máu vì đã có dấu bên ngoài."
    ],
    ans: 2,
    exp: "Chảy máu chân răng và tiểu máu là dấu hiệu rối loạn đông máu toàn thân nặng do nọc rắn, cần điều trị đặc hiệu bằng huyết thanh kháng nọc tại cơ sở y tế; tự dùng thuốc cầm máu không giải quyết được nguyên nhân mà còn có thể gây hại."
  },
  {
    id: 219,
    ch: 2,
    q: "Bệnh nhân hen thở máy, luồng thở ra chưa về 0 trước nhịp kế tiếp, huyết áp giảm. Cơ chế cần báo?",
    opts: [
      "Rò hệ thống điển hình dù lưu lượng còn.",
      "Hết tắc nghẽn vì nhịp kế được phát đều.",
      "Bẫy khí với PEEP nội sinh, có thể cản hồi lưu.",
      "Cuff quá thấp là nguyên nhân duy nhất."
    ],
    ans: 2,
    exp: "Đồ thị lưu lượng thở ra không kịp về mức 0 trước nhịp hít tiếp theo chứng tỏ có bẫy khí (air trapping) và PEEP nội sinh (auto-PEEP), làm tăng áp lực trong lồng ngực, cản trở máu về tim và gây tụt huyết áp."
  },
  {
    id: 220,
    ch: 7,
    q: "Sau khi rời hiện trường hỏa hoạn kín, người bệnh lú lẫn, có muội quanh miệng. Tổ hợp thông tin bàn giao nào thiết yếu?",
    opts: [
      "Chỉ %SpO₂ và nhiệt độ phòng.",
      "Thời gian trong khói, tri giác, hô hấp, oxy đã dùng và nguy cơ tổn thương đường thở.",
      "Chỉ yếu tố tâm lý và tiền sử dị ứng thực phẩm.",
      "Chỉ màu muội, đợi chụp phổi để báo nguy cơ."
    ],
    ans: 1,
    exp: "Bệnh nhân hít khói đám cháy kín có nguy cơ bỏng đường thở gây phù nề tắc nghẽn nhanh và ngộ độc CO/cyanide. Bàn giao cần nêu thời gian phơi nhiễm, tri giác, dấu hiệu đường thở/hô hấp và oxy đã dùng."
  },
  {
    id: 221,
    ch: 1,
    q: "Trong hồi sức, phổi nâng quá mức do bóp bóng nhanh, ép đúng nhịp. Điều chỉnh nào?",
    opts: [
      "Bóp mạnh hơn để tăng tưới máu.",
      "Dừng ép sau mỗi nhịp dù có đường thở nâng cao.",
      "Giảm thông khí quá mức, hướng đến ngực nâng vừa đủ theo giai đoạn đường thở.",
      "Tiếp tục nhịp nhanh để đẩy nhiều oxy."
    ],
    ans: 2,
    exp: "Thông khí quá mức (bóp bóng quá nhanh hoặc quá mạnh) làm tăng áp lực lồng ngực, giảm lượng máu tĩnh mạch hồi lưu về tim và giảm tưới máu não/vành. Chỉ cần bóp nhẹ vừa đủ làm lồng ngực nâng lên nhẹ nhàng."
  },
  {
    id: 222,
    ch: 6,
    q: "Sau hôn mê kéo dài, người bệnh bắt đầu mở mắt nhưng chưa làm theo lệnh. Lượng giá nào phù hợp?",
    opts: [
      "Ghi hồi phục nhận thức hoàn toàn vì mở mắt.",
      "Mô tả mở mắt và dấu hiệu nhận biết riêng, theo dõi nối tiếp.",
      "Xóa mọi dự phòng tì đè.",
      "Coi mở mắt là đủ để cho ăn."
    ],
    ans: 1,
    exp: "Mở mắt trở lại chưa đồng nghĩa với hồi phục nhận thức hoàn toàn hoặc an toàn nuốt. Cần mô tả riêng đáp ứng mở mắt và dấu hiệu giao tiếp/nhận biết, tiếp tục theo dõi nối tiếp và duy trì các biện pháp bảo vệ."
  },
  {
    id: 223,
    ch: 4,
    q: "Sốc kéo dài sau nhiễm khuẩn, bác sĩ nghi ổ nhiễm ổ bụng. Điều dưỡng nên phối hợp?",
    opts: [
      "Hoãn chuyển nếu chưa đủ mọi kết quả cấy.",
      "Chỉ tiếp tục thuốc vận mạch thay kiểm soát nguồn.",
      "Duy trì hồi sức, ghi thời điểm kháng sinh, chuẩn bị đánh giá và kiểm soát ổ nhiễm khẩn theo chỉ định.",
      "Chờ huyết áp hoàn toàn bình thường rồi mới bàn ổ nhiễm."
    ],
    ans: 2,
    exp: "Trong sốc nhiễm khuẩn có ổ nhiễm ổ bụng, việc kiểm soát nguồn nhiễm (phẫu thuật, dẫn lưu) khẩn cấp có vai trò sống còn song song với hồi sức dịch, vận mạch và kháng sinh."
  },
  {
    id: 224,
    ch: 2,
    q: "Trước lúc chuyển khoa, SpO₂ 95% vẫn cần NIV và khó thở tái phát khi ngắt. Quyết định tốt nhất?",
    opts: [
      "Chuyển đến khu không monitor để giảm kích thích.",
      "Chỉ báo SpO₂ cho khoa nhận.",
      "Ngắt NIV để tiện chuyển vì SpO₂ đang 95%.",
      "Xác nhận khoa nhận có khả năng tiếp tục hỗ trợ và theo dõi, đánh giá an toàn vận chuyển."
    ],
    ans: 3,
    exp: "Người bệnh phụ thuộc NIV (khó thở tái phát ngay khi ngắt) không thể chuyển đến khu vực không có máy thở không xâm lấn hoặc thiếu theo dõi. Cần xác nhận năng lực khoa nhận và bảo đảm an toàn khi vận chuyển."
  },
  {
    id: 225,
    ch: 5,
    q: "Người bệnh đột quỵ ổn sau điều trị, khoa định tập vận động cường độ cao trong 24 giờ đầu cho mọi ca. Phản hồi?",
    opts: [
      "Chỉ vận động khi đã ra viện.",
      "Cần cá thể hóa thời điểm và liều vận động, tránh huy động sớm cường độ cao thường quy.",
      "Bất động kéo dài cho tất cả mới an toàn.",
      "Càng sớm và càng nhiều luôn càng tốt."
    ],
    ans: 1,
    exp: "Nghiên cứu (như AVERT) cho thấy tập vận động cường độ cao quá sớm trong 24 giờ đầu ở mọi bệnh nhân đột quỵ có thể làm giảm kết cục tốt. Cần cá thể hóa thời điểm và cường độ vận động theo tình trạng từng người bệnh."
  },
  {
    id: 226,
    ch: 7,
    q: "Người bệnh ngộ độc salicylate thở nhanh sâu, sau đó kiệt sức; bác sĩ chuẩn bị hỗ trợ đường thở. Chi tiết bàn giao quan trọng nhất?",
    opts: [
      "Nhịp thông khí bù trừ, khí máu và nguy cơ toan nặng khi thông khí giảm.",
      "Chỉ báo nhiệt độ vì không liên quan thông khí.",
      "Nhịp thở nhanh luôn chỉ do lo âu.",
      "SpO₂ bình thường nên có thể bỏ đánh giá toan kiềm."
    ],
    ans: 0,
    exp: "Trong ngộ độc salicylate, thở nhanh sâu là cơ chế bù trừ quan trọng để thải CO₂ chống lại toan chuyển hóa nặng. Khi kiệt sức hoặc đặt nội khí quản mà không duy trì thông khí phút cao tương ứng, toan máu sẽ nặng lên nhanh chóng dẫn đến ngừng tim."
  },
  {
    id: 227,
    ch: 4,
    q: "Sau bolus, người bệnh sốc tim lạnh chi hơn và khó thở tăng. Cần báo gợi ý gì?",
    opts: [
      "Khó thở chỉ có thể do kích thích tâm lý.",
      "Không dung nạp dịch và giảm tưới máu còn tồn tại.",
      "Chắc chắn thiếu dịch nên cần bolus liên tục.",
      "Giảm tưới máu đã hết vì đã truyền dịch."
    ],
    ans: 1,
    exp: "Khó thở tăng kèm lạnh chi hơn sau truyền nhanh dịch (bolus) ở người bệnh sốc tim chứng tỏ tim không dung nạp thêm tiền gánh, gây sung huyết phổi nặng hơn và tưới máu ngoại vi vẫn kém."
  },
  {
    id: 228,
    ch: 8,
    q: "Người bệnh dùng băng ép ngoài hiện trường, nghi loài gây tổn thương tại chỗ. Cách dạy sơ cứu phù hợp?",
    opts: [
      "Bất động chi và chuyển nhanh; không áp dụng băng ép chặt cho mọi loài.",
      "Massage chi trước khi băng.",
      "Chỉ băng ép, không cần nẹp.",
      "Luôn siết bằng mọi chất liệu cho đến khi mất mạch."
    ],
    ans: 0,
    exp: "Kỹ thuật băng ép bất động chỉ phù hợp với một số loài rắn độc thần kinh (không gây hoại tử tại chỗ); với rắn gây sưng nề, hoại tử tại chỗ (như rắn lục, hổ mang), băng ép chặt có thể làm nặng thêm hoại tử mô. Cần bất động chi và chuyển nhanh."
  },
  {
    id: 229,
    ch: 3,
    q: "Một người bệnh phù phổi kèm nhịp nhanh không đều mới, da lạnh, tụt áp. Dữ kiện ưu tiên báo?",
    opts: [
      "Chỉ tiền sử tăng huyết áp 10 năm.",
      "Dạng nhịp, mức độ bất ổn, thời điểm phát hiện và hỗ trợ đang dùng.",
      "Chỉ giờ đo đường huyết.",
      "Chỉ số cân nặng sau lợi tiểu."
    ],
    ans: 1,
    exp: "Rối loạn nhịp nhanh mới khởi phát kèm tụt huyết áp và giảm tưới máu (da lạnh) ở người bệnh phù phổi là tình huống bất ổn huyết động cấp, cần báo ngay dạng nhịp, thời điểm và các hỗ trợ đang dùng để xử trí nhịp khẩn."
  },
  {
    id: 230,
    ch: 6,
    q: "Một người bệnh hôn mê sau uống rượu, đầu có vết bầm. Định hướng an toàn?",
    opts: [
      "Loại trừ chấn thương vì có mùi rượu.",
      "Không quy tri giác cho rượu đơn thuần; đánh giá chấn thương và nguyên nhân đảo ngược.",
      "Đợi hết say mới khám đầu.",
      "Chỉ làm xét nghiệm ethanol để quyết định."
    ],
    ans: 1,
    exp: "Rối loạn tri giác kèm dấu hiệu chấn thương đầu tuyệt đối không được quy hết cho say rượu. Phải tầm soát chấn thương sọ não (chụp CT), bảo vệ cột sống cổ và kiểm tra hạ đường huyết, ngộ độc phối hợp."
  },
  {
    id: 231,
    ch: 1,
    q: "Người bệnh đang thở máy ngừng tuần hoàn sau chấn thương, có biến cố áp lực đường thở và mất âm thở một bên. Bàn giao ưu tiên?",
    opts: [
      "Hoãn CPR để chụp phim thường quy.",
      "Tăng oxy và không báo nguyên nhân.",
      "Chỉ báo nhịp và bỏ dữ kiện hô hấp.",
      "Báo nghi tràn khí áp lực, phối hợp xử trí nguyên nhân trong khi hồi sức."
    ],
    ans: 3,
    exp: "Ngừng tuần hoàn sau chấn thương kèm tăng áp lực đường thở và mất âm thở một bên là dấu hiệu mạnh của tràn khí màng phổi áp lực (một trong các nguyên nhân 5T có thể đảo ngược). Phải báo ngay để giải áp màng phổi khẩn song song duy trì CPR."
  },
  {
    id: 232,
    ch: 2,
    q: "Đang thông khí kiểm soát thể tích, đột ngột Ppeak và Pplat cùng tăng, giảm oxy, nghe phổi một bên giảm sau đặt catheter trung tâm. Cần nghĩ gì?",
    opts: [
      "Tràn khí màng phổi cần đánh giá khẩn.",
      "Rò mặt nạ NIV là khả năng chính.",
      "Hồi phục thông khí nên áp lực tăng.",
      "Chỉ đờm trong ống không ảnh hưởng Pplat."
    ],
    ans: 0,
    exp: "Cả áp lực đỉnh (Ppeak) và áp lực bình nguyên (Pplat) cùng tăng đồng nghĩa độ giãn nở hệ hô hấp giảm cấp; xảy ra kèm giảm oxy và giảm âm thở một bên ngay sau đặt catheter tĩnh mạch trung tâm gợi ý mạnh biến chứng tràn khí màng phổi."
  },
  {
    id: 233,
    ch: 6,
    q: "Một người bệnh tụt tri giác kéo dài, có cử động giật nhẹ mí mắt. Chỉ số nào nên phối hợp ngoài Glasgow?",
    opts: [
      "Dừng quan sát vì chưa có cơn lớn.",
      "Theo dõi thần kinh liên tục và đề xuất EEG nếu nghi co giật không rõ.",
      "Đếm số lần người nhà gọi bệnh nhân.",
      "Chỉ thêm đo vòng đầu hàng giờ."
    ],
    ans: 1,
    exp: "Giật nhẹ mí mắt hoặc rung giật cơ tinh tế ở người bệnh hôn mê kéo dài có thể là biểu hiện của trạng thái động kinh không co giật (NCSE). Cần theo dõi thần kinh sát và đề xuất đo điện não đồ (EEG) để chẩn đoán."
  },
  {
    id: 234,
    ch: 3,
    q: "Người có khó thở sau hít sặc, trước đó hoàn toàn không có dấu sung huyết. Y lệnh lợi tiểu tự động trong bộ lệnh cần làm gì?",
    opts: [
      "Cho như mọi phù phổi dù tưới máu giảm.",
      "Tự thay bằng thuốc vận mạch mà không báo.",
      "Chỉ dùng nếu người nhà đồng ý, bỏ đánh giá.",
      "Báo bối cảnh, xác minh mục tiêu điều trị và thể tích trước sử dụng."
    ],
    ans: 3,
    exp: "Phù phổi do hít sặc/viêm phổi (tổn thương màng phế nang–mao mạch) không phải do quá tải dịch như suy tim. Dùng lợi tiểu theo bộ lệnh tự động khi người bệnh không dư dịch có thể gây tụt huyết áp và tổn thương thận; cần xác minh lại với bác sĩ."
  },
  {
    id: 235,
    ch: 8,
    q: "Đang theo dõi sụp mi, SpO₂ vẫn 97% với oxy, người bệnh yếu cổ và thở nông. Dữ kiện nào quyết định hơn?",
    opts: [
      "Chỉ kích thước đồng tử.",
      "Chỉ dấu sưng ngoài da.",
      "Công thở, khả năng ho, thông khí và diễn biến thần kinh.",
      "SpO₂ 97% đơn độc đủ loại trừ suy thở."
    ],
    ans: 2,
    exp: "Ở người bệnh liệt cơ hô hấp do nọc rắn, SpO₂ có thể giữ bình thường nhờ oxy cho đến sát lúc ngừng thở. Công thở, lực ho, biên độ thông khí và tiến triển yếu cơ (yếu cổ, nuốt khó) mới là chỉ dấu quyết định đặt nội khí quản sớm."
  },
  {
    id: 236,
    ch: 4,
    q: "Người bệnh có mạch trở lại, chuyển phòng trong lúc thuốc vận mạch gần hết. Việc trước khi rời giường?",
    opts: [
      "Xác nhận thuốc, bơm, oxy, monitor, người đi kèm và khả năng tiếp nhận.",
      "Ngắt thuốc để khỏi hết dọc đường.",
      "Chỉ mang bản báo cáo giấy.",
      "Đi ngay vì quãng đường ngắn."
    ],
    ans: 0,
    exp: "Vận chuyển người bệnh nặng đang phụ thuộc vận mạch đòi hỏi chuẩn bị đủ thuốc dự phòng (không để hết bơm dọc đường), bình oxy đầy, monitor di động, nhân lực phù hợp và xác nhận phòng nhận đã sẵn sàng."
  },
  {
    id: 237,
    ch: 4,
    q: "Người bệnh nghi sốc nhiễm khuẩn có lactate cao khi mới dùng adrenaline. Diễn giải?",
    opts: [
      "Lactate tăng luôn chứng minh cần truyền thêm dịch.",
      "Lactate đơn độc phân biệt mọi loại sốc.",
      "Bỏ hoàn toàn lactate vì dùng thuốc.",
      "Xem xu hướng cùng tưới máu và bối cảnh thuốc; không quy mọi tăng lactate cho thiếu oxy mô."
    ],
    ans: 3,
    exp: "Adrenaline kích thích thụ thể beta-2 làm tăng đường phân hiếu khí, có thể làm tăng lactate máu không phải do thiếu oxy mô. Do đó phải đánh giá xu hướng lactate kết hợp với các dấu hiệu tưới máu lâm sàng và bối cảnh thuốc."
  },
  {
    id: 238,
    ch: 5,
    q: "Người bệnh xuất huyết não, tri giác xấu trong khi huyết áp trên monitor có dao động mạnh. Chăm sóc nào ưu tiên?",
    opts: [
      "Tự hạ nhanh nhất bằng mọi thuốc sẵn có.",
      "Chờ có đủ số liệu trong một giờ.",
      "Bỏ khám vì dao động chắc do máy.",
      "Báo ngay giảm tri giác, xác minh huyết áp và thực hiện mục tiêu kiểm soát theo chỉ định."
    ],
    ans: 3,
    exp: "Tri giác xấu đi ở người bệnh xuất huyết não có thể do khối máu tụ lan rộng hoặc tăng áp lực nội sọ. Cần báo bác sĩ ngay, kiểm tra xác minh trị số huyết áp chính xác và duy trì huyết áp đúng mục tiêu chỉ định."
  },
  {
    id: 239,
    ch: 7,
    q: "Một người phơi nhiễm dung môi đến viện; đồng nghiệp bắt đầu chóng mặt sau khi cởi đồ ô nhiễm không bảo hộ. Ưu tiên điều phối?",
    opts: [
      "Di chuyển mọi người qua phòng chờ trước khử nhiễm.",
      "Cô lập vùng phơi nhiễm, bảo hộ, gọi hỗ trợ và đánh giá cả nhân viên.",
      "Không báo sự cố nếu chưa có xét nghiệm độc chất.",
      "Tiếp tục tiếp nhận thường quy ở cùng khu để tránh trì hoãn."
    ],
    ans: 1,
    exp: "Nhân viên y tế xuất hiện triệu chứng chóng mặt khi tiếp xúc đồ nhiễm dung môi là dấu hiệu phơi nhiễm thứ phát. Phải cô lập ngay khu vực, mang bảo hộ phù hợp, gọi hỗ trợ khử nhiễm và đánh giá cấp cứu cho cả nhân viên."
  },
  {
    id: 240,
    ch: 2,
    q: "Trước chuyển người bệnh thở máy đi chụp, bình oxy còn ít. Quyết định phù hợp?",
    opts: [
      "Dùng nốt bình vì quãng đường ngắn.",
      "Tắt monitor để tiết kiệm oxy.",
      "Tin báo động máy đủ để thay bình dọc đường.",
      "Ước tính nhu cầu cả hành trình và dự phòng, đổi bình trước khi đi."
    ],
    ans: 3,
    exp: "Sự cố hết oxy khi vận chuyển bệnh nhân thở máy rất nguy hiểm. Luôn tính toán lượng oxy cần thiết cho cả lượt đi–về cộng thời gian chờ chụp và dự phòng, thay bình đầy trước khi rời khoa."
  },
  {
    id: 241,
    ch: 5,
    q: "Sau chuyển khoa, người bệnh đột quỵ không nhận đủ thuốc vì không thể nuốt dạng viên. Cách phối hợp?",
    opts: [
      "Tự bỏ thuốc cho đến xuất viện.",
      "Nghiền mọi viên thuốc, kể cả giải phóng kéo dài.",
      "Cho viên cùng nước qua miệng dù chưa đạt nuốt.",
      "Báo bác sĩ/dược sĩ kiểm tra dạng thuốc và đường thay thế phù hợp."
    ],
    ans: 3,
    exp: "Không được tự ý bỏ thuốc, cho uống khi chưa đạt nuốt hay tự ý nghiền các thuốc bào chế đặc biệt (giải phóng kéo dài, bao tan trong ruột). Phải phối hợp bác sĩ/dược sĩ chuyển sang dạng lỏng, đường tiêm hoặc sonde phù hợp."
  },
  {
    id: 242,
    ch: 6,
    q: "Bệnh nhân bất động cần xoay trở nhưng đang thay đổi thuốc vận mạch. Chọn kế hoạch?",
    opts: [
      "Trì hoãn mọi dự phòng đến khi cai thuốc.",
      "Đánh giá dung nạp và bảo vệ ống/dây, dùng giảm tải thích hợp khi chưa xoay được.",
      "Xoay theo giờ cố định bất kể tưới máu.",
      "Chỉ đặt gối ở vùng đỏ, không đánh giá tiếp."
    ],
    ans: 1,
    exp: "Khi huyết động đang không ổn định (đang chỉnh vận mạch), xoay trở mạnh có thể gây tụt huyết áp nặng. Cần đánh giá khả năng dung nạp, bảo vệ đường truyền/ống và sử dụng các biện pháp giảm tải áp lực từng phần (đệm khí, kê đệm nhẹ) cho đến khi ổn định hơn."
  },
  {
    id: 243,
    ch: 8,
    q: "Người bệnh hoại tử tại chỗ, vết bẩn và tiền sử tiêm uốn ván không rõ. Điều dưỡng phối hợp gì?",
    opts: [
      "Đánh giá và thực hiện dự phòng uốn ván/chăm sóc vết thương theo quy trình.",
      "Cho kháng sinh thường quy thay mọi dự phòng.",
      "Rạch rộng tại giường để kéo nọc.",
      "Khâu kín ngay không đánh giá."
    ],
    ans: 0,
    exp: "Vết rắn cắn có mô hoại tử, dính bẩn đất cát (đặc biệt nếu từng rạch hoặc đắp lá) có nguy cơ nhiễm trùng và uốn ván cao. Cần chăm sóc vết thương sạch và tiêm phòng uốn ván theo phác đồ khi tiền sử tiêm chủng không rõ."
  },
  {
    id: 244,
    ch: 4,
    q: "Trong cấp cứu sốc, huyết áp đo dao động do người bệnh run. Chỉ số nào bổ trợ đánh giá liên tục?",
    opts: [
      "Chỉ màu chăn phủ.",
      "Chỉ kết quả men gan hôm qua.",
      "Tri giác, thời gian làm đầy mao mạch, da ngoại vi và xu hướng nước tiểu.",
      "Chỉ BMI lúc nhập viện."
    ],
    ans: 2,
    exp: "Khi băng quấn đo huyết áp bị nhiễu do run cơ, các dấu hiệu tưới máu cơ quan đích tại giường (tri giác, thời gian làm đầy mao mạch, nhiệt độ/màu sắc da và lượng nước tiểu theo giờ) là thông tin bổ trợ cực kỳ đáng tin cậy."
  },
  {
    id: 245,
    ch: 1,
    q: "Trưởng kíp nhận hai trị số: EtCO₂ tăng, không bắt chắc mạch ở cổ; đường động mạch hiện sóng có huyết áp. Phối hợp?",
    opts: [
      "Đối chiếu tín hiệu huyết động đáng tin tại lần đánh giá nhịp phù hợp và chuẩn bị chăm sóc sau hồi sinh.",
      "Bỏ qua mọi tín hiệu vì không bắt rõ mạch bằng tay.",
      "Kết luận hồi sinh dựa EtCO₂ đơn độc.",
      "Dừng ngay kéo dài để tìm mạch nhiều vị trí."
    ],
    ans: 0,
    exp: "Sóng huyết áp động mạch xâm lấn có trị số tưới máu kèm EtCO₂ tăng vọt là bằng chứng mạnh của hồi sinh tuần hoàn tự nhiên (ROSC), đáng tin cậy hơn bắt mạch bằng tay khi huyết áp còn thấp; cần kiểm chứng tại thời điểm đánh giá nhịp và chuyển sang chăm sóc sau hồi sinh."
  },
  {
    id: 246,
    ch: 3,
    q: "Điều dưỡng đánh giá suy tim tái nhập viện: người bệnh nhớ tên thuốc nhưng không biết xử trí khó thở tăng. Can thiệp?",
    opts: [
      "Chỉ dặn tuyệt đối không thay đổi hoạt động.",
      "Teach-back về dấu hiệu báo động, hành động và người liên hệ.",
      "Đánh giá giáo dục đạt vì đọc được tên thuốc.",
      "Phát lại tài liệu và không hỏi lại."
    ],
    ans: 1,
    exp: "Kỹ thuật dạy lại (teach-back) yêu cầu người bệnh trình bày lại bằng lời của chính họ về các dấu hiệu cảnh báo mất bù, bước xử trí cụ thể và số điện thoại/nơi liên hệ khi nặng lên, giúp giảm tái nhập viện."
  },
  {
    id: 247,
    ch: 7,
    q: "Sau uống thuốc giải phóng kéo dài, người bệnh ổn sau vài giờ. Kế hoạch theo dõi nào an toàn?",
    opts: [
      "Xuất viện theo tiêu chí chung của thuốc giải phóng tức thì.",
      "Chỉ hẹn tái khám khi có triệu chứng nặng.",
      "Xác minh dạng bào chế và lập kế hoạch giám sát độc tính muộn với chống độc.",
      "Dừng monitor vì đã ổn ở một thời điểm."
    ],
    ans: 2,
    exp: "Thuốc dạng giải phóng kéo dài (extended-release/SR) giải phóng hoạt chất chậm qua nhiều giờ nên đỉnh độc tính có thể xuất hiện rất muộn (12–24 giờ sau uống). Không được cho xuất viện sớm như thuốc phóng thích tức thì."
  },
  {
    id: 248,
    ch: 2,
    q: "Sau tăng PEEP theo y lệnh, SpO₂ cải thiện nhưng huyết áp giảm rõ. Lượng giá nào đúng?",
    opts: [
      "Coi can thiệp thành công hoàn toàn vì SpO₂ tăng.",
      "Tăng tiếp PEEP chỉ dựa vào SpO₂.",
      "Báo tác động huyết động và đánh giá lại tưới máu song song với oxy hóa.",
      "Bỏ đo áp lực vì đang theo dõi hô hấp."
    ],
    ans: 2,
    exp: "PEEP cao giúp huy động phế nang và tăng SpO₂, nhưng đồng thời làm tăng áp lực trong lồng ngực, giảm máu về tim gây tụt huyết áp và có thể làm giảm cung lượng tim (giảm vận chuyển oxy tới mô). Phải báo ngay tác động huyết động."
  },
  {
    id: 249,
    ch: 5,
    q: "Ở người bệnh xuất huyết não có dùng thuốc kháng đông, thông tin nào phải báo ngay ngoài tình trạng thần kinh?",
    opts: [
      "Tên thuốc, liều cuối, thời điểm, nền thận và xét nghiệm sẵn có.",
      "Chỉ số lần nhập viện trước.",
      "Chỉ tiền sử mổ của gia đình.",
      "Chỉ lượng muối trong bữa ăn."
    ],
    ans: 0,
    exp: "Để chỉ định thuốc đảo ngược kháng đông đặc hiệu (vitamin K, PCC, idarucizumab, andexanet alfa) trong xuất huyết não, bác sĩ cần biết chính xác tên thuốc, liều cuối, giờ uống, chức năng thận và kết quả đông máu."
  },
  {
    id: 250,
    ch: 6,
    q: "Sau chuyển khoa, không rõ đồng tử lệch có từ trước hay mới. Dữ kiện bàn giao nào cần truy?",
    opts: [
      "Kích thước, phản xạ mỗi bên, thời điểm và diễn biến trước chuyển.",
      "Tên người nhà đã nhìn đồng tử.",
      "Chỉ tiền sử kính cận.",
      "Chỉ tổng điểm Glasgow khi nhập viện."
    ],
    ans: 0,
    exp: "Để phân biệt bất đồng đồng tử mới xuất hiện (dấu hiệu chèn ép não cấp) với bất đồng mạn tính hoặc do thuốc, cần truy xuất ghi chép cụ thể về kích thước (mm), phản xạ ánh sáng từng bên và thời điểm ghi nhận ở khoa trước."
  },
  {
    id: 251,
    ch: 2,
    q: "Một người thở máy báo có nỗ lực hít vào nhưng máy không phát nhịp; đồ thị có lõm áp lực. Cần đánh giá gì?",
    opts: [
      "Đường áp lực lõm chứng minh máy đã hỗ trợ đủ.",
      "Nỗ lực kích hoạt không hiệu quả, xem trigger và PEEP nội sinh với ê-kíp.",
      "Tự kích hoạt do trigger quá nhạy là kết luận chắc chắn.",
      "Chuyển sang cho uống nước để giảm nỗ lực."
    ],
    ans: 1,
    exp: "Đồ thị áp lực có vết lõm âm cho thấy người bệnh cố gắng hít vào nhưng máy không mở van phát nhịp (ineffective triggering). Nguyên nhân thường do ngưỡng trigger quá nặng, yếu cơ hoặc có PEEP nội sinh (auto-PEEP) cao."
  },
  {
    id: 252,
    ch: 4,
    q: "Người bệnh đã qua sốc phản vệ, triệu chứng hết, gia đình xin về ngay. Điều dưỡng nên làm gì?",
    opts: [
      "Trao đổi kế hoạch quan sát cá thể hóa, hướng dẫn tái phát và phòng phơi nhiễm.",
      "Cho về vì phản vệ không thể tái phát sau hết triệu chứng.",
      "Chỉ dặn uống nước nhiều.",
      "Yêu cầu tự thử lại thuốc nghi ngờ tại nhà."
    ],
    ans: 0,
    exp: "Phản vệ có thể xuất hiện pha hai (biphasic reaction) tái phát sau nhiều giờ dù triệu chứng ban đầu đã hết hoàn toàn. Cần theo dõi đủ thời gian khuyến cáo, hướng dẫn dấu hiệu tái phát và cách tránh dị nguyên."
  },
  {
    id: 253,
    ch: 7,
    q: "Người nghi uống methanol có nhìn mờ và thở sâu, chưa có định lượng. Điều dưỡng nên truyền đạt thế nào?",
    opts: [
      "Báo khẩn triệu chứng thị giác, khí máu và mốc phơi nhiễm để phối hợp chống độc.",
      "Chờ định lượng mới báo vì thị giác không đặc hiệu.",
      "Yên tâm nếu nồng độ ethanol dương tính.",
      "Chỉ chuyển chuyên khoa mắt, không theo dõi chuyển hóa."
    ],
    ans: 0,
    exp: "Nhìn mờ (tổn thương thần kinh thị giác) kèm thở sâu (bù trừ toan chuyển hóa nặng) là dấu hiệu kinh điển của ngộ độc methanol, cần báo khẩn để giải độc đặc hiệu (fomepizole/ethanol, lọc máu) không chờ kết quả định lượng methanol."
  },
  {
    id: 254,
    ch: 4,
    q: "Sau bù dịch ban đầu vì nghi mất thể tích, người bệnh có khó thở, ran mới và gan tĩnh mạch sung huyết. Điều dưỡng nên làm gì?",
    opts: [
      "Truyền tiếp đúng tổng dự kiến bất chấp diễn biến.",
      "Coi ran mới chắc chắn là viêm phổi.",
      "Chỉ dừng monitor để giảm lo âu.",
      "Báo tình trạng mới, đánh giá lại nhu cầu dịch và tưới máu trước bolus tiếp."
    ],
    ans: 3,
    exp: "Khó thở, ran ẩm mới và tĩnh mạch cổ nổi/gan sung huyết sau bù dịch chứng tỏ quá tải thể tích hoặc nguyên nhân sốc tim/tắc nghẽn kèm theo. Phải báo ngay và đánh giá lại trước khi truyền thêm."
  },
  {
    id: 255,
    ch: 8,
    q: "Tại cơ sở không có huyết thanh phù hợp, người bệnh bắt đầu nuốt khó. Ưu tiên chuyển tuyến?",
    opts: [
      "Đợi người nhà tìm mua huyết thanh trước.",
      "Báo tuyến nhận, chuẩn bị hỗ trợ đường thở và phương án vận chuyển có theo dõi.",
      "Cho uống thức ăn trước chuyển để giữ sức.",
      "Đi xe cá nhân không người theo dõi."
    ],
    ans: 1,
    exp: "Nuốt khó là dấu hiệu liệt hành não báo hiệu nguy cơ tắc nghẽn đường thở và suy hô hấp cấp trên đường vận chuyển. Cần liên hệ trước tuyến nhận, chuẩn bị sẵn dụng cụ đặt nội khí quản/bóp bóng và có nhân viên y tế đi kèm theo dõi."
  },
  {
    id: 256,
    ch: 1,
    q: "Trong hồi sức, bệnh nhân có miếng dán thuốc trên ngực đúng vị trí dự định áp pad sốc. Xử trí phù hợp nhất?",
    opts: [
      "Bỏ khử rung cho đến khi xác định hoạt chất trên miếng dán.",
      "Dán pad chồng lên miếng thuốc vì có thể dẫn điện hơn.",
      "Đặt hai pad sát nhau tránh miếng dán dù sai vị trí khuyến cáo.",
      "Gỡ miếng dán bằng phương tiện bảo hộ, lau vùng da và đặt pad để không chậm sốc không cần thiết."
    ],
    ans: 3,
    exp: "Không dán bản cực sốc đè lên miếng dán thuốc (như nitroglycerin) vì có thể gây bỏng điện, phát tia lửa hoặc cản trở dẫn truyền. Dùng găng tay gỡ bỏ miếng dán, lau sạch vùng da và dán pad đúng vị trí."
  },
  {
    id: 257,
    ch: 3,
    q: "Khoa muốn đo hiệu quả quy trình xử trí phù phổi. Chỉ số nào phản ánh cả kịp thời lẫn an toàn?",
    opts: [
      "Số xét nghiệm được làm trung bình.",
      "Chỉ số ca đã dùng oxy bất kể chỉ định.",
      "Thời gian đến hỗ trợ phù hợp, thay đổi công thở và biến cố tụt áp.",
      "Chỉ thời gian hoàn tất giấy chuyển khoa."
    ],
    ans: 2,
    exp: "Đánh giá chất lượng xử trí phù phổi cấp cần cả chỉ số quy trình/kịp thời (thời gian đến khi hỗ trợ oxy/NIV/thuốc), hiệu quả lâm sàng (giảm công thở) và tính an toàn (tỷ lệ tụt huyết áp do thuốc/NIV)."
  },
  {
    id: 258,
    ch: 2,
    q: "Người bệnh cai máy thành công nhưng ho yếu, nhiều đờm, giảm ý thức. Điều dưỡng nên báo gì?",
    opts: [
      "SpO₂ ổn đủ để bỏ đánh giá đường thở.",
      "Đạt thử tự thở không đủ để khẳng định có thể rút ống an toàn.",
      "Khả năng ho không liên quan sau rút ống.",
      "Nên rút ống ngay vì đã qua thử thở."
    ],
    ans: 1,
    exp: "Đạt thử nghiệm thở tự nhiên (SBT) mới chứng minh khả năng tự thở; để rút ống nội khí quản an toàn còn phải đánh giá khả năng bảo vệ đường thở (tri giác đủ tỉnh, lực ho khạc đờm tốt, ít dịch tiết)."
  },
  {
    id: 259,
    ch: 8,
    q: "Người bị rắn cắn có đau tăng sau lót nẹp, đầu ngón lạnh. Bước nào?",
    opts: [
      "Kiểm tra nẹp/băng, tuần hoàn xa và báo dấu biến đổi.",
      "Coi đau là mức độ nọc, giữ băng chặt.",
      "Cho người bệnh vận động tối đa để cải thiện.",
      "Chờ qua ca sau để đo lại."
    ],
    ans: 0,
    exp: "Đau tăng kèm đầu ngón lạnh sau nẹp băng chi bị cắn có thể do chi tiếp tục sưng to làm nẹp/băng trở nên quá chật gây thiếu máu ngoại vi hoặc hội chứng khoang. Phải kiểm tra ngay nẹp băng, mạch/tưới máu ngọn chi và báo bác sĩ."
  },
  {
    id: 260,
    ch: 1,
    q: "Sau ca hồi sức không thành công, khoa muốn học từ sự kiện mà không quy lỗi. Cách làm?",
    opts: [
      "Chỉ tìm ai mắc lỗi đầu tiên.",
      "Không đánh giá vì kết cục xấu.",
      "Chỉ yêu cầu viết tường trình riêng không thảo luận.",
      "Debrief theo dòng thời gian, dữ liệu và yếu tố hệ thống, giao việc cải tiến có người phụ trách."
    ],
    ans: 3,
    exp: "Họp rút kinh nghiệm (debriefing) an toàn tâm lý tập trung vào dòng thời gian, dữ liệu khách quan và lỗ hổng hệ thống để cải tiến chất lượng chăm sóc, không quy trách nhiệm cá nhân."
  },
  {
    id: 261,
    ch: 7,
    q: "Sau tiếp xúc chất oxy hóa, tím kéo dài mặc dù đã cho oxy, PaO₂ tương đối bảo tồn. Cần đề xuất xác minh bằng gì?",
    opts: [
      "Chỉ lặp PaO₂ để khẳng định không có ngộ độc.",
      "Định lượng methemoglobin theo co-oximetry.",
      "Đo CO₂ cuối thì thở ra để định lượng sắc tố.",
      "Dùng màu móng tay để xác định mức độc."
    ],
    ans: 1,
    exp: "Tím tái không đáp ứng với oxy (SpO₂ thường tụt quanh 85%) trong khi PaO₂ vẫn bình thường/cao sau tiếp xúc chất oxy hóa là dấu hiệu đặc trưng của methemoglobin máu; chẩn đoán xác định bằng đồng oxy kế (co-oximetry)."
  },
  {
    id: 262,
    ch: 4,
    q: "Nghi sốc tắc nghẽn do thuyên tắc phổi, người bệnh giảm oxy và tụt áp đột ngột. Bàn giao nào hữu ích?",
    opts: [
      "Thời điểm khởi phát, huyết động, oxy hóa, yếu tố huyết khối và can thiệp đã làm.",
      "Đợi chẩn đoán hình ảnh rồi mới báo.",
      "Chỉ ngày phẫu thuật mà không nêu dấu hiện tại.",
      "Chỉ ghi “khó thở” trong phiếu thường quy."
    ],
    ans: 0,
    exp: "Thuyên tắc phổi khối lớn gây sốc tắc nghẽn là tình huống tối khẩn; bàn giao cần rõ thời điểm khởi phát đột ngột, mức tụt áp, SpO₂, các yếu tố nguy cơ huyết khối (bất động, sau mổ) và hỗ trợ đã thực hiện."
  },
  {
    id: 263,
    ch: 5,
    q: "Khoa đặt mục tiêu sàng lọc nuốt. Chỉ số audit nào phù hợp nhất?",
    opts: [
      "Số lần cho nước thử ngoài quy trình.",
      "Tỷ lệ có sàng lọc vào bất kỳ lúc nào sau ra viện.",
      "Tỷ lệ người bệnh đủ điều kiện được sàng lọc trước lần ăn, uống hoặc thuốc uống đầu tiên.",
      "Tổng số phiếu nuốt in ra trong tháng."
    ],
    ans: 2,
    exp: "Ý nghĩa cốt lõi của sàng lọc nuốt trong đột quỵ là phòng ngừa viêm phổi hít; do đó chỉ số chuẩn là tỷ lệ người bệnh được sàng lọc đạt chuẩn TRƯỚC khi tiếp nhận bất kỳ thức ăn, nước uống hay thuốc đường miệng nào."
  },
  {
    id: 264,
    ch: 6,
    q: "Hồ sơ điều dưỡng ghi nguy cơ hít sặc nhưng lượng giá chỉ ghi “đã vệ sinh miệng”. Bổ sung gì?",
    opts: [
      "Tri giác, dung nạp nuôi ăn, dấu hít sặc và mức hỗ trợ đường thở.",
      "Số dụng cụ vệ sinh sử dụng.",
      "Chi phí mỗi bữa ăn.",
      "Tóm tắt lịch thăm nuôi."
    ],
    ans: 0,
    exp: "Lượng giá chăm sóc cho vấn đề “nguy cơ hít sặc” phải phản ánh kết quả bảo vệ đường thở: mức tri giác, khả năng dung nạp ăn qua sonde/miệng, không có dấu hiệu ho/sặc/ran mới và mức độ hỗ trợ đường thở."
  },
  {
    id: 265,
    ch: 6,
    q: "Người bệnh giảm tri giác có dấu vết tai nạn, glucose bình thường, thở không đều. Chuyển chụp được ưu tiên thế nào?",
    opts: [
      "Ổn định ABC và bố trí vận chuyển có theo dõi rồi phối hợp chụp khẩn.",
      "Đi chụp đơn độc trước khi hỗ trợ đường thở.",
      "Chỉ xử trí đau trước rồi đánh giá.",
      "Chờ tỉnh hoàn toàn mới cân nhắc chụp."
    ],
    ans: 0,
    exp: "Chụp CT sọ não khẩn là cần thiết ở ca chấn thương/giảm tri giác, nhưng không bao giờ chuyển người bệnh đi chụp khi đường thở và hô hấp (thở không đều) chưa được ổn định và bảo vệ."
  },
  {
    id: 266,
    ch: 3,
    q: "Người bệnh khó thở tăng, cân nặng tương tự hôm qua, huyết áp rất cao. Có thể loại phù phổi cấp không?",
    opts: [
      "Có, cân nặng không tăng xác nhận không ứ dịch phổi.",
      "Có, phù phổi do tim luôn tăng cân nhiều trước.",
      "Có nếu chân chưa phù dù thiếu oxy.",
      "Không; dịch có thể tái phân bố nhanh mà cân nặng ít thay đổi."
    ],
    ans: 3,
    exp: "Phù phổi cấp thể tăng huyết áp (SCAPE/flash pulmonary edema) xảy ra do co mạch ngoại vi đột ngột đẩy dịch từ tuần hoàn hệ thống dồn về phổi (tái phân bố dịch), nên người bệnh có thể phù phổi nặng mà tổng cân nặng cơ thể không tăng."
  },
  {
    id: 267,
    ch: 4,
    q: "Một ca sốc nhiễm khuẩn người cao tuổi đạt MAP 62 theo mục tiêu cá thể hóa, tri giác tốt lên. Đồng nghiệp muốn tăng chỉ để mọi ca đạt 75. Phản hồi?",
    opts: [
      "Chỉ nhìn tuổi, không dùng dấu tưới máu.",
      "Dừng toàn bộ thuốc ngay vì tỉnh.",
      "Tăng cho mọi ca vì 75 là đích bắt buộc.",
      "Đối chiếu mục tiêu kê và tưới máu, tránh chỉnh chỉ để đồng nhất một số."
    ],
    ans: 3,
    exp: "Mục tiêu huyết áp trung bình (MAP) được cá thể hóa theo bệnh nền và tưới máu cơ quan đích. Nếu người bệnh đã đạt mục tiêu bác sĩ đặt ra (62 mmHg) kèm tri giác tốt lên, không tự ý tăng vận mạch chỉ để ép lên con số 75 (tránh tác dụng phụ loạn nhịp/co mạch)."
  },
  {
    id: 268,
    ch: 7,
    q: "Người bệnh uống chất lạ vừa hạ đường huyết được hiệu chỉnh, nhưng chưa rõ hoạt chất. Đâu là lượng giá an toàn?",
    opts: [
      "Dừng đo vì đã có một giá trị bình thường.",
      "Dựa vào cảm giác đói để thay mọi phép đo.",
      "Theo dõi đường huyết nối tiếp, mức tỉnh và khả năng hạ lại.",
      "Kết luận đã khỏi nếu SpO₂ ổn."
    ],
    ans: 2,
    exp: "Một số chất gây hạ đường huyết kéo dài (như sulfonylurea hoặc insulin tác dụng dài) làm đường huyết tụt trở lại nhiều lần sau khi truyền glucose. Cần theo dõi đường huyết mao mạch nối tiếp và tri giác liên tục."
  },
  {
    id: 269,
    ch: 1,
    q: "Có hai ca cùng mất mạch; một rung thất, một PEA. Phân bổ máy sốc?",
    opts: [
      "Dừng CPR một người cho đến khi đủ máy sốc.",
      "Sốc cả hai vì đều vô mạch.",
      "Sốc PEA trước vì có trật tự điện.",
      "Ưu tiên sốc cho rung thất, bảo đảm cả hai được CPR và xử trí theo nhịp."
    ],
    ans: 3,
    exp: "Rung thất (VF) là nhịp có chỉ định sốc điện khẩn cấp để cứu sống, trong khi hoạt động điện vô mạch (PEA) là nhịp không sốc được (xử trí bằng CPR chất lượng cao, adrenaline và tìm nguyên nhân). Cần ưu tiên máy sốc cho ca rung thất và bảo đảm cả hai đều được ép tim liên tục."
  },
  {
    id: 270,
    ch: 2,
    q: "Sau rút ống, người bệnh xuất hiện tiếng rít thì hít vào và co kéo mới. Hành động trước tiên?",
    opts: [
      "Chỉ ghi “khàn tiếng sau thủ thuật”.",
      "Báo động và chuẩn bị hỗ trợ đường thở trong khi đánh giá.",
      "Cho uống nước ấm để thử mức tắc.",
      "Đợi đến khi có X-quang trước khi gọi."
    ],
    ans: 1,
    exp: "Tiếng rít thanh quản thì hít vào (stridor) kèm co kéo ngay sau rút ống nội khí quản là dấu hiệu phù nề/co thắt thanh quản nặng đe dọa tắc nghẽn đường thở hoàn toàn, cần báo động khẩn và chuẩn bị đặt lại nội khí quản."
  },
  {
    id: 271,
    ch: 5,
    q: "Gia đình muốn cho người bệnh bỏ thuốc phòng tái phát vì hết yếu. Cách tư vấn?",
    opts: [
      "Giải thích nguy cơ tái phát, rà danh mục và dùng teach-back trước ra viện.",
      "Cho phép tự dừng khi triệu chứng đã hết.",
      "Chỉ dặn “uống suốt đời” không giải thích.",
      "Hướng dẫn dùng thuốc của người quen tương tự."
    ],
    ans: 0,
    exp: "Thuốc dự phòng thứ phát sau đột quỵ (chống kết tập tiểu cầu, statin, hạ áp) cần dùng duy trì lâu dài dù triệu chứng đã hồi phục. Cần giải thích rõ nguy cơ tái phát nếu tự ý ngừng và kiểm tra mức độ hiểu qua teach-back."
  },
  {
    id: 272,
    ch: 8,
    q: "Nhóm muốn ra viện sau cắn nhưng chưa đủ đánh giá nối tiếp. Lượng giá nào phù hợp?",
    opts: [
      "Chỉ nhìn vết cắn lúc đầu.",
      "Chỉ hỏi người bệnh đã giảm đau hay chưa.",
      "Chỉ chờ chụp được ảnh rắn.",
      "Đánh giá nối tiếp theo nguy cơ về hô hấp, thần kinh, xuất huyết và thận trước quyết định."
    ],
    ans: 3,
    exp: "Triệu chứng nhiễm độc rắn cắn (liệt cơ, rối loạn đông máu, tiêu cơ vân, tổn thương thận) có thể khởi phát muộn. Trước khi cho xuất viện phải theo dõi đủ thời gian quy định và lượng giá đầy đủ các cơ quan đích."
  },
  {
    id: 273,
    ch: 3,
    q: "Đội cho người bệnh đầu cao nhưng bệnh nhân choáng, huyết áp tụt. Cách xử trí tư thế?",
    opts: [
      "Dừng mọi oxy trước khi chỉnh tư thế.",
      "Điều chỉnh tư thế theo dung nạp, đồng thời báo khẩn và hỗ trợ huyết động/hô hấp.",
      "Giữ ngồi thẳng bằng mọi giá.",
      "Cho tự đứng để giảm hồi lưu thêm."
    ],
    ans: 1,
    exp: "Tư thế đầu cao có thể làm giảm tiền gánh quá mức gây tụt huyết áp ở người bệnh nhạy cảm. Phải hạ thấp đầu giường về mức người bệnh dung nạp được ngay, đồng thời báo khẩn và hỗ trợ huyết động/hô hấp."
  },
  {
    id: 274,
    ch: 1,
    q: "Đo chất lượng hồi sức bằng tỷ lệ sống thô; các khoa khác mức độ nặng. Bổ sung gì?",
    opts: [
      "Xếp hạng chỉ theo sống thô không xem case-mix.",
      "Bỏ đo quy trình vì sống là kết cục duy nhất.",
      "Chỉ đếm số lần gọi cấp cứu.",
      "Theo dõi thời gian đến ép/sốc, chất lượng CPR và phân tích bối cảnh ca bệnh."
    ],
    ans: 3,
    exp: "So sánh tỷ lệ sống thô giữa các khoa có mức độ bệnh nền khác nhau sẽ gây sai lệch. Đánh giá chất lượng hồi sức chuẩn phải bổ sung các chỉ số quy trình (thời gian đến khi ép tim, đến khi sốc điện, chất lượng ép tim) và phân tầng bối cảnh ca bệnh."
  },
  {
    id: 275,
    ch: 4,
    q: "Khoa muốn biết báo động sốc có dẫn tới chăm sóc sớm hay chỉ làm tăng số cảnh báo. Chỉ số chính nào phù hợp nhất?",
    opts: [
      "Tỷ lệ ca được lấy lactate trong ngày, không xét việc đánh giá lại.",
      "Mức tăng số báo động trong tháng trên tổng số giường khoa.",
      "Tỷ lệ ca đủ tiêu chí được báo và đánh giá lại tưới máu trong thời hạn quy định.",
      "Tỷ lệ tất cả phiếu có mục lactate đã điền, không xét lúc ghi."
    ],
    ans: 2,
    exp: "Một hệ thống cảnh báo sớm chỉ thực sự có giá trị nếu dẫn tới hành động lâm sàng kịp thời. Chỉ số đo lường tốt nhất là tỷ lệ các ca đạt ngưỡng cảnh báo được báo bác sĩ và đánh giá lại tưới máu đúng khung thời gian quy định."
  },
  {
    id: 276,
    ch: 2,
    q: "Người bệnh HFNC đang chuyển bước giảm hỗ trợ. Chỉ số nào chứng minh dung nạp đáng tin hơn?",
    opts: [
      "SpO₂ đạt đích với mức hỗ trợ thấp hơn, công thở và tri giác không xấu.",
      "Chỉ người bệnh thích gọng nhỏ hơn.",
      "Chỉ SpO₂ đạt khi đã tăng FiO₂ bù.",
      "Chỉ thời gian từ lúc đặt gọng."
    ],
    ans: 0,
    exp: "Cai giảm HFNC thành công khi người bệnh duy trì được SpO₂ mục tiêu ở mức lưu lượng/FiO₂ thấp hơn mà không tăng nhịp thở, không co kéo cơ hô hấp phụ và tri giác vẫn ổn định."
  },
  {
    id: 277,
    ch: 7,
    q: "Một người uống thuốc hạ đường huyết có hạ đường kéo dài dù đã xử trí. Gói bàn giao nào tốt nhất?",
    opts: [
      "Chỉ ghi trị số glucose ngay trước chuyển.",
      "Chỉ ghi “đã truyền đường” và tên phòng nhận.",
      "Chỉ báo số lần nôn và lượng dịch uống.",
      "Mốc glucose, thời điểm và đáp ứng các lần xử trí, thuốc nghi ngờ."
    ],
    ans: 3,
    exp: "Bàn giao ca hạ đường huyết kháng trị cần chuỗi diễn biến các mốc đường huyết, thời điểm truyền/bù glucose và đáp ứng sau mỗi lần xử trí, kèm tên thuốc nghi ngờ (nhất là dạng tác dụng kéo dài) để tuyến nhận tiếp tục truyền duy trì hoặc dùng octreotide."
  },
  {
    id: 278,
    ch: 6,
    q: "Người bệnh hôn mê mới, một bên vận động kém, huyết áp và glucose đã được kiểm tra. Điều dưỡng ghi thêm gì giúp ê-kíp phân biệt dấu khu trú mới với di chứng cũ?",
    opts: [
      "Chỉ tổng Glasgow hiện tại, vì liệt nền không ảnh hưởng diễn giải.",
      "Tình trạng vận động nền ở hai bên, nguồn thông tin và giờ ghi nhận thay đổi.",
      "Mức tự chăm sóc trước đây, không cần xác định bên yếu.",
      "Mốc vào viện thay cho thời điểm phát hiện thay đổi."
    ],
    ans: 1,
    exp: "Để xác định yếu nửa người là tổn thương thần kinh cấp mới hay di chứng đột quỵ cũ, cần ghi rõ tiền sử vận động nền từng bên trước biến cố, nguồn cung cấp thông tin và thời điểm phát hiện thay đổi."
  },
  {
    id: 279,
    ch: 5,
    q: "Trước chuyển phục hồi chức năng, người bệnh vẫn cần hỗ trợ ăn và có nguy cơ ngã. Bàn giao nào giúp khoa nhận bắt đầu chăm sóc an toàn?",
    opts: [
      "Danh sách điều trị cấp và ngày ra viện dự kiến, chuyển mục tiêu chức năng sau.",
      "Tổng điểm thần kinh, hình ảnh và thuốc, không ghi mức hỗ trợ chuyển tư thế.",
      "Mức hoạt động thực tế, hỗ trợ khi nuốt và chuyển tư thế, dấu cần báo, mục tiêu tiếp theo.",
      "Kết quả sàng lọc nuốt lúc tiếp nhận, không ghi các thay đổi và kế hoạch hiện hành."
    ],
    ans: 2,
    exp: "Bàn giao chuyển khoa phục hồi chức năng cần nêu cụ thể mức độ tự lập thực tế, chế độ ăn/hỗ trợ nuốt an toàn hiện tại, kỹ thuật hỗ trợ di chuyển để phòng ngã, các dấu hiệu cảnh báo và mục tiêu phục hồi tiếp theo."
  },
  {
    id: 280,
    ch: 8,
    q: "Người bệnh từng dị ứng thuốc nhưng có nhiễm độc nặng và chỉ định huyết thanh. Cách chuẩn bị?",
    opts: [
      "Tự bỏ huyết thanh chỉ vì từng dị ứng thuốc khác.",
      "Dùng thử da để loại tuyệt đối nguy cơ phản vệ.",
      "Trao đổi nguy cơ, bảo đảm giám sát và sẵn sàng xử trí phản ứng theo phác đồ.",
      "Chuyển truyền về phòng không theo dõi."
    ],
    ans: 2,
    exp: "Tiền sử dị ứng thuốc khác không phải chống chỉ định tuyệt đối của huyết thanh kháng nọc khi người bệnh nhiễm độc nặng đe dọa tính mạng; test da cũng không dự báo chính xác tuyệt đối. Cần truyền dưới giám sát chặt và chuẩn bị sẵn phương tiện xử trí phản vệ."
  },
  {
    id: 281,
    ch: 2,
    q: "Người bệnh ARDS PEEP 10, PaO₂ 72 trên FiO₂ 0,60. Tỷ số PaO₂/FiO₂ là?",
    opts: [
      "120 mmHg.",
      "72 mmHg.",
      "43 mmHg.",
      "432 mmHg."
    ],
    ans: 0,
    exp: "Ghi chú tính toán: Tỷ số PaO₂/FiO₂ = 72 / 0,60 = 120 mmHg."
  },
  {
    id: 282,
    ch: 2,
    q: "Người bệnh ban đầu ghi “lo âu” nay run, thở nhanh và SpO₂ giảm dù NIV. Khi cập nhật kế hoạch, ưu tiên?",
    opts: [
      "Giữ nguyên chẩn đoán điều dưỡng đến ngày sau.",
      "Xóa dấu hiệu SpO₂ do người bệnh lo.",
      "Cập nhật vấn đề trao đổi khí và nguy cơ thất bại hỗ trợ trước mục tiêu giảm lo.",
      "Chỉ tăng can thiệp thư giãn vì lo âu đã có sẵn."
    ],
    ans: 2,
    exp: "Tụt SpO₂, thở nhanh và run dù đang hỗ trợ NIV cho thấy suy giảm trao đổi khí và nguy cơ thất bại hô hấp thực thể (ABC), phải đặt lên ưu tiên hàng đầu trước các chẩn đoán tâm lý như lo âu."
  },
  {
    id: 283,
    ch: 1,
    q: "Sau hồi sinh, người bệnh PaCO₂ rất thấp do tăng thông khí, vẫn hôn mê. Điều dưỡng nên báo gì?",
    opts: [
      "Coi PaCO₂ càng thấp càng có lợi cho não.",
      "Tăng thêm nhịp thông khí không cần y lệnh.",
      "Chỉ kiểm tra oxy vì CO₂ không ảnh hưởng não.",
      "Báo xu hướng khí máu để phối hợp đưa thông khí về đích phù hợp, tránh giảm CO₂ quá mức."
    ],
    ans: 3,
    exp: "Giảm CO₂ máu quá mức (nhược thán) gây co mạch não mạnh làm giảm lưu lượng máu não và nặng thêm tổn thương thiếu máu não sau ngừng tim. Cần báo khí máu để điều chỉnh thông khí đưa PaCO₂ về mức bình thường (35–45 mmHg)."
  },
  {
    id: 284,
    ch: 8,
    q: "Người bệnh đã dùng đủ đợt huyết thanh theo y lệnh, sụp mi giảm nhưng ho yếu và thử giảm hỗ trợ thở không dung nạp. Kế hoạch?",
    opts: [
      "Giảm hỗ trợ theo mức hồi phục sụp mi, không cần xét lực ho.",
      "Xin tăng huyết thanh chỉ vì còn cần thở máy, chưa đánh giá các nguyên nhân khác.",
      "Duy trì thông số cũ đến ngày sau mà không báo thất bại thử giảm.",
      "Duy trì hỗ trợ, báo đáp ứng không đồng đều và phối hợp đánh giá lại chức năng hô hấp."
    ],
    ans: 3,
    exp: "Các nhóm cơ hồi phục sau liệt thần kinh do nọc rắn không đồng đều (sụp mi có thể đỡ trước cơ hoành/cơ ho). Khi thử giảm hỗ trợ thở thất bại và lực ho còn yếu, phải duy trì hỗ trợ hô hấp và báo để đánh giá toàn diện."
  },
  {
    id: 285,
    ch: 7,
    q: "Nghi quá liều opioid có hôn mê và không bắt được mạch. Nhóm đề nghị đi lấy naloxone trước. Phản hồi đúng?",
    opts: [
      "Đặt thuốc lên xe nhưng hoãn gọi hỗ trợ.",
      "Chờ naloxone có tác dụng rồi mới ép tim.",
      "Bắt đầu CPR và dùng AED theo chỉ định; naloxone không được làm gián đoạn hồi sức.",
      "Chỉ thổi ngạt đến khi có mạch."
    ],
    ans: 2,
    exp: "Khi nạn nhân nghi ngộ độc opioid đã ở trạng thái ngừng tuần hoàn (không bắt được mạch), ưu tiên tuyệt đối là hồi sinh tim phổi chuẩn (ép tim và dùng AED); dùng naloxone không được phép làm trì hoãn hoặc gián đoạn CPR."
  },
  {
    id: 286,
    ch: 5,
    q: "Người bệnh đột quỵ đang ổn, gia đình yêu cầu chẩn đoán chắc về mức hồi phục từ ngày đầu. Nên trả lời?",
    opts: [
      "Khẳng định tàn tật vĩnh viễn chỉ từ một lần khám.",
      "Giải thích dự đoán còn bất định, dùng đánh giá nối tiếp và lập mục tiêu ngắn hạn.",
      "Không trao đổi tiếp vì chưa thể tiên lượng.",
      "Bảo đảm sẽ hồi phục hoàn toàn."
    ],
    ans: 1,
    exp: "Khả năng hồi phục thần kinh sau đột quỵ rất khác nhau tùy người và còn thay đổi nhiều trong những tuần đầu. Cần giải thích trung thực sự bất định ở ngày đầu, theo dõi nối tiếp và đặt các mục tiêu phục hồi ngắn hạn cụ thể."
  },
  {
    id: 287,
    ch: 6,
    q: "Khi chăm sóc hôn mê kéo dài, người nhà hỏi có thể tự tập vận động mạnh cho người bệnh không. Đáp án?",
    opts: [
      "Cấm mọi hình thức tham gia của gia đình.",
      "Khuyến khích kéo mạnh mỗi khớp tới giới hạn.",
      "Hướng dẫn vai trò an toàn cùng nhóm phục hồi, tránh kéo đau hoặc di lệch thiết bị.",
      "Chỉ hướng dẫn khi bệnh nhân đã đi lại."
    ],
    ans: 2,
    exp: "Gia đình có thể tham gia vận động thụ động nhẹ nhàng theo hướng dẫn của nhóm phục hồi chức năng, nhưng tránh kéo căng quá mức gây tổn thương khớp/cơ hoặc làm tuột ống, đường truyền."
  },
  {
    id: 288,
    ch: 4,
    q: "Một người sau sốc còn tiểu ít; người nhà muốn rút sonde sớm. Cách quyết định?",
    opts: [
      "Đóng sonde thường quy để tập bàng quang.",
      "Đánh giá nhu cầu theo dõi chính xác, nguy cơ nhiễm khuẩn và chỉ định còn tồn tại.",
      "Giữ đến ra viện mặc dù không còn chỉ định.",
      "Rút ngay chỉ vì gia đình yêu cầu."
    ],
    ans: 1,
    exp: "Quyết định lưu hay rút sonde tiểu phải cân bằng giữa nhu cầu theo dõi nước tiểu từng giờ ở người bệnh đang hồi sức sốc/thiểu niệu với nguy cơ nhiễm khuẩn tiết niệu liên quan catheter (CAUTI)."
  },
  {
    id: 289,
    ch: 3,
    q: "Người bệnh ra viện hỏi có cần hạn nước giống một người quen không. Giải thích tốt nhất?",
    opts: [
      "Mọi người suy tim phải theo một lượng nước cố định.",
      "Chỉ hạn nước khi chân phù, không cần trao đổi.",
      "Mục tiêu dịch và muối theo tình trạng và kế hoạch điều trị cá nhân, không sao chép người khác.",
      "Uống càng nhiều càng tốt để bảo vệ thận."
    ],
    ans: 2,
    exp: "Chế độ hạn chế dịch và muối ở người bệnh suy tim phụ thuộc vào mức độ nặng, triệu chứng sung huyết, chức năng thận và thuốc của từng cá nhân; không áp dụng máy móc chế độ của người khác."
  },
  {
    id: 290,
    ch: 6,
    q: "Người bệnh hôn mê kèm sốt, cổ cứng, tụt huyết áp. Quyết định điều phối phù hợp?",
    opts: [
      "Chỉ theo dõi thân nhiệt vì nguyên nhân chưa rõ.",
      "Đợi đủ kết quả dịch não tủy rồi mới báo.",
      "Báo khẩn nghi nhiễm trùng thần kinh/sốc, thực hiện hồi sức và cách ly theo chỉ định.",
      "Chuyển người bệnh qua phòng chờ chung."
    ],
    ans: 2,
    exp: "Hôn mê, sốt, cổ cứng kèm tụt huyết áp gợi ý viêm màng não mủ / nhiễm khuẩn huyết (có thể do não mô cầu) kèm sốc nhiễm khuẩn. Phải báo khẩn, hồi sức và cách ly giọt bắn ngay theo quy trình mà không chờ kết quả dịch não tủy."
  },
  {
    id: 291,
    ch: 8,
    q: "Khoa muốn biết chậm báo dấu liệt hô hấp ở người bệnh rắn cắn. Chỉ số nào phù hợp nhất?",
    opts: [
      "Tỷ lệ người bệnh có ít nhất một lần đo sinh hiệu sau tiếp nhận.",
      "Tỷ lệ người có dấu nguy kịch được báo trong thời hạn quy định, tính từ lần ghi nhận dấu đó.",
      "Tỷ lệ người có giờ nhận xét nghiệm được ghi trong hồ sơ, không xét dấu nguy kịch.",
      "Tỷ lệ người bệnh có sụp mi được chụp ảnh trước khi ra viện."
    ],
    ans: 1,
    exp: "Để đo lường sự chậm trễ trong báo động lâm sàng, chỉ số trực tiếp nhất là thời gian từ lúc ghi nhận dấu hiệu nguy kịch (sụp mi tiến triển, khó nuốt, yếu ho, thở nông) đến lúc báo cho bác sĩ/tỷ lệ đạt trong ngưỡng thời gian quy định."
  },
  {
    id: 292,
    ch: 4,
    q: "Hai người bệnh tụt áp: một mất máu hoạt động, một sung huyết sau nhồi máu. Vì sao kế hoạch không giống nhau?",
    opts: [
      "Cơ chế khác: cần hồi sức và kiểm soát nguồn ở ca mất máu, cá thể hóa hỗ trợ ở ca tim.",
      "Cả hai không cần theo dõi hô hấp.",
      "Cùng huyết áp nên dùng đúng một tốc độ dịch.",
      "Cùng dùng lợi tiểu để tăng tưới máu."
    ],
    ans: 0,
    exp: "Dù cùng tụt huyết áp, ca mất máu (sốc giảm thể tích) cần bù máu/dịch và cầm máu nguồn xuất huyết, trong khi ca sung huyết sau nhồi máu (sốc tim) dễ quá tải phổi nếu truyền dịch ồ ạt nên cần cá thể hóa hỗ trợ tim mạch."
  },
  {
    id: 293,
    ch: 2,
    q: "Máy thở báo bất thường, bóp bóng dự phòng trong quá trình đánh giá cho thấy thông khí dễ và SpO₂ hồi phục. Hướng tìm nguyên nhân?",
    opts: [
      "Ưu tiên kiểm tra máy và vòng thở đồng thời tiếp tục đánh giá người bệnh.",
      "Ngừng hỗ trợ vì đã hồi phục một lần.",
      "Kết luận chắc chắn tràn khí màng phổi.",
      "Chỉ thay cuff ống nội khí quản ngay."
    ],
    ans: 0,
    exp: "Khi ngắt khỏi máy thở và bóp bóng trực tiếp thấy nhẹ tay, lồng ngực nâng tốt và SpO₂ tăng lại, nguyên nhân nhiều khả năng nằm ở máy thở hoặc vòng dây thở (tắc van, rò, lỗi cài đặt) hơn là tắc ống nội khí quản hay tràn khí."
  },
  {
    id: 294,
    ch: 5,
    q: "Tại khoa, hai ca vào đồng thời: một yếu tay ổn định nhiều ngày, một mới thất ngôn 30 phút. Ưu tiên phân luồng?",
    opts: [
      "Cả hai chờ xét nghiệm thường quy trước đánh giá.",
      "Ai hoàn thành thủ tục trước.",
      "Người yếu nhiều ngày vì dễ hỏi tiền sử hơn.",
      "Người mới thất ngôn khi đánh giá ABC ổn, vì thời gian tái tưới máu quan trọng."
    ],
    ans: 3,
    exp: "Người bệnh mới thất ngôn 30 phút đang nằm trong cửa sổ vàng tái tưới máu (tiêu huyết khối/can thiệp mạch) — “thời gian là não” — nên phải ưu tiên phân luồng kích hoạt quy trình đột quỵ cấp ngay sau khi bảo đảm ABC."
  },
  {
    id: 295,
    ch: 1,
    q: "Trong ngừng tuần hoàn, người phụ trách mới đến và yêu cầu dừng ép để kể toàn bộ tiền sử. Điều dưỡng đáp thế nào?",
    opts: [
      "Dừng CPR đến khi kể xong.",
      "Đề nghị mọi người cùng ngưng để nghe rõ.",
      "Bàn giao ngắn trong khi vẫn duy trì CPR, chỉ ngừng tại thời điểm đánh giá cần thiết.",
      "Chờ đủ hồ sơ mới tiếp tục sốc."
    ],
    ans: 2,
    exp: "Mọi gián đoạn ép tim không cần thiết đều làm giảm tưới máu vành-não và giảm cơ hội sống sót. Bàn giao tóm tắt thông tin thiết yếu phải diễn ra song song trong lúc ê-kíp vẫn duy trì ép tim liên tục."
  },
  {
    id: 296,
    ch: 7,
    q: "Hai bệnh nhân cùng nghi ngộ độc: người thứ nhất đau bụng, ổn định; người thứ hai còn nói được nhưng nhịp thở giảm dần và QRS rộng. Ưu tiên ai?",
    opts: [
      "Người đến trước, bất kể diễn biến mới.",
      "Hai người chờ đồng thời xét nghiệm định danh chất.",
      "Người thứ nhất vì còn mô tả đau rõ hơn.",
      "Người thứ hai vì dấu hiệu suy thông khí và độc tính tim tiến triển."
    ],
    ans: 3,
    exp: "Phân loại ưu tiên cấp cứu dựa vào mức độ đe dọa tính mạng tức thời: người thứ hai đang có ức chế hô hấp (nhịp thở giảm dần) và độc tính tim nặng (QRS giãn rộng nguy cơ rung thất/ngừng tim) nên phải ưu tiên xử trí trước."
  },
  {
    id: 297,
    ch: 4,
    q: "Người bệnh sốc đủ huyết áp nhưng vẫn cần tăng liều thuốc liên tiếp. Cách ghi lượng giá?",
    opts: [
      "Ghi huyết áp đạt trong điều kiện hỗ trợ tăng và đánh giá lại nguyên nhân.",
      "Ghi huyết động tự ổn vì MAP không đổi.",
      "Chỉ ghi liều cuối, bỏ xu hướng.",
      "Xem đã hồi phục hoàn toàn nếu chi ấm."
    ],
    ans: 0,
    exp: "Huyết áp giữ được nhưng phải liên tục tăng liều vận mạch cho thấy tình trạng sốc đang diễn biến nặng lên chứ không phải ổn định. Hồ sơ phải ghi rõ mức hỗ trợ vận mạch đang tăng và cần tìm nguyên nhân mất bù."
  },
  {
    id: 298,
    ch: 7,
    q: "Người bệnh nói tự uống thuốc để “ngủ”, người nhà nói có thư tuyệt mệnh. Cách ghi nhận an toàn?",
    opts: [
      "Yêu cầu người nhà tự theo dõi thay đánh giá.",
      "Xem phủ nhận là đủ để loại ý định tự hại.",
      "Ghi khẳng định mục đích mà không phân biệt nguồn.",
      "Ghi lời báo từ từng nguồn, bảo đảm giám sát phù hợp và chuyển đánh giá chuyên môn."
    ],
    ans: 3,
    exp: "Khi lời khai của người bệnh và bằng chứng từ gia đình (thư tuyệt mệnh) mâu thuẫn, phải ghi khách quan từng nguồn thông tin, áp dụng biện pháp giám sát an toàn phòng tự hại và hội chẩn tâm thần."
  },
  {
    id: 299,
    ch: 2,
    q: "Sau ra khỏi ICU, dự án ghi “khỏi suy hô hấp” khi SpO₂ ≥94% một lần. Chỉ số thay thế phù hợp hơn?",
    opts: [
      "Chỉ lượng đờm hút được lần cuối.",
      "Mức oxy đang dùng, công thở, tri giác và duy trì đích theo thời gian.",
      "Chỉ một SpO₂ sau tăng FiO₂ bất kỳ.",
      "Chỉ số lần bác sĩ khám trong ngày."
    ],
    ans: 1,
    exp: "Một giá trị SpO₂ ≥ 94% đơn lẻ không phản ánh hồi phục hô hấp nếu người bệnh vẫn cần FiO₂ cao hoặc đang gắng sức nhiều. Chỉ số chuẩn phải kết hợp mức oxy hỗ trợ, công thở, tri giác và sự ổn định theo thời gian."
  },
  {
    id: 300,
    ch: 5,
    q: "Sau đột quỵ, kết quả nuốt và khả năng tự chăm sóc cải thiện nhưng gia đình chưa biết dấu hiệu cần gọi cấp cứu. Kế hoạch xuất viện?",
    opts: [
      "Chỉ cấp tờ hướng dẫn không kiểm tra hiểu.",
      "Dạy tập vận động thay mọi tư vấn cấp cứu.",
      "Ra viện ngay vì chức năng đã cải thiện.",
      "Đánh giá lại khả năng chăm sóc, luyện nhận biết tái phát và chốt đường liên hệ."
    ],
    ans: 3,
    exp: "Chuẩn bị xuất viện an toàn cho người bệnh đột quỵ bắt buộc phải đánh giá năng lực chăm sóc của gia đình, huấn luyện nhận biết sớm dấu hiệu đột quỵ tái phát (FAST) và xác nhận rõ số/địa chỉ liên hệ cấp cứu khi cần."
  }
];

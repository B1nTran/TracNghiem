window.QUIZ_LESSONS = [
  { id: "phan1", name: "Phần I (Câu 1–20)", title: "Hệ thống điện, Thiết bị & Mạch điều khiển", color: "sky" },
  { id: "phan2", name: "Phần I (Câu 21–40)", title: "An toàn điện, Tiết kiệm điện & Tổng hợp", color: "cyan" },
  { id: "phan3", name: "Phần II (Đúng/Sai)", title: "10 câu Trắc nghiệm Đúng / Sai (Bài 8 → Bài 12)", color: "indigo" }
];

window.QUIZ_DATA = [
  // ==================== PHẦN I: TRẮC NGHIỆM NHIỀU LỰA CHỌN (CÂU 1–20) ====================
  {
    id: "cn-q1",
    lessonId: "phan1",
    lessonName: "Phần I (Câu 1–20)",
    type: "mcq",
    numberLabel: "Câu 1",
    question: "Điện áp định mức của lưới điện sinh hoạt một pha trong gia đình ở Việt Nam hiện nay là bao nhiêu?",
    options: {
      A: "110 V.",
      B: "220 V.",
      C: "380 V.",
      D: "24 V."
    },
    answer: "B",
    explanation: "Lưới điện sinh hoạt một pha ở Việt Nam có điện áp định mức là 220 V (tần số 50 Hz)."
  },
  {
    id: "cn-q2",
    lessonId: "phan1",
    lessonName: "Phần I (Câu 1–20)",
    type: "mcq",
    numberLabel: "Câu 2",
    question: "Thành phần nào trong hệ thống điện gia đình có nhiệm vụ đo lường lượng điện năng tiêu thụ của hộ gia đình?",
    options: {
      A: "Aptomat tổng.",
      B: "Ổ cắm điện.",
      C: "Công tơ điện.",
      D: "Cầu dao tổng."
    },
    answer: "C",
    explanation: "Công tơ điện dùng để đo lường lượng điện năng tiêu thụ (tính bằng kWh) của hộ gia đình."
  },
  {
    id: "cn-q3",
    lessonId: "phan1",
    lessonName: "Phần I (Câu 1–20)",
    type: "mcq",
    numberLabel: "Câu 3",
    question: "Trong tủ điện tổng của gia đình, aptomat tổng được lắp đặt ở vị trí nào?",
    options: {
      A: "Sau các aptomat nhánh.",
      B: "Trước các aptomat nhánh và sau công tơ điện.",
      C: "Trực tiếp tại các ổ cắm điện.",
      D: "Trước công tơ điện ngoài cột điện."
    },
    answer: "B",
    explanation: "Aptomat tổng lắp sau công tơ điện và trước các aptomat nhánh để đóng cắt, bảo vệ cho toàn bộ hệ thống điện gia đình."
  },
  {
    id: "cn-q4",
    lessonId: "phan1",
    lessonName: "Phần I (Câu 1–20)",
    type: "mcq",
    numberLabel: "Câu 4",
    question: "Chức năng chính của dây nhánh trong hệ thống điện gia đình là gì?",
    options: {
      A: "Dẫn điện từ lưới điện hạ áp vào công tơ điện.",
      B: "Dẫn điện từ tủ điện tổng đến các tủ điện nhánh hoặc trực tiếp tới các đồ dùng điện.",
      C: "Dẫn điện từ trạm biến áp đến các khu dân cư.",
      D: "Cân bằng pha cho toàn bộ hệ thống điện."
    },
    answer: "B",
    explanation: "Dây nhánh dẫn điện từ tủ điện tổng (sau aptomat nhánh) đến các tủ điện nhánh hoặc trực tiếp tới các tải tiêu thụ."
  },
  {
    id: "cn-q5",
    lessonId: "phan1",
    lessonName: "Phần I (Câu 1–20)",
    type: "mcq",
    numberLabel: "Câu 5",
    question: "Thiết bị nào dưới đây vừa có chức năng đóng cắt mạch điện bằng tay, vừa tự động cắt mạch khi xảy ra sự cố quá tải hoặc ngắn mạch?",
    options: {
      A: "Công tắc hai cực.",
      B: "Cầu dao thường.",
      C: "Aptomat (MCB).",
      D: "Phích cắm điện."
    },
    answer: "C",
    explanation: "Aptomat (MCB) vừa đóng cắt bằng tay, vừa tự động ngắt mạch khi xảy ra quá tải hoặc ngắn mạch."
  },
  {
    id: "cn-q6",
    lessonId: "phan1",
    lessonName: "Phần I (Câu 1–20)",
    type: "mcq",
    numberLabel: "Câu 6",
    question: "Kí hiệu thông số kĩ thuật “220V - 16A” ghi trên vỏ một ổ cắm điện có ý nghĩa gì?",
    options: {
      A: "Điện áp tối thiểu 220V và dòng điện tối thiểu 16A.",
      B: "Điện áp định mức 220V và dòng điện định mức 16A.",
      C: "Công suất tiêu thụ của ổ cắm là 220W trong 16 giờ.",
      D: "Dòng điện ngắn mạch chịu được là 16A."
    },
    answer: "B",
    explanation: "Thông số 220V - 16A cho biết điện áp định mức là 220V và dòng điện định mức tối đa là 16A."
  },
  {
    id: "cn-q7",
    lessonId: "phan1",
    lessonName: "Phần I (Câu 1–20)",
    type: "mcq",
    numberLabel: "Câu 7",
    question: "Dây dẫn điện dùng cho mạch điện trong nhà thường có cấu tạo gồm các phần chính nào?",
    options: {
      A: "Lõi dẫn điện (đồng hoặc nhôm) và vỏ cách điện (PVC hoặc XLPE).",
      B: "Lõi thép chịu lực và lớp sơn chống gỉ.",
      C: "Lõi đồng nguyên chất và lớp vỏ bọc kim loại trần.",
      D: "Sợi thủy tinh dẫn điện và vỏ cao su."
    },
    answer: "A",
    explanation: "Dây dẫn điện dân dụng gồm lõi dẫn điện bằng đồng (hoặc nhôm) và lớp vỏ cách điện bằng nhựa PVC hoặc XLPE."
  },
  {
    id: "cn-q8",
    lessonId: "phan1",
    lessonName: "Phần I (Câu 1–20)",
    type: "mcq",
    numberLabel: "Câu 8",
    question: "Khi lựa chọn tiết diện dây dẫn điện cho một nhánh tải có công suất lớn (như bình nóng lạnh, bếp từ), yếu tố nào là quan trọng nhất?",
    options: {
      A: "Màu sắc của vỏ cách điện.",
      B: "Chiều dài cuộn dây bán tại cửa hàng.",
      C: "Dòng điện tính toán đi qua dây dẫn để tránh quá tải gây cháy nổ.",
      D: "Thương hiệu của ổ cắm điện đi kèm."
    },
    answer: "C",
    explanation: "Tiết diện dây dẫn phải chọn theo dòng điện tính toán để dây không bị quá tải, phát nhiệt quá mức gây cháy nổ."
  },
  {
    id: "cn-q9",
    lessonId: "phan1",
    lessonName: "Phần I (Câu 1–20)",
    type: "mcq",
    numberLabel: "Câu 9",
    question: "Công tơ điện tử so với công tơ điện cơ khí truyền thống có ưu điểm nổi bật nào sau đây?",
    options: {
      A: "Không cần cấp nguồn điện vẫn hoạt động được.",
      B: "Độ chính xác cao, có khả năng truyền dữ liệu đo đếm từ xa và tích hợp nhiều biểu giá.",
      C: "Giá thành rẻ hơn nhiều lần và cấu tạo hoàn toàn bằng bánh răng cơ học.",
      D: "Chỉ đo được dòng điện một chiều."
    },
    answer: "B",
    explanation: "Công tơ điện tử đo chính xác cao, đọc/truyền chỉ số từ xa và hỗ trợ nhiều biểu giá điện."
  },
  {
    id: "cn-q10",
    lessonId: "phan1",
    lessonName: "Phần I (Câu 1–20)",
    type: "mcq",
    numberLabel: "Câu 10",
    question: "Thiết bị bảo vệ chống dòng rò (aptomat chống giật - RCCB) hoạt động dựa trên nguyên lí nào?",
    options: {
      A: "So sánh nhiệt độ của dây pha và dây trung tính.",
      B: "So sánh sự chênh lệch dòng điện đi vào (dây pha) và dòng điện đi ra (dây trung tính).",
      C: "Đo điện áp rơi trên thiết bị tiêu thụ.",
      D: "Đếm số lần bật tắt của công tắc trong ngày."
    },
    answer: "B",
    explanation: "RCCB phát hiện dòng rò bằng cách so sánh chênh lệch dòng điện giữa dây pha và dây trung tính; khi vượt ngưỡng an toàn sẽ tự ngắt mạch."
  },
  {
    id: "cn-q11",
    lessonId: "phan1",
    lessonName: "Phần I (Câu 1–20)",
    type: "mcq",
    numberLabel: "Câu 11",
    question: "Trong sơ đồ nguyên lí của mạch điện điều khiển, các phần tử được vẽ như thế nào?",
    options: {
      A: "Theo đúng vị trí lắp đặt thực tế trên tường nhà.",
      B: "Chỉ thể hiện mối liên hệ về điện giữa các phần tử mà không quan tâm đến vị trí lắp đặt thực tế.",
      C: "Vẽ kèm theo kích thước chiều dài dây dẫn thực tế.",
      D: "Vẽ tách rời từng thiết bị không có đường nối dây."
    },
    answer: "B",
    explanation: "Sơ đồ nguyên lí chỉ biểu thị mối liên hệ về điện giữa các phần tử để phân tích nguyên lí làm việc, không phụ thuộc vị trí lắp đặt thực tế."
  },
  {
    id: "cn-q12",
    lessonId: "phan1",
    lessonName: "Phần I (Câu 1–20)",
    type: "mcq",
    numberLabel: "Câu 12",
    question: "Sơ đồ lắp đặt mạch điện dùng để làm gì?",
    options: {
      A: "Phân tích nguyên lí làm việc của mạch điện.",
      B: "Tính toán công suất tiêu thụ của toàn bộ ngôi nhà.",
      C: "Xác định vị trí lắp đặt các thiết bị, đồ dùng điện và cách đi dây thực tế.",
      D: "Kiểm tra chất lượng cách điện của dây dẫn."
    },
    answer: "C",
    explanation: "Sơ đồ lắp đặt thể hiện vị trí lắp đặt thiết bị, cách đi dây thực tế và dùng để dự trù vật liệu, thi công lắp đặt."
  },
  {
    id: "cn-q13",
    lessonId: "phan1",
    lessonName: "Phần I (Câu 1–20)",
    type: "mcq",
    numberLabel: "Câu 13",
    question: "Để điều khiển một bóng đèn từ hai vị trí khác nhau (ví dụ ở đầu cầu thang và cuối cầu thang), ta cần sử dụng loại công tắc nào?",
    options: {
      A: "Hai công tắc hai cực.",
      B: "Hai công tắc ba cực.",
      C: "Một công tắc hai cực và một nút nhấn.",
      D: "Một aptomat hai cực."
    },
    answer: "B",
    explanation: "Mạch đèn cầu thang (điều khiển 1 đèn từ 2 vị trí) sử dụng hai công tắc ba cực."
  },
  {
    id: "cn-q14",
    lessonId: "phan1",
    lessonName: "Phần I (Câu 1–20)",
    type: "mcq",
    numberLabel: "Câu 14",
    question: "Trong mạch điện chiếu sáng cơ bản, công tắc điều khiển phải được mắc nối tiếp với dây nào để đảm bảo an toàn khi sửa chữa bóng đèn?",
    options: {
      A: "Dây trung tính (N).",
      B: "Dây tiếp địa (PE).",
      C: "Dây pha (L).",
      D: "Mắc song song với cả dây pha và dây trung tính."
    },
    answer: "C",
    explanation: "Công tắc phải mắc nối tiếp trên dây pha (L) để khi tắt công tắc, nguồn điện tới bóng đèn bị ngắt hoàn toàn, đảm bảo an toàn."
  },
  {
    id: "cn-q15",
    lessonId: "phan1",
    lessonName: "Phần I (Câu 1–20)",
    type: "mcq",
    numberLabel: "Câu 15",
    question: "Bước đầu tiên trong quy trình thiết kế mạch điện điều khiển trong gia đình là gì?",
    options: {
      A: "Lắp đặt các thiết bị lên bảng điện.",
      B: "Dự trù vật liệu và thiết bị cần thiết.",
      C: "Xác định nhiệm vụ và yêu cầu của mạch điện.",
      D: "Vẽ sơ đồ lắp đặt mạch điện."
    },
    answer: "C",
    explanation: "Quy trình thiết kế mạch điện bắt đầu từ việc xác định nhiệm vụ và yêu cầu của mạch, rồi lập sơ đồ nguyên lí, sơ đồ lắp đặt, dự trù vật liệu."
  },
  {
    id: "cn-q16",
    lessonId: "phan1",
    lessonName: "Phần I (Câu 1–20)",
    type: "mcq",
    numberLabel: "Câu 16",
    question: "Khi lập bảng dự trù vật liệu cho mạch điện 1 công tắc điều khiển 1 đèn, thiết bị nào sau đây KHÔNG cần thiết?",
    options: {
      A: "Bóng đèn và đui đèn.",
      B: "Công tắc hai cực.",
      C: "Công tắc ba cực.",
      D: "Dây dẫn điện và bảng điện."
    },
    answer: "C",
    explanation: "Mạch 1 công tắc điều khiển 1 đèn chỉ cần dùng công tắc hai cực, không cần công tắc ba cực."
  },
  {
    id: "cn-q17",
    lessonId: "phan1",
    lessonName: "Phần I (Câu 1–20)",
    type: "mcq",
    numberLabel: "Câu 17",
    question: "Tại sao khi nối dây dẫn điện vào các cực của công tắc hoặc ổ cắm cần phải làm sạch lớp cách điện và vặn chặt vít?",
    options: {
      A: "Để tăng tính thẩm mỹ bên trong hộp âm tường.",
      B: "Để giảm điện trở tiếp xúc, tránh hiện tượng đánh lửa và phát nhiệt gây cháy.",
      C: "Để dòng điện chạy qua nhanh hơn bình thường.",
      D: "Để tiết kiệm chiều dài dây dẫn."
    },
    answer: "B",
    explanation: "Mối nối sạch và chặt giúp giảm điện trở tiếp xúc, tránh lỏng lẻo gây phóng tia lửa điện, phát nhiệt và cháy nổ."
  },
  {
    id: "cn-q18",
    lessonId: "phan1",
    lessonName: "Phần I (Câu 1–20)",
    type: "mcq",
    numberLabel: "Câu 18",
    question: "Sau khi lắp đặt hoàn chỉnh mạch điện điều khiển, thao tác nào phải được thực hiện trước khi đóng điện vận hành thử?",
    options: {
      A: "Dùng tay chạm trực tiếp vào đầu dây để kiểm tra độ chắc chắn.",
      B: "Kiểm tra thông mạch, kiểm tra cách điện giữa các dây và đảm bảo đúng sơ đồ thiết kế.",
      C: "Bật tất cả các thiết bị công suất lớn cùng một lúc.",
      D: "Tháo bỏ lớp vỏ cách điện ở các mối nối để dễ quan sát."
    },
    answer: "B",
    explanation: "Trước khi cấp điện vận hành thử, bắt buộc phải kiểm tra đúng sơ đồ, kiểm tra thông mạch và kiểm tra cách điện (chống ngắn mạch)."
  },
  {
    id: "cn-q19",
    lessonId: "phan1",
    lessonName: "Phần I (Câu 1–20)",
    type: "mcq",
    numberLabel: "Câu 19",
    question: "Tai nạn điện giật xảy ra chủ yếu do nguyên nhân nào dưới đây?",
    options: {
      A: "Dòng điện chạy qua cơ thể người khi tiếp xúc với vật mang điện hoặc phần tử có điện áp.",
      B: "Đứng gần các thiết bị điện đang tắt hoàn toàn.",
      C: "Sử dụng các thiết bị điện có vỏ bằng nhựa cách điện tốt.",
      D: "Lắp đặt hệ thống chiếu sáng bằng đèn LED."
    },
    answer: "A",
    explanation: "Điện giật xảy ra khi có dòng điện chạy qua cơ thể người do tiếp xúc trực tiếp hoặc gián tiếp với phần mang điện."
  },
  {
    id: "cn-q20",
    lessonId: "phan1",
    lessonName: "Phần I (Câu 1–20)",
    type: "mcq",
    numberLabel: "Câu 20",
    question: "Trường hợp nào sau đây là chạm điện gián tiếp?",
    options: {
      A: "Chạm tay trực tiếp vào lõi dây pha đang bị tróc vỏ cách điện.",
      B: "Chạm tay vào vỏ kim loại của máy giặt bị rò điện do hỏng lớp cách điện bên trong.",
      C: "Cầm que kim loại chọc vào lỗ ổ cắm điện.",
      D: "Sửa chữa đường dây điện hạ áp khi chưa cắt nguồn."
    },
    answer: "B",
    explanation: "Chạm gián tiếp là chạm vào phần vỏ kim loại (bình thường không mang điện) bị rò điện do hư hỏng lớp cách điện."
  },

  // ==================== PHẦN I: TRẮC NGHIỆM NHIỀU LỰA CHỌN (CÂU 21–40) ====================
  {
    id: "cn-q21",
    lessonId: "phan2",
    lessonName: "Phần I (Câu 21–40)",
    type: "mcq",
    numberLabel: "Câu 21",
    question: "Mục đích của việc nối đất bảo vệ (tiếp địa) cho các thiết bị điện có vỏ bằng kim loại như bình nóng lạnh, tủ lạnh, máy giặt là gì?",
    options: {
      A: "Giúp thiết bị hoạt động với công suất lớn hơn.",
      B: "Dẫn dòng điện rò xuống đất, giảm điện áp trên vỏ thiết bị xuống mức an toàn cho người chạm vào.",
      C: "Giảm lượng điện năng tiêu thụ hàng tháng của thiết bị.",
      D: "Thay thế hoàn toàn cho dây trung tính của lưới điện."
    },
    answer: "B",
    explanation: "Nối đất bảo vệ (PE) dẫn dòng rò từ vỏ kim loại xuống đất, giảm điện áp tiếp xúc xuống mức an toàn cho người sử dụng."
  },
  {
    id: "cn-q22",
    lessonId: "phan2",
    lessonName: "Phần I (Câu 21–40)",
    type: "mcq",
    numberLabel: "Câu 22",
    question: "Dây nối đất bảo vệ (PE) theo tiêu chuẩn quốc tế thường có màu sắc như thế nào?",
    options: {
      A: "Màu đỏ tươi.",
      B: "Màu đen tuyền.",
      C: "Màu xanh lá sọc vàng.",
      D: "Màu trắng hoặc xám."
    },
    answer: "C",
    explanation: "Theo tiêu chuẩn quốc tế (IEC), dây nối đất bảo vệ (PE) có màu xanh lá sọc vàng."
  },
  {
    id: "cn-q23",
    lessonId: "phan2",
    lessonName: "Phần I (Câu 21–40)",
    type: "mcq",
    numberLabel: "Câu 23",
    question: "Khi phát hiện có người bị điện giật do chạm vào dây dẫn điện hạ áp trong nhà, hành động đầu tiên cần làm là gì?",
    options: {
      A: "Chạy tới dùng tay không kéo nạn nhân ra khỏi dây điện.",
      B: "Ngắt ngay nguồn điện (cắt aptomat, rút phích cắm) hoặc dùng vật cách điện khô (gậy gỗ khô, nhựa) gạt dây điện ra khỏi nạn nhân.",
      C: "Dội nước trực tiếp vào người nạn nhân để hạ nhiệt.",
      D: "Gọi điện thoại hỏi ý kiến người thân trước khi làm bất cứ việc gì."
    },
    answer: "B",
    explanation: "Ưu tiên số 1 là tách nạn nhân khỏi nguồn điện an toàn (ngắt aptomat/rút phích cắm hoặc dùng vật cách điện khô), tuyệt đối không dùng tay không."
  },
  {
    id: "cn-q24",
    lessonId: "phan2",
    lessonName: "Phần I (Câu 21–40)",
    type: "mcq",
    numberLabel: "Câu 24",
    question: "Khoảng cách an toàn tối thiểu theo chiều ngang từ dây dẫn điện trần của lưới điện cao áp 22 kV đến điểm gần nhất của nhà ở là bao nhiêu (theo quy định hành lang bảo vệ an toàn lưới điện cao áp)?",
    options: {
      A: "0,5 m.",
      B: "2,0 m.",
      C: "10,0 m.",
      D: "0,1 m."
    },
    answer: "B",
    explanation: "Theo quy định hành lang bảo vệ an toàn lưới điện cao áp, với điện áp 22 kV (dây trần), khoảng cách an toàn tối thiểu theo chiều ngang là 2,0 m."
  },
  {
    id: "cn-q25",
    lessonId: "phan2",
    lessonName: "Phần I (Câu 21–40)",
    type: "mcq",
    numberLabel: "Câu 25",
    question: "Dụng cụ bảo vệ an toàn điện nào sau đây thuộc nhóm dụng cụ cách điện cá nhân khi thao tác sửa chữa điện?",
    options: {
      A: "Kìm bọc nhựa cách điện, găng tay cao su cách điện, ủng cách điện.",
      B: "Thang nhôm, kìm sắt trần, giày vải thông thường.",
      C: "Bút thử điện bị nứt vỏ nhựa.",
      D: "Tua vít cán kim loại."
    },
    answer: "A",
    explanation: "Kìm bọc cách điện, găng tay cao su cách điện và ủng cách điện là các dụng cụ bảo vệ cá nhân khi sửa chữa điện."
  },
  {
    id: "cn-q26",
    lessonId: "phan2",
    lessonName: "Phần I (Câu 21–40)",
    type: "mcq",
    numberLabel: "Câu 26",
    question: "Bút thử điện hoạt động dựa trên hiện tượng nào để báo hiệu có điện áp tại điểm kiểm tra?",
    options: {
      A: "Đèn báo (thường là đèn neon hoặc LED) phát sáng khi có dòng điện rất nhỏ đi qua điện trở hạn dòng và cơ thể người xuống đất.",
      B: "Phát ra âm thanh báo động lớn khi chạm vào dây trung tính.",
      C: "Làm nóng đầu kim loại của bút thử điện.",
      D: "Hút chặt vào dây dẫn bằng từ trường."
    },
    answer: "A",
    explanation: "Khi chạm đầu bút vào dây pha và đặt ngón tay lên nắp kim loại, một dòng điện rất nhỏ đi qua điện trở hạn dòng, làm sáng đèn neon/LED rồi qua người xuống đất."
  },
  {
    id: "cn-q27",
    lessonId: "phan2",
    lessonName: "Phần I (Câu 21–40)",
    type: "mcq",
    numberLabel: "Câu 27",
    question: "Tại sao không nên sử dụng nhiều thiết bị có công suất lớn (bếp từ, ấm siêu tốc, lò vi sóng) cắm chung vào một ổ cắm điện nối dài?",
    options: {
      A: "Làm giảm tuổi thọ của các nút bấm trên thiết bị.",
      B: "Tổng dòng điện tiêu thụ vượt quá dòng điện định mức của ổ cắm và dây dẫn, gây quá tải, nóng chảy và cháy nổ.",
      C: "Khiến các thiết bị chạy chậm hơn bình thường.",
      D: "Làm sai lệch chỉ số hiển thị trên công tơ điện."
    },
    answer: "B",
    explanation: "Cắm chung nhiều tải công suất lớn làm tổng dòng điện vượt quá dòng định mức của ổ cắm và dây dẫn, dễ gây quá tải, nóng chảy vỏ và cháy nổ."
  },
  {
    id: "cn-q28",
    lessonId: "phan2",
    lessonName: "Phần I (Câu 21–40)",
    type: "mcq",
    numberLabel: "Câu 28",
    question: "Biện pháp nào sau đây giúp tiết kiệm điện năng hiệu quả nhất trong sinh hoạt gia đình?",
    options: {
      A: "Bật điều hòa ở nhiệt độ 16°C và mở hé cửa sổ cho thoáng khí.",
      B: "Tắt hoàn toàn các thiết bị điện khi không sử dụng, tận dụng ánh sáng và gió tự nhiên.",
      C: "Sử dụng đèn sợi đốt thay thế toàn bộ đèn LED trong nhà.",
      D: "Để tivi và máy tính ở chế độ chờ (Standby) suốt cả ngày."
    },
    answer: "B",
    explanation: "Tắt hẳn thiết bị khi không dùng và tận dụng ánh sáng, gió tự nhiên giúp giảm tối đa điện năng lãng phí."
  },
  {
    id: "cn-q29",
    lessonId: "phan2",
    lessonName: "Phần I (Câu 21–40)",
    type: "mcq",
    numberLabel: "Câu 29",
    question: "Nhãn năng lượng dán trên các thiết bị điện gia dụng (như tủ lạnh, máy giặt, điều hòa) có số sao càng nhiều (tối đa 5 sao) thì thể hiện điều gì?",
    options: {
      A: "Thiết bị có giá bán cao nhất thị trường.",
      B: "Thiết bị có hiệu suất năng lượng cao, tiết kiệm điện hơn so với các sản phẩm cùng loại có ít sao hơn.",
      C: "Thiết bị tiêu thụ nhiều điện năng nhất.",
      D: "Thiết bị được bảo hành trong thời gian 5 năm."
    },
    answer: "B",
    explanation: "Nhãn năng lượng càng nhiều sao (tối đa 5 sao) chứng tỏ thiết bị có hiệu suất sử dụng năng lượng càng cao và tiết kiệm điện hơn."
  },
  {
    id: "cn-q30",
    lessonId: "phan2",
    lessonName: "Phần I (Câu 21–40)",
    type: "mcq",
    numberLabel: "Câu 30",
    question: "Công nghệ biến tần (Inverter) ứng dụng trên máy điều hòa không khí và tủ lạnh giúp tiết kiệm điện bằng cách nào?",
    options: {
      A: "Ngắt hoàn toàn nguồn điện sau mỗi 5 phút hoạt động.",
      B: "Điều chỉnh linh hoạt tốc độ quay của máy nén theo nhu cầu làm lạnh thực tế, tránh việc bật/tắt liên tục gây hao phí điện năng khởi động.",
      C: "Giảm điện áp lưới từ 220V xuống 110V.",
      D: "Chỉ sử dụng quạt gió mà không chạy máy nén."
    },
    answer: "B",
    explanation: "Inverter thay đổi tần số để điều chỉnh linh hoạt tốc độ máy nén theo nhu cầu làm lạnh, tránh đóng/ngắt liên tục gây tốn điện khởi động."
  },
  {
    id: "cn-q31",
    lessonId: "phan2",
    lessonName: "Phần I (Câu 21–40)",
    type: "mcq",
    numberLabel: "Câu 31",
    question: "Một bóng đèn LED có công suất định mức P = 20 W, sử dụng trung bình 5 giờ mỗi ngày. Điện năng tiêu thụ của bóng đèn này trong 30 ngày là bao nhiêu?",
    options: {
      A: "3 kWh.",
      B: "30 kWh.",
      C: "300 kWh.",
      D: "0,3 kWh."
    },
    answer: "A",
    explanation: "Đổi P = 20 W = 0,02 kW; tổng thời gian t = 5 × 30 = 150 giờ → A = P × t = 0,02 × 150 = 3 kWh."
  },
  {
    id: "cn-q32",
    lessonId: "phan2",
    lessonName: "Phần I (Câu 21–40)",
    type: "mcq",
    numberLabel: "Câu 32",
    question: "Một gia đình sử dụng một bình nóng lạnh công suất 2500 W trong thời gian 30 phút mỗi ngày. Lượng điện năng tiêu thụ của bình nóng lạnh trong 1 ngày là:",
    options: {
      A: "1,25 kWh.",
      B: "75 kWh.",
      C: "2,5 kWh.",
      D: "0,5 kWh."
    },
    answer: "A",
    explanation: "Đổi P = 2500 W = 2,5 kW; t = 30 phút = 0,5 giờ → A = 2,5 × 0,5 = 1,25 kWh."
  },
  {
    id: "cn-q33",
    lessonId: "phan2",
    lessonName: "Phần I (Câu 21–40)",
    type: "mcq",
    numberLabel: "Câu 33",
    question: "Đơn vị đo điện năng tiêu thụ thường dùng để tính tiền điện sinh hoạt hàng tháng là gì?",
    options: {
      A: "Oát (W).",
      B: "Vôn (V).",
      C: "Kilôoát giờ (kWh).",
      D: "Ampe (A)."
    },
    answer: "C",
    explanation: "Điện năng tiêu thụ sinh hoạt được đo và tính tiền theo đơn vị Kilôoát giờ (kWh, thường gọi là 1 số điện)."
  },
  {
    id: "cn-q34",
    lessonId: "phan2",
    lessonName: "Phần I (Câu 21–40)",
    type: "mcq",
    numberLabel: "Câu 34",
    question: "Khi sử dụng tủ lạnh, thói quen nào sau đây gây lãng phí điện năng?",
    options: {
      A: "Đặt tủ lạnh ở nơi thoáng mát, cách tường ít nhất 10 cm để tản nhiệt tốt.",
      B: "Mở cửa tủ lạnh quá lâu hoặc mở nhiều lần không cần thiết, cho thức ăn còn nóng vào tủ.",
      C: "Điều chỉnh nhiệt độ ngăn mát ở mức 3°C – 5°C.",
      D: "Thường xuyên vệ sinh gioăng cao su cửa tủ để đảm bảo độ kín."
    },
    answer: "B",
    explanation: "Mở cửa tủ lâu/nhiều lần và cho đồ ăn nóng vào làm thất thoát hơi lạnh, khiến máy nén phải chạy liên tục, gây tốn điện."
  },
  {
    id: "cn-q35",
    lessonId: "phan2",
    lessonName: "Phần I (Câu 21–40)",
    type: "mcq",
    numberLabel: "Câu 35",
    question: "Trong hệ thống điện gia đình, việc chia tải thành nhiều nhánh riêng biệt (nhánh chiếu sáng, nhánh ổ cắm, nhánh điều hòa, nhánh bếp) mang lại lợi ích gì?",
    options: {
      A: "Tăng tổng công suất tiêu thụ của gia đình.",
      B: "Thuận tiện cho việc vận hành, bảo trì, sửa chữa từng khu vực mà không làm mất điện toàn bộ ngôi nhà.",
      C: "Giảm số lượng dây dẫn cần mua.",
      D: "Không cần sử dụng aptomat tổng nữa."
    },
    answer: "B",
    explanation: "Chia tải thành nhiều nhánh giúp dễ quản lí, vận hành và sửa chữa từng khu vực riêng lẻ mà không làm mất điện toàn nhà."
  },
  {
    id: "cn-q36",
    lessonId: "phan2",
    lessonName: "Phần I (Câu 21–40)",
    type: "mcq",
    numberLabel: "Câu 36",
    question: "Aptomat chống giật kết hợp bảo vệ quá tải và ngắn mạch được kí hiệu là gì?",
    options: {
      A: "MCB.",
      B: "MCCB.",
      C: "RCBO.",
      D: "ELCB."
    },
    answer: "C",
    explanation: "RCBO (Residual Current Breaker with Overcurrent) tích hợp cả chức năng chống dòng rò (chống giật) và bảo vệ quá tải, ngắn mạch."
  },
  {
    id: "cn-q37",
    lessonId: "phan2",
    lessonName: "Phần I (Câu 21–40)",
    type: "mcq",
    numberLabel: "Câu 37",
    question: "Khi vẽ sơ đồ lắp đặt mạch điện hai công tắc ba cực điều khiển một đèn, cực động (cực chung) của công tắc thứ nhất được nối với bộ phận nào?",
    options: {
      A: "Dây trung tính (N).",
      B: "Dây pha (L) từ nguồn điện (sau thiết bị bảo vệ).",
      C: "Hai cực tĩnh của công tắc thứ hai.",
      D: "Đui đèn."
    },
    answer: "B",
    explanation: "Trong mạch đèn cầu thang, cực động (cực chung) công tắc thứ nhất nối với dây pha (L) sau thiết bị bảo vệ; cực động công tắc thứ hai nối tới đèn."
  },
  {
    id: "cn-q38",
    lessonId: "phan2",
    lessonName: "Phần I (Câu 21–40)",
    type: "mcq",
    numberLabel: "Câu 38",
    question: "Ở mạch điện hai công tắc ba cực điều khiển một đèn, hai cực tĩnh của công tắc thứ nhất được nối với bộ phận nào?",
    options: {
      A: "Nối trực tiếp với nguồn điện 220V.",
      B: "Nối tương ứng với hai cực tĩnh của công tắc thứ hai.",
      C: "Nối với vỏ kim loại của bảng điện.",
      D: "Nối chung vào một đầu của bóng đèn."
    },
    answer: "B",
    explanation: "Hai cực tĩnh của công tắc ba cực thứ nhất được nối tương ứng với hai cực tĩnh của công tắc ba cực thứ hai."
  },
  {
    id: "cn-q39",
    lessonId: "phan2",
    lessonName: "Phần I (Câu 21–40)",
    type: "mcq",
    numberLabel: "Câu 39",
    question: "Hành vi nào dưới đây vi phạm quy định về an toàn điện trong mùa mưa bão?",
    options: {
      A: "Ngắt aptomat tổng khi nhà có dấu hiệu bị ngập nước.",
      B: "Trú mưa dưới gốc cây to ngay sát đường dây điện cao áp hoặc cột điện.",
      C: "Tránh xa các dây dẫn điện bị đứt rơi xuống đường.",
      D: "Báo ngay cho cơ quan điện lực khi phát hiện cột điện bị nghiêng đổ."
    },
    answer: "B",
    explanation: "Trú mưa dưới gốc cây to sát đường dây cao áp hoặc cột điện cực kì nguy hiểm do nguy cơ sét đánh, phóng điện hoặc cây/dây điện đổ gãy."
  },
  {
    id: "cn-q40",
    lessonId: "phan2",
    lessonName: "Phần I (Câu 21–40)",
    type: "mcq",
    numberLabel: "Câu 40",
    question: "Một hộ gia đình trong tháng tiêu thụ hết 150 kWh điện năng. Biết giá điện tính theo bậc thang như sau: Bậc 1 (0 – 50 kWh) giá 1.806 đồng/kWh; Bậc 2 (51 – 100 kWh) giá 1.866 đồng/kWh; Bậc 3 (101 – 200 kWh) giá 2.167 đồng/kWh. Tổng số tiền điện chưa tính thuế VAT của gia đình này là bao nhiêu?",
    options: {
      A: "291.950 đồng.",
      B: "325.050 đồng.",
      C: "270.900 đồng.",
      D: "279.900 đồng."
    },
    answer: "A",
    explanation: "Bậc 1: 50 × 1.806 = 90.300 đ; Bậc 2: 50 × 1.866 = 93.300 đ; Bậc 3: 50 × 2.167 = 108.350 đ → Tổng = 90.300 + 93.300 + 108.350 = 291.950 đồng."
  },

  // ==================== PHẦN II: CÂU HỎI TRẮC NGHIỆM ĐÚNG / SAI (10 CÂU) ====================
  {
    id: "cn-tf1",
    lessonId: "phan3",
    lessonName: "Phần II (Đúng/Sai)",
    type: "tf",
    numberLabel: "Câu 1 (Đúng/Sai)",
    question: "Khi tìm hiểu về cấu trúc chung của hệ thống điện trong gia đình (Bài 8), một học sinh đưa ra các nhận định sau:",
    statements: [
      { key: "a", text: "Nguồn điện cung cấp cho hệ thống điện gia đình được lấy trực tiếp từ lưới điện phân phối hạ áp 220/380 V.", answer: true },
      { key: "b", text: "Tủ điện tổng có nhiệm vụ tiếp nhận điện từ công tơ điện và phân phối đến các tủ điện nhánh hoặc các tải tiêu thụ thông qua các thiết bị đóng cắt, bảo vệ.", answer: true },
      { key: "c", text: "Trong gia đình, tất cả các thiết bị như đèn chiếu sáng, ổ cắm và bình nóng lạnh đều phải mắc nối tiếp với nhau để đảm bảo cùng dòng điện định mức.", answer: false },
      { key: "d", text: "Việc phân chia hệ thống điện thành các nhánh riêng biệt giúp thuận tiện cho việc quản lí, vận hành và sửa chữa khi có sự cố cục bộ.", answer: true }
    ],
    explanation: "a) Đúng. b) Đúng. c) Sai: Các đồ dùng điện trong gia đình phải mắc song song để hoạt động độc lập và nhận đúng điện áp định mức 220V. d) Đúng."
  },
  {
    id: "cn-tf2",
    lessonId: "phan3",
    lessonName: "Phần II (Đúng/Sai)",
    type: "tf",
    numberLabel: "Câu 2 (Đúng/Sai)",
    question: "Quan sát thông số kĩ thuật ghi trên vỏ một thiết bị điện và tìm hiểu về thiết bị trong hệ thống điện gia đình (Bài 9):",
    statements: [
      { key: "a", text: "Công tơ điện là thiết bị dùng để đo công suất tức thời của các đồ dùng điện trong gia đình.", answer: false },
      { key: "b", text: "Aptomat (MCB) có khả năng tự động cắt mạch điện khi xảy ra hiện tượng quá tải hoặc ngắn mạch.", answer: true },
      { key: "c", text: "Khi chọn aptomat bảo vệ cho một nhánh tải, dòng điện định mức của aptomat nên chọn bằng hoặc lớn hơn một chút so với dòng điện tính toán của nhánh đó.", answer: true },
      { key: "d", text: "Công tơ điện tử thông minh có ưu điểm là độ chính xác cao, có khả năng kết nối và truyền dữ liệu đo đếm từ xa về trung tâm quản lí.", answer: true }
    ],
    explanation: "a) Sai: Công tơ điện dùng để đo điện năng tiêu thụ (tính bằng kWh), không phải đo công suất tức thời. b) Đúng. c) Đúng. d) Đúng."
  },
  {
    id: "cn-tf3",
    lessonId: "phan3",
    lessonName: "Phần II (Đúng/Sai)",
    type: "tf",
    numberLabel: "Câu 3 (Đúng/Sai)",
    question: "Về việc lựa chọn dây dẫn điện và thiết bị lấy điện trong gia đình (Bài 9):",
    statements: [
      { key: "a", text: "Dây dẫn điện dùng trong nhà thường có lõi làm bằng đồng hoặc nhôm, bên ngoài bọc lớp cách điện bằng nhựa PVC hoặc XLPE.", answer: true },
      { key: "b", text: "Tiết diện dây dẫn điện cần được lựa chọn dựa trên dòng điện chạy qua dây để tránh hiện tượng phát nhiệt quá mức gây cháy nổ.", answer: true },
      { key: "c", text: "Ổ cắm điện có ghi thông số 250V - 10A có thể dùng an toàn cho một bếp từ đơn có công suất 2800W hoạt động liên tục ở điện áp 220V.", answer: false },
      { key: "d", text: "Dây trung tính (N) và dây pha (L) trong hệ thống điện một pha luôn có cùng điện thế so với đất.", answer: false }
    ],
    explanation: "a) Đúng. b) Đúng. c) Sai: Bếp từ 2800W cần dòng I = 2800/220 ≈ 12,73A > 10A, vượt định mức ổ cắm gây quá tải. d) Sai: Dây pha có điện áp 220V so với đất, còn dây trung tính có điện thế xấp xỉ 0V so với đất."
  },
  {
    id: "cn-tf4",
    lessonId: "phan3",
    lessonName: "Phần II (Đúng/Sai)",
    type: "tf",
    numberLabel: "Câu 4 (Đúng/Sai)",
    question: "Khi thực hiện thiết kế và vẽ sơ đồ mạch điện điều khiển trong gia đình (Bài 10):",
    statements: [
      { key: "a", text: "Sơ đồ nguyên lí chỉ thể hiện mối liên hệ về điện giữa các phần tử trong mạch mà không quan tâm đến vị trí lắp đặt thực tế của chúng.", answer: true },
      { key: "b", text: "Sơ đồ lắp đặt dùng để dự trù vật liệu, xác định vị trí lắp đặt thiết bị và cách đi dây thực tế trên tường nhà.", answer: true },
      { key: "c", text: "Trong mạch điện chiếu sáng cơ bản, công tắc điều khiển phải được mắc nối tiếp trên dây trung tính (N) để tiết kiệm dây dẫn.", answer: false },
      { key: "d", text: "Quy trình thiết kế mạch điện bắt đầu từ việc xác định nhiệm vụ của mạch, sau đó lập sơ đồ nguyên lí, sơ đồ lắp đặt, dự trù vật liệu rồi mới tiến hành lắp đặt.", answer: true }
    ],
    explanation: "a) Đúng. b) Đúng. c) Sai: Công tắc phải mắc trên dây pha (L) để ngắt hoàn toàn nguồn điện tới đèn khi tắt, đảm bảo an toàn khi sửa chữa. d) Đúng."
  },
  {
    id: "cn-tf5",
    lessonId: "phan3",
    lessonName: "Phần II (Đúng/Sai)",
    type: "tf",
    numberLabel: "Câu 5 (Đúng/Sai)",
    question: "Một nhóm học sinh lắp đặt mạch điện hai công tắc ba cực điều khiển một bóng đèn cho khu vực cầu thang (Bài 10):",
    statements: [
      { key: "a", text: "Mỗi công tắc ba cực có cấu tạo gồm 1 cực động (cực chung) và 2 cực tĩnh.", answer: true },
      { key: "b", text: "Hai cực tĩnh của công tắc thứ nhất được nối trực tiếp với hai cực tĩnh của công tắc thứ hai.", answer: true },
      { key: "c", text: "Mạch điện này chỉ cho phép bật đèn ở tầng dưới và tắt đèn ở tầng trên, không thể bật và tắt tại cùng một tầng.", answer: false },
      { key: "d", text: "Sau khi lắp đặt xong, cần dùng đồng hồ vạn năng kiểm tra thông mạch và kiểm tra cách điện trước khi đóng nguồn điện vận hành thử.", answer: true }
    ],
    explanation: "a) Đúng. b) Đúng. c) Sai: Mạch cầu thang cho phép bật và tắt đèn độc lập tại cả hai vị trí ở bất kì trạng thái nào. d) Đúng."
  },
  {
    id: "cn-tf6",
    lessonId: "phan3",
    lessonName: "Phần II (Đúng/Sai)",
    type: "tf",
    numberLabel: "Câu 6 (Đúng/Sai)",
    question: "Khi phân tích các nguyên nhân gây tai nạn điện và tác hại của dòng điện đối với cơ thể người (Bài 11):",
    statements: [
      { key: "a", text: "Chạm gián tiếp là hiện tượng người chạm vào vỏ kim loại của thiết bị điện bị rò điện do hỏng lớp cách điện bên trong.", answer: true },
      { key: "b", text: "Dòng điện xoay chiều tần số công nghiệp 50Hz - 60Hz gây nguy hiểm cho hệ thần kinh và tim mạch cao hơn dòng điện một chiều có cùng trị số điện áp.", answer: true },
      { key: "c", text: "Khi cơ thể người ở trạng thái ẩm ướt (tay ướt, chân đi trần trên nền ẩm), điện trở cơ thể tăng lên rất cao nên khó bị điện giật hơn.", answer: false },
      { key: "d", text: "Vi phạm khoảng cách an toàn với lưới điện cao áp có thể dẫn đến hiện tượng phóng điện qua không khí gây tai nạn chết người dù chưa chạm trực tiếp vào dây dẫn.", answer: true }
    ],
    explanation: "a) Đúng. b) Đúng. c) Sai: Khi cơ thể ẩm ướt, điện trở cơ thể giảm mạnh, làm dòng điện qua người tăng cao nên rất dễ bị điện giật nặng. d) Đúng."
  },
  {
    id: "cn-tf7",
    lessonId: "phan3",
    lessonName: "Phần II (Đúng/Sai)",
    type: "tf",
    numberLabel: "Câu 7 (Đúng/Sai)",
    question: "Về các biện pháp kĩ thuật bảo vệ an toàn điện trong gia đình (Bài 11):",
    statements: [
      { key: "a", text: "Nối đất bảo vệ (dây PE) giúp dẫn dòng điện rò từ vỏ kim loại của thiết bị xuống đất, giảm điện áp trên vỏ thiết bị xuống mức an toàn.", answer: true },
      { key: "b", text: "Aptomat chống dòng rò (RCCB/RCBO) hoạt động dựa trên nguyên lí phát hiện sự chênh lệch dòng điện giữa dây pha và dây trung tính.", answer: true },
      { key: "c", text: "Khi thấy có người bị điện giật do chạm vào dây dẫn hạ áp, cần nhanh chóng dùng tay không kéo nạn nhân ra khỏi vùng nguy hiểm.", answer: false },
      { key: "d", text: "Sử dụng bút thử điện để kiểm tra sự có mặt của điện áp trước khi sửa chữa các thiết bị điện là thói quen an toàn bắt buộc.", answer: true }
    ],
    explanation: "a) Đúng. b) Đúng. c) Sai: Tuyệt đối không dùng tay không kéo nạn nhân vì sẽ bị điện giật theo; phải ngắt nguồn điện hoặc dùng vật cách điện khô gạt dây điện ra. d) Đúng."
  },
  {
    id: "cn-tf8",
    lessonId: "phan3",
    lessonName: "Phần II (Đúng/Sai)",
    type: "tf",
    numberLabel: "Câu 8 (Đúng/Sai)",
    question: "Gia đình bạn An vừa lắp đặt thêm một bình nóng lạnh có thông số 220V - 2500W và một máy giặt vỏ kim loại (Bài 9 & Bài 11):",
    statements: [
      { key: "a", text: "Dòng điện định mức của bình nóng lạnh khi hoạt động ở điện áp 220V xấp xỉ 11,36 A.", answer: true },
      { key: "b", text: "Nên lắp đặt riêng một aptomat chống giật (RCBO) cho nhánh cấp điện của bình nóng lạnh để đảm bảo an toàn tối đa.", answer: true },
      { key: "c", text: "Vỏ kim loại của máy giặt nên được nối với dây trung tính (N) của lưới điện để thay thế cho dây nối đất bảo vệ (PE).", answer: false },
      { key: "d", text: "Không nên bật bình nóng lạnh liên tục 24/24 giờ vì vừa gây lãng phí điện năng, vừa làm tăng nguy cơ rò điện khi tắm.", answer: true }
    ],
    explanation: "a) Đúng (I = 2500/220 ≈ 11,36 A). b) Đúng. c) Sai: Không được nối vỏ thiết bị vào dây trung tính (N) làm dây bảo vệ, vì nếu đứt dây trung tính, vỏ thiết bị sẽ mang điện áp pha 220V cực kì nguy hiểm. d) Đúng."
  },
  {
    id: "cn-tf9",
    lessonId: "phan3",
    lessonName: "Phần II (Đúng/Sai)",
    type: "tf",
    numberLabel: "Câu 9 (Đúng/Sai)",
    question: "Khi tìm hiểu về các giải pháp tiết kiệm điện năng trong gia đình (Bài 12):",
    statements: [
      { key: "a", text: "Tắt hoàn toàn các thiết bị điện khi không sử dụng và rút phích cắm các thiết bị không cần thiết giúp giảm lượng điện tiêu thụ ở chế độ chờ (Standby).", answer: true },
      { key: "b", text: "Sử dụng đèn sợi đốt thay thế cho đèn LED giúp tăng hiệu suất phát sáng và tiết kiệm điện năng hơn.", answer: false },
      { key: "c", text: "Thiết bị điện có dán nhãn năng lượng 5 sao có hiệu suất sử dụng năng lượng cao hơn và tiết kiệm điện hơn thiết bị có nhãn 2 sao cùng loại.", answer: true },
      { key: "d", text: "Công nghệ biến tần (Inverter) trên điều hòa và tủ lạnh giúp điều chỉnh linh hoạt tốc độ quay của máy nén, tránh hao phí điện năng do đóng/ngắt động cơ liên tục.", answer: true }
    ],
    explanation: "a) Đúng. b) Sai: Đèn LED tiết kiệm điện và có hiệu suất phát sáng cao hơn đèn sợi đốt nhiều lần. c) Đúng. d) Đúng."
  },
  {
    id: "cn-tf10",
    lessonId: "phan3",
    lessonName: "Phần II (Đúng/Sai)",
    type: "tf",
    numberLabel: "Câu 10 (Đúng/Sai)",
    question: "Một hộ gia đình sử dụng một máy điều hòa không khí có công suất tiêu thụ trung bình 1,2 kW trong 5 giờ mỗi ngày và một tủ lạnh tiêu thụ đều đặn 1,5 kWh mỗi ngày (Bài 12):",
    statements: [
      { key: "a", text: "Lượng điện năng tiêu thụ của riêng máy điều hòa trong 1 ngày là 6 kWh.", answer: true },
      { key: "b", text: "Tổng điện năng tiêu thụ của cả điều hòa và tủ lạnh trong 30 ngày là 225 kWh.", answer: true },
      { key: "c", text: "Nếu gia đình điều chỉnh nhiệt độ điều hòa tăng thêm từ 20°C lên 26°C và kết hợp dùng quạt gió, điện năng tiêu thụ của điều hòa sẽ giảm đáng kể.", answer: true },
      { key: "d", text: "Khi đặt tủ lạnh sát vách tường và mở cửa tủ liên tục trong thời gian dài, máy nén của tủ lạnh sẽ hoạt động ít hơn nên tiết kiệm điện hơn.", answer: false }
    ],
    explanation: "a) Đúng: Điều hòa 1 ngày = 1,2 × 5 = 6 kWh. b) Đúng: 30 ngày cả 2 thiết bị = (6 + 1,5) × 30 = 225 kWh. c) Đúng. d) Sai: Đặt tủ lạnh sát tường làm cản trở tản nhiệt dàn nóng và mở cửa lâu làm thất thoát hơi lạnh, khiến máy nén phải chạy liên tục và tốn nhiều điện hơn."
  }
];

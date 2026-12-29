window.QUIZ_LESSONS = [
  { id: "phan1a", name: "Phần I (Câu 1–27)", title: "Amine, Amino acid, Peptide & Protein", color: "rose" },
  { id: "phan1b", name: "Phần I (Câu 28–50)", title: "Polymer & Pin điện hoá", color: "violet" },
  { id: "phan2", name: "Phần II (Đúng/Sai)", title: "10 câu Đúng / Sai (Polymer & Pin điện)", color: "indigo" },
  { id: "phan3", name: "Phần III (Trả lời ngắn)", title: "10 câu Trả lời ngắn (Amine, Polymer & Pin điện)", color: "amber" }
];

window.QUIZ_DATA = [
  // ==================== PHẦN I: TRẮC NGHIỆM NHIỀU LỰA CHỌN (CÂU 1–27) ====================
  {
    id: "hh-q1",
    lessonId: "phan1a",
    lessonName: "Phần I (Câu 1–27)",
    type: "mcq",
    numberLabel: "Câu 1",
    question: "Amine nào sau đây là amine bậc hai?",
    options: {
      A: "CH₃CH₂CH₂NH₂",
      B: "CH₃CH(NH₂)CH₃.",
      C: "CH₃NHCH₂CH₃",
      D: "(CH₃)₃N."
    },
    answer: "C",
    explanation: "CH₃NHCH₂CH₃ có nhóm –NH– liên kết với 2 gốc hydrocarbon nên là amine bậc hai (A, B là bậc một; D là bậc ba)."
  },
  {
    id: "hh-q2",
    lessonId: "phan1a",
    lessonName: "Phần I (Câu 1–27)",
    type: "mcq",
    numberLabel: "Câu 2",
    question: "Tên gọi theo danh pháp gốc – chức của chất có công thức cấu tạo CH₃NH₂ là",
    options: {
      A: "methanamine.",
      B: "ethylamine.",
      C: "methylamine.",
      D: "ethanamine."
    },
    answer: "C",
    explanation: "Theo danh pháp gốc – chức, CH₃NH₂ có tên là methylamine (methanamine là tên thay thế)."
  },
  {
    id: "hh-q3",
    lessonId: "phan1a",
    lessonName: "Phần I (Câu 1–27)",
    type: "mcq",
    numberLabel: "Câu 3",
    question: "Chất nào có khả năng tạo phức với dung dịch methylamine hoặc ethylamine?",
    options: {
      A: "Ca(OH)₂.",
      B: "Cu(OH)₂.",
      C: "Al(OH)₃.",
      D: "KOH."
    },
    answer: "B",
    explanation: "Dung dịch methylamine hoặc ethylamine hòa tan Cu(OH)₂ tạo phức chất tan màu xanh lam."
  },
  {
    id: "hh-q4",
    lessonId: "phan1a",
    lessonName: "Phần I (Câu 1–27)",
    type: "mcq",
    numberLabel: "Câu 4",
    question: "Nhỏ dung dịch của mỗi chất methylamine, ethylamine, ammonia, aniline vào các mẫu giấy quỳ tím riêng rẽ. Số trường hợp mẫu giấy quỳ tím bị chuyển thành màu xanh là",
    options: {
      A: "4.",
      B: "3.",
      C: "2.",
      D: "1."
    },
    answer: "B",
    explanation: "Có 3 chất làm quỳ tím hóa xanh: methylamine, ethylamine và ammonia. Aniline có tính base rất yếu nên không làm đổi màu quỳ tím."
  },
  {
    id: "hh-q5",
    lessonId: "phan1a",
    lessonName: "Phần I (Câu 1–27)",
    type: "mcq",
    numberLabel: "Câu 5",
    question: "Dung dịch amine nào dưới đây không làm quỳ tím đổi sang màu xanh?",
    options: {
      A: "Aniline",
      B: "Ethylamine",
      C: "Methylamine",
      D: "Dimethylamine."
    },
    answer: "A",
    explanation: "Aniline (C₆H₅NH₂) là arylamine có tính base rất yếu nên không làm quỳ tím chuyển màu xanh."
  },
  {
    id: "hh-q6",
    lessonId: "phan1a",
    lessonName: "Phần I (Câu 1–27)",
    type: "mcq",
    numberLabel: "Câu 6",
    question: "Thêm ethylamine đến dư vào dung dịch CuSO₄ thì thu được",
    options: {
      A: "kết tủa màu xanh nhạt",
      B: "dung dịch màu xanh lam.",
      C: "kết tủa màu xanh lam",
      D: "dung dịch màu xanh nhạt."
    },
    answer: "B",
    explanation: "Ban đầu tạo kết tủa xanh nhạt Cu(OH)₂, sau đó kết tủa tan trong ethylamine dư tạo phức chất [Cu(C₂H₅NH₂)₄](OH)₂ cho dung dịch màu xanh lam."
  },
  {
    id: "hh-q7",
    lessonId: "phan1a",
    lessonName: "Phần I (Câu 1–27)",
    type: "mcq",
    numberLabel: "Câu 7",
    question: "Thêm methylamine đến dư vào dung dịch FeCl₃ thì thu được",
    options: {
      A: "kết tủa màu nâu đỏ.",
      B: "dung dịch màu vàng nâu.",
      C: "kết tủa màu vàng nâu.",
      D: "dung dịch màu nâu đỏ."
    },
    answer: "A",
    explanation: "3CH₃NH₂ + FeCl₃ + 3H₂O → Fe(OH)₃↓ (màu nâu đỏ) + 3CH₃NH₃Cl. Kết tủa Fe(OH)₃ không tan trong methylamine dư."
  },
  {
    id: "hh-q8",
    lessonId: "phan1a",
    lessonName: "Phần I (Câu 1–27)",
    type: "mcq",
    numberLabel: "Câu 8",
    question: "Amino acid là hợp chất hữu cơ",
    options: {
      A: "tạp chức, trong phân tử chứa nhóm carboxyl và nhóm amino.",
      B: "tạp chức, trong phân tử chỉ chứa nitrogen hoặc carbon.",
      C: "đa chức, trong phân tử chỉ chứa nhóm carboxyl.",
      D: "đa chức, trong phân tử chỉ chứa nhóm amino."
    },
    answer: "A",
    explanation: "Amino acid là hợp chất hữu cơ tạp chức, phân tử chứa đồng thời nhóm amino (–NH₂) và nhóm carboxyl (–COOH)."
  },
  {
    id: "hh-q9",
    lessonId: "phan1a",
    lessonName: "Phần I (Câu 1–27)",
    type: "mcq",
    numberLabel: "Câu 9",
    question: "Aminoacetic acid tác dụng được với dung dịch",
    options: {
      A: "NaCl.",
      B: "NaNO₃.",
      C: "HCl.",
      D: "Na₂SO₄."
    },
    answer: "C",
    explanation: "Aminoacetic acid (glycine, H₂NCH₂COOH) có nhóm –NH₂ mang tính base nên tác dụng với dung dịch HCl tạo muối ClH₃NCH₂COOH."
  },
  {
    id: "hh-q10",
    lessonId: "phan1a",
    lessonName: "Phần I (Câu 1–27)",
    type: "mcq",
    numberLabel: "Câu 10",
    question: "Hợp chất nào sau đây là amino acid?",
    options: {
      A: "H₂NCH₂COOCH₃",
      B: "CH₃NHCH₂CH₃.",
      C: "H₂NCH₂COOH",
      D: "HOCH₂COOH."
    },
    answer: "C",
    explanation: "H₂NCH₂COOH (glycine) chứa đồng thời nhóm amino (–NH₂) và nhóm carboxyl (–COOH)."
  },
  {
    id: "hh-q11",
    lessonId: "phan1a",
    lessonName: "Phần I (Câu 1–27)",
    type: "mcq",
    numberLabel: "Câu 11",
    question: "Amino acid thiết yếu là các amino acid",
    options: {
      A: "có thể được tổng hợp bởi cơ thể con người.",
      B: "phải được lấy thông qua chế độ ăn uống.",
      C: "không cần thiết cho sức khỏe con người",
      D: "chỉ được tìm thấy trong thực phẩm có nguồn gốc thực vật."
    },
    answer: "B",
    explanation: "Amino acid thiết yếu là những amino acid cơ thể không tự tổng hợp được mà phải cung cấp qua thức ăn."
  },
  {
    id: "hh-q12",
    lessonId: "phan1a",
    lessonName: "Phần I (Câu 1–27)",
    type: "mcq",
    numberLabel: "Câu 12",
    question: "Tính chất nào sau đây là tính chất vật lí đặc trưng của amino acid?",
    options: {
      A: "Nhiệt độ nóng chảy cao.",
      B: "Không hòa tan trong nước.",
      C: "Là chất khí ở nhiệt độ phòng.",
      D: "Có độc tính rất cao."
    },
    answer: "A",
    explanation: "Ở điều kiện thường, amino acid tồn tại ở dạng ion lưỡng cực (tinh thể ion) nên là chất rắn, nhiệt độ nóng chảy cao và dễ tan trong nước."
  },
  {
    id: "hh-q13",
    lessonId: "phan1a",
    lessonName: "Phần I (Câu 1–27)",
    type: "mcq",
    numberLabel: "Câu 13",
    question: "Tính chất nào sau đây là tính chất hóa học đặc trưng của amino acid?",
    options: {
      A: "Tính oxi hóa mạnh",
      B: "Tính khử mạnh",
      C: "Tính lưỡng tính",
      D: "Tính acid mạnh."
    },
    answer: "C",
    explanation: "Do chứa cả nhóm –NH₂ (tính base) và nhóm –COOH (tính acid), amino acid có tính lưỡng tính đặc trưng."
  },
  {
    id: "hh-q14",
    lessonId: "phan1a",
    lessonName: "Phần I (Câu 1–27)",
    type: "mcq",
    numberLabel: "Câu 14",
    question: "Quá trình di chuyển của các amino acid trong điện trường được gọi là",
    options: {
      A: "sự điện di.",
      B: "sự điện li.",
      C: "sự điện phân.",
      D: "sự điện giải."
    },
    answer: "A",
    explanation: "Khả năng di chuyển khác nhau của các amino acid trong điện trường ở các giá trị pH khác nhau gọi là tính điện di (sự điện di)."
  },
  {
    id: "hh-q15",
    lessonId: "phan1a",
    lessonName: "Phần I (Câu 1–27)",
    type: "mcq",
    numberLabel: "Câu 15",
    question: "Trong môi trường base, protein có phản ứng màu biuret với",
    options: {
      A: "HNO₃.",
      B: "NaCl.",
      C: "Cu(OH)₂.",
      D: "Mg(OH)₂."
    },
    answer: "C",
    explanation: "Protein và peptide (từ tripeptide trở lên) tác dụng với Cu(OH)₂ trong môi trường kiềm tạo phức chất màu tím (phản ứng màu biuret)."
  },
  {
    id: "hh-q16",
    lessonId: "phan1a",
    lessonName: "Phần I (Câu 1–27)",
    type: "mcq",
    numberLabel: "Câu 16",
    question: "Cho dung dịch chứa amino acid X tồn tại ở dạng ion lưỡng cực: H₃N⁺–CH(CH₃)–COO⁻. Đặt dung dịch này trong một điện trường. Khi đó:",
    options: {
      A: "Chất X sẽ di chuyển về phía cực âm của điện trường.",
      B: "Chất X sẽ di chuyển về phía cực dương của điện trường.",
      C: "Chất X không di chuyển dưới tác dụng của điện trường.",
      D: "Chất X chuyển hoàn toàn về dạng H₂NCH(CH₃)COOH."
    },
    answer: "C",
    explanation: "Ở dạng ion lưỡng cực (tổng điện tích bằng 0, ứng với điểm đẳng điện pI), amino acid hầu như không di chuyển trong điện trường."
  },
  {
    id: "hh-q17",
    lessonId: "phan1a",
    lessonName: "Phần I (Câu 1–27)",
    type: "mcq",
    numberLabel: "Câu 17",
    question: "Tính lưỡng tính của amino acid thể hiện qua phản ứng với",
    options: {
      A: "acid mạnh, base mạnh.",
      B: "acid, kim loại kiềm.",
      C: "alcohol trong môi trường acid mạnh.",
      D: "Cu(OH)₂, loại phản ứng màu biuret."
    },
    answer: "A",
    explanation: "Amino acid phản ứng được với cả dung dịch acid mạnh (tại nhóm –NH₂) và dung dịch base mạnh (tại nhóm –COOH)."
  },
  {
    id: "hh-q18",
    lessonId: "phan1a",
    lessonName: "Phần I (Câu 1–27)",
    type: "mcq",
    numberLabel: "Câu 18",
    question: "Loại liên kết được hình thành giữa các amino acid trong peptide được gọi là",
    options: {
      A: "liên kết ion.",
      B: "liên kết hydrogen.",
      C: "liên kết peptide.",
      D: "liên kết cộng hóa trị."
    },
    answer: "C",
    explanation: "Liên kết –CO–NH– giữa hai đơn vị α-amino acid trong phân tử peptide gọi là liên kết peptide."
  },
  {
    id: "hh-q19",
    lessonId: "phan1a",
    lessonName: "Phần I (Câu 1–27)",
    type: "mcq",
    numberLabel: "Câu 19",
    question: "Peptide là các hợp chất hữu cơ được tạo thành từ các",
    options: {
      A: "đơn vị glucose",
      B: "acid béo",
      C: "đơn vị α – amino acid",
      D: "đơn vị hydrocarbon."
    },
    answer: "C",
    explanation: "Peptide là hợp chất hữu cơ được cấu tạo từ các đơn vị α-amino acid liên kết với nhau qua liên kết peptide."
  },
  {
    id: "hh-q20",
    lessonId: "phan1a",
    lessonName: "Phần I (Câu 1–27)",
    type: "mcq",
    numberLabel: "Câu 20",
    question: "Chất nào dưới đây là một dipeptide?",
    options: {
      A: "Gly – Ala",
      B: "Gly – Ala – Val",
      C: "Gly – Gly – Ala – Val",
      D: "Val."
    },
    answer: "A",
    explanation: "Gly–Ala được tạo từ 2 đơn vị α-amino acid nên là dipeptide (B là tripeptide, C là tetrapeptide, D là amino acid)."
  },
  {
    id: "hh-q21",
    lessonId: "phan1a",
    lessonName: "Phần I (Câu 1–27)",
    type: "mcq",
    numberLabel: "Câu 21",
    question: "Phản ứng nào sau đây được sử dụng để nhận biết peptide có từ hai liên kết peptide trở lên?",
    options: {
      A: "Phản ứng màu với iodine.",
      B: "Phản ứng màu biuret.",
      C: "Phản ứng với thuốc thử Tollens.",
      D: "Phản ứng với thuốc thử Fehling."
    },
    answer: "B",
    explanation: "Peptide có từ 2 liên kết peptide trở lên (tripeptide trở lên) cho phản ứng màu biuret tạo hợp chất màu tím đặc trưng."
  },
  {
    id: "hh-q22",
    lessonId: "phan1a",
    lessonName: "Phần I (Câu 1–27)",
    type: "mcq",
    numberLabel: "Câu 22",
    question: "Một tripeptide X được cấu thành từ 2 phân tử Ala và 1 phân tử Gly. Công thức cấu tạo của X không thể là",
    options: {
      A: "Ala-Ala-Gly.",
      B: "Ala-Gly-Ala.",
      C: "Gly-Ala-Ala.",
      D: "Gly-Ala-Gly."
    },
    answer: "D",
    explanation: "Gly-Ala-Gly chứa 2 gốc Gly và 1 gốc Ala, không phù hợp với giả thiết (2 Ala và 1 Gly)."
  },
  {
    id: "hh-q23",
    lessonId: "phan1a",
    lessonName: "Phần I (Câu 1–27)",
    type: "mcq",
    numberLabel: "Câu 23",
    question: "Hợp chất nào sau đây thuộc loại protein?",
    options: {
      A: "Saccharose.",
      B: "Triglyceride.",
      C: "Albumin.",
      D: "Cellulose."
    },
    answer: "C",
    explanation: "Albumin (có trong lòng trắng trứng) là protein dạng cầu; saccharose và cellulose là carbohydrate; triglyceride là chất béo."
  },
  {
    id: "hh-q24",
    lessonId: "phan1a",
    lessonName: "Phần I (Câu 1–27)",
    type: "mcq",
    numberLabel: "Câu 24",
    question: "Protein nào sau đây không phải là protein dạng sợi?",
    options: {
      A: "Amylase.",
      B: "Collagen.",
      C: "Fibroin.",
      D: "Keratin."
    },
    answer: "A",
    explanation: "Amylase (enzyme) là protein dạng cầu, tan trong nước; còn collagen, fibroin, keratin đều là protein dạng sợi, không tan trong nước."
  },
  {
    id: "hh-q25",
    lessonId: "phan1a",
    lessonName: "Phần I (Câu 1–27)",
    type: "mcq",
    numberLabel: "Câu 25",
    question: "Khi nấu món canh từ thịt của tôm tép có nhiều mảng thịt đóng rắn lại. Hiện tượng trên gây ra bởi tính chất nào sau đây?",
    options: {
      A: "Sự đông tụ protein bởi sự thay đổi pH.",
      B: "Sự đông tụ protein bởi nhiệt độ.",
      C: "Kết tủa carbonate của các chất khoáng có trong vỏ.",
      D: "Sự thủy phân protein bởi nhiệt độ."
    },
    answer: "B",
    explanation: "Dưới tác dụng của nhiệt độ khi đun nấu, protein trong thịt tôm tép bị biến tính và đông tụ thành từng mảng."
  },
  {
    id: "hh-q26",
    lessonId: "phan1a",
    lessonName: "Phần I (Câu 1–27)",
    type: "mcq",
    numberLabel: "Câu 26",
    question: "Dung dịch protein hòa tan được chất rắn nào sau đây?",
    options: {
      A: "Al(OH)₃.",
      B: "Cu(OH)₂.",
      C: "CuO",
      D: "Al₂O₃"
    },
    answer: "B",
    explanation: "Dung dịch protein hòa tan Cu(OH)₂ trong môi trường kiềm tạo phức chất màu tím (phản ứng màu biuret)."
  },
  {
    id: "hh-q27",
    lessonId: "phan1a",
    lessonName: "Phần I (Câu 1–27)",
    type: "mcq",
    numberLabel: "Câu 27",
    question: "Trong cơ thể, enzyme có chức năng nào sau đây?",
    options: {
      A: "Cấu trúc tế bào",
      B: "Chất điện giải",
      C: "Chất dự trữ năng lượng.",
      D: "Xúc tác sinh học."
    },
    answer: "D",
    explanation: "Enzyme là chất xúc tác sinh học có tính chọn lọc cao, làm tăng tốc độ các phản ứng sinh hoá trong cơ thể."
  },

  // ==================== PHẦN I: TRẮC NGHIỆM NHIỀU LỰA CHỌN (CÂU 28–50) ====================
  {
    id: "hh-q28",
    lessonId: "phan1b",
    lessonName: "Phần I (Câu 28–50)",
    type: "mcq",
    numberLabel: "Câu 28",
    question: "Thành phần của chất dẻo chứa",
    options: {
      A: "polymer.",
      B: "chất hóa dẻo.",
      C: "các chất phụ gia khác.",
      D: "polymer, chất hóa dẻo và các chất phụ gia khác."
    },
    answer: "D",
    explanation: "Chất dẻo là vật liệu polymer có tính dẻo, thành phần chính gồm polymer, chất hóa dẻo và các chất phụ gia khác (chất độn, chất tạo màu...)."
  },
  {
    id: "hh-q29",
    lessonId: "phan1b",
    lessonName: "Phần I (Câu 28–50)",
    type: "mcq",
    numberLabel: "Câu 29",
    question: "Vật liệu composite là loại vật liệu được tổ hợp từ hai hay nhiều vật liệu khác nhau tạo nên vật liệu mới có các tính chất vượt trội so với các vật liệu ban đầu. Vật liệu composite thường bao gồm hai thành phần chính:",
    options: {
      A: "Vật liệu nền và phụ gia.",
      B: "Vật liệu cốt và lớp sơn.",
      C: "Vật liệu nền và vật liệu cốt.",
      D: "Vật liệu cốt và chất độn."
    },
    answer: "C",
    explanation: "Vật liệu composite gồm hai thành phần chính là vật liệu nền (thường là polymer) và vật liệu cốt (dạng sợi hoặc dạng hạt)."
  },
  {
    id: "hh-q30",
    lessonId: "phan1b",
    lessonName: "Phần I (Câu 28–50)",
    type: "mcq",
    numberLabel: "Câu 30",
    question: "Phản ứng n CH₂=CH–CH=CH₂ —(xt, t°, P)→ (–CH₂–CH=CH–CH₂–)ₙ dùng để điều chế polymer nào sau đây?",
    options: {
      A: "Polypropylene.",
      B: "Polyethylene.",
      C: "Polybuta-1,3-diene.",
      D: "Polystyrene."
    },
    answer: "C",
    explanation: "Trùng hợp monomer buta-1,3-diene (CH₂=CH–CH=CH₂) thu được polybuta-1,3-diene (cao su buna)."
  },
  {
    id: "hh-q31",
    lessonId: "phan1b",
    lessonName: "Phần I (Câu 28–50)",
    type: "mcq",
    numberLabel: "Câu 31",
    question: "Polypropylene (PP) là chất dẻo thường được sử dụng để sản xuất các sản phẩm thiết bị y tế, đồ gia dụng, ... Vật liệu được chế tạo từ PP thường có kí hiệu tái chế số 05 (PP). PP được tổng hợp từ monomer nào sau đây?",
    options: {
      A: "CH₂=CH₂.",
      B: "CH₂=CHCN.",
      C: "CH₃CH=CH₂.",
      D: "C₆H₅OH và HCHO."
    },
    answer: "C",
    explanation: "Polypropylene (PP) được tổng hợp bằng phản ứng trùng hợp propylene (CH₃CH=CH₂)."
  },
  {
    id: "hh-q32",
    lessonId: "phan1b",
    lessonName: "Phần I (Câu 28–50)",
    type: "mcq",
    numberLabel: "Câu 32",
    question: "PVC là chất rắn vô định hình, cách điện tốt, bền với acid, được dùng làm vật liệu cách điện, ống dẫn nước, vải che mưa, ... PVC được tổng hợp trực tiếp từ monomer nào sau đây?",
    options: {
      A: "Acrylonitrile.",
      B: "Vinyl chloride.",
      C: "Vinyl acetate.",
      D: "Propylene."
    },
    answer: "B",
    explanation: "PVC – poly(vinyl chloride) được tổng hợp bằng phản ứng trùng hợp vinyl chloride (CH₂=CHCl)."
  },
  {
    id: "hh-q33",
    lessonId: "phan1b",
    lessonName: "Phần I (Câu 28–50)",
    type: "mcq",
    numberLabel: "Câu 33",
    question: "Cây cao su là loại cây công nghiệp có giá trị kinh tế cao. Chất lỏng thu được từ cây cao su giống như nhựa cây (gọi là mủ cao su) được dùng để sản xuất cao su tự nhiên. Polymer trong cao su tự nhiên là",
    options: {
      A: "Poly(buta-1,3-diene).",
      B: "Polyethylene.",
      C: "Polystyrene.",
      D: "Polyisoprene."
    },
    answer: "D",
    explanation: "Thành phần polymer chính trong cao su tự nhiên là polyisoprene (dạng cis-1,4-polyisoprene)."
  },
  {
    id: "hh-q34",
    lessonId: "phan1b",
    lessonName: "Phần I (Câu 28–50)",
    type: "mcq",
    numberLabel: "Câu 34",
    question: "Polymer nào dưới đây được điều chế bằng phản ứng trùng hợp?",
    options: {
      A: "Tơ tằm.",
      B: "Cellulose.",
      C: "PVC.",
      D: "Tinh bột."
    },
    answer: "C",
    explanation: "PVC được điều chế bằng phản ứng trùng hợp vinyl chloride; tơ tằm, cellulose và tinh bột là polymer thiên nhiên."
  },
  {
    id: "hh-q35",
    lessonId: "phan1b",
    lessonName: "Phần I (Câu 28–50)",
    type: "mcq",
    numberLabel: "Câu 35",
    question: "Cho sơ đồ lưu hóa cao su: cao su —(nS, t°)→ cao su lưu hoá (có cầu nối disulfide –S–S–). Quá trình lưu hóa cao su thuộc loại phản ứng",
    options: {
      A: "cắt mạch polymer.",
      B: "giữ nguyên mạch polymer.",
      C: "tăng mạch polymer.",
      D: "phân huỷ polymer."
    },
    answer: "C",
    explanation: "Lưu hóa cao su tạo các cầu nối disulfide –S–S– nối các mạch polymer lại thành mạng không gian → thuộc phản ứng tăng mạch polymer."
  },
  {
    id: "hh-q36",
    lessonId: "phan1b",
    lessonName: "Phần I (Câu 28–50)",
    type: "mcq",
    numberLabel: "Câu 36",
    question: "Tên gọi của polymer có công thức (–CH₂–CH₂–)ₙ là",
    options: {
      A: "polyethylene.",
      B: "polystyrene.",
      C: "poly(methyl metacrylat).",
      D: "poly(vinyl chloride)."
    },
    answer: "A",
    explanation: "(–CH₂–CH₂–)ₙ là polyethylene (PE), sản phẩm trùng hợp của ethylene (CH₂=CH₂)."
  },
  {
    id: "hh-q37",
    lessonId: "phan1b",
    lessonName: "Phần I (Câu 28–50)",
    type: "mcq",
    numberLabel: "Câu 37",
    question: "Sợi visco thuộc loại",
    options: {
      A: "polymer trùng ngưng.",
      B: "polymer bán tổng hợp.",
      C: "polymer thiên nhiên.",
      D: "polymer tổng hợp."
    },
    answer: "B",
    explanation: "Sợi visco được chế biến hóa học từ cellulose tự nhiên nên thuộc loại polymer bán tổng hợp (nhân tạo)."
  },
  {
    id: "hh-q38",
    lessonId: "phan1b",
    lessonName: "Phần I (Câu 28–50)",
    type: "mcq",
    numberLabel: "Câu 38",
    question: "Cao su isoprene được tổng hợp từ monomer nào sau đây?",
    options: {
      A: "CH₂=C(CH₃)CH=CH₂.",
      B: "CH₃CH=C=CH₂.",
      C: "(CH₃)₂C=C=CH₂.",
      D: "CH₂=CHCH=CH₂."
    },
    answer: "A",
    explanation: "Isoprene có công thức cấu tạo là CH₂=C(CH₃)–CH=CH₂ (2-methylbuta-1,3-diene)."
  },
  {
    id: "hh-q39",
    lessonId: "phan1b",
    lessonName: "Phần I (Câu 28–50)",
    type: "mcq",
    numberLabel: "Câu 39",
    question: "Cao su buna-N được tổng hợp bằng cách trùng hợp buta-1,3-diene với chất nào sau đây?",
    options: {
      A: "Isoprene.",
      B: "Sodium.",
      C: "Acrylonitrile.",
      D: "Styrene."
    },
    answer: "C",
    explanation: "Cao su buna-N được tổng hợp bằng phản ứng đồng trùng hợp buta-1,3-diene với acrylonitrile (CH₂=CH–CN)."
  },
  {
    id: "hh-q40",
    lessonId: "phan1b",
    lessonName: "Phần I (Câu 28–50)",
    type: "mcq",
    numberLabel: "Câu 40",
    question: "Trong dãy các ion: Zn²⁺, Fe³⁺, Cu²⁺, Ag⁺. Ion có tính oxi hóa mạnh nhất là",
    options: {
      A: "Ag⁺.",
      B: "Cu²⁺.",
      C: "Fe³⁺.",
      D: "Zn²⁺."
    },
    answer: "A",
    explanation: "Theo dãy điện hóa (tính oxi hóa tăng dần): Zn²⁺ < Cu²⁺ < Fe³⁺ < Ag⁺ → Ag⁺ có tính oxi hóa mạnh nhất."
  },
  {
    id: "hh-q41",
    lessonId: "phan1b",
    lessonName: "Phần I (Câu 28–50)",
    type: "mcq",
    numberLabel: "Câu 41",
    question: "Mối liên hệ giữa dạng oxi hoá và dạng khử của kim loại M được biểu diễn ở dạng quá trình khử là",
    options: {
      A: "M → Mⁿ⁺ + ne.",
      B: "Mⁿ⁺ + ne → M.",
      C: "Mⁿ⁺ → M + ne.",
      D: "M + ne → Mⁿ⁺."
    },
    answer: "B",
    explanation: "Quá trình khử là quá trình nhận electron: Mⁿ⁺ + ne → M."
  },
  {
    id: "hh-q42",
    lessonId: "phan1b",
    lessonName: "Phần I (Câu 28–50)",
    type: "mcq",
    numberLabel: "Câu 42",
    question: "Kí hiệu cặp oxi hoá–khử ứng với quá trình khử: Fe³⁺ + 1e → Fe²⁺ là",
    options: {
      A: "Fe³⁺/Fe²⁺.",
      B: "Fe²⁺/Fe.",
      C: "Fe³⁺/Fe.",
      D: "Fe²⁺/Fe³⁺."
    },
    answer: "A",
    explanation: "Cặp oxi hóa – khử được kí hiệu theo dạng: dạng oxi hóa / dạng khử → Fe³⁺/Fe²⁺."
  },
  {
    id: "hh-q43",
    lessonId: "phan1b",
    lessonName: "Phần I (Câu 28–50)",
    type: "mcq",
    numberLabel: "Câu 43",
    question: "Giá trị thế điện cực chuẩn của cặp oxi hoá – khử nào được quy ước bằng 0?",
    options: {
      A: "Na⁺/Na.",
      B: "2H⁺/H₂.",
      C: "Al³⁺/Al.",
      D: "Cl₂/2Cl⁻."
    },
    answer: "B",
    explanation: "Điện cực hydrogen chuẩn (cặp 2H⁺/H₂) được quy ước có thế điện cực chuẩn bằng 0,00 V ở mọi nhiệt độ."
  },
  {
    id: "hh-q44",
    lessonId: "phan1b",
    lessonName: "Phần I (Câu 28–50)",
    type: "mcq",
    numberLabel: "Câu 44",
    question: "Cặp oxi hoá–khử nào sau đây có giá trị thế điện cực chuẩn lớn hơn 0?",
    options: {
      A: "K⁺/K.",
      B: "Li⁺/Li.",
      C: "Ba²⁺/Ba.",
      D: "Cu²⁺/Cu."
    },
    answer: "D",
    explanation: "E°(Cu²⁺/Cu) = +0,340 V > 0; các cặp K⁺/K, Li⁺/Li, Ba²⁺/Ba đều đứng trước H trong dãy điện hóa nên có E° < 0."
  },
  {
    id: "hh-q45",
    lessonId: "phan1b",
    lessonName: "Phần I (Câu 28–50)",
    type: "mcq",
    numberLabel: "Câu 45",
    question: "Ở điều kiện chuẩn, Fe khử được ion kim loại nào sau đây trong dung dịch?",
    options: {
      A: "Mg²⁺.",
      B: "Al³⁺.",
      C: "Na⁺.",
      D: "Ag⁺."
    },
    answer: "D",
    explanation: "Fe đứng trước Ag trong dãy điện hóa (E°(Fe²⁺/Fe) < E°(Ag⁺/Ag)) nên Fe khử được ion Ag⁺ thành Ag."
  },
  {
    id: "hh-q46",
    lessonId: "phan1b",
    lessonName: "Phần I (Câu 28–50)",
    type: "mcq",
    numberLabel: "Câu 46",
    question: "Trong quá trình hoạt động của pin điện Zn-Cu, dòng electron di chuyển từ",
    options: {
      A: "cực kẽm sang cực đồng.",
      B: "cực bên phải sang cực bên trái.",
      C: "cathode sang anode.",
      D: "cực dương sang cực âm."
    },
    answer: "A",
    explanation: "Trong pin Zn-Cu, Zn là cực âm (anode, bị oxi hóa nhường electron), Cu là cực dương (cathode) nên electron chạy từ cực kẽm sang cực đồng qua dây dẫn."
  },
  {
    id: "hh-q47",
    lessonId: "phan1b",
    lessonName: "Phần I (Câu 28–50)",
    type: "mcq",
    numberLabel: "Câu 47",
    question: "Trong quá trình hoạt động của pin điện hoá Zn-Cu, nhận định nào sau đây không đúng về vai trò của cầu muối?",
    options: {
      A: "Ngăn cách hai dung dịch chất điện li.",
      B: "Cho dòng electron chạy qua.",
      C: "Trung hoà điện ở mỗi dung dịch điện li.",
      D: "Đóng kín mạch điện."
    },
    answer: "B",
    explanation: "Cầu muối cho các ion di chuyển qua để trung hòa điện tích và đóng kín mạch điện, KHÔNG cho dòng electron chạy qua (electron chỉ đi qua dây dẫn ngoài)."
  },
  {
    id: "hh-q48",
    lessonId: "phan1b",
    lessonName: "Phần I (Câu 28–50)",
    type: "mcq",
    numberLabel: "Câu 48",
    question: "Trong pin điện hoá, quá trình oxi hoá",
    options: {
      A: "chỉ xảy ra ở cực dương.",
      B: "chỉ xảy ra ở cực âm.",
      C: "xảy ra ở cả hai cực.",
      D: "không xảy ra ở cả hai cực."
    },
    answer: "B",
    explanation: "Trong pin điện hoá, quá trình oxi hoá chỉ xảy ra ở cực âm (anode), còn quá trình khử chỉ xảy ra ở cực dương (cathode)."
  },
  {
    id: "hh-q49",
    lessonId: "phan1b",
    lessonName: "Phần I (Câu 28–50)",
    type: "mcq",
    numberLabel: "Câu 49",
    question: "Cho pin điện hoá Zn-Cu. Quá trình xảy ra ở cực dương của pin là",
    options: {
      A: "Zn²⁺ + 2e → Zn.",
      B: "Cu²⁺ + 2e → Cu.",
      C: "Zn → Zn²⁺ + 2e.",
      D: "Cu → Cu²⁺ + 2e."
    },
    answer: "B",
    explanation: "Ở cực dương (cathode, điện cực Cu) xảy ra quá trình khử ion Cu²⁺: Cu²⁺ + 2e → Cu."
  },
  {
    id: "hh-q50",
    lessonId: "phan1b",
    lessonName: "Phần I (Câu 28–50)",
    type: "mcq",
    numberLabel: "Câu 50",
    question: "Cho pin điện hoá Al – Pb. Biết E°(Al³⁺/Al) = -1,676V và E°(Pb²⁺/Pb) = -0,126V. Sức điện động của Pin điện hoá Al – Pb là",
    options: {
      A: "1,79V.",
      B: "-1,79V.",
      C: "-1,55V.",
      D: "1,55V."
    },
    answer: "D",
    explanation: "E°(pin Al–Pb) = E°(Pb²⁺/Pb) − E°(Al³⁺/Al) = (-0,126) − (-1,676) = 1,55 V."
  },

  // ==================== PHẦN II: CÂU HỎI TRẮC NGHIỆM ĐÚNG / SAI (10 CÂU) ====================
  {
    id: "hh-tf1",
    lessonId: "phan2",
    lessonName: "Phần II (Đúng/Sai)",
    type: "tf",
    numberLabel: "Câu 1 (Đúng/Sai)",
    question: "Cho các phát biểu sau về tơ sợi:",
    statements: [
      { key: "a", text: "Tơ polyamide kém bền về mặt hoá học là do các nhóm amide –NH–CO– dễ bị thuỷ phân trong môi trường acid và môi trường kiềm.", answer: true },
      { key: "b", text: "Tơ nitron, poly(methyl methacrylate) đều được điều chế bằng phương pháp trùng hợp.", answer: true },
      { key: "c", text: "Tơ visco, tơ nylon-6,6, tơ enang, tơ acetate đều thuộc loại tơ nhân tạo.", answer: false },
      { key: "d", text: "Các tơ tổng hợp đều được tổng hợp bằng phản ứng trùng ngưng.", answer: false }
    ],
    explanation: "a) Đúng. b) Đúng. c) Sai: tơ nylon-6,6 và tơ enang là tơ tổng hợp (chỉ visco và acetate là tơ nhân tạo/bán tổng hợp). d) Sai: tơ nitron là tơ tổng hợp được điều chế bằng phản ứng trùng hợp."
  },
  {
    id: "hh-tf2",
    lessonId: "phan2",
    lessonName: "Phần II (Đúng/Sai)",
    type: "tf",
    numberLabel: "Câu 2 (Đúng/Sai)",
    question: "Copolyester là polymer được tổng hợp từ dicarboxylic acid (như terephtalic acid, isophtalic acid) và diol (như ethylene glycol hoặc 1,4-cyclohexanedimethanol). Công thức chung của các copolyester là (–O–R–O–CO–R¹–CO–)ₙ. Cho các phát biểu sau về copolyester:",
    statements: [
      { key: "a", text: "Các copolyester kém bền trong môi trường acid và base.", answer: true },
      { key: "b", text: "Copolyester thuộc loại polymer được điều chế bằng phản ứng trùng ngưng.", answer: true },
      { key: "c", text: "Các copolyester khi nóng chảy tạo chất lỏng nhớt và hóa rắn khi để nguội nên là chất nhiệt dẻo.", answer: true },
      { key: "d", text: "Copolyester được điều chế bằng phản ứng trùng hợp.", answer: false }
    ],
    explanation: "a) Đúng (chứa nhóm ester –COO– dễ bị thủy phân). b) Đúng. c) Đúng. d) Sai: copolyester điều chế bằng phản ứng trùng ngưng (tách nước giữa diacid và diol)."
  },
  {
    id: "hh-tf3",
    lessonId: "phan2",
    lessonName: "Phần II (Đúng/Sai)",
    type: "tf",
    numberLabel: "Câu 3 (Đúng/Sai)",
    question: "Năm 1839, Charles Goodyear đã được cấp bằng sáng chế cho phát minh về quy trình hoá học để chế tạo ra cao su lưu hoá – một loại cao su có cấu trúc đặc biệt, bền cơ học, chịu được sự ma sát, va chạm, đàn hồi tốt và có thể đúc được. Những phát biểu nào sau đây là đúng?",
    statements: [
      { key: "a", text: "Cao su lưu hoá còn có tên gọi là cao su buna-S.", answer: false },
      { key: "b", text: "Bản chất của việc lưu hoá cao su là tạo ra cầu nối disulfide –S–S– giữa các mạch cao su nên cao su lưu hoá có tính chất cơ lí nổi trội hơn.", answer: true },
      { key: "c", text: "Trong mủ cao su thiên nhiên, polymer có tính đàn hồi là polyisoprene.", answer: true },
      { key: "d", text: "Cao su lưu hoá có cấu trúc mạng không gian nên bền hơn cao su chưa lưu hoá.", answer: true }
    ],
    explanation: "a) Sai: cao su buna-S là sản phẩm đồng trùng hợp buta-1,3-diene với styrene, không phải cao su lưu hoá. b) Đúng. c) Đúng. d) Đúng."
  },
  {
    id: "hh-tf4",
    lessonId: "phan2",
    lessonName: "Phần II (Đúng/Sai)",
    type: "tf",
    numberLabel: "Câu 4 (Đúng/Sai)",
    question: "Keo dán dùng để kết dính các vật liệu và được sử dụng rộng rãi trong đời sống, sản xuất. Những phát biểu nào sau đây là đúng?",
    statements: [
      { key: "a", text: "Nhựa vá săm là dung dịch keo của cao su trong dung môi hữu cơ dùng để vá săm xe.", answer: true },
      { key: "b", text: "Keo dán epoxy gồm hai thành phần là hợp chất có chứa hai nhóm epoxy ở hai đầu và chất đóng rắn.", answer: true },
      { key: "c", text: "Bản chất của keo dán epoxy là tạo ra polymer có cấu trúc mạng không gian bền chắc, giúp gắn kết tốt hai vật liệu lại với nhau.", answer: true },
      { key: "d", text: "Khi sử dụng keo dán poly(urea-formaldehyde) cần bổ sung chất đóng rắn để tạo polymer có mạch phân nhánh.", answer: false }
    ],
    explanation: "a) Đúng. b) Đúng. c) Đúng. d) Sai: chất đóng rắn giúp keo dán poly(urea-formaldehyde) tạo polymer có cấu trúc mạng không gian (không phải mạch phân nhánh)."
  },
  {
    id: "hh-tf5",
    lessonId: "phan2",
    lessonName: "Phần II (Đúng/Sai)",
    type: "tf",
    numberLabel: "Câu 5 (Đúng/Sai)",
    question: "Cho các phát biểu sau về vật liệu composite:",
    statements: [
      { key: "a", text: "Vật liệu composite chỉ bao gồm một thành phần cốt sợi.", answer: false },
      { key: "b", text: "Vật liệu composite cốt sợi được dùng phổ biến để sản xuất thân, vỏ máy bay, tàu thuyền.", answer: true },
      { key: "c", text: "Vật liệu composite cốt hạt được dùng để sản xuất gỗ nhựa, bê tông nhựa, gốm chất lượng cao,...", answer: true },
      { key: "d", text: "Composite không thể thay thế các vật liệu truyền thống trong nhiều ngành công nghiệp và đời sống,...", answer: false }
    ],
    explanation: "a) Sai: composite gồm hai thành phần chính là vật liệu nền và vật liệu cốt (cốt sợi hoặc cốt hạt). b) Đúng. c) Đúng. d) Sai: composite đang ngày càng thay thế nhiều vật liệu truyền thống nhờ nhẹ, bền, chống ăn mòn."
  },
  {
    id: "hh-tf6",
    lessonId: "phan2",
    lessonName: "Phần II (Đúng/Sai)",
    type: "tf",
    numberLabel: "Câu 6 (Đúng/Sai)",
    question: "Cho các phát biểu sau về tơ sợi:",
    statements: [
      { key: "a", text: "Tơ capron dai, bền, độ đàn hồi và độ bóng cao, ít bị nhăn, có khả năng chống mài mòn.", answer: true },
      { key: "b", text: "Tơ cellulose acetate mềm, mịn, đàn hồi, thoáng khí, thấm hút mồ hôi, khô nhanh, bền màu nên được sử dụng để dệt các loại vải như sa tanh, dệt kim,...", answer: true },
      { key: "c", text: "Vải visco dai, bền, thấm mồ hôi và thoáng khí, thường dùng để dệt vải may quần áo mùa hè.", answer: true },
      { key: "d", text: "Tơ bán tổng hợp là tơ xuất phát từ nguồn thiên nhiên nhưng được chế biến thêm bằng phương pháp hoá học (như tơ visco, tơ caproamide,...).", answer: false }
    ],
    explanation: "a) Đúng. b) Đúng. c) Đúng. d) Sai: tơ caproamide (capron) là tơ tổng hợp, không phải tơ bán tổng hợp."
  },
  {
    id: "hh-tf7",
    lessonId: "phan2",
    lessonName: "Phần II (Đúng/Sai)",
    type: "tf",
    numberLabel: "Câu 7 (Đúng/Sai)",
    question: "Cho các phát biểu sau về polymer:",
    statements: [
      { key: "a", text: "Amylopectin, lông cừu là polymer thiên nhiên.", answer: true },
      { key: "b", text: "Tơ polyamide kém bền về mặt hoá học là do các nhóm peptide –NH–CO– dễ bị thuỷ phân trong môi trường acid và môi trường kiềm.", answer: false },
      { key: "c", text: "Tơ visco, tơ nylon-6,6, tơ caproamide, tơ acetate thuộc loại tơ nhân tạo.", answer: false },
      { key: "d", text: "Poly(tetrafluoroethylene); poly(methyl methacrylate); tơ nitron đều được điều chế bằng phản ứng trùng hợp.", answer: true }
    ],
    explanation: "a) Đúng. b) Sai: trong tơ polyamide đó là nhóm amide –NH–CO– (không gọi là nhóm peptide như ở protein/peptide). c) Sai: tơ nylon-6,6 và caproamide là tơ tổng hợp. d) Đúng."
  },
  {
    id: "hh-tf8",
    lessonId: "phan2",
    lessonName: "Phần II (Đúng/Sai)",
    type: "tf",
    numberLabel: "Câu 8 (Đúng/Sai)",
    question: "Cho cấu tạo của pin Galvani Zn-Cu gồm điện cực Zn nhúng trong dung dịch ZnSO₄ (cực âm – anode), điện cực Cu nhúng trong dung dịch CuSO₄ (cực dương – cathode), nối nhau qua cầu muối KCl và vôn kế V:",
    statements: [
      { key: "a", text: "Thanh Zn là cực âm (anode) và thanh Cu là cực dương (cathode).", answer: true },
      { key: "b", text: "Quá trình khử xảy ra ở cathode là Cu²⁺ + 2e → Cu.", answer: true },
      { key: "c", text: "Trong pin, Zn bị khử bởi Cu²⁺ tạo ra Zn²⁺ và Cu.", answer: false },
      { key: "d", text: "Sức điện động của pin giảm dần theo thời gian, do sự thay đổi nồng độ ion Zn²⁺ và Cu²⁺ trong quá trình phản ứng.", answer: true }
    ],
    explanation: "a) Đúng. b) Đúng. c) Sai: Zn nhường electron (Zn → Zn²⁺ + 2e) nên Zn bị oxi hoá bởi Cu²⁺ (không phải bị khử). d) Đúng."
  },
  {
    id: "hh-tf9",
    lessonId: "phan2",
    lessonName: "Phần II (Đúng/Sai)",
    type: "tf",
    numberLabel: "Câu 9 (Đúng/Sai)",
    question: "Cho các phát biểu sau về pin nhiên liệu:",
    statements: [
      { key: "a", text: "Khác với acquy, chất phản ứng của pin nhiên liệu phải được cung cấp liên tục từ nguồn bên ngoài.", answer: true },
      { key: "b", text: "Pin nhiên liệu tạo ra điện năng nhờ năng lượng mặt trời.", answer: false },
      { key: "c", text: "Pin nhiên liệu biến đổi trực tiếp năng lượng hoá học thành điện năng.", answer: true },
      { key: "d", text: "Khi sử dụng, pin nhiên liệu không gây ô nhiễm môi trường.", answer: true }
    ],
    explanation: "a) Đúng. b) Sai: pin nhiên liệu tạo điện năng nhờ phản ứng oxi hóa – khử (hóa năng), không phải năng lượng mặt trời (đó là pin mặt trời). c) Đúng. d) Đúng."
  },
  {
    id: "hh-tf10",
    lessonId: "phan2",
    lessonName: "Phần II (Đúng/Sai)",
    type: "tf",
    numberLabel: "Câu 10 (Đúng/Sai)",
    question: "Cho biết: E°(Ni²⁺/Ni) = -0,257 V; E°(Cu²⁺/Cu) = +0,340 V. Một pin điện gồm thanh Ni nhúng trong dung dịch NiSO₄ 1M và thanh Cu nhúng trong dung dịch CuSO₄ 1M, nối qua cầu muối KCl và vôn kế V:",
    statements: [
      { key: "a", text: "Thanh Cu là cực dương và thanh Ni là cực âm của pin điện.", answer: true },
      { key: "b", text: "Sức điện động của pin ở 298K là 0,597 V và không đổi cho đến khi pin ngừng hoạt động.", answer: false },
      { key: "c", text: "Cầu muối KCl có tác dụng trung hoà điện tích của hai dung dịch muối.", answer: true },
      { key: "d", text: "Khối lượng điện cực Ni và Cu không thay đổi trong quá trình pin hoạt động.", answer: false }
    ],
    explanation: "a) Đúng (vì E°(Ni²⁺/Ni) < E°(Cu²⁺/Cu)). b) Sai: sức điện động ban đầu là 0,340 − (-0,257) = 0,597 V nhưng giảm dần theo thời gian khi pin hoạt động. c) Đúng. d) Sai: điện cực Ni bị tan dần (giảm khối lượng), còn điện cực Cu có Cu bám vào (tăng khối lượng)."
  },

  // ==================== PHẦN III: CÂU TRẮC NGHIỆM YÊU CẦU TRẢ LỜI NGẮN (10 CÂU) ====================
  {
    id: "hh-sa1",
    lessonId: "phan3",
    lessonName: "Phần III (Trả lời ngắn)",
    type: "short",
    numberLabel: "Câu 1 (Trả lời ngắn)",
    question: "[Amine] Cho methylamine lần lượt tác dụng với dung dịch HCl, dung dịch FeCl₃, dung dịch NaOH, dung dịch Br₂, HNO₂. Có bao nhiêu trường hợp xảy ra phản ứng?",
    answer: "3",
    explanation: "Có 3 trường hợp xảy ra phản ứng: dung dịch HCl (tạo muối CH₃NH₃Cl), dung dịch FeCl₃ (tạo kết tủa nâu đỏ Fe(OH)₃) và HNO₂ (tạo CH₃OH + N₂↑ + H₂O). Methylamine không phản ứng với NaOH và dung dịch Br₂."
  },
  {
    id: "hh-sa2",
    lessonId: "phan3",
    lessonName: "Phần III (Trả lời ngắn)",
    type: "short",
    numberLabel: "Câu 2 (Trả lời ngắn)",
    question: "[Amine – THPT 2025] Cho các phát biểu sau về tính chất của methylamine: (a) Methylamine làm giấy quỳ tím ẩm hóa đỏ; (b) Methylamine phản ứng được với HCl trong dung dịch; (c) Methylamine không phản ứng được với dung dịch FeCl₃ ở điều kiện thường; (d) Dung dịch methylamine phản ứng được với Cu(OH)₂. Số phát biểu đúng là bao nhiêu?",
    answer: "2",
    explanation: "Có 2 phát biểu đúng là (b) và (d). Phát biểu (a) sai vì methylamine làm quỳ tím hóa xanh; (c) sai vì methylamine phản ứng với dung dịch FeCl₃ tạo kết tủa nâu đỏ Fe(OH)₃."
  },
  {
    id: "hh-sa3",
    lessonId: "phan3",
    lessonName: "Phần III (Trả lời ngắn)",
    type: "short",
    numberLabel: "Câu 3 (Trả lời ngắn)",
    question: "[Amine] Cho 11,8 gam amine đơn chức X tác dụng vừa đủ với dung dịch HCl thu được 19,1 gam muối khan. Có bao nhiêu công thức cấu tạo ứng với công thức phân tử của X?",
    answer: "4",
    explanation: "Bảo toàn khối lượng: m(HCl) = 19,1 − 11,8 = 7,3 g → n(HCl) = 7,3 / 36,5 = 0,2 mol. Vì X đơn chức nên n(X) = 0,2 mol → M(X) = 11,8 / 0,2 = 59 (C₃H₉N). C₃H₉N có 4 đồng phân cấu tạo: CH₃CH₂CH₂NH₂, CH₃CH(NH₂)CH₃, CH₃NHCH₂CH₃ và (CH₃)₃N."
  },
  {
    id: "hh-sa4",
    lessonId: "phan3",
    lessonName: "Phần III (Trả lời ngắn)",
    type: "short",
    numberLabel: "Câu 4 (Trả lời ngắn)",
    question: "[Amine] Có tổng số bao nhiêu đồng phân cấu tạo amine bậc I và bậc II ứng với công thức phân tử C₄H₁₁N?",
    answer: "7",
    explanation: "Với C₄H₁₁N: amine bậc I (C₄H₉NH₂) có 4 đồng phân; amine bậc II gồm CH₃NHCH₂CH₂CH₃, CH₃NHCH(CH₃)₂ và C₂H₅NHC₂H₅ (3 đồng phân). Tổng số đồng phân bậc I và bậc II = 4 + 3 = 7."
  },
  {
    id: "hh-sa5",
    lessonId: "phan3",
    lessonName: "Phần III (Trả lời ngắn)",
    type: "short",
    numberLabel: "Câu 5 (Trả lời ngắn)",
    question: "[Polymer] Cho các polymer sau: poly(vinyl chloride); polyacrylonitrile; polyethylene; poly(methyl methacrylate). Số polymer dùng để sản xuất chất dẻo là bao nhiêu?",
    answer: "3",
    explanation: "Có 3 polymer dùng để sản xuất chất dẻo: poly(vinyl chloride) (PVC), polyethylene (PE) và poly(methyl methacrylate) (PMMA). Polyacrylonitrile dùng để sản xuất tơ nitron (tơ olon)."
  },
  {
    id: "hh-sa6",
    lessonId: "phan3",
    lessonName: "Phần III (Trả lời ngắn)",
    type: "short",
    numberLabel: "Câu 6 (Trả lời ngắn)",
    question: "[Polymer] Cho các tơ sau: tơ cellulose acetate, tơ capron, tơ nitron, tơ visco, tơ nylon-6,6. Có bao nhiêu tơ thuộc loại tơ bán tổng hợp?",
    answer: "2",
    explanation: "Có 2 tơ bán tổng hợp (tơ nhân tạo): tơ cellulose acetate và tơ visco. Các tơ capron, nitron và nylon-6,6 là tơ tổng hợp."
  },
  {
    id: "hh-sa7",
    lessonId: "phan3",
    lessonName: "Phần III (Trả lời ngắn)",
    type: "short",
    numberLabel: "Câu 7 (Trả lời ngắn)",
    question: "[Pin điện] Cho pin điện hoá tạo bởi hai cặp oxi hoá – khử ở điều kiện chuẩn: Pb²⁺/Pb và Zn²⁺/Zn với thế điện cực chuẩn tương ứng là −0,126 V và −0,762 V. Tính sức điện động chuẩn của pin (V).",
    answer: "0,636",
    explanation: "E°(pin) = E°(Pb²⁺/Pb) − E°(Zn²⁺/Zn) = (−0,126) − (−0,762) = 0,636 V."
  },
  {
    id: "hh-sa8",
    lessonId: "phan3",
    lessonName: "Phần III (Trả lời ngắn)",
    type: "short",
    numberLabel: "Câu 8 (Trả lời ngắn)",
    question: "[Pin điện] Lắp ráp pin điện hoá Sn – Cu ở điều kiện chuẩn. Cho biết các giá trị thế điện cực chuẩn: E°(Sn²⁺/Sn) = −0,137 V và E°(Cu²⁺/Cu) = +0,340 V. Sức điện động chuẩn của pin điện hoá trên là bao nhiêu volt (V)? (Làm tròn kết quả đến phần trăm).",
    answer: "0,48",
    explanation: "E°(pin Sn–Cu) = E°(Cu²⁺/Cu) − E°(Sn²⁺/Sn) = 0,340 − (−0,137) = 0,477 V ≈ 0,48 V."
  },
  {
    id: "hh-sa9",
    lessonId: "phan3",
    lessonName: "Phần III (Trả lời ngắn)",
    type: "short",
    numberLabel: "Câu 9 (Trả lời ngắn)",
    question: "[Pin điện] Ở điều kiện chuẩn, pin Zn - Fe có sức điện động 0,323V, pin Fe - Pb có sức điện động 0,321V, pin Pb - Cu có sức điện động 0,459V. Sức điện động chuẩn của pin Zn - Cu bằng bao nhiêu volt (V)? (Không làm tròn kết quả các phép tính trung gian, chỉ làm tròn kết quả cuối cùng đến hàng phần mười).",
    answer: "1,1",
    explanation: "E°(Zn–Cu) = E°(Zn–Fe) + E°(Fe–Pb) + E°(Pb–Cu) = 0,323 + 0,321 + 0,459 = 1,103 V ≈ 1,1 V."
  },
  {
    id: "hh-sa10",
    lessonId: "phan3",
    lessonName: "Phần III (Trả lời ngắn)",
    type: "short",
    numberLabel: "Câu 10 (Trả lời ngắn)",
    question: "[Pin điện] Cho các pin điện hoá và sức điện động chuẩn tương ứng: X–Y: 0,505 V; Y–Z: 0,597 V; Z–T: 0,495 V. Biết X, Y, Z, T là các kim loại. Sức điện động chuẩn của pin X – T bằng bao nhiêu volt (V)? (Làm tròn kết quả đến phần trăm).",
    answer: "1,60",
    acceptAnswers: ["1,60", "1.60", "1,6", "1.6"],
    explanation: "E°(X–T) = E°(X–Y) + E°(Y–Z) + E°(Z–T) = 0,505 + 0,597 + 0,495 = 1,597 V ≈ 1,60 V."
  }
];

/* ============================================================
   NỘI DUNG BÀI 12. GIAO THOA SÓNG · VẬT LÍ 11
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "bai-12",
  "title": "Bài 12. Giao thoa sóng",
  "chapter": "Chương 2 · Sóng",
  "intro": "Đặt điểm M ở các khoảng cách khác nhau tới hai nguồn, xem khi nào M dao động mạnh nhất, khi nào yếu nhất.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Hai nguồn kết hợp cần thoả mãn điều kiện nào?",
      "o": [
        "Cùng tần số, độ lệch pha không đổi theo thời gian",
        "Khác tần số nhưng cùng biên độ",
        "Cùng biên độ, pha thay đổi liên tục"
      ],
      "c": 0,
      "e": "Chỉ nguồn kết hợp mới tạo vân giao thoa ổn định.",
      "h": "Nghĩ tới điều kiện để vân đứng yên.",
      "r": {
        "t": "Vì sao pha phải không đổi?",
        "o": [
          "Để vị trí cực đại, cực tiểu không dịch chuyển",
          "Để sóng đi nhanh hơn",
          "Để biên độ tăng mãi"
        ],
        "c": 0
      }
    },
    {
      "t": "Hai nguồn cùng pha. Điểm M là cực đại giao thoa khi?",
      "o": [
        "d₂ − d₁ = kλ",
        "d₂ − d₁ = (k + ½)λ",
        "d₂ + d₁ = kλ"
      ],
      "c": 0,
      "e": "Hai sóng đến M cùng pha khi hiệu đường đi bằng số nguyên lần bước sóng.",
      "h": "Cùng pha nghĩa là hiệu đường đi nguyên lần λ.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì hiệu đường đi kλ làm hai sóng cùng pha tại M",
          "Vì tổng đường đi bằng kλ",
          "Vì M nằm trên đường trung trực"
        ],
        "c": 0
      }
    },
    {
      "t": "λ = 4 cm, d₁ = 10 cm, d₂ = 18 cm. Điểm M là gì?",
      "o": [
        "Cực đại giao thoa",
        "Cực tiểu giao thoa",
        "Không phải cực đại hay cực tiểu"
      ],
      "c": 0,
      "e": "d₂ − d₁ = 8 cm = 2λ nên M là cực đại.",
      "h": "Tính d₂ − d₁ rồi chia cho λ.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "d₂ − d₁ = 2λ là số nguyên lần λ",
          "d₂ − d₁ = 1,5λ",
          "d₂ + d₁ = 7λ"
        ],
        "c": 0
      }
    },
    {
      "t": "Thí nghiệm Y-âng: a = 1 mm, D = 2 m, λ = 0,5 μm. Khoảng vân i?",
      "o": [
        "1 mm",
        "0,25 mm",
        "4 mm",
        "1 μm"
      ],
      "c": 0,
      "e": "i = λD/a = 0,5·10⁻⁶·2/10⁻³ = 10⁻³ m = 1 mm.",
      "h": "Đổi μm, mm về mét.",
      "r": {
        "t": "Vì sao phải đổi đơn vị trước?",
        "o": [
          "Vì a, D, λ phải cùng hệ đơn vị",
          "Vì i luôn tính bằng μm",
          "Vì D không có đơn vị"
        ],
        "c": 0
      }
    }
  ],
  "MS": [
    {
      "t": "chỉnh để M là <b>cực đại giao thoa</b>.",
      "h": "Δ/λ phải là số nguyên.",
      "d": "Hiệu đường đi là nguyên lần λ.",
      "k": "Cực đại khi hiệu đường đi d₂ − d₁ = kλ (hai nguồn cùng pha)."
    },
    {
      "t": "chỉnh để M là <b>cực tiểu giao thoa</b>.",
      "h": "Δ/λ phải là số bán nguyên (…, 0,5; 1,5; …).",
      "d": "Hiệu đường đi là (k + ½)λ.",
      "k": "Cực tiểu khi d₂ − d₁ = (k + ½)λ."
    },
    {
      "t": "đặt λ = 4 cm và chỉnh d₁, d₂ để M là cực đại bậc k = 2.",
      "h": "d₂ − d₁ = 2λ = 8 cm.",
      "d": "Ví dụ d₁ = 10 cm và d₂ = 18 cm.",
      "k": "Cực đại bậc 2: d₂ − d₁ = 2λ; với λ = 4 cm thì hiệu đường đi là 8 cm."
    }
  ],
  "TF": [
    {
      "t": "Giao thoa của hai nguồn kết hợp cùng pha.",
      "s": [
        {
          "t": "a) Cực đại giao thoa khi d₂ − d₁ = kλ.",
          "v": true,
          "e": "Hai sóng cùng pha tại M."
        },
        {
          "t": "b) Cực tiểu giao thoa khi d₂ − d₁ = kλ.",
          "v": false,
          "e": "Cực tiểu khi d₂ − d₁ = (k + ½)λ."
        },
        {
          "t": "c) Nguồn kết hợp có cùng tần số và độ lệch pha không đổi.",
          "v": true,
          "e": "Điều kiện nguồn kết hợp."
        },
        {
          "t": "d) Điểm có d₂ − d₁ = 1,5λ là cực tiểu.",
          "v": true,
          "e": "1,5 = 1 + ½."
        }
      ]
    },
    {
      "t": "Thí nghiệm Y-âng.",
      "s": [
        {
          "t": "a) Khoảng vân i = λD/a.",
          "v": true,
          "e": "Công thức Y-âng."
        },
        {
          "t": "b) Tăng D thì khoảng vân tăng.",
          "v": true,
          "e": "i tỉ lệ thuận với D."
        },
        {
          "t": "c) Tăng a thì khoảng vân tăng.",
          "v": false,
          "e": "i tỉ lệ nghịch với a."
        },
        {
          "t": "d) Trên màn có vân sáng và vân tối xen kẽ.",
          "v": true,
          "e": "Hiện tượng giao thoa."
        }
      ]
    }
  ],
  "TRAPS": [
    "Cực đại: <b>kλ</b>. Cực tiểu: <b>(k + ½)λ</b>. Đừng đổi chỗ hai điều kiện.",
    "Dùng <b>hiệu</b> đường đi d₂ − d₁, không phải tổng.",
    "Chỉ <b>nguồn kết hợp</b> mới cho vân giao thoa ổn định.",
    "Đổi cm, mm, μm về cùng một đơn vị trước khi dùng i = λD/a."
  ],
  "CARDS": [
    [
      "Nguồn kết hợp",
      "Cùng tần số, Δφ không đổi",
      "Điều kiện để có vân giao thoa ổn định."
    ],
    [
      "Hai nguồn cùng pha",
      "Cực đại: d₂ − d₁ = kλ",
      "Cực tiểu: d₂ − d₁ = (k + ½)λ."
    ],
    [
      "Thí nghiệm Y-âng",
      "i = λD/a",
      "Khoảng vân i; a, D, λ cùng hệ đơn vị."
    ]
  ],
  "MORE": "<b>🔭 Biết thêm: ánh sáng cũng giao thoa</b><p>Thí nghiệm Y-âng cho vân sáng, vân tối xen kẽ, chứng tỏ ánh sáng có tính chất sóng. Biết i, D, a thì tìm được λ = ia/D.</p>"
};

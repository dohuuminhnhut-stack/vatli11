/* ============================================================
   NỘI DUNG BÀI 14. BÀI TẬP VỀ SÓNG · VẬT LÍ 11
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "bai-14",
  "title": "Bài 14. Bài tập về sóng",
  "chapter": "Chương 2 · Sóng",
  "intro": "Luyện đọc đồ thị sóng, tính v, f, λ và kiểm tra điều kiện sóng dừng bằng thanh trượt.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Từ đồ thị li độ theo toạ độ (u theo x) tại một thời điểm, ta đọc trực tiếp được đại lượng nào?",
      "o": [
        "Bước sóng λ",
        "Chu kì T",
        "Tần số f"
      ],
      "c": 0,
      "e": "Đồ thị u–x cho λ (khoảng cách hai đỉnh liên tiếp); đồ thị u–t của một điểm mới cho T.",
      "h": "Trục hoành là toạ độ x.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Hai đỉnh liên tiếp trên trục x cách nhau λ",
          "Hai đỉnh liên tiếp trên trục x cách nhau T",
          "Đồ thị này không có đỉnh"
        ],
        "c": 0
      }
    },
    {
      "t": "Sóng có λ = 2 m và T = 0,5 s. Tốc độ truyền sóng?",
      "o": [
        "4 m/s",
        "1 m/s",
        "0,25 m/s",
        "2,5 m/s"
      ],
      "c": 0,
      "e": "v = λ/T = 2/0,5 = 4 m/s.",
      "h": "v = λ/T.",
      "r": {
        "t": "Công thức nào đúng?",
        "o": [
          "v = λ/T",
          "v = λT",
          "v = T/λ"
        ],
        "c": 0
      }
    },
    {
      "t": "Hai nguồn cùng pha. Điểm M là cực tiểu giao thoa khi?",
      "o": [
        "d₂ − d₁ = (k + ½)λ",
        "d₂ − d₁ = kλ",
        "d₂ − d₁ = 0 luôn"
      ],
      "c": 0,
      "e": "Hai sóng ngược pha tại M khi hiệu đường đi là số bán nguyên lần λ.",
      "h": "Cực tiểu là hai sóng ngược pha.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Hiệu đường đi (k+½)λ làm hai sóng ngược pha tại M",
          "Vì tổng đường đi bằng 0",
          "Vì M ở rất xa"
        ],
        "c": 0
      }
    },
    {
      "t": "Dây dài L = 1 m, hai đầu cố định, λ = 0,5 m. Trên dây có mấy bụng?",
      "o": [
        "4",
        "2",
        "1",
        "0,5"
      ],
      "c": 0,
      "e": "L = nλ/2 nên n = 2L/λ = 4.",
      "h": "n = 2L/λ.",
      "r": {
        "t": "Vì sao n là số bụng?",
        "o": [
          "Mỗi bó sóng dài λ/2 và chứa một bụng",
          "Mỗi bó dài λ",
          "Mỗi bó chứa hai bụng"
        ],
        "c": 0
      }
    }
  ],
  "MS": [
    {
      "t": "chỉnh để tốc độ truyền sóng v = 2 m/s.",
      "h": "v = λ/T.",
      "d": "Nhiều cặp (λ; T) cho cùng v.",
      "k": "v = λ/T: đọc λ từ đồ thị u–x, đọc T từ đồ thị u–t."
    },
    {
      "t": "đặt tần số f = 0,5 Hz và v = 1 m/s.",
      "h": "T = 1/f = 2 s; λ = vT.",
      "d": "λ = 2 m.",
      "k": "f = 1/T và v = λf nên λ = v/f."
    },
    {
      "t": "dây dài 2 m, hai đầu cố định: chỉnh λ để có sóng dừng với <b>4 bụng</b>.",
      "h": "n = 2L/λ = 4/λ = 4.",
      "d": "λ = 1 m.",
      "k": "Hai đầu cố định: n = 2L/λ phải nguyên; 4 bụng với L = 2 m cho λ = 1 m."
    }
  ],
  "TF": [
    {
      "t": "Sóng có λ = 2 m và T = 0,5 s.",
      "s": [
        {
          "t": "a) Tốc độ truyền sóng là 4 m/s.",
          "v": true,
          "e": "v = λ/T."
        },
        {
          "t": "b) Tần số sóng là 2 Hz.",
          "v": true,
          "e": "f = 1/T."
        },
        {
          "t": "c) Đồ thị u theo x cho trực tiếp chu kì T.",
          "v": false,
          "e": "Đồ thị u–x cho λ."
        },
        {
          "t": "d) Đồ thị u theo t của một điểm cho trực tiếp chu kì T.",
          "v": true,
          "e": "Đọc T trên trục thời gian."
        }
      ]
    },
    {
      "t": "Dây dài 1 m, hai đầu cố định, λ = 0,5 m.",
      "s": [
        {
          "t": "a) Có sóng dừng với 4 bụng.",
          "v": true,
          "e": "n = 2L/λ = 4."
        },
        {
          "t": "b) Điều kiện L = nλ/2 thoả mãn với n = 4.",
          "v": true,
          "e": "4·0,25 = 1 m."
        },
        {
          "t": "c) Nếu λ = 0,8 m vẫn có sóng dừng.",
          "v": false,
          "e": "n = 2,5 không nguyên."
        },
        {
          "t": "d) Mỗi bó sóng dài λ/2.",
          "v": true,
          "e": "Hai nút liên tiếp."
        }
      ]
    }
  ],
  "TRAPS": [
    "Luôn phân biệt <b>λ, T, f, v</b> trước khi thay số.",
    "Đồ thị u–x cho <b>λ</b>; đồ thị u–t của một điểm cho <b>T</b>.",
    "Sóng dừng hai đầu cố định: n = 2L/λ phải là <b>số nguyên ≥ 1</b>.",
    "Đổi đơn vị rồi mới thay số, và kiểm tra kết quả có hợp lí về độ lớn."
  ],
  "CARDS": [
    [
      "Công thức cốt lõi",
      "λ = vT = v/f · f = 1/T",
      "Phân biệt kĩ λ, T, f, v."
    ],
    [
      "Giao thoa (hai nguồn cùng pha)",
      "Cực đại: kλ · Cực tiểu: (k+½)λ",
      "Với d₂ − d₁."
    ],
    [
      "Sóng dừng",
      "L = nλ/2 (hai đầu cố định)",
      "Một đầu tự do: L = (2n+1)λ/4."
    ]
  ],
  "MORE": "<b>🔭 Biết thêm: bài tập kết hợp</b><p>Bài thi thường ghép hai ý: dùng đồ thị để tìm λ và T rồi tính v; sau đó dùng λ cho giao thoa hoặc sóng dừng. Giữ đơn vị thống nhất cho cả bài.</p>"
};

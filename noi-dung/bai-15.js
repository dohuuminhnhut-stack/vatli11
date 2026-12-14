/* ============================================================
   NỘI DUNG BÀI 15. THỰC HÀNH: ĐO TỐC ĐỘ TRUYỀN ÂM · VẬT LÍ 11
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "bai-15",
  "title": "Bài 15. Thực hành: đo tốc độ truyền âm",
  "chapter": "Chương 2 · Sóng",
  "intro": "Tự tìm hai vị trí cộng hưởng của cột khí trong ống rồi tính tốc độ truyền âm bằng v = 2f(l₂ − l₁).",
  "MINTH": 9,
  "Q": [
    {
      "t": "Hai vị trí cộng hưởng liên tiếp của cột khí trong ống cách nhau bao nhiêu?",
      "o": [
        "λ/2",
        "λ",
        "λ/4"
      ],
      "c": 0,
      "e": "Các vị trí cộng hưởng liên tiếp cách nhau nửa bước sóng: l₂ − l₁ = λ/2.",
      "h": "Nhớ khoảng cách giữa hai nút liên tiếp.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Mỗi lần cộng hưởng tiếp theo thêm một nửa bước sóng vào cột khí",
          "Mỗi lần thêm một bước sóng",
          "Mỗi lần thêm λ/4"
        ],
        "c": 0
      }
    },
    {
      "t": "f = 500 Hz, l₂ − l₁ = 34 cm. Tốc độ truyền âm?",
      "o": [
        "340 m/s",
        "170 m/s",
        "680 m/s",
        "1 700 m/s"
      ],
      "c": 0,
      "e": "v = 2f(l₂ − l₁) = 2·500·0,34 = 340 m/s.",
      "h": "Đổi cm sang m.",
      "r": {
        "t": "Công thức nào đúng?",
        "o": [
          "v = 2f(l₂ − l₁)",
          "v = f(l₂ − l₁)",
          "v = f/(l₂ − l₁)"
        ],
        "c": 0
      }
    },
    {
      "t": "Tốc độ truyền âm trong không khí xấp xỉ bao nhiêu?",
      "o": [
        "340 m/s",
        "3·10⁸ m/s",
        "34 m/s"
      ],
      "c": 0,
      "e": "Trong không khí âm truyền với tốc độ khoảng 340 m/s.",
      "h": "Âm khác ánh sáng.",
      "r": {
        "t": "Vì sao khác 3·10⁸ m/s?",
        "o": [
          "Vì âm là sóng cơ, ánh sáng là sóng điện từ",
          "Vì âm nhanh hơn ánh sáng",
          "Vì hai loại sóng giống hệt nhau"
        ],
        "c": 0
      }
    },
    {
      "t": "Khi cột khí cộng hưởng, ta nghe thấy âm như thế nào?",
      "o": [
        "To nhất",
        "Nhỏ nhất",
        "Không nghe thấy"
      ],
      "c": 0,
      "e": "Cộng hưởng làm biên độ dao động của cột khí cực đại nên âm to nhất.",
      "h": "Cộng hưởng là biên độ cực đại.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì tần số nguồn bằng tần số riêng của cột khí",
          "Vì ống dài hơn",
          "Vì nước nóng lên"
        ],
        "c": 0
      }
    }
  ],
  "MS": [
    {
      "t": "với âm thoa <b>500 Hz</b>, tìm vị trí cột khí cho âm to nhất <b>lần 1</b> (thanh độ to đạt 100,0%).",
      "h": "Kéo mực nước từ trên xuống; khi độ to gần 100% thì chỉnh từng 0,5 cm cho tới đúng 100,0%. Vị trí đầu tiên ≈ 17 cm.",
      "d": "l₁ = λ/4 = 17 cm (bỏ qua hiệu chỉnh đầu ống).",
      "k": "Cộng hưởng lần 1 của ống một đầu kín: l₁ ≈ λ/4 (bỏ qua hiệu chỉnh đầu ống)."
    },
    {
      "t": "vẫn âm thoa 500 Hz, tìm vị trí âm to nhất <b>lần 2</b> (đỉnh liền kề, không bỏ sót đỉnh nào).",
      "h": "Cách vị trí lần 1 khoảng λ/2 = 34 cm.",
      "d": "l₂ = 51 cm; chip tính v = 2f(l₂ − l₁) = 340 m/s (mô hình lí tưởng).",
      "k": "Hai cộng hưởng liên tiếp cách nhau λ/2: v = 2f(l₂ − l₁)."
    },
    {
      "t": "đổi sang âm thoa <b>1 000 Hz</b> và tìm vị trí âm to nhất <b>lần 1</b>.",
      "h": "λ giảm một nửa nên l₁ = 8,5 cm.",
      "d": "f tăng gấp đôi thì λ và l₁ giảm một nửa.",
      "k": "f tăng gấp đôi thì λ và l₁ giảm một nửa."
    }
  ],
  "TF": [
    {
      "t": "Đo tốc độ truyền âm bằng ống cộng hưởng.",
      "s": [
        {
          "t": "a) Độ dài cột khí l đo từ miệng ống tới mặt nước.",
          "v": true,
          "e": "Quy ước đo."
        },
        {
          "t": "b) Hai vị trí cộng hưởng liên tiếp cách nhau λ/2.",
          "v": true,
          "e": "l₂ − l₁ = λ/2."
        },
        {
          "t": "c) Công thức tính tốc độ là v = f(l₂ − l₁).",
          "v": false,
          "e": "v = 2f(l₂ − l₁)."
        },
        {
          "t": "d) Khi cộng hưởng âm nghe to nhất.",
          "v": true,
          "e": "Biên độ cực đại."
        }
      ]
    },
    {
      "t": "f = 500 Hz, l₁ = 17 cm, l₂ = 51 cm.",
      "s": [
        {
          "t": "a) λ/2 = 34 cm.",
          "v": true,
          "e": "l₂ − l₁."
        },
        {
          "t": "b) λ = 68 cm.",
          "v": true,
          "e": "Gấp đôi 34 cm."
        },
        {
          "t": "c) v = 340 m/s.",
          "v": true,
          "e": "500·0,68."
        },
        {
          "t": "d) v = 170 m/s.",
          "v": false,
          "e": "170 là f(l₂ − l₁), thiếu hệ số 2."
        }
      ]
    }
  ],
  "TRAPS": [
    "Đo l từ <b>miệng ống</b> tới mặt nước, và đọc thước đúng vạch.",
    "l₂ − l₁ = <b>λ/2</b>, không phải λ.",
    "Đo nhiều lần, lấy giá trị trung bình; làm thí nghiệm nơi yên tĩnh.",
    "Hiệu l₂ − l₁ mới bằng λ/2; không dùng l₁ riêng lẻ để tính λ."
  ],
  "CARDS": [
    [
      "Nguyên lí",
      "Cộng hưởng cột khí",
      "Ống một đầu kín, âm to nhất khi có sóng dừng."
    ],
    [
      "Hai vị trí liên tiếp",
      "λ/2 = l₂ − l₁",
      "l đo từ miệng ống tới mặt nước."
    ],
    [
      "Tốc độ truyền âm",
      "v = 2f(l₂ − l₁)",
      "Trong không khí xấp xỉ 340 m/s."
    ]
  ],
  "MORE": "<b>🔭 Biết thêm: vì sao dùng hiệu l₂ − l₁</b><p>Ngoài miệng ống còn có một đoạn hiệu chỉnh nhỏ, nên l₁ không đúng bằng λ/4. Lấy hiệu l₂ − l₁ giúp triệt tiêu đoạn hiệu chỉnh đó.</p>"
};

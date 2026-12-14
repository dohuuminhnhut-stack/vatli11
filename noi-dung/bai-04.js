/* ============================================================
   NỘI DUNG BÀI 4. BÀI TẬP VỀ DAO ĐỘNG ĐIỀU HOÀ · VẬT LÍ 11
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "bai-04",
  "title": "Bài 4. Bài tập về dao động điều hoà",
  "chapter": "Chương 1 · Dao động",
  "intro": "Từ li độ và vận tốc lúc t = 0, tìm biên độ và pha ban đầu bằng đường tròn pha.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Lúc t = 0 vật ở biên dương (x₀ = A, v₀ = 0). Pha ban đầu φ?",
      "o": [
        "0",
        "π/2",
        "π",
        "−π/2"
      ],
      "c": 0,
      "e": "x₀ = A cos φ = A nên cos φ = 1, φ = 0.",
      "h": "Thay x₀ = A vào x₀ = A cos φ.",
      "r": {
        "t": "Vì sao φ = 0?",
        "o": [
          "Vì cos φ = 1",
          "Vì sin φ = 1",
          "Vì cos φ = 0"
        ],
        "c": 0
      }
    },
    {
      "t": "Lúc t = 0 vật ở vị trí cân bằng và đi theo chiều dương (v₀ > 0). Pha ban đầu φ?",
      "o": [
        "−π/2",
        "π/2",
        "0",
        "π"
      ],
      "c": 0,
      "e": "x₀ = 0 nên cos φ = 0; v₀ = −ωA sin φ > 0 nên sin φ < 0, vậy φ = −π/2.",
      "h": "Xét dấu của sin φ từ v₀.",
      "r": {
        "t": "Vì sao chọn −π/2 mà không phải π/2?",
        "o": [
          "Vì v₀ > 0 đòi hỏi sin φ < 0",
          "Vì x₀ < 0",
          "Vì A < 0"
        ],
        "c": 0
      }
    },
    {
      "t": "Hai đỉnh liên tiếp của đồ thị x–t cách nhau 2 s. Tần số của dao động?",
      "o": [
        "0,5 Hz",
        "2 Hz",
        "π Hz",
        "1 Hz"
      ],
      "c": 0,
      "e": "T = 2 s nên f = 1/T = 0,5 Hz.",
      "h": "Khoảng cách hai đỉnh liên tiếp là một chu kì.",
      "r": {
        "t": "Vì sao hai đỉnh liên tiếp cho T?",
        "o": [
          "Vì tại hai đỉnh liên tiếp vật lặp lại cùng trạng thái x = A và v = 0",
          "Vì hai đỉnh khác biên độ",
          "Vì chúng ngược pha"
        ],
        "c": 0
      }
    },
    {
      "t": "Lúc t = 0, x₀ = 3 cm và v₀/ω = 4 cm. Biên độ A?",
      "o": [
        "5 cm",
        "7 cm",
        "1 cm",
        "3,5 cm"
      ],
      "c": 0,
      "e": "A = √(x₀² + (v₀/ω)²) = √(9 + 16) = 5 cm.",
      "h": "A = √(x₀² + (v₀/ω)²).",
      "r": {
        "t": "Vì sao dùng tổng bình phương?",
        "o": [
          "Vì x₀ = A cos φ và v₀/ω = −A sin φ, bình phương rồi cộng lại",
          "Vì A = x₀ + v₀/ω",
          "Vì A = x₀·v₀"
        ],
        "c": 0
      }
    }
  ],
  "MS": [
    {
      "t": "đặt vật lúc t = 0 ở <b>vị trí cân bằng, đi về phía âm</b> với A = 4 cm.",
      "h": "x₀ = 0 và v₀ &lt; 0 (v₀/ω = −4).",
      "d": "φ = +π/2 (vì sin φ &gt; 0 khi v₀ &lt; 0).",
      "k": "x₀ = 0 và v₀ < 0 cho φ = +π/2."
    },
    {
      "t": "đặt vật lúc t = 0 ở <b>biên âm</b> với A = 4 cm.",
      "h": "x₀ = −4 và v₀ = 0.",
      "d": "φ = π (cos φ = −1).",
      "k": "x₀ = −A và v₀ = 0 cho φ = π."
    },
    {
      "t": "đặt vật lúc t = 0 ở <b>vị trí cân bằng, đi về phía dương</b> với A = 4 cm.",
      "h": "x₀ = 0 và v₀ &gt; 0.",
      "d": "φ = −π/2.",
      "k": "x₀ = 0 và v₀ > 0 cho φ = −π/2."
    }
  ],
  "TF": [
    {
      "t": "Lúc t = 0 vật ở vị trí cân bằng và đi theo chiều âm, biên độ 4 cm.",
      "s": [
        {
          "t": "a) Pha ban đầu φ = π/2 rad.",
          "v": true,
          "e": "x₀ = 0 và v₀ < 0 cho φ = π/2."
        },
        {
          "t": "b) Có thể viết x = 4cos(ωt + π/2) cm.",
          "v": true,
          "e": "Thay φ = π/2."
        },
        {
          "t": "c) Vận tốc lúc t = 0 là dương.",
          "v": false,
          "e": "Đi theo chiều âm nên v₀ < 0."
        },
        {
          "t": "d) Lúc t = 0 thế năng của vật cực đại.",
          "v": false,
          "e": "Ở vị trí cân bằng thế năng bằng 0."
        }
      ]
    },
    {
      "t": "Đồ thị x–t có hai đỉnh liên tiếp cách nhau 4 s, đỉnh cao 6 cm.",
      "s": [
        {
          "t": "a) Chu kì T = 4 s.",
          "v": true,
          "e": "Hai đỉnh liên tiếp cách nhau một chu kì."
        },
        {
          "t": "b) Tần số f = 0,25 Hz.",
          "v": true,
          "e": "f = 1/T."
        },
        {
          "t": "c) Tần số góc ω = π/2 rad/s.",
          "v": true,
          "e": "ω = 2π/4."
        },
        {
          "t": "d) Biên độ A = 12 cm.",
          "v": false,
          "e": "Biên độ bằng độ cao đỉnh: 6 cm."
        }
      ]
    }
  ],
  "TRAPS": [
    "Xác định φ cần <b>cả dấu của cos φ và sin φ</b> (qua x₀ và v₀), đừng chỉ dùng tan.",
    "Đổi đơn vị (cm sang m) trước khi thay vào công thức nếu đề yêu cầu.",
    "Máy tính phải ở chế độ <b>RAD</b> khi tính φ, ωt + φ.",
    "Đọc A và T từ đồ thị trước, rồi mới tính f và ω."
  ],
  "CARDS": [
    [
      "Công thức cốt lõi",
      "T = 2π/ω · f = 1/T",
      "x = A cos(ωt + φ)."
    ],
    [
      "Biên độ",
      "A = √(x₀² + (v₀/ω)²)",
      "Từ x₀ và v₀ lúc t = 0."
    ],
    [
      "Tìm φ",
      "x₀ = A cos φ · v₀ = −ωA sin φ",
      "Chú ý dấu của x₀ và v₀."
    ]
  ],
  "MORE": "<b>🔭 Biết thêm: pha ban đầu khác biên hoặc cân bằng</b><p>Ví dụ x₀ = 2 cm, v₀/ω = −2 cm: A = 2√2 cm; cos φ = 2/(2√2) &gt; 0 và sin φ = 2/(2√2) &gt; 0 (vì v₀ &lt; 0) nên φ = π/4. Trong phòng thí nghiệm, thử đặt x₀ = 2 và v₀/ω = −2 để đối chiếu.</p>"
};

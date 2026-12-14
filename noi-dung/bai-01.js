/* ============================================================
   NỘI DUNG BÀI 1. DAO ĐỘNG ĐIỀU HOÀ · VẬT LÍ 11
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "bai-01",
  "title": "Bài 1. Dao động điều hoà",
  "chapter": "Chương 1 · Dao động",
  "intro": "Điều khiển một con lắc lò xo, xem đồ thị chạy cùng nhịp.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Một vật dao động điều hoà qua vị trí cân bằng hai lần liên tiếp. Đó đã là một chu kì chưa?",
      "o": [
        "Rồi, đúng một chu kì",
        "Chưa, mới là nửa chu kì",
        "Tuỳ vào biên độ"
      ],
      "c": 1,
      "e": "Hai lần liên tiếp qua vị trí cân bằng theo hai chiều ngược nhau, cách nhau T/2.",
      "h": "Để ý chiều chuyển động mỗi lần qua vị trí cân bằng.",
      "r": {
        "t": "Chọn lí do đúng.",
        "o": [
          "Vì biên độ nhỏ nên chu kì ngắn hơn",
          "Vì hai lần qua theo hai chiều ngược nhau",
          "Vì vật nhanh nhất ở vị trí cân bằng"
        ],
        "c": 1
      }
    },
    {
      "t": "x = 4cos(2πt + π/2) cm. Tại t = 0 vật ở đâu và chuyển động thế nào?",
      "o": [
        "x = 4 cm, v = 0",
        "x = 0, đi về phía dương",
        "x = 0, đi về phía âm",
        "x = −4 cm, v = 0"
      ],
      "c": 2,
      "e": "x₀ = 4cos(π/2) = 0; v₀ = −ωA sin(π/2) < 0 nên đi về phía âm.",
      "h": "Thay t = 0 vào x và v = −ωA sin(ωt + φ).",
      "r": {
        "t": "Điều gì quyết định chiều chuyển động lúc t = 0?",
        "o": [
          "Dấu của v₀ = −ωA sin φ",
          "Giá trị của biên độ A",
          "Dấu của x₀"
        ],
        "c": 0
      }
    },
    {
      "t": "Từ đồ thị có T = 2 s thì tần số góc ω bằng bao nhiêu?",
      "o": [
        "2π rad/s",
        "π rad/s",
        "0,5 rad/s",
        "π/2 rad/s"
      ],
      "c": 1,
      "e": "ω = 2π/T = π rad/s.",
      "h": "ω = 2π/T.",
      "r": {
        "t": "Vì sao đơn vị của ω là rad/s?",
        "o": [
          "Vì ω là số dao động mỗi giây",
          "Vì ω là pha (rad) biến thiên mỗi giây",
          "Vì ω bằng chu kì"
        ],
        "c": 1
      }
    },
    {
      "t": "Hai vật cùng T = 2 s. Vật ① đạt biên dương lúc 0,3 s, vật ② lúc 0,5 s. Kết luận đúng?",
      "o": [
        "① sớm pha hơn ②, Δφ = 0,2π rad",
        "② sớm pha hơn ①, Δφ = 0,2π rad",
        "① sớm pha hơn ②, Δφ = 0,2 rad",
        "Hai vật cùng pha"
      ],
      "c": 0,
      "e": "Δt = 0,2 s nên Δφ = 2π·0,2/2 = 0,2π rad; ① đạt đỉnh trước nên sớm pha.",
      "h": "Δφ = 2π·Δt/T; vật đạt đỉnh trước thì sớm pha.",
      "r": {
        "t": "Vì sao ① sớm pha hơn?",
        "o": [
          "Vì ① có biên độ lớn hơn",
          "Vì ① có chu kì lớn hơn",
          "Vì ① đạt cùng trạng thái trước ②"
        ],
        "c": 2
      }
    }
  ],
  "MS": [
    {
      "t": "kéo ba thanh trượt để đường <b style=\"color:#4f46e5\">tím chàm</b> (của em) trùng đường <b style=\"color:#e8590c\">cam nét đứt</b> (mục tiêu).",
      "h": "Đỉnh cao nhất của đường mờ cho A; khoảng cách giữa hai đỉnh cho T; đường mờ bắt đầu ngay ở đỉnh +A lúc t = 0, nên φ = 0.",
      "d": "A = 3 cm, T = 2 s, φ = 0.",
      "k": "A là độ cao của đỉnh, T là khoảng cách giữa hai đỉnh liên tiếp. Vật bắt đầu ở biên dương lúc t = 0 thì φ = 0."
    },
    {
      "t": "kéo ba thanh trượt để đường <b style=\"color:#4f46e5\">tím chàm</b> (của em) trùng đường <b style=\"color:#e8590c\">cam nét đứt</b> (mục tiêu).",
      "h": "Lúc t = 0 đường mờ ở vị trí cân bằng (x = 0) và đang đi xuống, nên φ = π/2.",
      "d": "A = 4 cm, T = 1 s, φ = π/2.",
      "k": "Lúc t = 0 vật ở vị trí cân bằng và đi về phía âm thì φ = +π/2."
    },
    {
      "t": "kéo ba thanh trượt để đường <b style=\"color:#4f46e5\">tím chàm</b> (của em) trùng đường <b style=\"color:#e8590c\">cam nét đứt</b> (mục tiêu).",
      "h": "Lúc t = 0 đường mờ ở vị trí cân bằng và đang đi lên (v₀ > 0), nên φ = −π/2.",
      "d": "A = 2 cm, T = 4 s, φ = −π/2.",
      "k": "Lúc t = 0 vật ở vị trí cân bằng và đi về phía dương thì φ = −π/2."
    }
  ],
  "TF": [
    {
      "t": "Một vật dao động điều hoà theo phương trình x = 4cos(2πt) cm (t tính bằng giây).",
      "s": [
        {
          "t": "a) Biên độ dao động là 4 cm.",
          "v": true,
          "e": "A = 4 cm, đọc trực tiếp từ phương trình."
        },
        {
          "t": "b) Chu kì dao động là 2 s.",
          "v": false,
          "e": "ω = 2π rad/s nên T = 2π/ω = 1 s."
        },
        {
          "t": "c) Tại t = 0, vật ở vị trí biên dương.",
          "v": true,
          "e": "x₀ = 4cos 0 = 4 cm = A."
        },
        {
          "t": "d) Tốc độ cực đại của vật là 8π cm/s.",
          "v": true,
          "e": "v_max = ωA = 2π·4 = 8π cm/s, khoảng 25,1 cm/s."
        }
      ]
    },
    {
      "t": "Hai dao động x₁ = 3cos(πt) cm và x₂ = 3cos(πt − π/2) cm.",
      "s": [
        {
          "t": "a) Hai dao động có cùng chu kì 2 s.",
          "v": true,
          "e": "ω = π rad/s cho cả hai nên T = 2π/π = 2 s."
        },
        {
          "t": "b) Độ lệch pha Δφ = φ₁ − φ₂ = +π/2 rad.",
          "v": true,
          "e": "φ₁ = 0, φ₂ = −π/2 nên Δφ = 0 − (−π/2) = +π/2."
        },
        {
          "t": "c) Dao động 2 sớm pha hơn dao động 1.",
          "v": false,
          "e": "Δφ > 0 nên dao động 1 mới là dao động sớm pha."
        },
        {
          "t": "d) Hai dao động ngược pha nhau.",
          "v": false,
          "e": "Ngược pha khi Δφ = π, còn ở đây Δφ = π/2."
        }
      ]
    }
  ],
  "TRAPS": [
    "Qua vị trí cân bằng hai lần liên tiếp chỉ là <b>nửa</b> chu kì. Hai lần đó vật đi theo hai chiều ngược nhau. Một chu kì phải cùng vị trí <u>và</u> cùng chiều.",
    "φ tính bằng <b>radian</b>. Hãy đặt máy tính ở chế độ RAD. Ở chế độ DEG, cos(π/2) cho ra gần 1 thay vì 0.",
    "Đo T giữa hai điểm <b>cùng li độ và cùng chiều</b> đi qua. Hai điểm chỉ cùng li độ mà ngược chiều thì cách nhau chưa đủ một chu kì.",
    "Vị trí cân bằng không có nghĩa là vật đứng yên: ở đó <b>tốc độ lớn nhất</b>. Vật chỉ dừng tức thời ở vị trí biên."
  ],
  "CARDS": [
    [
      "Phương trình",
      "x = A cos(ωt + φ)",
      "A là độ lệch lớn nhất khỏi vị trí cân bằng; φ là pha tại t = 0."
    ],
    [
      "Chu kì · tần số",
      "T = 2π/ω · f = 1/T",
      "ω = 2πf, đơn vị rad/s."
    ],
    [
      "Vận tốc · gia tốc",
      "v = −ωA sin(ωt + φ)",
      "a = −ω²x: khi vật lệch khỏi vị trí cân bằng, a hướng về vị trí cân bằng."
    ]
  ],
  "MORE": "<b>🔭 Biết thêm: các pha ban đầu khác</b><p>Ở các phần trên em chỉ gặp φ = 0, ±π/2, π (vật ở biên hoặc vị trí cân bằng lúc t = 0). Với pha khác vẫn dùng x₀ = A cos φ và dấu của v₀ = −ωA sin φ:</p><table><tr><th>φ</th><th>x₀</th><th>Chiều lúc t = 0</th></tr><tr><td>π/3</td><td>A/2</td><td>âm</td></tr><tr><td>−π/3</td><td>A/2</td><td>dương</td></tr><tr><td>2π/3</td><td>−A/2</td><td>âm</td></tr><tr><td>−2π/3</td><td>−A/2</td><td>dương</td></tr></table><p>Thử: kéo thanh trượt φ tới 60° hoặc −120° trong phòng thí nghiệm rồi đối chiếu với bảng.</p>"
};

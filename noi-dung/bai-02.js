/* ============================================================
   NỘI DUNG BÀI 2. MÔ TẢ DAO ĐỘNG ĐIỀU HOÀ · VẬT LÍ 11
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "bai-02",
  "title": "Bài 2. Mô tả dao động điều hoà",
  "chapter": "Chương 1 · Dao động",
  "intro": "Đặt hai dao động cạnh nhau, đổi chu kì và pha ban đầu để thấy thế nào là sớm pha, trễ pha, cùng pha, ngược pha.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Tần số f của một dao động tăng lên. Chu kì T thay đổi thế nào?",
      "o": [
        "Giảm",
        "Tăng",
        "Không đổi"
      ],
      "c": 0,
      "e": "f = 1/T nên f tăng thì T giảm.",
      "h": "Dùng f = 1/T.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì f và T tỉ lệ nghịch",
          "Vì f và T tỉ lệ thuận",
          "Vì T không liên quan f"
        ],
        "c": 0
      }
    },
    {
      "t": "Chu kì dao động T = 0,5 s. Tần số góc ω?",
      "o": [
        "4π rad/s",
        "2π rad/s",
        "π rad/s",
        "0,5π rad/s"
      ],
      "c": 0,
      "e": "ω = 2π/T = 2π/0,5 = 4π rad/s.",
      "h": "ω = 2π/T.",
      "r": {
        "t": "ω có ý nghĩa gì?",
        "o": [
          "Tốc độ quét góc của pha",
          "Số dao động trong 1 s",
          "Thời gian một dao động"
        ],
        "c": 0
      }
    },
    {
      "t": "Δφ = φ₁ − φ₂ = π/2. Quan hệ giữa hai dao động?",
      "o": [
        "Dao động 1 sớm pha hơn dao động 2",
        "Dao động 1 trễ pha hơn",
        "Hai dao động cùng pha",
        "Hai dao động ngược pha"
      ],
      "c": 0,
      "e": "Δφ > 0 nên dao động 1 sớm pha (ở đây sớm π/2, tức T/4).",
      "h": "Xét dấu của Δφ.",
      "r": {
        "t": "Quy ước nào đúng?",
        "o": [
          "Δφ > 0: dao động 1 sớm pha",
          "Δφ > 0: dao động 1 trễ pha",
          "Δφ không có dấu"
        ],
        "c": 0
      }
    },
    {
      "t": "Hai dao động cùng tần số. Độ lệch pha giữa chúng theo thời gian?",
      "o": [
        "Không đổi",
        "Tăng dần",
        "Giảm dần"
      ],
      "c": 0,
      "e": "(ωt + φ₁) − (ωt + φ₂) = φ₁ − φ₂, không phụ thuộc t.",
      "h": "Hai pha cùng chứa ωt.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì hai pha cùng chứa ωt nên ωt triệt tiêu khi trừ",
          "Vì biên độ bằng nhau",
          "Vì chu kì bằng 1 s"
        ],
        "c": 0
      }
    }
  ],
  "MS": [
    {
      "t": "chỉnh để hai dao động <b>cùng pha</b>.",
      "h": "Cùng pha khi φ₁ = φ₂.",
      "d": "Hai đường trùng khít.",
      "k": "Hai dao động cùng pha khi φ₁ − φ₂ là bội của 2π: hai đường trùng khít."
    },
    {
      "t": "chỉnh để hai dao động <b>ngược pha</b>.",
      "h": "Ngược pha khi Δφ = ±π (lệch 180°).",
      "d": "Một đường lên thì đường kia xuống.",
      "k": "Ngược pha khi Δφ = (2k+1)π: một đường lên thì đường kia xuống."
    },
    {
      "t": "chỉnh để dao động ① <b>sớm pha π/2</b> so với dao động ②.",
      "h": "Δφ = φ₁ − φ₂ = +π/2.",
      "d": "Đường ① đạt đỉnh trước đường ② một phần tư chu kì.",
      "k": "Δφ = φ₁ − φ₂ > 0 thì dao động 1 sớm pha; sớm π/2 ứng với sớm T/4."
    }
  ],
  "TF": [
    {
      "t": "Một dao động điều hoà có chu kì T = 0,5 s.",
      "s": [
        {
          "t": "a) Tần số của dao động là 2 Hz.",
          "v": true,
          "e": "f = 1/T = 2 Hz."
        },
        {
          "t": "b) Tần số góc ω = 2π rad/s.",
          "v": false,
          "e": "ω = 2π/T = 4π rad/s."
        },
        {
          "t": "c) Trong 2 s vật thực hiện 4 dao động toàn phần.",
          "v": true,
          "e": "2 s / 0,5 s = 4."
        },
        {
          "t": "d) Khi chu kì T tăng thì tần số f tăng.",
          "v": false,
          "e": "f = 1/T nên T tăng thì f giảm."
        }
      ]
    },
    {
      "t": "Hai dao động cùng tần số có φ₁ = π/2 rad và φ₂ = 0.",
      "s": [
        {
          "t": "a) Độ lệch pha Δφ = φ₁ − φ₂ = π/2 rad.",
          "v": true,
          "e": "π/2 − 0 = π/2."
        },
        {
          "t": "b) Dao động 1 trễ pha hơn dao động 2.",
          "v": false,
          "e": "Δφ > 0 nên dao động 1 sớm pha."
        },
        {
          "t": "c) Độ lệch pha giữa hai dao động không đổi theo thời gian.",
          "v": true,
          "e": "Cùng tần số nên ωt triệt tiêu."
        },
        {
          "t": "d) Hai dao động ngược pha nhau.",
          "v": false,
          "e": "Ngược pha khi Δφ = π."
        }
      ]
    }
  ],
  "TRAPS": [
    "Δφ = φ₁ − φ₂: thứ tự quan trọng, đổi chỗ hai dao động thì <b>đổi dấu</b>.",
    "Cùng pha: Δφ = 2kπ. Ngược pha: Δφ = (2k+1)π. Lệch π/2 <b>không phải</b> ngược pha.",
    "Đọc T giữa hai điểm <b>cùng trạng thái</b> (cùng li độ, cùng chiều), không phải hai điểm bất kì.",
    "Đổi chu kì sang giây trước khi tính f = 1/T và ω = 2π/T."
  ],
  "CARDS": [
    [
      "Đại lượng đặc trưng",
      "f = 1/T · ω = 2π/T",
      "ω = 2πf, đơn vị rad/s."
    ],
    [
      "Độ lệch pha",
      "Δφ = φ₁ − φ₂",
      "Δφ > 0: dao động 1 sớm pha."
    ],
    [
      "Cùng pha · ngược pha",
      "2kπ · (2k+1)π",
      "Cùng tần số thì Δφ không đổi theo thời gian."
    ]
  ],
  "MORE": "<b>🔭 Biết thêm: đổi thời gian ra pha</b><p>Dao động 1 sớm hơn dao động 2 một khoảng thời gian Δt thì Δφ = 2πΔt/T. Sớm T/4 tương ứng sớm pha π/2.</p>"
};

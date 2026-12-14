/* ============================================================
   NỘI DUNG BÀI 7. BÀI TẬP VỀ CHUYỂN HOÁ NĂNG LƯỢNG TRONG DAO ĐỘNG ĐIỀU HOÀ · VẬT LÍ 11
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "bai-07",
  "title": "Bài 7. Bài tập về chuyển hoá năng lượng trong dao động điều hoà",
  "chapter": "Chương 1 · Dao động",
  "intro": "Dùng bảo toàn cơ năng để tìm tốc độ, động năng, thế năng tại một li độ bất kì.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Muốn giải nhanh bài toán năng lượng của dao động điều hoà, nên bắt đầu từ đâu?",
      "o": [
        "Tính cơ năng W = ½mω²A²",
        "Tính gia tốc cực đại",
        "Vẽ đồ thị pha"
      ],
      "c": 0,
      "e": "Cơ năng không đổi nên là điểm xuất phát; từ W và x suy ra W_t, W_đ, v.",
      "h": "Đại lượng nào không đổi theo thời gian?",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì W không đổi nên áp dụng được cho mọi li độ",
          "Vì W thay đổi theo thời gian",
          "Vì W luôn bằng 0"
        ],
        "c": 0
      }
    },
    {
      "t": "m = 0,1 kg, ω = 10 rad/s, A = 5 cm. Tốc độ của vật khi |x| = 3 cm?",
      "o": [
        "0,4 m/s",
        "0,5 m/s",
        "0,3 m/s",
        "0,8 m/s"
      ],
      "c": 0,
      "e": "v = ω√(A² − x²) = 10·√(0,05² − 0,03²) = 10·0,04 = 0,4 m/s.",
      "h": "Đổi cm sang m rồi dùng v = ω√(A² − x²).",
      "r": {
        "t": "Vì sao v nhỏ hơn ωA?",
        "o": [
          "Vì vật chưa ở vị trí cân bằng nên W_t ≠ 0",
          "Vì ω thay đổi",
          "Vì m thay đổi"
        ],
        "c": 0
      }
    },
    {
      "t": "Khi động năng bằng thế năng, li độ của vật thoả mãn?",
      "o": [
        "|x| = A/√2",
        "|x| = A/2",
        "|x| = A",
        "x = 0"
      ],
      "c": 0,
      "e": "W = W_đ + W_t = 2W_t nên x² = A²/2.",
      "h": "W_t = W/2.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì W_t = W/2 nên ½mω²x² = ¼mω²A²",
          "Vì W_đ = 0",
          "Vì W_t = W"
        ],
        "c": 0
      }
    },
    {
      "t": "Biết vận tốc v của vật, động năng được tính bằng công thức nào?",
      "o": [
        "W_đ = ½mv²",
        "W_đ = ½mω²x²",
        "W_đ = mv"
      ],
      "c": 0,
      "e": "Động năng luôn là ½mv²; còn ½mω²x² là thế năng.",
      "h": "Định nghĩa động năng.",
      "r": {
        "t": "Vì sao không dùng ½mω²x²?",
        "o": [
          "Vì đó là thế năng",
          "Vì đó là cơ năng",
          "Vì đó là công"
        ],
        "c": 0
      }
    }
  ],
  "MS": [
    {
      "t": "đưa vật tới vị trí mà <b>toàn bộ cơ năng là động năng</b>.",
      "h": "W_t = 0 khi x = 0.",
      "d": "Ở vị trí cân bằng v = ωA lớn nhất.",
      "k": "Ở vị trí cân bằng toàn bộ cơ năng là động năng: W = ½mv_max²."
    },
    {
      "t": "đặt A = 5 cm rồi tìm li độ để tốc độ v = 0,3 m/s (m = 0,1 kg, ω = 10 rad/s).",
      "h": "v = 0,1·A·√(1 − (x/A)²) (A cm, v m/s). Thử x = 80% A.",
      "d": "|x| = 4 cm: v = 10·√(0,05² − 0,04²) = 0,3 m/s.",
      "k": "v = ω√(A² − x²): với A = 5 cm, |x| = 4 cm thì v = 0,3 m/s."
    },
    {
      "t": "đặt A = 6 cm rồi tìm nấc li độ để <b>động năng và thế năng gần bằng nhau nhất</b>.",
      "h": "Cần |x/A| ≈ 71%.",
      "d": "|x| ≈ 4,2 cm.",
      "k": "W_đ = W_t tại |x| = A/√2; với A = 6 cm là ≈ 4,24 cm, hai nấc gần nhất là ±70% A."
    }
  ],
  "TF": [
    {
      "t": "Vật có m = 0,1 kg, ω = 10 rad/s, A = 4 cm.",
      "s": [
        {
          "t": "a) Cơ năng của vật là 8·10⁻³ J.",
          "v": true,
          "e": "½·0,1·100·0,04²."
        },
        {
          "t": "b) Tốc độ tại vị trí cân bằng là 0,4 m/s.",
          "v": true,
          "e": "v = ωA = 10·0,04."
        },
        {
          "t": "c) Tại x = 4 cm động năng bằng cơ năng.",
          "v": false,
          "e": "Tại biên động năng bằng 0."
        },
        {
          "t": "d) Tại |x| = A/√2 động năng bằng thế năng.",
          "v": true,
          "e": "W_t = W/2."
        }
      ]
    },
    {
      "t": "Vật dao động điều hoà có cơ năng W.",
      "s": [
        {
          "t": "a) Động năng W_đ = W − W_t.",
          "v": true,
          "e": "Cơ năng bảo toàn."
        },
        {
          "t": "b) Biết vận tốc v thì W_đ = ½mv².",
          "v": true,
          "e": "Định nghĩa động năng."
        },
        {
          "t": "c) Khi W_đ = 3W_t thì |x| = A/2.",
          "v": true,
          "e": "W = 4W_t nên x² = A²/4."
        },
        {
          "t": "d) Khi W_đ = W_t thì |x| = A/2.",
          "v": false,
          "e": "Khi đó |x| = A/√2."
        }
      ]
    }
  ],
  "TRAPS": [
    "Đổi <b>cm sang m</b> (cả A và x) trước khi thay số.",
    "W_đ = W_t tại |x| = A/√2, không phải A/2.",
    "Hỏi <b>tốc độ</b> thì lấy trị tuyệt đối: v = ω√(A² − x²) ≥ 0.",
    "Điền đủ đơn vị: ω (rad/s), m (kg), A (m) thì W mới ra jun."
  ],
  "CARDS": [
    [
      "Cơ năng",
      "W = ½mω²A²",
      "Bắt đầu mọi bài từ đây."
    ],
    [
      "Tốc độ theo li độ",
      "v = ω√(A² − x²)",
      "Không cần biết thời điểm."
    ],
    [
      "Động năng bằng thế năng",
      "|x| = A/√2",
      "Tổng quát: W_đ = nW_t thì |x| = A/√(n+1)."
    ]
  ],
  "MORE": "<b>🔭 Biết thêm: động năng gấp n lần thế năng</b><p>W = W_đ + W_t = (n+1)W_t nên |x| = A/√(n+1). Với n = 1 ta lại có A/√2.</p>"
};

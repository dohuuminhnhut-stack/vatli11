/* ============================================================
   NỘI DUNG BÀI 5. ĐỘNG NĂNG, THẾ NĂNG, SỰ CHUYỂN HOÁ NĂNG LƯỢNG · VẬT LÍ 11
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "bai-05",
  "title": "Bài 5. Động năng, thế năng, sự chuyển hoá năng lượng",
  "chapter": "Chương 1 · Dao động",
  "intro": "Kéo vật từ biên về cân bằng và xem động năng, thế năng đổi chỗ cho nhau trong khi cơ năng không đổi.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Cơ năng của con lắc lò xo dao động điều hoà được bảo toàn khi nào?",
      "o": [
        "Khi bỏ qua ma sát",
        "Luôn luôn",
        "Khi vật đứng yên"
      ],
      "c": 0,
      "e": "Nếu bỏ qua ma sát, chỉ có lực thế tác dụng nên cơ năng bảo toàn.",
      "h": "Nghĩ đến lực cản.",
      "r": {
        "t": "Chọn lí do đúng.",
        "o": [
          "Ma sát làm mất cơ năng dưới dạng nhiệt",
          "Cơ năng chỉ có thế năng",
          "Biên độ luôn tăng"
        ],
        "c": 0
      }
    },
    {
      "t": "m = 0,1 kg, ω = 10 rad/s, A = 4 cm. Cơ năng của vật?",
      "o": [
        "8·10⁻³ J",
        "4·10⁻² J",
        "8·10⁻² J",
        "1,6·10⁻³ J"
      ],
      "c": 0,
      "e": "W = ½mω²A² = ½·0,1·100·0,04² = 8·10⁻³ J.",
      "h": "Đổi A sang mét: 0,04 m.",
      "r": {
        "t": "Công thức đúng?",
        "o": [
          "W = ½mω²A²",
          "W = mω²A",
          "W = ½mωA²"
        ],
        "c": 0
      }
    },
    {
      "t": "Tại vị trí nào thì động năng bằng thế năng?",
      "o": [
        "|x| = A/√2",
        "|x| = A/2",
        "|x| = A/4",
        "|x| = A"
      ],
      "c": 0,
      "e": "W_đ = W_t nên W = 2W_t: ½mω²A² = 2·½mω²x², suy ra x² = A²/2.",
      "h": "W = 2W_t.",
      "r": {
        "t": "Vì sao x² = A²/2?",
        "o": [
          "Vì W = 2W_t nên A² = 2x²",
          "Vì W_t = W",
          "Vì W_đ = 0"
        ],
        "c": 0
      }
    },
    {
      "t": "Tại vị trí biên, động năng và thế năng thế nào?",
      "o": [
        "W_đ = 0, W_t cực đại",
        "W_đ cực đại, W_t = 0",
        "W_đ = W_t"
      ],
      "c": 0,
      "e": "Ở biên v = 0 nên W_đ = 0 và toàn bộ cơ năng là thế năng.",
      "h": "Ở biên vật dừng tức thời.",
      "r": {
        "t": "Vì sao W_đ = 0 ở biên?",
        "o": [
          "Vì v = 0",
          "Vì x = 0",
          "Vì m = 0"
        ],
        "c": 0
      }
    }
  ],
  "MS": [
    {
      "t": "đưa vật tới vị trí để <b>động năng cực đại</b>.",
      "h": "W_đ lớn nhất khi W_t = 0.",
      "d": "Ở vị trí cân bằng (x = 0).",
      "k": "Ở vị trí cân bằng thế năng bằng 0 và động năng cực đại."
    },
    {
      "t": "đưa vật tới vị trí để <b>thế năng cực đại</b>.",
      "h": "W_t lớn nhất khi |x| = A.",
      "d": "Ở biên (x = ±A).",
      "k": "Ở biên động năng bằng 0 và thế năng cực đại."
    },
    {
      "t": "tìm nấc li độ để <b>động năng và thế năng gần bằng nhau nhất</b>.",
      "h": "Cần (x/A)² = 1/2, tức |x/A| ≈ 71%.",
      "d": "|x| = A/√2 ≈ 0,71A.",
      "k": "Động năng bằng thế năng tại |x| = A/√2 ≈ 0,71A; hai nấc gần nhất là ±70% A (W_t = 0,49W, W_đ = 0,51W)."
    }
  ],
  "TF": [
    {
      "t": "Con lắc lò xo dao động điều hoà, bỏ qua ma sát.",
      "s": [
        {
          "t": "a) Cơ năng của con lắc không đổi.",
          "v": true,
          "e": "Chỉ có lực thế tác dụng."
        },
        {
          "t": "b) Ở vị trí cân bằng thế năng cực đại.",
          "v": false,
          "e": "Ở cân bằng thế năng bằng 0, động năng cực đại."
        },
        {
          "t": "c) Ở vị trí biên động năng bằng 0.",
          "v": true,
          "e": "v = 0 tại biên."
        },
        {
          "t": "d) Khi động năng tăng thì thế năng giảm.",
          "v": true,
          "e": "Tổng của chúng không đổi."
        }
      ]
    },
    {
      "t": "Vật có biên độ A và cơ năng W (mốc thế năng ở vị trí cân bằng).",
      "s": [
        {
          "t": "a) Tại x = A/2 thế năng bằng W/4.",
          "v": true,
          "e": "W_t = W(x/A)² = W/4."
        },
        {
          "t": "b) Tại x = A/2 động năng bằng W/2.",
          "v": false,
          "e": "Động năng = W − W/4 = 3W/4."
        },
        {
          "t": "c) Động năng bằng thế năng khi |x| = A/√2.",
          "v": true,
          "e": "W = 2W_t."
        },
        {
          "t": "d) Động năng cực đại bằng cơ năng W.",
          "v": true,
          "e": "Khi x = 0 thì W_t = 0."
        }
      ]
    }
  ],
  "TRAPS": [
    "Cơ năng <b>không đổi</b>: động năng tăng bao nhiêu thì thế năng giảm bấy nhiêu.",
    "Đổi cm sang m trước khi tính năng lượng theo J.",
    "W_đ = W_t tại |x| = A/√2, <b>không phải</b> A/2.",
    "A và x phải cùng đơn vị khi tính tỉ số x/A."
  ],
  "CARDS": [
    [
      "Động năng",
      "W_đ = ½mv² = ½mω²(A² − x²)",
      "Lớn nhất ở vị trí cân bằng."
    ],
    [
      "Thế năng",
      "W_t = ½mω²x²",
      "Lớn nhất ở vị trí biên."
    ],
    [
      "Cơ năng",
      "W = W_đ + W_t = ½mω²A²",
      "Chọn mốc thế năng ở vị trí cân bằng; không đổi nếu bỏ qua ma sát."
    ]
  ],
  "MORE": "<b>🔭 Biết thêm: chu kì của năng lượng</b><p>Li độ lặp lại sau T, nhưng động năng và thế năng đều tuần hoàn với chu kì T/2 vì chúng phụ thuộc x².</p>"
};

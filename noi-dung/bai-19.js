/* ============================================================
   NỘI DUNG BÀI 19. THẾ NĂNG ĐIỆN · VẬT LÍ 11
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "bai-19",
  "title": "Bài 19. Thế năng điện",
  "chapter": "Chương 3 · Điện trường",
  "intro": "Dịch chuyển điện tích giữa hai điểm trong điện trường đều và xem công của lực điện biến thiên ra sao.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Thả nhẹ một điện tích dương trong điện trường đều. Nó chuyển động thế nào và thế năng điện của nó?",
      "o": [
        "Chuyển động cùng chiều E, thế năng giảm",
        "Chuyển động ngược chiều E, thế năng giảm",
        "Chuyển động cùng chiều E, thế năng tăng"
      ],
      "c": 0,
      "e": "Lực điện cùng chiều E, sinh công dương nên thế năng giảm, động năng tăng.",
      "h": "Lực lên điện tích dương cùng chiều E.",
      "r": {
        "t": "Vì sao thế năng giảm?",
        "o": [
          "Vì lực điện sinh công dương",
          "Vì lực điện sinh công âm",
          "Vì khối lượng điện tích giảm"
        ],
        "c": 0
      }
    },
    {
      "t": "q = 2 μC, E = 1 000 V/m, M cách bản âm h = 5 cm. Chọn mốc thế năng ở bản âm. Thế năng tại M?",
      "o": [
        "10⁻⁴ J",
        "10⁻² J",
        "2·10⁻³ J",
        "5·10⁻² J"
      ],
      "c": 0,
      "e": "W = qEh = 2·10⁻⁶·1000·0,05 = 10⁻⁴ J.",
      "h": "W = qEh, đổi μC sang C và cm sang m.",
      "r": {
        "t": "h trong công thức là gì?",
        "o": [
          "Khoảng cách vuông góc từ M tới bản âm (mốc)",
          "Quãng đường thực tế điện tích đã đi",
          "Độ dài đoạn MN"
        ],
        "c": 0
      }
    },
    {
      "t": "Công của lực điện khi điện tích dịch chuyển từ M đến N trong điện trường phụ thuộc vào đâu?",
      "o": [
        "Chỉ vị trí đầu M và vị trí cuối N",
        "Hình dạng đường đi",
        "Thời gian dịch chuyển"
      ],
      "c": 0,
      "e": "Lực điện là lực thế: công chỉ phụ thuộc điểm đầu và điểm cuối.",
      "h": "Lực điện là lực thế.",
      "r": {
        "t": "Điều đó có nghĩa là gì?",
        "o": [
          "Đi theo đường nào cũng cho cùng một công",
          "Đường dài hơn thì công lớn hơn",
          "Công luôn bằng 0"
        ],
        "c": 0
      }
    },
    {
      "t": "Lực điện thực hiện công A_MN = 30 μJ. Quan hệ nào đúng?",
      "o": [
        "W_M − W_N = 30 μJ",
        "W_N − W_M = 30 μJ",
        "W_M + W_N = 30 μJ"
      ],
      "c": 0,
      "e": "A_MN = W_M − W_N: công của lực điện bằng độ giảm thế năng.",
      "h": "Công bằng độ giảm thế năng.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì công lực điện bằng độ giảm thế năng",
          "Vì công lực điện bằng độ tăng thế năng",
          "Vì thế năng luôn bằng 0"
        ],
        "c": 0
      }
    }
  ],
  "MS": [
    {
      "t": "chỉnh để lực điện sinh <b>công dương</b> (A_MN &gt; 0).",
      "h": "A_MN = W_M − W_N: cần W_M lớn hơn W_N.",
      "d": "Lực điện sinh công dương khi thành phần dịch chuyển theo chiều lực điện: điện tích dương về bản âm, điện tích âm về bản dương.",
      "k": "Lực điện sinh công dương khi q và U_MN cùng dấu."
    },
    {
      "t": "chỉnh để A_MN = 100 μJ.",
      "h": "A_MN = 10·q·(h_M − h_N) (μJ). Thử q = 2 μC, h_M − h_N = 5 cm.",
      "d": "Có nhiều cách: tích q·(h_M − h_N) phải bằng 10.",
      "k": "A_MN = 10·q·(h_M − h_N) μJ trong mô hình E = 1 000 V/m, h tính bằng cm."
    },
    {
      "t": "đặt q = −2 μC rồi đưa M <b>cao hơn</b> N: lực điện sinh công âm.",
      "h": "q âm và h_M &gt; h_N thì A_MN âm.",
      "d": "Điện tích âm đi từ M xuống N (về phía bản âm). Lực điện hướng về bản dương, ngược chiều dịch chuyển nên sinh công âm.",
      "k": "Với q < 0 và h_M > h_N, điện tích đi về phía bản âm: lực điện hướng về bản dương nên sinh công âm."
    }
  ],
  "TF": [
    {
      "t": "Công của lực điện trong điện trường đều.",
      "s": [
        {
          "t": "a) Không phụ thuộc hình dạng đường đi.",
          "v": true,
          "e": "Lực điện là lực thế."
        },
        {
          "t": "b) A_MN = qEs∥.",
          "v": true,
          "e": "Với s∥ là hình chiếu có dấu."
        },
        {
          "t": "c) Công phụ thuộc vào đường đi.",
          "v": false,
          "e": "Chỉ phụ thuộc điểm đầu và cuối."
        },
        {
          "t": "d) A_MN = W_M − W_N.",
          "v": true,
          "e": "Công bằng độ giảm thế năng."
        }
      ]
    },
    {
      "t": "Chọn mốc ở bản âm, q = 2 μC, E = 1 000 V/m, M cách bản âm 5 cm.",
      "s": [
        {
          "t": "a) W_M = qEh.",
          "v": true,
          "e": "Với h là khoảng cách tới mốc."
        },
        {
          "t": "b) W_M = 10⁻⁴ J.",
          "v": true,
          "e": "2·10⁻⁶·1000·0,05."
        },
        {
          "t": "c) Đổi mốc thì hiệu thế năng giữa hai điểm đổi.",
          "v": false,
          "e": "Hiệu thế năng không phụ thuộc mốc."
        },
        {
          "t": "d) Điện tích dương dịch chuyển về phía bản âm thì lực điện sinh công dương.",
          "v": true,
          "e": "Lực cùng chiều dịch chuyển."
        }
      ]
    }
  ],
  "TRAPS": [
    "Đổi đơn vị: 1 cm = 10⁻² m và 1 μC = 10⁻⁶ C.",
    "Thế năng <b>phụ thuộc mốc</b> chọn (dương, âm hoặc 0); còn <b>hiệu</b> thế năng thì không.",
    "Dùng <b>hình chiếu có dấu</b> s∥ lên chiều điện trường, không dùng độ dài MN: ngược chiều E thì s∥ âm.",
    "Công của lực điện <b>không</b> phụ thuộc đường đi, nên đi vòng không làm công lớn hơn."
  ],
  "CARDS": [
    [
      "Công của lực điện",
      "A_MN = qEs∥",
      "Không phụ thuộc đường đi; s∥ là hình chiếu có dấu của MN lên chiều E."
    ],
    [
      "Thế năng (mốc bản âm)",
      "W_M = qEh",
      "Phụ thuộc q và vị trí điểm đặt."
    ],
    [
      "Liên hệ công và thế năng",
      "A_MN = W_M − W_N",
      "Công bằng độ giảm thế năng."
    ]
  ],
  "MORE": "<b>🔭 Biết thêm: bảo toàn năng lượng</b><p>Khi điện tích chỉ chịu lực điện, tổng động năng và thế năng điện không đổi. Điện tích dương chuyển động cùng chiều E thì thế năng giảm bao nhiêu, động năng tăng bấy nhiêu. Cách nghĩ này giống thả vật rơi trong trọng trường.</p>"
};

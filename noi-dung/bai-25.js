/* ============================================================
   NỘI DUNG BÀI 25. NĂNG LƯỢNG ĐIỆN VÀ CÔNG SUẤT ĐIỆN · VẬT LÍ 11
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "bai-25",
  "title": "Bài 25. Năng lượng điện và công suất điện",
  "chapter": "Chương 4 · Dòng điện",
  "intro": "Chọn công suất thiết bị và thời gian dùng, xem công tơ điện nhảy bao nhiêu số.",
  "MINTH": 9,
  "Q": [
    {
      "t": "\"Một số điện\" ghi trên hoá đơn tiền điện là đơn vị nào?",
      "o": [
        "1 kW·h",
        "1 kW",
        "1 J",
        "1 A·h"
      ],
      "c": 0,
      "e": "Công tơ đo điện năng tiêu thụ, 1 số điện = 1 kW·h = 3,6·10⁶ J.",
      "h": "Công tơ điện đo điện năng.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì công tơ đo điện năng tiêu thụ, tính bằng kW·h",
          "Vì công tơ đo công suất tức thời",
          "Vì công tơ đo hiệu điện thế"
        ],
        "c": 0
      }
    },
    {
      "t": "Ấm điện duy trì công suất 1 500 W trong 2 giờ. Điện năng tiêu thụ?",
      "o": [
        "3 kW·h",
        "0,75 kW·h",
        "3 000 kW·h",
        "750 kW·h"
      ],
      "c": 0,
      "e": "W = P·t = 1,5 kW·2 h = 3 kW·h.",
      "h": "Đổi W sang kW rồi nhân với giờ.",
      "r": {
        "t": "Điện năng bằng gì?",
        "o": [
          "Công suất nhân thời gian",
          "Công suất chia thời gian",
          "Hiệu điện thế nhân điện trở"
        ],
        "c": 0
      }
    },
    {
      "t": "Đèn ghi 220 V – 100 W. Điện trở của dây tóc khi đèn sáng đúng định mức?",
      "o": [
        "484 Ω",
        "2,2 Ω",
        "22 000 Ω",
        "0,45 Ω"
      ],
      "c": 0,
      "e": "R = U²/P = 220²/100 = 484 Ω.",
      "h": "P = U²/R.",
      "r": {
        "t": "Dùng công thức nào để tìm R?",
        "o": [
          "P = U²/R",
          "P = U·R",
          "P = I/U"
        ],
        "c": 0
      }
    },
    {
      "t": "Giữ nguyên điện trở R, cường độ dòng điện qua R tăng gấp đôi. Công suất toả nhiệt?",
      "o": [
        "Tăng 4 lần",
        "Tăng 2 lần",
        "Không đổi",
        "Giảm 2 lần"
      ],
      "c": 0,
      "e": "P = I²R tỉ lệ với bình phương I nên tăng 4 lần.",
      "h": "Dùng P = I²R.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì P = I²R tỉ lệ với bình phương I",
          "Vì P = IR",
          "Vì P không phụ thuộc I"
        ],
        "c": 0
      }
    }
  ],
  "MS": [
    {
      "t": "chỉnh để điện năng tiêu thụ đúng 3 kW·h.",
      "h": "W = P·t (kW·h). Thử 1 500 W trong 2 giờ.",
      "d": "Có nhiều cách: tích P·t phải bằng 3 000 W·h.",
      "k": "W = P·t: 3 kW·h = 1,5 kW × 2 h."
    },
    {
      "t": "đặt P = 2 000 W rồi chỉnh thời gian để tiêu thụ đúng 10 kW·h.",
      "h": "t = W/P = 10/2.",
      "d": "t = 5 giờ.",
      "k": "Giữ P = 2 kW, muốn 10 kW·h thì t = 5 giờ."
    },
    {
      "t": "đạt đúng 1 kW·h (một số điện) với công suất <b>nhỏ nhất</b> có thể.",
      "h": "Công suất nhỏ thì phải dùng lâu: P nhỏ nhất là 100 W.",
      "d": "Đèn 100 W bật 10 giờ tiêu thụ đúng 1 số điện.",
      "k": "1 kW·h = 1 số điện = 100 W × 10 giờ."
    }
  ],
  "TF": [
    {
      "t": "Năng lượng và công suất điện.",
      "s": [
        {
          "t": "a) W = UIt.",
          "v": true,
          "e": "Điện năng tiêu thụ."
        },
        {
          "t": "b) 1 kW·h = 3,6·10⁶ J.",
          "v": true,
          "e": "1000 W · 3600 s."
        },
        {
          "t": "c) kW là đơn vị của điện năng.",
          "v": false,
          "e": "kW là công suất, kW·h mới là điện năng."
        },
        {
          "t": "d) P = I²R với đoạn mạch thuần điện trở.",
          "v": true,
          "e": "Từ P = UI và U = IR."
        }
      ]
    },
    {
      "t": "Ấm điện duy trì công suất 1 500 W trong 2 giờ.",
      "s": [
        {
          "t": "a) Điện năng tiêu thụ là 3 kW·h.",
          "v": true,
          "e": "1,5·2."
        },
        {
          "t": "b) Điện năng bằng 10,8·10⁶ J.",
          "v": true,
          "e": "3·3,6·10⁶."
        },
        {
          "t": "c) Giảm thời gian dùng thì điện năng tiêu thụ giảm.",
          "v": true,
          "e": "W = Pt."
        },
        {
          "t": "d) Điện năng tiêu thụ là 750 kW·h.",
          "v": false,
          "e": "Nhầm đơn vị W và kW."
        }
      ]
    }
  ],
  "TRAPS": [
    "<b>kW</b> là công suất, <b>kW·h</b> là điện năng. 1 kW·h = 3,6·10⁶ J.",
    "Q = I²Rt và P = U²/R chỉ dùng cho đoạn mạch <b>thuần điện trở</b> (điện năng chuyển hết thành nhiệt).",
    "Công suất định mức chỉ đúng với hiệu điện thế định mức. Đặt U khác thì P khác.",
    "Dòng điện gấp đôi thì công suất toả nhiệt gấp <b>bốn</b>, không phải gấp đôi."
  ],
  "CARDS": [
    [
      "Điện năng tiêu thụ",
      "W = UIt",
      "Khi U, I không đổi; 1 kW·h = 3,6·10⁶ J."
    ],
    [
      "Công suất điện",
      "P = UI = U²/R = I²R",
      "Một chiều: P = UI; điện trở thuần: P = I²R = U²/R."
    ],
    [
      "Nhiệt lượng toả ra",
      "Q = I²Rt",
      "Với đoạn mạch thuần điện trở."
    ]
  ],
  "MORE": "<b>🔭 Biết thêm: cách tiết kiệm điện</b><p>Có ba cách: giảm thời gian dùng t, giảm công suất P, hoặc chọn thiết bị hiệu suất cao hơn. Đèn LED cho cùng độ sáng nhưng tiêu thụ ít điện hơn nhiều so với bóng đèn sợi đốt.</p>"
};

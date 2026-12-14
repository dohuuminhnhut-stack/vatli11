/* ============================================================
   NỘI DUNG BÀI 24. NGUỒN ĐIỆN · VẬT LÍ 11
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "bai-24",
  "title": "Bài 24. Nguồn điện",
  "chapter": "Chương 4 · Dòng điện",
  "intro": "Đổi suất điện động, điện trở trong và điện trở ngoài; xem hiệu điện thế hai cực bị \"ăn\" bao nhiêu.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Một pin ghi 1,5 V. Con số đó cho biết đại lượng nào?",
      "o": [
        "Suất điện động ξ của pin",
        "Điện trở trong của pin",
        "Cường độ dòng điện định mức"
      ],
      "c": 0,
      "e": "Số vôn ghi trên pin là điện áp danh định; trong mô hình, điện áp hở mạch bằng suất điện động ξ.",
      "h": "ξ đặc trưng cho khả năng thực hiện công của nguồn.",
      "r": {
        "t": "ξ = A/q nghĩa là gì?",
        "o": [
          "Công của lực lạ trong nguồn khi dịch chuyển 1 C điện tích",
          "Điện tích chứa trong pin",
          "Điện trở của pin"
        ],
        "c": 0
      }
    },
    {
      "t": "Mạch hở (không có dòng điện). Hiệu điện thế giữa hai cực nguồn bằng?",
      "o": [
        "ξ",
        "0",
        "ξ/2"
      ],
      "c": 0,
      "e": "I = 0 nên U = ξ − Ir = ξ.",
      "h": "Dùng U = ξ − Ir với I = 0.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì I = 0 nên độ giảm thế Ir = 0",
          "Vì R = 0",
          "Vì r luôn bằng 0"
        ],
        "c": 0
      }
    },
    {
      "t": "ξ = 12 V, r = 1 Ω, mạch ngoài R = 5 Ω. Cường độ dòng điện?",
      "o": [
        "2 A",
        "2,4 A",
        "12 A",
        "0,5 A"
      ],
      "c": 0,
      "e": "I = ξ/(R + r) = 12/6 = 2 A.",
      "h": "Điện trở toàn phần gồm cả r.",
      "r": {
        "t": "Điện trở toàn phần của mạch kín là?",
        "o": [
          "R + r",
          "R",
          "r"
        ],
        "c": 0
      }
    },
    {
      "t": "Khi có dòng điện chạy qua, hiệu điện thế giữa hai cực nguồn so với ξ?",
      "o": [
        "Nhỏ hơn ξ",
        "Bằng ξ",
        "Lớn hơn ξ"
      ],
      "c": 0,
      "e": "Khi nguồn phát điện và r > 0, U = ξ − Ir < ξ, với Ir là độ giảm điện thế trên điện trở trong.",
      "h": "Có điện trở trong thì có độ giảm thế Ir.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì một phần suất điện động mất trên điện trở trong: U = ξ − Ir",
          "Vì nguồn bị hỏng",
          "Vì R luôn rất lớn"
        ],
        "c": 0
      }
    }
  ],
  "MS": [
    {
      "t": "chỉnh để hiệu điện thế mạch ngoài U = 4,5 V.",
      "h": "U = ξR/(R + r). Thử ξ = 6 V, r = 1 Ω, R = 3 Ω.",
      "d": "Với ξ = 6 V, r = 1 Ω, R = 3 Ω thì U = 4,5 V.",
      "k": "U = ξR/(R + r): ξ = 6 V, r = 1 Ω, R = 3 Ω cho U = 4,5 V."
    },
    {
      "t": "đặt ξ = 12 V rồi chỉnh r và R để cường độ dòng điện I = 2 A.",
      "h": "R + r = ξ/I = 6 Ω.",
      "d": "R + r = 6 Ω, ví dụ r = 1 Ω và R = 5 Ω.",
      "k": "I = ξ/(R + r): ξ = 12 V, R + r = 6 Ω cho I = 2 A."
    },
    {
      "t": "chỉnh để độ giảm thế trong nguồn Ir bằng đúng <b>một nửa ξ</b>.",
      "h": "Ir = ξ/2 khi r = R.",
      "d": "Khi R = r thì Ir = ξ/2: đây là điều kiện công suất mạch ngoài cực đại.",
      "k": "Khi R = r thì Ir = ξ/2 (công suất mạch ngoài cực đại)."
    }
  ],
  "TF": [
    {
      "t": "Nguồn điện có suất điện động ξ và điện trở trong r.",
      "s": [
        {
          "t": "a) ξ = A/q, với A là công của lực lạ trong nguồn.",
          "v": true,
          "e": "Định nghĩa."
        },
        {
          "t": "b) Trong mô hình, khi mạch hở điện áp giữa hai cực bằng ξ.",
          "v": true,
          "e": "I = 0."
        },
        {
          "t": "c) Khi nguồn phát điện và r > 0, hiệu điện thế giữa hai cực lớn hơn ξ.",
          "v": false,
          "e": "Nhỏ hơn ξ."
        },
        {
          "t": "d) U = ξ − Ir, với Ir là độ giảm điện thế trên điện trở trong.",
          "v": true,
          "e": "Độ giảm thế trong nguồn."
        }
      ]
    },
    {
      "t": "ξ = 12 V, r = 1 Ω, R = 5 Ω.",
      "s": [
        {
          "t": "a) I = 2 A.",
          "v": true,
          "e": "12/6."
        },
        {
          "t": "b) Hiệu điện thế mạch ngoài là 10 V.",
          "v": true,
          "e": "ξ − Ir = 12 − 2."
        },
        {
          "t": "c) Độ giảm thế trong nguồn là 2 V.",
          "v": true,
          "e": "Ir = 2·1."
        },
        {
          "t": "d) Đoản mạch là trường hợp an toàn.",
          "v": false,
          "e": "Dòng rất lớn, gây nóng, cháy."
        }
      ]
    }
  ],
  "TRAPS": [
    "ξ <b>không</b> phải hiệu điện thế mạch ngoài. Chỉ khi mạch hở mới có U = ξ; khi có dòng điện, U = ξ − Ir &lt; ξ.",
    "Điện trở toàn phần của mạch kín là <b>R + r</b>, đừng quên r.",
    "<b>Đoản mạch</b> (R gần 0): I = ξ/r rất lớn, gây nóng, cháy, nguy hiểm.",
    "r nhỏ nhưng khác 0: dòng điện càng lớn thì độ giảm thế Ir trong nguồn càng lớn."
  ],
  "CARDS": [
    [
      "Suất điện động",
      "ξ = A/q",
      "Đơn vị vôn (V); ghi trên nguồn."
    ],
    [
      "Hiệu điện thế hai cực",
      "U = ξ − I·r",
      "Mạch hở: U = ξ."
    ],
    [
      "Định luật Ohm toàn mạch",
      "I = ξ/(R + r)",
      "R: điện trở ngoài · r: điện trở trong."
    ]
  ],
  "MORE": "<b>🔭 Biết thêm: khi nào nguồn cho mạch ngoài công suất lớn nhất?</b><p>Khi R = r. Lúc đó Ir = ξ/2 (đúng nhiệm vụ 3) và công suất cực đại ở mạch ngoài là ξ²/(4r).</p>"
};

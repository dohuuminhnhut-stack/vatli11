/* ============================================================
   NỘI DUNG BÀI 17. KHÁI NIỆM ĐIỆN TRƯỜNG · VẬT LÍ 11
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "bai-17",
  "title": "Bài 17. Khái niệm điện trường",
  "chapter": "Chương 3 · Điện trường",
  "intro": "Đặt một điểm đo quanh điện tích nguồn, xem cường độ và chiều điện trường đổi ra sao.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Hai điện tích đặt cách xa nhau, không tiếp xúc, vẫn tác dụng lực lên nhau. Điều gì truyền tương tác đó?",
      "o": [
        "Điện trường",
        "Không khí",
        "Từ trường"
      ],
      "c": 0,
      "e": "Điện trường tồn tại quanh điện tích và truyền tương tác điện, kể cả trong chân không.",
      "h": "Môi trường vật chất đặc biệt tồn tại quanh điện tích.",
      "r": {
        "t": "Chọn lí do đúng.",
        "o": [
          "Điện tích tạo ra điện trường quanh nó, điện trường tác dụng lực lên điện tích khác",
          "Không khí truyền lực từ điện tích này sang điện tích kia",
          "Lực điện chỉ xuất hiện khi hai vật chạm nhau"
        ],
        "c": 0
      }
    },
    {
      "t": "Đặt q = 2 μC tại điểm M, lực điện tác dụng lên q là 0,04 N. Cường độ điện trường tại M?",
      "o": [
        "20 000 V/m",
        "80 V/m",
        "0,02 V/m",
        "2 000 V/m"
      ],
      "c": 0,
      "e": "E = F/|q| = 0,04/(2·10⁻⁶) = 20 000 V/m. Với điện tích thử đủ nhỏ, đặt q = 4 μC tại M thì E vẫn là 20 000 V/m, còn lực tăng lên 0,08 N.",
      "h": "E = F/q, nhớ đổi μC sang C.",
      "r": {
        "t": "Nếu đặt q = 4 μC tại chính điểm M đó, E bằng bao nhiêu?",
        "o": [
          "40 000 V/m",
          "20 000 V/m",
          "10 000 V/m"
        ],
        "c": 1
      }
    },
    {
      "t": "Điện tích điểm Q âm. Vectơ cường độ điện trường tại một điểm xung quanh hướng thế nào?",
      "o": [
        "Hướng vào Q",
        "Hướng ra xa Q",
        "Vuông góc với đường nối tới Q"
      ],
      "c": 0,
      "e": "E cùng chiều lực tác dụng lên điện tích thử dương; Q âm hút điện tích dương nên E hướng vào Q.",
      "h": "Điện tích thử dương bị Q âm hút hay đẩy?",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì E cùng chiều lực tác dụng lên điện tích thử dương",
          "Vì E cùng chiều lực tác dụng lên điện tích thử âm",
          "Vì E luôn hướng ra ngoài"
        ],
        "c": 0
      }
    },
    {
      "t": "Q = 2 μC đặt trong chân không. Cường độ điện trường tại điểm cách Q 0,3 m?",
      "o": [
        "2·10⁵ V/m",
        "6·10⁴ V/m",
        "2·10⁴ V/m",
        "1,8·10⁴ V/m"
      ],
      "c": 0,
      "e": "E = 9·10⁹·2·10⁻⁶/0,3² = 2·10⁵ V/m.",
      "h": "E = k|Q|/r², nhớ bình phương r.",
      "r": {
        "t": "Vì sao E có r² ở mẫu?",
        "o": [
          "Vì E tỉ lệ nghịch với bình phương khoảng cách",
          "Vì E tỉ lệ nghịch với khoảng cách",
          "Vì E tỉ lệ thuận với r²"
        ],
        "c": 0
      }
    }
  ],
  "MS": [
    {
      "t": "chỉnh Q để vectơ E tại điểm đo <b>hướng vào</b> điện tích.",
      "h": "E hướng vào Q khi Q âm.",
      "d": "Q âm thì E hướng vào Q.",
      "k": "Q âm thì E hướng vào Q."
    },
    {
      "t": "đặt Q = +1 μC rồi chỉnh r để E = 36 000 V/m.",
      "h": "r² = k|Q|/E = 9000/36 000.",
      "d": "r = 0,5 m.",
      "k": "E = k|Q|/r²: Q = 1 μC, r = 0,5 m cho E = 36 000 V/m."
    },
    {
      "t": "đặt Q = −4 μC rồi chỉnh r để E = 9 000 V/m.",
      "h": "r² = 9000·4/9000.",
      "d": "r = 2 m: điện tích lớn thì phải ra xa mới còn E nhỏ.",
      "k": "Q lớn thì phải ra xa hơn mới có cùng E: E tỉ lệ nghịch với r²."
    }
  ],
  "TF": [
    {
      "t": "Điện trường.",
      "s": [
        {
          "t": "a) Độ lớn cường độ điện trường tại một điểm là E = F/|q|.",
          "v": true,
          "e": "Với điện tích thử đủ nhỏ để không làm thay đổi điện trường."
        },
        {
          "t": "b) E phụ thuộc vào điện tích thử q đặt tại điểm đó.",
          "v": false,
          "e": "E chỉ phụ thuộc điện tích nguồn và vị trí."
        },
        {
          "t": "c) E là đại lượng vectơ.",
          "v": true,
          "e": "Có độ lớn, phương, chiều."
        },
        {
          "t": "d) Đơn vị của E là V/m.",
          "v": true,
          "e": "Đơn vị cường độ điện trường."
        }
      ]
    },
    {
      "t": "Điện tích điểm Q = −2 μC.",
      "s": [
        {
          "t": "a) Vectơ E tại một điểm xung quanh hướng vào Q.",
          "v": true,
          "e": "Q âm."
        },
        {
          "t": "b) Lực lên điện tích thử dương hướng ra xa Q.",
          "v": false,
          "e": "Bị Q âm hút, hướng vào Q."
        },
        {
          "t": "c) Độ lớn E tại khoảng cách r là k|Q|/r².",
          "v": true,
          "e": "Điện tích điểm."
        },
        {
          "t": "d) Tăng r gấp đôi thì E giảm 4 lần.",
          "v": true,
          "e": "E ~ 1/r²."
        }
      ]
    }
  ],
  "TRAPS": [
    "E <b>không phụ thuộc</b> điện tích thử q. Đổi q thì lực F đổi, còn E tại điểm đó giữ nguyên.",
    "E là <b>vectơ</b>. Chiều của E là chiều lực tác dụng lên điện tích thử <b>dương</b>.",
    "Lực lên điện tích <b>âm</b> ngược chiều E, dù E vẫn hướng như cũ.",
    "E giảm theo r²: gấp đôi khoảng cách thì E chỉ còn 1/4."
  ],
  "CARDS": [
    [
      "Cường độ điện trường",
      "E = F/q",
      "Độ lớn E = F/|q|; E là đại lượng vectơ, đơn vị V/m."
    ],
    [
      "Điện tích điểm",
      "E = k|Q|/r²",
      "Điện tích điểm trong chân không; gần Q thì mạnh, xa Q thì yếu."
    ],
    [
      "Chiều của E",
      "Q > 0: ra xa · Q < 0: vào",
      "Cùng chiều lực tác dụng lên điện tích thử dương."
    ]
  ],
  "MORE": "<b>🔭 Biết thêm: nhiều điện tích cùng tạo điện trường</b><p>Điện trường tại một điểm là tổng <u>vectơ</u> các điện trường do từng điện tích gây ra (nguyên lí chồng chất). Ví dụ hai điện tích cùng dấu và bằng nhau: tại điểm chính giữa hai vectơ ngược chiều, cùng độ lớn nên E = 0.</p>"
};

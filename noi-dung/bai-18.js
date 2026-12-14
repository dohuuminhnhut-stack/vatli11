/* ============================================================
   NỘI DUNG BÀI 18. ĐIỆN TRƯỜNG ĐỀU · VẬT LÍ 11
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "bai-18",
  "title": "Bài 18. Điện trường đều",
  "chapter": "Chương 3 · Điện trường",
  "intro": "Chỉnh hiệu điện thế và khoảng cách giữa hai bản, xem E và lực điện lên hạt thay đổi thế nào.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Đường sức của điện trường đều có dạng nào?",
      "o": [
        "Thẳng, song song, cách đều",
        "Cong, hội tụ về một điểm",
        "Đường tròn đồng tâm"
      ],
      "c": 0,
      "e": "Điện trường đều có E như nhau tại mọi điểm nên đường sức là những đường thẳng song song, cách đều.",
      "h": "E có cùng độ lớn, phương, chiều tại mọi điểm.",
      "r": {
        "t": "Chọn lí do đúng.",
        "o": [
          "Vì E giống hệt nhau tại mọi điểm",
          "Vì E giảm dần khi ra xa",
          "Vì điện tích điểm tạo ra điện trường đó"
        ],
        "c": 0
      }
    },
    {
      "t": "Hai bản phẳng song song cách nhau 2 cm, hiệu điện thế 100 V. Cường độ điện trường giữa hai bản?",
      "o": [
        "5 000 V/m",
        "50 V/m",
        "200 V/m",
        "0,02 V/m"
      ],
      "c": 0,
      "e": "E = U/d = 100/0,02 = 5 000 V/m.",
      "h": "Đổi d sang mét rồi dùng E = U/d.",
      "r": {
        "t": "Vì sao phải đổi 2 cm sang mét?",
        "o": [
          "Vì đơn vị V/m cần d tính bằng mét",
          "Vì U đo bằng cm",
          "Vì cm không đo được khoảng cách"
        ],
        "c": 0
      }
    },
    {
      "t": "Một proton và một electron đặt trong cùng một điện trường đều. Lực điện tác dụng lên chúng?",
      "o": [
        "Ngược chiều nhau",
        "Cùng chiều nhau",
        "Electron không chịu lực"
      ],
      "c": 0,
      "e": "F = qE: proton q > 0 cùng chiều E, electron q < 0 ngược chiều E; hai lực cùng độ lớn.",
      "h": "Xét dấu của q trong F = qE.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì q âm thì F ngược chiều E",
          "Vì electron nhẹ hơn proton",
          "Vì E đổi chiều theo điện tích"
        ],
        "c": 0
      }
    },
    {
      "t": "Một hạt mang điện bay vào điện trường đều theo phương vuông góc với đường sức. Quỹ đạo của hạt?",
      "o": [
        "Một nhánh parabol",
        "Đường tròn",
        "Đường thẳng"
      ],
      "c": 0,
      "e": "Bỏ qua hiệu ứng mép và các lực khác. Theo phương đường sức hạt có gia tốc không đổi, theo phương vuông góc vận tốc không đổi: giống chuyển động ném ngang.",
      "h": "So sánh với vật ném ngang trong trọng trường.",
      "r": {
        "t": "Vì sao là parabol?",
        "o": [
          "Vì lực điện không đổi, hạt có gia tốc không đổi theo phương đường sức",
          "Vì lực điện luôn hướng vào một tâm cố định",
          "Vì lực điện tăng dần theo thời gian"
        ],
        "c": 0
      }
    }
  ],
  "MS": [
    {
      "t": "chỉnh U và d để E = 5 000 V/m.",
      "h": "E = U/d với d tính bằng mét: U/d(cm)·100.",
      "d": "Ví dụ U = 100 V, d = 2 cm.",
      "k": "E = U/d với d đổi ra mét."
    },
    {
      "t": "chọn điện tích <b>âm</b> và xem lực điện hướng ngược chiều E.",
      "h": "Kéo q xuống dưới 0.",
      "d": "q âm thì lực ngược chiều E.",
      "k": "q âm thì lực điện ngược chiều E."
    },
    {
      "t": "chỉnh để E = 2 000 V/m và lực điện F = 0,01 N.",
      "h": "F = qE: tìm q = F/E = 5 μC.",
      "d": "q = 5 μC, E = 2 000 V/m cho F = 0,01 N.",
      "k": "F = qE: E = 2 000 V/m và q = 5 μC cho F = 0,01 N."
    }
  ],
  "TF": [
    {
      "t": "Điện trường đều giữa hai bản phẳng cách nhau d, hiệu điện thế U.",
      "s": [
        {
          "t": "a) E = U/d.",
          "v": true,
          "e": "Công thức điện trường đều."
        },
        {
          "t": "b) Đường sức là những đường cong.",
          "v": false,
          "e": "Đường sức thẳng, song song, cách đều."
        },
        {
          "t": "c) E hướng từ bản dương sang bản âm.",
          "v": true,
          "e": "Quy ước."
        },
        {
          "t": "d) E có cùng độ lớn tại mọi điểm giữa hai bản.",
          "v": true,
          "e": "Định nghĩa điện trường đều."
        }
      ]
    },
    {
      "t": "Electron bay vào theo phương vuông góc đường sức.",
      "s": [
        {
          "t": "a) Lực điện tác dụng lên electron ngược chiều E.",
          "v": true,
          "e": "q < 0."
        },
        {
          "t": "b) Electron bị lệch về phía bản âm.",
          "v": false,
          "e": "Bị lệch về phía bản dương."
        },
        {
          "t": "c) Quỹ đạo của electron là một nhánh parabol.",
          "v": true,
          "e": "Giống chuyển động ném ngang."
        },
        {
          "t": "d) Độ lớn lực điện là |q|E.",
          "v": true,
          "e": "F = qE."
        }
      ]
    }
  ],
  "TRAPS": [
    "Đổi d về <b>mét</b> trước khi tính E: 2 cm = 0,02 m.",
    "E hướng từ bản <b>dương</b> sang bản <b>âm</b>.",
    "Điện tích <b>âm</b> bị lệch về phía bản dương, vì lực ngược chiều E.",
    "Giữa hai bản, E có cùng độ lớn ở mọi điểm: đứng gần bản nào cũng như nhau."
  ],
  "CARDS": [
    [
      "Điện trường đều",
      "E = U/d",
      "Đường sức thẳng, song song, cách đều."
    ],
    [
      "Lực điện",
      "F = qE",
      "q > 0: cùng chiều E · q < 0: ngược chiều."
    ],
    [
      "Chuyển động",
      "Quỹ đạo parabol",
      "Khi hạt bay vào vuông góc với đường sức."
    ]
  ],
  "MORE": "<b>🔭 Biết thêm: electron bay vào giữa hai bản</b><p>Electron bay vuông góc đường sức có gia tốc a = eE/m hướng về bản dương. Độ lệch y = ½at² theo thời gian giống vật ném ngang: đây là nguyên lí của ống tia điện tử trong máy hiện sóng cũ.</p>"
};

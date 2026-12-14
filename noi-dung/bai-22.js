/* ============================================================
   NỘI DUNG BÀI 22. CƯỜNG ĐỘ DÒNG ĐIỆN · VẬT LÍ 11
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "bai-22",
  "title": "Bài 22. Cường độ dòng điện",
  "chapter": "Chương 4 · Dòng điện",
  "intro": "Đổi cường độ dòng điện và thời gian, xem điện lượng chuyển qua dây dẫn thay đổi ra sao.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Số chỉ của ampe kế tăng lên. Điều gì xảy ra với dòng điện trong mạch?",
      "o": [
        "Dòng điện mạnh hơn: đèn sáng hơn, nam châm điện hút mạnh hơn",
        "Dòng điện yếu đi",
        "Dòng điện không đổi"
      ],
      "c": 0,
      "e": "Cường độ dòng điện đặc trưng cho tác dụng mạnh hay yếu của dòng điện.",
      "h": "Ampe kế đo cường độ dòng điện.",
      "r": {
        "t": "Cường độ dòng điện đặc trưng cho điều gì?",
        "o": [
          "Tác dụng mạnh hay yếu của dòng điện",
          "Chiều của dòng điện",
          "Điện trở của vật dẫn"
        ],
        "c": 0
      }
    },
    {
      "t": "Dòng điện 2 A chạy qua một dây dẫn trong 30 s. Điện lượng chuyển qua tiết diện dây?",
      "o": [
        "60 C",
        "15 C",
        "0,067 C",
        "32 C"
      ],
      "c": 0,
      "e": "Δq = I·Δt = 2·30 = 60 C.",
      "h": "Δq = I·Δt.",
      "r": {
        "t": "1 C bằng bao nhiêu?",
        "o": [
          "1 A·s",
          "1 A/s",
          "1 s/A"
        ],
        "c": 0
      }
    },
    {
      "t": "Trong dây kim loại, electron chuyển động có hướng thế nào so với chiều quy ước của dòng điện?",
      "o": [
        "Ngược chiều",
        "Cùng chiều",
        "Vuông góc"
      ],
      "c": 0,
      "e": "Chiều quy ước là từ cực dương sang cực âm; electron mang điện âm nên đi ngược lại.",
      "h": "Electron mang điện âm.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì chiều quy ước là chiều chuyển động của điện tích dương, electron mang điện âm",
          "Vì electron mang điện dương",
          "Vì electron không chịu tác dụng của điện trường"
        ],
        "c": 0
      }
    },
    {
      "t": "I = S·n·v·e. Tăng tiết diện dây lên gấp 2 (n, v, e giữ nguyên) thì cường độ dòng điện?",
      "o": [
        "Tăng 2 lần",
        "Giảm 2 lần",
        "Không đổi",
        "Tăng 4 lần"
      ],
      "c": 0,
      "e": "I tỉ lệ thuận với S nên tăng 2 lần.",
      "h": "Xem I phụ thuộc S thế nào.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì I tỉ lệ thuận với S",
          "Vì I tỉ lệ nghịch với S",
          "Vì I không phụ thuộc S"
        ],
        "c": 0
      }
    }
  ],
  "MS": [
    {
      "t": "chỉnh để điện lượng Δq = 60 C.",
      "h": "Δq = I·Δt. Thử I = 2 A và Δt = 30 s.",
      "d": "Nhiều cặp (I; Δt) cho cùng Δq.",
      "k": "Δq = I·Δt: nhiều cặp (I; Δt) cho cùng điện lượng."
    },
    {
      "t": "đặt I = 4 A rồi chỉnh Δt để Δq = 200 C.",
      "h": "Δt = Δq/I = 200/4.",
      "d": "Δt = 50 s.",
      "k": "Giữ I, muốn Δq lớn hơn thì tăng Δt: Δt = Δq/I."
    },
    {
      "t": "chỉnh để Δq = 360 C, tức 100 mA·h.",
      "h": "1 mA·h = 3,6 C nên 100 mA·h = 360 C.",
      "d": "Ví dụ 6 A trong 60 s, hay 4 A trong 90 s.",
      "k": "1 mA·h = 3,6 C: 100 mA·h = 360 C."
    }
  ],
  "TF": [
    {
      "t": "Dòng điện.",
      "s": [
        {
          "t": "a) Cường độ dòng điện I = Δq/Δt.",
          "v": true,
          "e": "Định nghĩa."
        },
        {
          "t": "b) Chiều quy ước là từ cực dương sang cực âm ngoài nguồn.",
          "v": true,
          "e": "Quy ước."
        },
        {
          "t": "c) Electron trong kim loại chuyển động cùng chiều dòng điện.",
          "v": false,
          "e": "Ngược chiều."
        },
        {
          "t": "d) 1 C = 1 A·s.",
          "v": true,
          "e": "Từ Δq = IΔt."
        }
      ]
    },
    {
      "t": "Dòng điện 2 A chạy trong 30 s.",
      "s": [
        {
          "t": "a) Điện lượng chuyển qua là 60 C.",
          "v": true,
          "e": "2·30."
        },
        {
          "t": "b) 1 mA·h = 3,6 C.",
          "v": true,
          "e": "10⁻³ A · 3600 s."
        },
        {
          "t": "c) Điện lượng chuyển qua là 15 C.",
          "v": false,
          "e": "15 là 30/2, nhầm công thức."
        },
        {
          "t": "d) Tăng I gấp đôi (cùng thời gian) thì Δq gấp đôi.",
          "v": true,
          "e": "Δq tỉ lệ với I."
        }
      ]
    }
  ],
  "TRAPS": [
    "Chiều dòng điện là chiều <b>quy ước</b>: từ cực dương sang cực âm ngoài nguồn. Electron đi <b>ngược lại</b>.",
    "Đổi đơn vị: 1 mA = 10⁻³ A và 1 mA·h = 3,6 C.",
    "I = Δq/Δt là điện lượng qua <b>một tiết diện</b> trong thời gian Δt, không phải điện lượng của cả dây.",
    "Electron dịch chuyển có hướng rất chậm (cỡ mm/s), nhưng dòng điện xuất hiện gần như tức thì vì mọi electron trong dây cùng dịch chuyển khi có điện trường."
  ],
  "CARDS": [
    [
      "Cường độ dòng điện",
      "I = Δq/Δt",
      "Với dòng điện không đổi; đơn vị ampe (A); suy ra Δq = I·Δt."
    ],
    [
      "Trong kim loại",
      "I = S·n·v·e",
      "Electron đi ngược chiều dòng điện quy ước."
    ],
    [
      "Đổi đơn vị",
      "1 mA·h = 3,6 C",
      "1 C = 1 A·s."
    ]
  ],
  "MORE": "<b>🔭 Biết thêm: ước tính thời gian dùng pin</b><p>Pin 3 000 mA·h có dung lượng danh định tương ứng 3 000·3,6 = 10 800 C điện lượng cung cấp trong điều kiện định mức. Nếu dòng tiêu thụ duy trì ở 300 mA, thời gian ước tính là 3000/300 = 10 giờ.</p>"
};

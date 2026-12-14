/* ============================================================
   NỘI DUNG BÀI 23. ĐIỆN TRỞ. ĐỊNH LUẬT OHM · VẬT LÍ 11
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "bai-23",
  "title": "Bài 23. Điện trở. Định luật Ohm",
  "chapter": "Chương 4 · Dòng điện",
  "intro": "Đổi hiệu điện thế và điện trở, quan sát điểm đo chạy trên đường đặc trưng vôn–ampe.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Giữ nguyên điện trở, tăng hiệu điện thế đặt vào hai đầu. Cường độ dòng điện thay đổi thế nào?",
      "o": [
        "Tăng tỉ lệ thuận",
        "Giảm",
        "Không đổi"
      ],
      "c": 0,
      "e": "I = U/R, R không đổi nên I tỉ lệ thuận với U.",
      "h": "Dùng I = U/R.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì I = U/R với R không đổi",
          "Vì I = U·R",
          "Vì I không phụ thuộc U"
        ],
        "c": 0
      }
    },
    {
      "t": "Đặt U = 6 V vào điện trở R = 20 Ω. Cường độ dòng điện?",
      "o": [
        "0,3 A",
        "3,3 A",
        "120 A",
        "14 A"
      ],
      "c": 0,
      "e": "I = U/R = 6/20 = 0,3 A.",
      "h": "I = U/R.",
      "r": {
        "t": "Mắc ampe kế và vôn kế thế nào để đo I và U của điện trở?",
        "o": [
          "Ampe kế nối tiếp, vôn kế song song với điện trở",
          "Cả hai nối tiếp",
          "Ampe kế song song, vôn kế nối tiếp"
        ],
        "c": 0
      }
    },
    {
      "t": "Trên đồ thị I theo U, đường nào ứng với điện trở <b>nhỏ</b> hơn?",
      "o": [
        "Đường dốc hơn",
        "Đường thoải hơn",
        "Hai đường như nhau"
      ],
      "c": 0,
      "e": "Độ dốc k = I/U = 1/R: R nhỏ thì k lớn, đường dốc hơn.",
      "h": "Độ dốc k = 1/R.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì độ dốc k = 1/R",
          "Vì độ dốc bằng R",
          "Vì độ dốc không liên quan R"
        ],
        "c": 0
      }
    },
    {
      "t": "Nhiệt độ của một dây kim loại tăng lên. Điện trở của nó?",
      "o": [
        "Tăng",
        "Giảm",
        "Không đổi"
      ],
      "c": 0,
      "e": "Nhiệt độ tăng, ion dao động mạnh hơn nên va chạm với electron nhiều hơn: điện trở tăng.",
      "h": "Xét dao động của ion trong mạng tinh thể.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì ion dao động mạnh hơn, va chạm với electron nhiều hơn",
          "Vì số electron tự do giảm hẳn",
          "Vì dây dài ra rất nhiều"
        ],
        "c": 0
      }
    }
  ],
  "MS": [
    {
      "t": "đặt R = 20 Ω và chỉnh U để ampe kế chỉ 0,3 A.",
      "h": "U = I·R = 0,3·20.",
      "d": "U = 6 V.",
      "k": "I = U/R: U = 6 V, R = 20 Ω cho I = 0,3 A."
    },
    {
      "t": "đặt U = 12 V và chỉnh R để I = 0,2 A.",
      "h": "R = U/I = 12/0,2.",
      "d": "R = 60 Ω.",
      "k": "Giữ U, muốn I nhỏ thì tăng R: R = U/I."
    },
    {
      "t": "chọn R sao cho đường đặc trưng <b>dốc nhất</b>.",
      "h": "Dốc nhất khi k = 1/R lớn nhất, tức R nhỏ nhất.",
      "d": "R = 10 Ω cho độ dốc lớn nhất.",
      "k": "R nhỏ nhất cho đường I–U dốc nhất (hệ số góc 1/R lớn nhất)."
    }
  ],
  "TF": [
    {
      "t": "Điện trở và định luật Ohm.",
      "s": [
        {
          "t": "a) I = U/R.",
          "v": true,
          "e": "Định luật Ohm."
        },
        {
          "t": "b) Với U không đổi, R lớn thì I lớn.",
          "v": false,
          "e": "R lớn thì I nhỏ."
        },
        {
          "t": "c) Ampe kế được mắc nối tiếp với điện trở.",
          "v": true,
          "e": "Để đo I."
        },
        {
          "t": "d) Vôn kế được mắc song song với điện trở.",
          "v": true,
          "e": "Để đo U."
        }
      ]
    },
    {
      "t": "Đặt U = 6 V vào điện trở R = 20 Ω.",
      "s": [
        {
          "t": "a) Cường độ dòng điện là 0,3 A.",
          "v": true,
          "e": "6/20."
        },
        {
          "t": "b) Đường I–U của điện trở thuần là đường thẳng qua gốc.",
          "v": true,
          "e": "I tỉ lệ thuận với U."
        },
        {
          "t": "c) Nhiệt độ tăng thì điện trở kim loại giảm.",
          "v": false,
          "e": "Điện trở kim loại tăng."
        },
        {
          "t": "d) Điện trở nhỏ hơn thì đường I–U dốc hơn.",
          "v": true,
          "e": "Độ dốc k = 1/R."
        }
      ]
    }
  ],
  "TRAPS": [
    "Ampe kế mắc <b>nối tiếp</b>, vôn kế mắc <b>song song</b> với vật cần đo.",
    "Đổi đơn vị: 1 kΩ = 10³ Ω và 1 MΩ = 10⁶ Ω.",
    "R lớn thì đường I–U <b>thoải hơn</b>, không phải dốc hơn.",
    "Định luật Ohm chỉ cho đặc tuyến thẳng. Dây tóc bóng đèn nóng lên thì R đổi, đặc tuyến cong."
  ],
  "CARDS": [
    [
      "Điện trở",
      "R = U/I",
      "Đơn vị ôm (Ω); kΩ = 10³ Ω."
    ],
    [
      "Định luật Ohm",
      "I = U/R",
      "I tỉ lệ thuận với U, tỉ lệ nghịch với R."
    ],
    [
      "Đặc tuyến vôn–ampe",
      "Đường thẳng qua gốc",
      "Vật dẫn tuân theo định luật Ohm ở nhiệt độ không đổi; hệ số góc k = 1/R."
    ]
  ],
  "MORE": "<b>🔭 Biết thêm: nhiệt điện trở</b><p>NTC có R giảm khi nhiệt độ tăng, PTC có R tăng khi nhiệt độ tăng. Dây tóc vonfram lúc sáng có R lớn hơn nhiều so với lúc nguội, nên dòng điện lúc vừa bật đèn lớn hơn lúc đã sáng ổn định.</p>"
};

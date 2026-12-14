/* ============================================================
   NỘI DUNG BÀI 21. TỤ ĐIỆN · VẬT LÍ 11
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "bai-21",
  "title": "Bài 21. Tụ điện",
  "chapter": "Chương 3 · Điện trường",
  "intro": "Ghép hai tụ nối tiếp hoặc song song và tìm điện dung tương đương bằng chính đồ thị của em.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Tụ điện gồm hai vật dẫn đặt gần nhau, giữa chúng là gì?",
      "o": [
        "Điện môi (chất cách điện)",
        "Một dây dẫn",
        "Một nam châm"
      ],
      "c": 0,
      "e": "Hai bản tụ ngăn cách bởi điện môi, nhờ đó tích được điện tích trái dấu.",
      "h": "Giữa hai bản phải không dẫn điện.",
      "r": {
        "t": "Vì sao cần lớp cách điện?",
        "o": [
          "Để hai bản không dẫn điện trực tiếp, tích được điện tích trái dấu",
          "Để tụ nặng hơn",
          "Để tạo ra từ trường"
        ],
        "c": 0
      }
    },
    {
      "t": "Tụ 10 μF được nối vào hiệu điện thế 12 V. Điện tích của tụ?",
      "o": [
        "120 μC",
        "1,2 μC",
        "0,83 μC",
        "22 μC"
      ],
      "c": 0,
      "e": "Q = CU = 10·12 = 120 μC.",
      "h": "Q = CU.",
      "r": {
        "t": "Vì sao Q = CU?",
        "o": [
          "Vì C = Q/U",
          "Vì C = QU",
          "Vì C = U/Q"
        ],
        "c": 0
      }
    },
    {
      "t": "Hai tụ 3 μF và 6 μF ghép nối tiếp. Điện dung tương đương?",
      "o": [
        "2 μF",
        "9 μF",
        "4,5 μF",
        "18 μF"
      ],
      "c": 0,
      "e": "1/C = 1/3 + 1/6 = 1/2 nên C = 2 μF.",
      "h": "Nối tiếp: cộng nghịch đảo.",
      "r": {
        "t": "Vì sao C_td nhỏ hơn mỗi tụ?",
        "o": [
          "Vì 1/C = 1/C₁ + 1/C₂ nên C nhỏ hơn cả hai",
          "Vì C = C₁ + C₂",
          "Vì hai tụ có Q khác nhau"
        ],
        "c": 0
      }
    },
    {
      "t": "Hai tụ ghép song song. Đại lượng nào <b>bằng nhau</b> ở hai tụ?",
      "o": [
        "Hiệu điện thế",
        "Điện tích",
        "Điện dung"
      ],
      "c": 0,
      "e": "Ghép song song: hai tụ nối cùng hai điểm A, B nên có cùng hiệu điện thế.",
      "h": "Song song: cùng hai điểm nối.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì chúng cùng nối vào hai điểm A và B",
          "Vì chúng mắc nối tiếp",
          "Vì điện dung của chúng bằng nhau"
        ],
        "c": 0
      }
    }
  ],
  "MS": [
    {
      "t": "chọn cách ghép để điện dung tương đương <b>lớn hơn cả hai tụ</b>.",
      "h": "Điện dung cộng lại khi các tụ nối cùng hai điểm.",
      "d": "Ghép song song: C = C₁ + C₂.",
      "k": "Ghép song song: C = C₁ + C₂ lớn hơn từng tụ."
    },
    {
      "t": "ghép <b>nối tiếp</b> sao cho điện dung tương đương đúng bằng 2 μF.",
      "h": "Thử C₁ = 3 μF, C₂ = 6 μF (hoặc 4 và 4).",
      "d": "1/3 + 1/6 = 1/2.",
      "k": "Ghép nối tiếp: 1/C = 1/C₁ + 1/C₂ nhỏ hơn từng tụ."
    },
    {
      "t": "ghép <b>song song</b>, đặt C₁ = 4 μF rồi chỉnh C₂ để điện dung tương đương là 10 μF.",
      "h": "C = C₁ + C₂.",
      "d": "C₂ = 6 μF.",
      "k": "Ghép song song cộng điện dung: C₁ = 4 μF, C₂ = 6 μF cho 10 μF."
    }
  ],
  "TF": [
    {
      "t": "Tụ điện.",
      "s": [
        {
          "t": "a) Điện dung C = Q/U.",
          "v": true,
          "e": "Định nghĩa."
        },
        {
          "t": "b) Đơn vị điện dung là fara.",
          "v": true,
          "e": "Hay dùng μF, nF, pF."
        },
        {
          "t": "c) Hai bản tụ được ngăn cách bằng chất dẫn điện.",
          "v": false,
          "e": "Ngăn cách bằng điện môi."
        },
        {
          "t": "d) Điện môi có thể bị đánh thủng nếu điện trường quá lớn.",
          "v": true,
          "e": "Giới hạn của tụ."
        }
      ]
    },
    {
      "t": "Hai tụ 3 μF và 6 μF.",
      "s": [
        {
          "t": "a) Ghép nối tiếp: điện dung tương đương 2 μF.",
          "v": true,
          "e": "1/C = 1/3 + 1/6."
        },
        {
          "t": "b) Ghép song song: điện dung tương đương 9 μF.",
          "v": true,
          "e": "C = C₁ + C₂."
        },
        {
          "t": "c) Hai tụ ban đầu chưa tích điện, ghép nối tiếp rồi đặt hiệu điện thế vào bộ tụ: độ lớn điện tích trên mỗi tụ bằng nhau.",
          "v": true,
          "e": "Dòng điện qua các tụ như nhau."
        },
        {
          "t": "d) Ghép song song: điện tích mỗi tụ như nhau.",
          "v": false,
          "e": "Hiệu điện thế như nhau, điện tích tỉ lệ với C."
        }
      ]
    }
  ],
  "TRAPS": [
    "Nối tiếp: C_td <b>nhỏ hơn</b> tụ nhỏ nhất. Song song: C_td <b>lớn hơn</b> tụ lớn nhất.",
    "Nối tiếp thì <b>Q bằng nhau</b>; song song thì <b>U bằng nhau</b>. Đừng nhầm hai trường hợp.",
    "Đổi μF, nF, pF về cùng đơn vị trước khi cộng hay nghịch đảo.",
    "Điện môi bị <b>đánh thủng</b> nếu hiệu điện thế đặt vào quá lớn."
  ],
  "CARDS": [
    [
      "Điện dung",
      "C = Q/U",
      "Đơn vị fara (F); hay dùng μF, nF, pF."
    ],
    [
      "Ghép nối tiếp",
      "1/C = 1/C₁ + 1/C₂",
      "Q như nhau · C_td nhỏ hơn."
    ],
    [
      "Ghép song song",
      "C = C₁ + C₂",
      "U như nhau · C_td lớn hơn."
    ]
  ],
  "MORE": "<b>🔭 Biết thêm: năng lượng tích trữ trong tụ</b><p>W = ½QU = ½CU² (bằng diện tích dưới đồ thị u theo q). Ví dụ C = 10 μF, U = 12 V: W = ½·10·10⁻⁶·12² = 7,2·10⁻⁴ J. Đèn flash máy ảnh dùng đúng nguyên lí này: tụ nạp từ từ rồi phóng điện rất nhanh.</p>"
};

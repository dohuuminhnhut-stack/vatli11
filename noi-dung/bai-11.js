/* ============================================================
   NỘI DUNG BÀI 11. SÓNG ĐIỆN TỪ · VẬT LÍ 11
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "bai-11",
  "title": "Bài 11. Sóng điện từ",
  "chapter": "Chương 2 · Sóng",
  "intro": "Trượt dọc thang sóng điện từ, xem bước sóng, tần số và ứng dụng thay đổi từ sóng vô tuyến đến tia gamma.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Sóng điện từ có truyền được trong chân không không?",
      "o": [
        "Có",
        "Không",
        "Chỉ khi có không khí"
      ],
      "c": 0,
      "e": "Sóng điện từ không cần môi trường vật chất để truyền, nên truyền được cả trong chân không.",
      "h": "Ánh sáng Mặt Trời tới Trái Đất qua khoảng không vũ trụ.",
      "r": {
        "t": "Chọn lí do đúng.",
        "o": [
          "Vì nó là điện trường và từ trường lan truyền",
          "Vì nó là sóng dọc trong không khí",
          "Vì nó cần nước để truyền"
        ],
        "c": 0
      }
    },
    {
      "t": "Tốc độ truyền của sóng điện từ trong chân không là?",
      "o": [
        "3·10⁸ m/s",
        "340 m/s",
        "3·10⁵ m/s",
        "3·10¹⁰ m/s"
      ],
      "c": 0,
      "e": "c = 3·10⁸ m/s, xấp xỉ 300 000 km/s.",
      "h": "Tốc độ ánh sáng.",
      "r": {
        "t": "Vì sao ánh sáng cũng có tốc độ này?",
        "o": [
          "Vì ánh sáng nhìn thấy là sóng điện từ",
          "Vì ánh sáng là sóng âm",
          "Vì ánh sáng là sóng nước"
        ],
        "c": 0
      }
    },
    {
      "t": "Sóng điện từ có tần số 3·10⁹ Hz (chân không). Bước sóng?",
      "o": [
        "0,1 m",
        "10 m",
        "9·10¹⁷ m",
        "1 m"
      ],
      "c": 0,
      "e": "λ = c/f = 3·10⁸/3·10⁹ = 0,1 m.",
      "h": "λ = c/f.",
      "r": {
        "t": "Công thức nào đúng?",
        "o": [
          "λ = c/f",
          "λ = cf",
          "λ = f/c"
        ],
        "c": 0
      }
    },
    {
      "t": "Thứ tự đúng theo chiều tần số tăng dần là?",
      "o": [
        "Vô tuyến, vi ba, hồng ngoại, nhìn thấy, tử ngoại, tia X, gamma",
        "Gamma, tia X, tử ngoại, nhìn thấy, hồng ngoại, vi ba, vô tuyến",
        "Vô tuyến, hồng ngoại, vi ba, nhìn thấy, tử ngoại, tia X, gamma"
      ],
      "c": 0,
      "e": "Từ sóng vô tuyến đến tia gamma, bước sóng giảm, tần số và năng lượng tăng.",
      "h": "Gamma có năng lượng lớn nhất.",
      "r": {
        "t": "Vì sao tần số tăng thì bước sóng giảm?",
        "o": [
          "Vì λ = c/f với c không đổi",
          "Vì λ = cf",
          "Vì c giảm"
        ],
        "c": 0
      }
    }
  ],
  "MS": [
    {
      "t": "chọn loại sóng điện từ có <b>tần số lớn nhất</b>.",
      "h": "Tần số lớn nhất là bước sóng nhỏ nhất.",
      "d": "Tia gamma.",
      "k": "Tần số tăng dần về phía tia gamma; tia gamma có tần số lớn nhất."
    },
    {
      "t": "chọn loại sóng dùng cho <b>ra-đa và lò vi sóng</b>.",
      "h": "Nằm sau sóng vô tuyến.",
      "d": "Vi ba.",
      "k": "Vi ba dùng cho ra-đa và lò vi sóng."
    },
    {
      "t": "chọn vùng mà <b>mắt người nhìn thấy</b>.",
      "h": "Bước sóng cỡ nửa micrômét.",
      "d": "Ánh sáng nhìn thấy, λ cỡ 5·10⁻⁷ m.",
      "k": "Ánh sáng nhìn thấy chỉ là phần rất nhỏ của thang sóng, λ cỡ 5·10⁻⁷ m."
    }
  ],
  "TF": [
    {
      "t": "Sóng điện từ.",
      "s": [
        {
          "t": "a) Truyền được trong chân không.",
          "v": true,
          "e": "Không cần môi trường."
        },
        {
          "t": "b) Tốc độ trong chân không là 3·10⁸ m/s.",
          "v": true,
          "e": "c = 3·10⁸ m/s."
        },
        {
          "t": "c) Ánh sáng nhìn thấy không phải sóng điện từ.",
          "v": false,
          "e": "Ánh sáng là sóng điện từ."
        },
        {
          "t": "d) E, B và phương truyền vuông góc với nhau từng đôi.",
          "v": true,
          "e": "Đặc điểm của sóng điện từ."
        }
      ]
    },
    {
      "t": "Thang sóng điện từ.",
      "s": [
        {
          "t": "a) Tần số tăng dần từ sóng vô tuyến đến tia gamma.",
          "v": true,
          "e": "Bước sóng giảm dần."
        },
        {
          "t": "b) Bước sóng của tia X lớn hơn của hồng ngoại.",
          "v": false,
          "e": "Tia X có bước sóng nhỏ hơn."
        },
        {
          "t": "c) Tia tử ngoại có thể khử khuẩn.",
          "v": true,
          "e": "Ứng dụng của tử ngoại."
        },
        {
          "t": "d) Photon tia gamma có năng lượng lớn nhất trong thang sóng điện từ.",
          "v": true,
          "e": "Tần số lớn nhất."
        }
      ]
    }
  ],
  "TRAPS": [
    "Ánh sáng nhìn thấy chỉ là một phần <b>rất nhỏ</b> của thang sóng điện từ.",
    "<b>f càng lớn thì λ càng nhỏ</b> (c không đổi), đừng viết ngược.",
    "Sóng điện từ <b>không cần môi trường</b>, khác với sóng âm.",
    "λf = c chỉ cho c = 3·10⁸ m/s khi sóng truyền trong chân không."
  ],
  "CARDS": [
    [
      "Sóng điện từ",
      "Truyền được trong chân không",
      "c = 3·10⁸ m/s."
    ],
    [
      "Quan hệ λ và f",
      "c = λf",
      "Trong chân không f càng lớn thì λ càng nhỏ; năng lượng photon tăng theo f."
    ],
    [
      "Thang sóng",
      "Vô tuyến → … → gamma",
      "Tần số và năng lượng tăng dần."
    ]
  ],
  "MORE": "<b>🔭 Biết thêm: điện trường và từ trường</b><p>Trong sóng điện từ, vectơ điện trường E, vectơ cảm ứng từ B và phương truyền vuông góc với nhau từng đôi một.</p><p>Lưu ý: các giá trị λ trong mô phỏng chỉ là ví dụ tiêu biểu; mỗi vùng sóng có một dải bước sóng rộng.</p>"
};

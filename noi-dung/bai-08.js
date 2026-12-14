/* ============================================================
   NỘI DUNG BÀI 8. MÔ TẢ SÓNG · VẬT LÍ 11
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "bai-08",
  "title": "Bài 8. Mô tả sóng",
  "chapter": "Chương 2 · Sóng",
  "intro": "Đổi tốc độ truyền và tần số sóng, xem bước sóng thay đổi ra sao trên ảnh chụp dây.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Khi sóng cơ truyền đi, các phần tử của môi trường thế nào?",
      "o": [
        "Dao động tại chỗ quanh vị trí cân bằng",
        "Đi theo sóng",
        "Đứng yên"
      ],
      "c": 0,
      "e": "Sóng truyền dao động và năng lượng, còn phần tử chỉ dao động quanh vị trí cân bằng của nó.",
      "h": "Nghĩ tới miếng xốp nổi trên mặt nước.",
      "r": {
        "t": "Chọn lí do đúng.",
        "o": [
          "Miếng xốp chủ yếu nhấp nhô quanh vị trí ban đầu khi sóng qua",
          "Miếng xốp bị sóng cuốn đi xa",
          "Sóng không làm miếng xốp chuyển động"
        ],
        "c": 0
      }
    },
    {
      "t": "Sóng âm có v = 340 m/s và f = 500 Hz. Bước sóng?",
      "o": [
        "0,68 m",
        "1,47 m",
        "170 000 m",
        "0,34 m"
      ],
      "c": 0,
      "e": "λ = v/f = 340/500 = 0,68 m.",
      "h": "λ = v/f.",
      "r": {
        "t": "Công thức nào đúng?",
        "o": [
          "λ = v/f",
          "λ = vf",
          "λ = f/v"
        ],
        "c": 0
      }
    },
    {
      "t": "Tần số và chu kì của sóng bằng tần số và chu kì của đại lượng nào?",
      "o": [
        "Của nguồn sóng",
        "Của môi trường",
        "Của miếng xốp nổi"
      ],
      "c": 0,
      "e": "Nguồn dao động bắt các phần tử dao động theo, nên T, f của sóng bằng của nguồn.",
      "h": "Ai tạo ra sóng?",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì phần tử dao động theo nhịp của nguồn",
          "Vì môi trường tự quyết định tần số",
          "Vì f luôn bằng 1 Hz"
        ],
        "c": 0
      }
    },
    {
      "t": "Bước sóng là gì?",
      "o": [
        "Quãng đường sóng truyền được trong một chu kì",
        "Độ lệch lớn nhất của phần tử",
        "Số dao động trong 1 giây"
      ],
      "c": 0,
      "e": "λ = vT: sóng đi được λ trong một chu kì.",
      "h": "λ = vT.",
      "r": {
        "t": "Vì sao λ = vT?",
        "o": [
          "Vì quãng đường = vận tốc × thời gian, thời gian là T",
          "Vì λ = v + T",
          "Vì λ = f"
        ],
        "c": 0
      }
    }
  ],
  "MS": [
    {
      "t": "chỉnh để bước sóng λ = 2 m.",
      "h": "λ = v/f. Thử v = 2 m/s, f = 1 Hz.",
      "d": "Nhiều cặp (v; f) cho cùng λ.",
      "k": "λ = v/f: cùng λ có thể đạt bằng nhiều cặp (v; f)."
    },
    {
      "t": "đặt f = 2 Hz và chỉnh v để λ = 1 m.",
      "h": "v = λf.",
      "d": "v = 2 m/s.",
      "k": "Giữ f, muốn λ nhỏ thì phải giảm v: v = λf."
    },
    {
      "t": "đặt v = 4 m/s và chỉnh f để λ = 2 m.",
      "h": "f = v/λ.",
      "d": "f = 2 Hz.",
      "k": "Giữ v, muốn λ lớn thì phải giảm f: f = v/λ."
    }
  ],
  "TF": [
    {
      "t": "Sóng cơ truyền trên mặt nước.",
      "s": [
        {
          "t": "a) Phần tử nước dao động tại chỗ quanh vị trí cân bằng.",
          "v": true,
          "e": "Sóng không cuốn phần tử đi."
        },
        {
          "t": "b) Sóng truyền được năng lượng.",
          "v": true,
          "e": "Năng lượng lan truyền cùng sóng."
        },
        {
          "t": "c) Phần tử nước bị sóng cuốn đi theo.",
          "v": false,
          "e": "Chỉ dao động tại chỗ."
        },
        {
          "t": "d) Tần số sóng bằng tần số của nguồn.",
          "v": true,
          "e": "Phần tử dao động theo nhịp nguồn."
        }
      ]
    },
    {
      "t": "Sóng có tốc độ truyền 2 m/s và tần số 4 Hz.",
      "s": [
        {
          "t": "a) Bước sóng λ = 0,5 m.",
          "v": true,
          "e": "λ = v/f."
        },
        {
          "t": "b) Chu kì T = 0,25 s.",
          "v": true,
          "e": "T = 1/f."
        },
        {
          "t": "c) Giữ nguyên v, tăng f thì λ tăng.",
          "v": false,
          "e": "λ = v/f nên f tăng thì λ giảm."
        },
        {
          "t": "d) λ = vT.",
          "v": true,
          "e": "Công thức bước sóng."
        }
      ]
    }
  ],
  "TRAPS": [
    "Sóng truyền <b>năng lượng</b>, phần tử môi trường <b>không đi theo</b> sóng.",
    "λ = vT: dùng đúng đơn vị (m, s, Hz, m/s).",
    "Tốc độ truyền v phụ thuộc <b>môi trường</b>; T và f phụ thuộc <b>nguồn</b>.",
    "Phân biệt tốc độ truyền sóng v với tốc độ dao động của phần tử môi trường."
  ],
  "CARDS": [
    [
      "Bước sóng",
      "λ = vT = v/f",
      "Đơn vị mét (m)."
    ],
    [
      "Chu kì · tần số sóng",
      "T, f của sóng = của nguồn",
      "Môi trường quyết định tốc độ v."
    ],
    [
      "Phần tử môi trường",
      "Dao động tại chỗ",
      "Không đi theo sóng."
    ]
  ],
  "MORE": "<b>🔭 Biết thêm: cách đọc bước sóng</b><p>Bước sóng là khoảng cách giữa hai điểm gần nhau nhất dao động cùng pha, ví dụ hai đỉnh liên tiếp hoặc hai đáy liên tiếp.</p>"
};

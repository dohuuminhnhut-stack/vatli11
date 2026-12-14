/* ============================================================
   NỘI DUNG BÀI 13. SÓNG DỪNG · VẬT LÍ 11
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "bai-13",
  "title": "Bài 13. Sóng dừng",
  "chapter": "Chương 2 · Sóng",
  "intro": "Chọn kiểu đầu dây và số bụng sóng, xem hình dạng sóng dừng cùng vị trí các nút và bụng.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Khoảng cách giữa hai nút sóng liên tiếp bằng?",
      "o": [
        "λ/2",
        "λ",
        "λ/4"
      ],
      "c": 0,
      "e": "Hai nút liên tiếp cách nhau nửa bước sóng; nút và bụng kề nhau cách λ/4.",
      "h": "Nhìn một bó sóng.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Một bó sóng giữa hai nút dài nửa bước sóng",
          "Một bó sóng dài một bước sóng",
          "Một bó sóng dài λ/4"
        ],
        "c": 0
      }
    },
    {
      "t": "Dây dài L = 1,2 m hai đầu cố định, có sóng dừng với 3 bụng. Bước sóng?",
      "o": [
        "0,8 m",
        "0,4 m",
        "1,2 m",
        "2,4 m"
      ],
      "c": 0,
      "e": "L = nλ/2 với n = 3 nên λ = 2L/3 = 0,8 m.",
      "h": "L = nλ/2, n là số bụng.",
      "r": {
        "t": "Vì sao n = 3?",
        "o": [
          "n là số bụng sóng (số bó) trên dây",
          "n là số nút",
          "n là bước sóng"
        ],
        "c": 0
      }
    },
    {
      "t": "Dây một đầu cố định, một đầu tự do, sóng dừng có 1 bụng (n = 0). Quan hệ giữa L và λ?",
      "o": [
        "L = λ/4",
        "L = λ/2",
        "L = 3λ/4"
      ],
      "c": 0,
      "e": "L = (2n + 1)λ/4 với n = 0 cho L = λ/4.",
      "h": "Từ nút đến bụng kề nhau là λ/4.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Đầu cố định là nút, đầu tự do là bụng, cách nhau λ/4",
          "Cả hai đầu đều là nút",
          "Cả hai đầu đều là bụng"
        ],
        "c": 0
      }
    },
    {
      "t": "Nút sóng là những điểm như thế nào?",
      "o": [
        "Luôn đứng yên",
        "Dao động với biên độ cực đại",
        "Dao động cùng pha với mọi điểm"
      ],
      "c": 0,
      "e": "Nút sóng là điểm có biên độ bằng 0, luôn đứng yên.",
      "h": "Nhìn hình dạng dây tại mọi thời điểm.",
      "r": {
        "t": "Còn bụng sóng?",
        "o": [
          "Dao động với biên độ cực đại",
          "Luôn đứng yên",
          "Có biên độ bằng 0"
        ],
        "c": 0
      }
    }
  ],
  "MS": [
    {
      "t": "chọn <b>hai đầu cố định</b> và <b>2 bụng</b> (L = λ).",
      "h": "L = nλ/2 với n = 2.",
      "d": "Khi đó L = λ.",
      "k": "Hai đầu cố định: L = nλ/2; 2 bụng thì L = λ."
    },
    {
      "t": "chọn <b>một đầu cố định, một đầu tự do</b> với <b>1 bụng</b> (L = λ/4).",
      "h": "Kéo thanh kiểu đầu sang phải, số bụng = 1.",
      "d": "Đầu tự do là bụng, đầu cố định là nút.",
      "k": "Một đầu cố định, một đầu tự do: L = (2n + 1)λ/4; 1 bụng thì L = λ/4."
    },
    {
      "t": "chọn <b>hai đầu cố định</b> và <b>3 bụng</b>.",
      "h": "λ = 2L/3.",
      "d": "L = 3λ/2.",
      "k": "Hai đầu cố định, 3 bụng: L = 3λ/2."
    }
  ],
  "TF": [
    {
      "t": "Sóng dừng.",
      "s": [
        {
          "t": "a) Nút sóng luôn đứng yên.",
          "v": true,
          "e": "Biên độ bằng 0."
        },
        {
          "t": "b) Khoảng cách giữa hai nút liên tiếp là λ.",
          "v": false,
          "e": "Là λ/2."
        },
        {
          "t": "c) Khoảng cách giữa nút và bụng kề nhau là λ/4.",
          "v": true,
          "e": "Một phần tư bước sóng."
        },
        {
          "t": "d) Bụng sóng dao động với biên độ cực đại.",
          "v": true,
          "e": "Định nghĩa."
        }
      ]
    },
    {
      "t": "Dây dài L, hai đầu cố định, có sóng dừng với 3 bụng.",
      "s": [
        {
          "t": "a) L = 3λ/2.",
          "v": true,
          "e": "L = nλ/2 với n = 3."
        },
        {
          "t": "b) Trên dây có 4 nút kể cả hai đầu.",
          "v": true,
          "e": "Số nút = số bụng + 1."
        },
        {
          "t": "c) Bước sóng λ = 2L/3.",
          "v": true,
          "e": "Từ L = 3λ/2."
        },
        {
          "t": "d) Trên dây có đúng 3 nút.",
          "v": false,
          "e": "Có 4 nút."
        }
      ]
    }
  ],
  "TRAPS": [
    "Nút đứng yên, bụng dao động <b>mạnh nhất</b>.",
    "Hai đầu cố định: L = nλ/2 (n ≥ 1). Một đầu tự do: L = (2n+1)λ/4 (n ≥ 0).",
    "Nút–nút là <b>λ/2</b>, nút–bụng là <b>λ/4</b>: đừng nhầm.",
    "Đếm số bụng cho đúng: hai đầu cố định thì số nút = số bụng + 1."
  ],
  "CARDS": [
    [
      "Nút · bụng",
      "Nút đứng yên · bụng dao động mạnh nhất",
      "Hai nút liên tiếp cách nhau λ/2."
    ],
    [
      "Hai đầu cố định",
      "L = nλ/2 (n = 1, 2, 3, …)",
      "Ví dụ: dây đàn."
    ],
    [
      "Một đầu cố định, một đầu tự do",
      "L = (2n+1)λ/4 (n = 0, 1, 2, …)",
      "Ví dụ: ống cộng hưởng có mặt nước bịt một đầu."
    ]
  ],
  "MORE": "<b>🔭 Biết thêm: nhạc cụ</b><p>Dây đàn guitar (hai đầu cố định) và ống cộng hưởng có mặt nước bịt một đầu (cột khí một đầu kín, một đầu hở) đều tạo âm nhờ sóng dừng. Đổi chiều dài hiệu dụng L thì đổi tần số của nốt nhạc.</p>"
};

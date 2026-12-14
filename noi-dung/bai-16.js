/* ============================================================
   NỘI DUNG BÀI 16. LỰC TƯƠNG TÁC GIỮA HAI ĐIỆN TÍCH · VẬT LÍ 11
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "bai-16",
  "title": "Bài 16. Lực tương tác giữa hai điện tích",
  "chapter": "Chương 3 · Điện trường",
  "intro": "Điều khiển hai điện tích, tự phát hiện vì sao lực giảm rất nhanh khi chúng xa nhau.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Hai quả cầu nhỏ đẩy nhau. Kết luận chắc chắn nào đúng?",
      "o": [
        "Hai quả cầu mang điện tích cùng dấu",
        "Hai quả cầu mang điện tích trái dấu",
        "Một quả mang điện, quả kia trung hoà"
      ],
      "c": 0,
      "e": "Chỉ điện tích cùng dấu mới đẩy nhau; trái dấu thì hút; vật trung hoà không đẩy.",
      "h": "Nhớ quy tắc cùng dấu, trái dấu.",
      "r": {
        "t": "Chọn lí do đúng.",
        "o": [
          "Cùng dấu thì đẩy, trái dấu thì hút",
          "Điện tích lớn hơn luôn hút điện tích nhỏ hơn",
          "Lực điện luôn là lực hút"
        ],
        "c": 0
      }
    },
    {
      "t": "q₁ = 2 μC và q₂ = −3 μC đặt cách nhau 0,3 m trong chân không. Lực tương tác?",
      "o": [
        "0,6 N, đẩy nhau",
        "0,6 N, hút nhau",
        "6 N, hút nhau",
        "0,2 N, hút nhau"
      ],
      "c": 1,
      "e": "F = 9·10⁹·(2·10⁻⁶)(3·10⁻⁶)/0,3² = 0,6 N; hai điện tích trái dấu nên hút nhau.",
      "h": "Đổi μC sang C rồi dùng F = k|q₁q₂|/r².",
      "r": {
        "t": "Vì sao hai điện tích này hút nhau?",
        "o": [
          "Vì chúng trái dấu",
          "Vì lực luôn hướng về điện tích lớn hơn",
          "Vì tích q₁q₂ dương"
        ],
        "c": 0
      }
    },
    {
      "t": "Giữ nguyên r, tăng độ lớn của một điện tích lên gấp 3 lần. Lực tương tác?",
      "o": [
        "Tăng 3 lần",
        "Tăng 9 lần",
        "Giảm 3 lần",
        "Không đổi"
      ],
      "c": 0,
      "e": "F tỉ lệ thuận với |q₁q₂| nên tăng 3 lần.",
      "h": "Xem F phụ thuộc điện tích thế nào.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì F tỉ lệ thuận với tích |q₁q₂|",
          "Vì F tỉ lệ thuận với q²",
          "Vì F không phụ thuộc điện tích"
        ],
        "c": 0
      }
    },
    {
      "t": "Gọi F₁₂ là lực q₂ tác dụng lên q₁, F₂₁ là lực q₁ tác dụng lên q₂. Quan hệ nào đúng?",
      "o": [
        "Cùng độ lớn, ngược chiều",
        "Cùng chiều",
        "F₁₂ lớn hơn nếu |q₁| lớn hơn"
      ],
      "c": 0,
      "e": "Hai lực là cặp lực trực đối: cùng độ lớn, ngược chiều, dù độ lớn điện tích khác nhau.",
      "h": "Nhớ định luật III Newton.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì chúng là lực tác dụng và phản tác dụng",
          "Vì điện tích lớn hơn chịu lực lớn hơn",
          "Vì khoảng cách r khác nhau"
        ],
        "c": 0
      }
    }
  ],
  "MS": [
    {
      "t": "chỉnh dấu hai điện tích để chúng <b>hút nhau</b>.",
      "h": "Hút nhau khi hai điện tích trái dấu.",
      "d": "Trái dấu thì hút nhau.",
      "k": "Hai điện tích trái dấu thì hút nhau."
    },
    {
      "t": "chọn hai điện tích <b>cùng dấu</b> sao cho lực F = 0,9 N.",
      "h": "F = 9·10⁻³·|q₁q₂|/r² (q tính bằng μC, r bằng m). Thử r = 0,1 m và q₁ = q₂ = 1 μC.",
      "d": "Có nhiều cách chọn: tăng điện tích thì phải tăng r tương ứng.",
      "k": "F = k|q₁q₂|/r²: tăng điện tích thì phải tăng r tương ứng để giữ F."
    },
    {
      "t": "đặt q₁ = +2 μC, q₂ = −3 μC rồi chỉnh r để lực F = 0,6 N.",
      "h": "r² = k|q₁q₂|/F = 0,054/0,6.",
      "d": "r = 0,3 m: đúng như câu tính ở phần Thử sức.",
      "k": "Lực tỉ lệ nghịch với r²: r² = k|q₁q₂|/F."
    }
  ],
  "TF": [
    {
      "t": "Hai điện tích điểm q₁, q₂ cách nhau r trong chân không.",
      "s": [
        {
          "t": "a) Hai điện tích cùng dấu thì đẩy nhau.",
          "v": true,
          "e": "Quy tắc cơ bản."
        },
        {
          "t": "b) Lực tương tác tỉ lệ nghịch với r.",
          "v": false,
          "e": "Tỉ lệ nghịch với r²."
        },
        {
          "t": "c) Lực tỉ lệ thuận với |q₁q₂|.",
          "v": true,
          "e": "Định luật Coulomb."
        },
        {
          "t": "d) F₁₂ và F₂₁ có cùng độ lớn.",
          "v": true,
          "e": "Cặp lực trực đối."
        }
      ]
    },
    {
      "t": "q₁ = 2 μC, q₂ = −3 μC, r = 0,3 m trong chân không.",
      "s": [
        {
          "t": "a) Hai điện tích hút nhau.",
          "v": true,
          "e": "Trái dấu."
        },
        {
          "t": "b) Độ lớn lực là 0,6 N.",
          "v": true,
          "e": "9·10⁹·6·10⁻¹²/0,09."
        },
        {
          "t": "c) Tăng r gấp đôi thì lực còn 0,3 N.",
          "v": false,
          "e": "Còn 0,15 N (giảm 4 lần)."
        },
        {
          "t": "d) Giữ r, tăng q₁ gấp đôi thì lực gấp đôi.",
          "v": true,
          "e": "F tỉ lệ với |q₁|."
        }
      ]
    }
  ],
  "TRAPS": [
    "Lực tỉ lệ nghịch với <b>bình phương</b> khoảng cách: gấp đôi r thì F còn 1/4, không phải 1/2.",
    "Trong công thức dùng độ lớn |q₁q₂|. Dấu của điện tích chỉ cho biết lực <b>đẩy</b> hay <b>hút</b>.",
    "Đổi đơn vị trước khi tính: 1 μC = 10⁻⁶ C và 1 cm = 10⁻² m.",
    "Hai lực F₁₂ và F₂₁ luôn <b>bằng nhau về độ lớn</b>, dù hai điện tích lớn nhỏ khác nhau."
  ],
  "CARDS": [
    [
      "Định luật Coulomb",
      "F = k|q₁q₂|/r²",
      "Điện tích điểm trong chân không, k ≈ 9·10⁹ N·m²/C²."
    ],
    [
      "Cùng dấu · trái dấu",
      "đẩy · hút",
      "Lực nằm trên đường nối hai điện tích."
    ],
    [
      "Đổi đơn vị trước",
      "μC = 10⁻⁶ C",
      "cm = 10⁻² m."
    ]
  ],
  "MORE": "<b>🔭 Biết thêm: đặt trong môi trường khác chân không</b><p>Trong điện môi đồng chất có hằng số điện môi ε, lực giảm đi ε lần: F = k|q₁q₂|/(εr²). Nước có ε khoảng 80 nên lực điện giữa các ion trong nước yếu hơn nhiều so với trong không khí.</p>"
};

/* ============================================================
   NỘI DUNG BÀI 3. VẬN TỐC, GIA TỐC TRONG DAO ĐỘNG ĐIỀU HOÀ · VẬT LÍ 11
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "bai-03",
  "title": "Bài 3. Vận tốc, gia tốc trong dao động điều hoà",
  "chapter": "Chương 1 · Dao động",
  "intro": "Kéo con trỏ thời gian dọc theo ba đồ thị x, v, a để thấy khi nào vật nhanh nhất, khi nào gia tốc lớn nhất.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Khi vật dao động điều hoà ở vị trí biên, vận tốc và gia tốc thế nào?",
      "o": [
        "v = 0, |a| cực đại",
        "v cực đại, a = 0",
        "v = 0, a = 0",
        "v và |a| cùng cực đại"
      ],
      "c": 0,
      "e": "Ở biên x = ±A: v = 0 và |a| = ω²A cực đại.",
      "h": "a = −ω²x, v lớn nhất ở cân bằng.",
      "r": {
        "t": "Vì sao |a| cực đại ở biên?",
        "o": [
          "Vì a = −ω²x và |x| lớn nhất",
          "Vì v lớn nhất ở biên",
          "Vì ω lớn nhất ở biên"
        ],
        "c": 0
      }
    },
    {
      "t": "A = 4 cm, T = 1 s. Tốc độ cực đại?",
      "o": [
        "8π cm/s",
        "4π cm/s",
        "2π cm/s",
        "16π² cm/s"
      ],
      "c": 0,
      "e": "ω = 2π rad/s nên v_max = ωA = 8π cm/s ≈ 25,1 cm/s.",
      "h": "v_max = ωA, ω = 2π/T.",
      "r": {
        "t": "Công thức nào đúng?",
        "o": [
          "v_max = ωA",
          "v_max = ω²A",
          "v_max = A/ω"
        ],
        "c": 0
      }
    },
    {
      "t": "Vận tốc v và li độ x lệch pha nhau bao nhiêu?",
      "o": [
        "v sớm pha π/2 so với x",
        "v ngược pha với x",
        "v cùng pha với x",
        "v trễ pha π/2 so với x"
      ],
      "c": 0,
      "e": "v = −ωA sin(ωt + φ) = ωA cos(ωt + φ + π/2): sớm pha π/2.",
      "h": "Đổi −sin thành cos.",
      "r": {
        "t": "Biểu thức nào cho thấy v sớm pha π/2 so với x?",
        "o": [
          "v = ωA cos(ωt + φ + π/2)",
          "v = ωA cos(ωt + φ − π/2)",
          "v = ωA cos(ωt + φ + π)"
        ],
        "c": 0
      }
    },
    {
      "t": "Khi vật lệch khỏi vị trí cân bằng, vectơ gia tốc của vật dao động điều hoà hướng thế nào?",
      "o": [
        "Về vị trí cân bằng",
        "Cùng chiều với vận tốc",
        "Ra xa vị trí cân bằng"
      ],
      "c": 0,
      "e": "a = −ω²x: dấu trừ cho thấy a ngược dấu x, tức hướng về vị trí cân bằng (tại cân bằng a = 0).",
      "h": "Xét dấu trừ trong a = −ω²x.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì a = −ω²x",
          "Vì a = ωx",
          "Vì a luôn cùng dấu v"
        ],
        "c": 0
      }
    }
  ],
  "MS": [
    {
      "t": "đặt con trỏ thời gian tại lúc <b>tốc độ cực đại</b> (|v| = ωA).",
      "h": "|v| lớn nhất khi vật qua vị trí cân bằng (x = 0).",
      "d": "Lúc x = 0 thì |v| = ωA.",
      "k": "Tốc độ |v| lớn nhất khi vật qua vị trí cân bằng: |v| = ωA."
    },
    {
      "t": "đặt con trỏ tại lúc <b>|a| cực đại</b> (a = ±ω²A).",
      "h": "|a| lớn nhất ở biên.",
      "d": "Lúc x = ±A thì |a| = ω²A.",
      "k": "|a| lớn nhất ở biên: |a| = ω²A."
    },
    {
      "t": "đặt A = 4 cm, T = 1 s rồi chọn thời điểm để v = −ωA (vật đi về phía âm nhanh nhất).",
      "h": "v = −ωA sin θ = −ωA khi sin θ = 1.",
      "d": "Khi θ = π/2, vật qua cân bằng theo chiều âm.",
      "k": "v = −ωA sin(ωt + φ): v = −ωA khi sin(ωt + φ) = 1, tức vật qua vị trí cân bằng theo chiều âm."
    }
  ],
  "TF": [
    {
      "t": "Vật dao động điều hoà với biên độ A và tần số góc ω.",
      "s": [
        {
          "t": "a) Tốc độ cực đại của vật là ωA.",
          "v": true,
          "e": "v_max = ωA."
        },
        {
          "t": "b) Độ lớn gia tốc cực đại khi vật ở vị trí cân bằng.",
          "v": false,
          "e": "|a| cực đại ở biên, ở cân bằng a = 0."
        },
        {
          "t": "c) Tại vị trí biên, vận tốc của vật bằng 0.",
          "v": true,
          "e": "Ở biên vật dừng tức thời."
        },
        {
          "t": "d) Gia tốc luôn cùng chiều với vận tốc.",
          "v": false,
          "e": "Gia tốc luôn hướng về vị trí cân bằng."
        }
      ]
    },
    {
      "t": "Vật dao động theo phương trình x = 5cos(πt) cm.",
      "s": [
        {
          "t": "a) Tốc độ cực đại là 5π cm/s.",
          "v": true,
          "e": "ωA = π·5."
        },
        {
          "t": "b) Độ lớn gia tốc cực đại là 5π cm/s².",
          "v": false,
          "e": "ω²A = 5π² cm/s²."
        },
        {
          "t": "c) Tại t = 0 vận tốc của vật bằng 0.",
          "v": true,
          "e": "φ = 0 nên vật ở biên dương."
        },
        {
          "t": "d) Chu kì biến thiên của vận tốc là 1 s.",
          "v": false,
          "e": "Vận tốc có cùng chu kì T = 2 s."
        }
      ]
    }
  ],
  "TRAPS": [
    "v sớm pha π/2 so với x, còn a <b>ngược pha</b> với x (lệch π).",
    "Tại vị trí cân bằng: <b>tốc độ</b> cực đại nhưng a = 0. Tại biên: v = 0 nhưng |a| <b>cực đại</b>.",
    "Khi vật lệch khỏi vị trí cân bằng, a hướng về vị trí cân bằng (tại cân bằng a = 0). Dấu của v thì phụ thuộc chiều đang đi, đừng nhầm hai điều này.",
    "Đổi cm sang m nếu đề đòi v, a theo m/s và m/s²."
  ],
  "CARDS": [
    [
      "Phương trình",
      "x = A cos(ωt + φ)",
      "v = −ωA sin(ωt + φ) · a = −ω²x."
    ],
    [
      "Giá trị cực đại",
      "v_max = ωA · a_max = ω²A",
      "Tốc độ |v| lớn nhất ở cân bằng; |a| lớn nhất ở biên."
    ],
    [
      "Quan hệ pha",
      "v sớm pha π/2 so với x",
      "a ngược pha với x."
    ]
  ],
  "MORE": "<b>🔭 Biết thêm: công thức không chứa thời gian</b><p>Tốc độ ở li độ x bất kì là |v| = ω√(A² − x²); xét vận tốc thì v = ±ω√(A² − x²). Cả hai không cần biết thời điểm (sẽ dùng nhiều ở Bài 5 và 7).</p>"
};

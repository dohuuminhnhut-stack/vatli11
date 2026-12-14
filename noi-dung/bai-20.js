/* ============================================================
   NỘI DUNG BÀI 20. ĐIỆN THẾ · VẬT LÍ 11
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "bai-20",
  "title": "Bài 20. Điện thế",
  "chapter": "Chương 3 · Điện trường",
  "intro": "So sánh điện thế hai điểm, tính hiệu điện thế và công của lực điện bằng thanh trượt.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Điểm có điện thế cao hơn thì điện tích <b>dương</b> đặt tại đó có thế năng như thế nào?",
      "o": [
        "Lớn hơn",
        "Nhỏ hơn",
        "Bằng 0"
      ],
      "c": 0,
      "e": "W = qV nên với q > 0, V lớn thì W lớn.",
      "h": "Dùng W = qV với q dương.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì W = qV, q dương thì W cùng chiều biến thiên với V",
          "Vì V không liên quan tới W",
          "Vì q dương thì V lớn ứng với W nhỏ"
        ],
        "c": 0
      }
    },
    {
      "t": "U_MN = 50 V. Điện tích q = 2 μC dịch chuyển từ M đến N. Công của lực điện?",
      "o": [
        "100 μJ",
        "25 μJ",
        "−100 μJ",
        "0,04 μJ"
      ],
      "c": 0,
      "e": "A_MN = qU_MN = 2·50 = 100 μJ, dương vì q và U_MN cùng dấu.",
      "h": "A = qU, giữ đơn vị μJ.",
      "r": {
        "t": "Vì sao công dương?",
        "o": [
          "Vì q và U_MN đều dương",
          "Vì thế năng tăng",
          "Vì q nhỏ"
        ],
        "c": 0
      }
    },
    {
      "t": "Đổi cách chọn mốc điện thế thì hiệu điện thế U_MN giữa hai điểm thay đổi thế nào?",
      "o": [
        "Không đổi",
        "Thay đổi",
        "Luôn bằng 0"
      ],
      "c": 0,
      "e": "Điện thế mỗi điểm đổi cùng một lượng khi đổi mốc, nên hiệu hai điện thế không đổi.",
      "h": "Xét hiệu V_M − V_N khi cả hai cùng thay đổi.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì hiệu hai điện thế cùng mốc triệt tiêu phần mốc",
          "Vì mốc luôn là vô cực",
          "Vì U luôn dương"
        ],
        "c": 0
      }
    },
    {
      "t": "Chọn bản âm làm mốc, E = 1 000 V/m, M cách bản âm 4 cm. Điện thế tại M?",
      "o": [
        "40 V",
        "4 V",
        "4 000 V",
        "0,04 V"
      ],
      "c": 0,
      "e": "V_M = Eh = 1000·0,04 = 40 V.",
      "h": "V = W/q = qEh/q = Eh.",
      "r": {
        "t": "Vì sao V_M = Eh?",
        "o": [
          "Vì V = W/q = qEh/q",
          "Vì V = q/W",
          "Vì V = E/h"
        ],
        "c": 0
      }
    }
  ],
  "MS": [
    {
      "t": "chỉnh để <b>M có điện thế cao hơn N</b>.",
      "h": "Trong hình này điện thế tăng dần khi đi xa bản âm.",
      "d": "Xa bản âm hơn thì điện thế cao hơn.",
      "k": "Điện thế tăng theo chiều ngược chiều E: xa bản âm hơn thì điện thế cao hơn."
    },
    {
      "t": "chỉnh để hiệu điện thế U_MN = 30 V.",
      "h": "U_MN = 10·(h_M − h_N) (V).",
      "d": "h_M − h_N = 3 cm.",
      "k": "U_MN = V_M − V_N = 10(h_M − h_N) V trong mô hình E = 1 000 V/m."
    },
    {
      "t": "đặt q = 2 μC và chỉnh để công A_MN = 80 μJ.",
      "h": "A = qU nên U_MN = 40 V.",
      "d": "U_MN = 40 V, tức h_M − h_N = 4 cm.",
      "k": "A_MN = qU_MN: q = 2 μC, U_MN = 40 V cho A_MN = 80 μJ."
    }
  ],
  "TF": [
    {
      "t": "Điện thế.",
      "s": [
        {
          "t": "a) V_M = W_M/q.",
          "v": true,
          "e": "Định nghĩa."
        },
        {
          "t": "b) Điện thế không phụ thuộc cách chọn mốc.",
          "v": false,
          "e": "Điện thế phụ thuộc mốc; hiệu điện thế thì không."
        },
        {
          "t": "c) U_MN = V_M − V_N.",
          "v": true,
          "e": "Định nghĩa hiệu điện thế."
        },
        {
          "t": "d) Đơn vị điện thế là vôn.",
          "v": true,
          "e": "1 V = 1 J/C."
        }
      ]
    },
    {
      "t": "U_MN = 50 V, điện tích q = 2 μC dịch chuyển từ M đến N.",
      "s": [
        {
          "t": "a) Công của lực điện là 100 μJ.",
          "v": true,
          "e": "A = qU."
        },
        {
          "t": "b) A_MN = qU_MN.",
          "v": true,
          "e": "Công thức."
        },
        {
          "t": "c) Điện thế tại M thấp hơn tại N.",
          "v": false,
          "e": "U_MN > 0 nên V_M > V_N."
        },
        {
          "t": "d) Công của lực điện là dương.",
          "v": true,
          "e": "q và U_MN cùng dấu."
        }
      ]
    }
  ],
  "TRAPS": [
    "Điện thế <b>phụ thuộc mốc</b>; hiệu điện thế U_MN thì không.",
    "U_MN = V_M − V_N: đúng thứ tự M trước N. Đổi chỗ thì đổi dấu.",
    "Điện thế (V) khác thế năng (J): W = qV.",
    "Điểm điện thế cao: điện tích <b>dương</b> có thế năng lớn, điện tích <b>âm</b> thì ngược lại."
  ],
  "CARDS": [
    [
      "Điện thế",
      "V_M = W_M/q",
      "Đơn vị vôn (V); phụ thuộc cách chọn mốc."
    ],
    [
      "Hiệu điện thế",
      "U_MN = V_M − V_N",
      "Không phụ thuộc cách chọn mốc."
    ],
    [
      "Công của lực điện",
      "A_MN = qU_MN",
      "Đơn vị jun (J)."
    ]
  ],
  "MORE": "<b>🔭 Biết thêm: định nghĩa chính xác của điện thế</b><p>Chọn V_O = 0 tại điểm O. Khi đó V_M = A_MO/q, với A_MO là công của lực điện khi điện tích thử q dịch chuyển từ M đến O. Với điện trường của một điện tích điểm cô lập có thể chọn O ở vô cực. Điện tích dương đi từ nơi điện thế cao xuống nơi điện thế thấp thì lực điện sinh công dương.</p>"
};

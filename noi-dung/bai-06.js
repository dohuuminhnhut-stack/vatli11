/* ============================================================
   NỘI DUNG BÀI 6. DAO ĐỘNG TẮT DẦN, CƯỠNG BỨC, CỘNG HƯỞNG · VẬT LÍ 11
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "bai-06",
  "title": "Bài 6. Dao động tắt dần, cưỡng bức, cộng hưởng",
  "chapter": "Chương 1 · Dao động",
  "intro": "Đổi tần số lực cưỡng bức và độ ma sát, xem biên độ chạy trên đường cong cộng hưởng.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Nguyên nhân làm dao động tắt dần là gì?",
      "o": [
        "Ma sát và lực cản của môi trường",
        "Ngoại lực tuần hoàn tác dụng lên vật",
        "Trọng lực của vật"
      ],
      "c": 0,
      "e": "Ma sát và lực cản lấy dần cơ năng nên biên độ giảm dần.",
      "h": "Cơ năng bị mất đi đâu?",
      "r": {
        "t": "Chọn lí do đúng.",
        "o": [
          "Cơ năng chuyển hoá thành nhiệt do lực cản",
          "Cơ năng tự biến mất",
          "Khối lượng vật giảm"
        ],
        "c": 0
      }
    },
    {
      "t": "Dao động cưỡng bức khi đã ổn định có tần số bằng?",
      "o": [
        "Tần số của lực cưỡng bức",
        "Tần số riêng của hệ",
        "Luôn bằng 0"
      ],
      "c": 0,
      "e": "Hệ dao động theo nhịp của ngoại lực: f bằng tần số lực cưỡng bức.",
      "h": "Hệ bị ngoại lực \"dẫn\" nhịp.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì ngoại lực tuần hoàn quyết định nhịp của hệ",
          "Vì tần số riêng luôn lớn nhất",
          "Vì ma sát bằng 0"
        ],
        "c": 0
      }
    },
    {
      "t": "Điều kiện để xảy ra cộng hưởng là gì?",
      "o": [
        "f ≈ f₀",
        "f lớn hơn rất nhiều f₀",
        "f nhỏ hơn rất nhiều f₀",
        "f = 0"
      ],
      "c": 0,
      "e": "Cộng hưởng xảy ra khi tần số lực cưỡng bức xấp xỉ tần số riêng.",
      "h": "Đỉnh của đường cộng hưởng ở đâu?",
      "r": {
        "t": "Khi đó biên độ như thế nào?",
        "o": [
          "Cực đại",
          "Cực tiểu",
          "Bằng 0"
        ],
        "c": 0
      }
    },
    {
      "t": "Ví dụ nào là cộng hưởng <b>có hại</b>?",
      "o": [
        "Cầu rung mạnh khi bước chân đều đúng tần số riêng của cầu",
        "Hộp đàn khuếch đại âm thanh",
        "Lò vi sóng làm nóng thức ăn"
      ],
      "c": 0,
      "e": "Biên độ rung quá lớn có thể làm hư hỏng kết cấu cầu.",
      "h": "Cái nào có thể gây hư hỏng?",
      "r": {
        "t": "Vì sao nguy hiểm?",
        "o": [
          "Vì biên độ dao động rất lớn",
          "Vì tần số bằng 0",
          "Vì không có lực nào tác dụng"
        ],
        "c": 0
      }
    }
  ],
  "MS": [
    {
      "t": "đặt tần số lực cưỡng bức để xảy ra <b>cộng hưởng</b>.",
      "h": "f₀ = 2 Hz.",
      "d": "f = f₀ = 2 Hz cho biên độ cực đại.",
      "k": "Cộng hưởng khi tần số lực cưỡng bức xấp xỉ tần số riêng: biên độ cực đại."
    },
    {
      "t": "đặt ma sát <b>lớn</b> (mức 3) và f = f₀. Biên độ tại f₀ có còn cao như khi ma sát nhỏ không?",
      "h": "Ma sát lớn làm đỉnh thấp xuống.",
      "d": "Biên độ tại f₀ giảm mạnh so với ma sát mức 1.",
      "k": "Ma sát lớn làm biên độ cộng hưởng thấp hơn nhưng không xoá hiện tượng."
    },
    {
      "t": "chỉnh để biên độ dao động cưỡng bức <b>nhỏ hơn 1</b> (xa cộng hưởng).",
      "h": "Thử f lớn hơn nhiều so với f₀ = 2 Hz.",
      "d": "Càng xa f₀ thì biên độ càng nhỏ.",
      "k": "Càng xa tần số riêng, biên độ dao động cưỡng bức càng nhỏ."
    }
  ],
  "TF": [
    {
      "t": "Dao động tắt dần.",
      "s": [
        {
          "t": "a) Biên độ giảm dần theo thời gian.",
          "v": true,
          "e": "Định nghĩa dao động tắt dần."
        },
        {
          "t": "b) Nguyên nhân là ma sát và lực cản của môi trường.",
          "v": true,
          "e": "Chúng lấy dần cơ năng."
        },
        {
          "t": "c) Cơ năng của hệ được bảo toàn.",
          "v": false,
          "e": "Cơ năng giảm dần vì lực cản."
        },
        {
          "t": "d) Bộ giảm xóc xe máy ứng dụng dao động tắt dần.",
          "v": true,
          "e": "Làm dao động nhanh tắt."
        }
      ]
    },
    {
      "t": "Dao động cưỡng bức và cộng hưởng.",
      "s": [
        {
          "t": "a) Sau giai đoạn quá độ, dao động cưỡng bức có tần số bằng tần số lực cưỡng bức.",
          "v": true,
          "e": "Hệ dao động theo nhịp ngoại lực."
        },
        {
          "t": "b) Cộng hưởng xảy ra khi f ≈ f₀.",
          "v": true,
          "e": "Tần số lực xấp xỉ tần số riêng."
        },
        {
          "t": "c) Khi cộng hưởng biên độ dao động là cực tiểu.",
          "v": false,
          "e": "Biên độ cực đại."
        },
        {
          "t": "d) Cộng hưởng luôn có lợi.",
          "v": false,
          "e": "Có thể có hại, ví dụ làm cầu rung mạnh."
        }
      ]
    }
  ],
  "TRAPS": [
    "Cộng hưởng xảy ra khi <b>f ≈ f₀</b>, không phải khi lực cưỡng bức lớn nhất.",
    "Dao động cưỡng bức ổn định có tần số của lực cưỡng bức, <b>không phải</b> tần số riêng.",
    "Ma sát lớn làm đỉnh cộng hưởng <b>thấp và tù</b>, nhưng không xoá hẳn hiện tượng.",
    "Chỉ gọi là cộng hưởng khi f ≈ f₀; ngoài miền đó chỉ là dao động cưỡng bức thông thường."
  ],
  "CARDS": [
    [
      "Tắt dần",
      "Biên độ giảm dần",
      "Do ma sát và lực cản môi trường."
    ],
    [
      "Cưỡng bức",
      "f = tần số lực cưỡng bức",
      "Sau giai đoạn quá độ; biên độ phụ thuộc |f − f₀|."
    ],
    [
      "Cộng hưởng",
      "f ≈ f₀",
      "Biên độ cực đại; có thể có lợi hoặc có hại."
    ]
  ],
  "MORE": "<b>🔭 Biết thêm: đẩy xích đu</b><p>Đẩy xích đu đúng nhịp với tần số riêng của nó (f ≈ f₀) thì chỉ cần lực nhỏ mà biên độ vẫn tăng nhanh. Đẩy lệch nhịp thì hiệu quả kém.</p><p>Lưu ý: trong mô hình này đỉnh cộng hưởng đặt đúng ở 2 Hz (quy ước); với lực cản nhỏ, đỉnh nằm gần f₀.</p>"
};

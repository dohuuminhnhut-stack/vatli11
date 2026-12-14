/* ============================================================
   NỘI DUNG BÀI 26. THỰC HÀNH: ĐO SUẤT ĐIỆN ĐỘNG VÀ ĐIỆN TRỞ TRONG CỦA PIN · VẬT LÍ 11
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "bai-26",
  "title": "Bài 26. Thực hành: đo suất điện động và điện trở trong của pin",
  "chapter": "Chương 4 · Dòng điện",
  "intro": "Tự làm thí nghiệm ảo: kéo biến trở, ghi số liệu rồi đọc ξ và r từ đồ thị U theo I.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Hai pin trong mô hình, pin cũ có điện trở trong lớn hơn pin mới, cùng cho dòng phóng. Pin nào có hiệu điện thế hai cực giảm nhiều hơn so với lúc hở mạch của chính nó?",
      "o": [
        "Pin cũ (điện trở trong lớn hơn)",
        "Pin mới",
        "Như nhau"
      ],
      "c": 0,
      "e": "U = ξ − Ir: r càng lớn, độ giảm Ir càng lớn.",
      "h": "Pin cũ có r lớn hơn.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì U = ξ − Ir, r càng lớn độ giảm Ir càng lớn",
          "Vì U = ξ + Ir",
          "Vì U không phụ thuộc r"
        ],
        "c": 0
      }
    },
    {
      "t": "Vẽ đồ thị U theo I cho một pin. Đồ thị có dạng nào?",
      "o": [
        "Đường thẳng dốc xuống",
        "Đường thẳng dốc lên",
        "Parabol"
      ],
      "c": 0,
      "e": "U = ξ − Ir là hàm bậc nhất của I với hệ số góc âm.",
      "h": "U giảm khi I tăng.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì U = ξ − Ir có hệ số góc −r",
          "Vì U = ξ·I",
          "Vì U không đổi theo I"
        ],
        "c": 0
      }
    },
    {
      "t": "Kéo dài đường thẳng U–I cắt trục U tại U₀. U₀ bằng?",
      "o": [
        "ξ",
        "r",
        "0"
      ],
      "c": 0,
      "e": "Khi I = 0 thì U = ξ nên U₀ = ξ.",
      "h": "Cắt trục U nghĩa là I = 0.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì khi I = 0 thì U = ξ",
          "Vì khi I = 0 thì U = 0",
          "Vì U₀ = r"
        ],
        "c": 0
      }
    },
    {
      "t": "Hai điểm M(I_M; U_M), N(I_N; U_N) nằm trên đường thẳng U–I, I_N &gt; I_M. Điện trở trong r bằng?",
      "o": [
        "(U_M − U_N)/(I_N − I_M)",
        "(U_N − U_M)/(I_N − I_M)",
        "(I_N − I_M)/(U_M − U_N)"
      ],
      "c": 0,
      "e": "r là độ lớn độ dốc: r = (U_M − U_N)/(I_N − I_M) &gt; 0.",
      "h": "r là giá trị dương: lấy độ lớn độ dốc.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì độ dốc của đường U–I có độ lớn bằng r",
          "Vì r bằng tung độ gốc",
          "Vì r bằng ξ"
        ],
        "c": 0
      }
    }
  ],
  "MS": [
    {
      "t": "chọn <b>pin mới</b> và ghi ít nhất 4 điểm đo (kéo biến trở rồi thả tay). Mạch có điện trở bảo vệ 10 Ω nối tiếp với biến trở; U đo trực tiếp giữa hai cực pin.",
      "h": "Mỗi lần thả tay ở một giá trị biến trở khác nhau là ghi một điểm.",
      "d": "Các điểm nằm trên một đường thẳng dốc xuống.",
      "k": "Mỗi lần đo là một cặp (U; I); các điểm của pin mới nằm trên một đường thẳng dốc xuống."
    },
    {
      "t": "chuyển sang <b>pin cũ</b> và ghi ít nhất 4 điểm. So sánh độ dốc.",
      "h": "Đổi pin sẽ xoá số liệu cũ, rồi kéo biến trở 4 lần.",
      "d": "Pin cũ có đường dốc hơn vì r lớn hơn.",
      "k": "Pin cũ có r lớn hơn nên đường U–I dốc hơn."
    },
    {
      "t": "với pin cũ, ghi hai điểm ở biến trở 0 Ω và 20 Ω để đọc r.",
      "h": "Hai điểm xa nhau cho kết quả r ổn định hơn.",
      "d": "Bảng bên dưới hình cho r ≈ 2 Ω, đúng điện trở trong của pin cũ.",
      "k": "Hai điểm xa nhau cho r ổn định: r = |hệ số góc|, ξ là điểm cắt trục U."
    }
  ],
  "TF": [
    {
      "t": "Đồ thị U theo I của một pin.",
      "s": [
        {
          "t": "a) Là đường thẳng dốc xuống.",
          "v": true,
          "e": "U = ξ − Ir."
        },
        {
          "t": "b) Giao điểm với trục U ứng với ξ.",
          "v": true,
          "e": "Khi I = 0."
        },
        {
          "t": "c) r bằng độ lớn độ dốc của đường thẳng.",
          "v": true,
          "e": "Hệ số góc là −r."
        },
        {
          "t": "d) Với cùng dòng phóng, pin có điện trở trong nhỏ hơn thì độ giảm điện áp Ir lớn hơn.",
          "v": false,
          "e": "Độ giảm Ir tỉ lệ với r: pin có r lớn hơn thì Ir lớn hơn."
        }
      ]
    },
    {
      "t": "Thí nghiệm đo ξ và r của pin.",
      "s": [
        {
          "t": "a) Nên đóng mạch thật lâu để số liệu ổn định.",
          "v": false,
          "e": "Đóng lâu làm pin nóng, số liệu sai."
        },
        {
          "t": "b) Cần đọc U và I tại cùng một thời điểm.",
          "v": true,
          "e": "Mỗi lần đo là một cặp (U; I)."
        },
        {
          "t": "c) Điện trở bảo vệ chính là điện trở trong của pin.",
          "v": false,
          "e": "Điện trở trong là của pin, lấy từ độ dốc."
        },
        {
          "t": "d) Chọn khoảng 6–10 lần đo giúp đồ thị rõ hơn.",
          "v": true,
          "e": "Nhiều điểm thì đường thẳng tin cậy hơn."
        }
      ]
    }
  ],
  "TRAPS": [
    "Đừng đóng mạch quá lâu: pin nóng lên, số liệu sai và pin nhanh hỏng.",
    "Đọc U và I tại <b>cùng một thời điểm</b> cho mỗi lần đo.",
    "Điện trở bảo vệ R₀ <b>không phải</b> điện trở trong của pin. r chỉ lấy từ độ dốc đồ thị U–I.",
    "Đồ thị dốc xuống nên độ dốc âm, nhưng r là giá trị <b>dương</b>: lấy độ lớn."
  ],
  "CARDS": [
    [
      "Nguyên lí",
      "U = ξ − I·r",
      "Đổi biến trở để có nhiều cặp (U; I)."
    ],
    [
      "Đọc ξ",
      "Đường thẳng cắt trục U tại U₀ = ξ",
      "Ứng với I = 0."
    ],
    [
      "Tính r",
      "r = (U_M − U_N)/(I_N − I_M)",
      "Là độ lớn độ dốc của đường thẳng."
    ]
  ],
  "MORE": "<b>🔭 Biết thêm: vì sao pin cũ yếu?</b><p>Pin cũ thường có ξ giảm nhẹ nhưng r tăng nhiều. Khi chưa có tải, vôn kế vẫn chỉ gần 1,5 V; khi mắc đèn, độ giảm Ir lớn làm hiệu điện thế hai cực tụt mạnh nên đèn sáng yếu.</p>"
};

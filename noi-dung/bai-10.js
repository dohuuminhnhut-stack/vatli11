/* ============================================================
   NỘI DUNG BÀI 10. THỰC HÀNH: ĐO TẦN SỐ CỦA SÓNG ÂM · VẬT LÍ 11
   Thầy/cô sửa CHỮ trong file này (nên dùng noi-dung/soan-noi-dung.html).
   Giữ nguyên cấu trúc: dấu nháy "...", dấu phẩy, ngoặc [ ] { }.
   Xem noi-dung/HUONG_DAN.md để biết ý nghĩa từng khoá.
   ============================================================ */
window.NOI_DUNG = {
  "id": "bai-10",
  "title": "Bài 10. Thực hành: đo tần số của sóng âm",
  "chapter": "Chương 2 · Sóng",
  "intro": "Dùng dao động kí ảo: chọn âm thoa, chỉnh TIME/DIV rồi đếm số ô của một chu kì để tính tần số.",
  "MINTH": 9,
  "Q": [
    {
      "t": "Dao động kí hiển thị điều gì khi nối với micro?",
      "o": [
        "Tín hiệu điện theo thời gian (dạng sóng)",
        "Vận tốc của sóng âm",
        "Tên nốt nhạc"
      ],
      "c": 0,
      "e": "Micro biến dao động âm thành tín hiệu điện; dao động kí vẽ tín hiệu đó theo thời gian.",
      "h": "Micro làm nhiệm vụ gì?",
      "r": {
        "t": "Vì sao đọc được tần số?",
        "o": [
          "Vì từ dạng sóng ta đo được chu kì T",
          "Vì màn hình ghi sẵn f",
          "Vì micro đo trực tiếp f"
        ],
        "c": 0
      }
    },
    {
      "t": "Trên màn hình, T = 1,00 ms. Tần số của âm?",
      "o": [
        "1 000 Hz",
        "1 Hz",
        "100 Hz",
        "0,001 Hz"
      ],
      "c": 0,
      "e": "f = 1/T = 1/(1,00·10⁻³) = 1 000 Hz.",
      "h": "Đổi ms sang s.",
      "r": {
        "t": "Vì sao phải đổi ms sang s?",
        "o": [
          "Vì f = 1/T cho Hz khi T tính bằng giây",
          "Vì ms không phải đơn vị thời gian",
          "Vì f tính bằng ms"
        ],
        "c": 0
      }
    },
    {
      "t": "TIME/DIV = 0,5 ms, một chu kì chiếm 4 ô. Tần số?",
      "o": [
        "500 Hz",
        "2 000 Hz",
        "50 Hz",
        "4 000 Hz"
      ],
      "c": 0,
      "e": "T = 4·0,5 = 2 ms nên f = 1/(2·10⁻³) = 500 Hz.",
      "h": "T = số ô × TIME/DIV.",
      "r": {
        "t": "Chọn T đúng.",
        "o": [
          "2 ms",
          "0,125 ms",
          "4,5 ms"
        ],
        "c": 0
      }
    },
    {
      "t": "Muốn kết quả tin cậy hơn, em nên làm gì?",
      "o": [
        "Đo lặp lại nhiều lần độc lập rồi lấy trung bình",
        "Chỉ đo một lần",
        "Đo khi xung quanh thật ồn"
      ],
      "c": 0,
      "e": "Đo nhiều lần giúp giảm sai số ngẫu nhiên; nên tránh tiếng ồn xung quanh.",
      "h": "Nghĩ tới sai số.",
      "r": {
        "t": "Vì sao?",
        "o": [
          "Vì trung bình giảm sai số ngẫu nhiên",
          "Vì kết quả luôn phải bằng nhau",
          "Vì dao động kí hay hỏng"
        ],
        "c": 0
      }
    }
  ],
  "MS": [
    {
      "t": "chọn <b>âm thoa 500 Hz</b> và chỉnh TIME/DIV để một chu kì chiếm đúng 4 ô.",
      "h": "T = 2 ms nên TIME/DIV = T/4.",
      "d": "TIME/DIV = 0,5 ms.",
      "k": "T = số ô × TIME/DIV: âm thoa 500 Hz có T = 2 ms."
    },
    {
      "t": "chọn <b>âm thoa 1 000 Hz</b> và để một chu kì chiếm đúng 4 ô.",
      "h": "T = 1 ms.",
      "d": "TIME/DIV = 0,25 ms.",
      "k": "f lớn thì T nhỏ: 1 000 Hz có T = 1 ms."
    },
    {
      "t": "chọn <b>âm thoa 250 Hz</b> và để một chu kì chiếm đúng 4 ô.",
      "h": "T = 4 ms.",
      "d": "TIME/DIV = 1 ms.",
      "k": "f nhỏ thì T lớn: 250 Hz có T = 4 ms."
    }
  ],
  "TF": [
    {
      "t": "Đo tần số sóng âm bằng dao động kí.",
      "s": [
        {
          "t": "a) Micro biến dao động âm thành tín hiệu điện.",
          "v": true,
          "e": "Nhiệm vụ của micro."
        },
        {
          "t": "b) Tần số hiển thị trên dao động kí là tần số của sóng âm thu được.",
          "v": true,
          "e": "Dao động kí vẽ tín hiệu theo thời gian."
        },
        {
          "t": "c) Công thức tính tần số là f = T.",
          "v": false,
          "e": "f = 1/T."
        },
        {
          "t": "d) Nếu T = 1,00 ms thì f = 1 000 Hz.",
          "v": true,
          "e": "1/(10⁻³ s)."
        }
      ]
    },
    {
      "t": "Một chu kì chiếm 5 ô, TIME/DIV = 0,2 ms.",
      "s": [
        {
          "t": "a) Chu kì T = 1 ms.",
          "v": true,
          "e": "5·0,2 ms."
        },
        {
          "t": "b) Tần số f = 1 000 Hz.",
          "v": true,
          "e": "1/(10⁻³ s)."
        },
        {
          "t": "c) Tần số f = 25 Hz.",
          "v": false,
          "e": "Chu kì là 1 ms, không phải 40 ms."
        },
        {
          "t": "d) Lấy trung bình các lần đo lặp độc lập giúp giảm ảnh hưởng của sai số ngẫu nhiên.",
          "v": true,
          "e": "Lấy giá trị trung bình."
        }
      ]
    }
  ],
  "TRAPS": [
    "<b>Đo T trước</b>, rồi mới tính f = 1/T.",
    "TIME/DIV ghi bằng <b>ms</b>: đổi sang giây khi tính Hz.",
    "Đo T giữa hai điểm <b>cùng pha</b> (đỉnh với đỉnh liên tiếp).",
    "Đếm số ô trên đúng <b>một chu kì</b>; đếm sai một ô là sai kết quả f."
  ],
  "CARDS": [
    [
      "Nguyên lí",
      "Micro → khuếch đại → dao động kí",
      "Dao động kí hiển thị tín hiệu theo thời gian."
    ],
    [
      "Đọc chu kì",
      "T = số ô × TIME/DIV",
      "Số ô đếm trên một chu kì."
    ],
    [
      "Tính tần số",
      "f = 1/T",
      "T tính bằng giây, f bằng Hz."
    ]
  ],
  "MORE": "<b>🔭 Biết thêm: so với giá trị ghi trên âm thoa</b><p>Sau khi đo, hãy so f tính được với tần số ghi trên âm thoa. Chênh lệch nhỏ là sai số của phép đo; chênh lệch lớn thường do đọc sai số ô hoặc đổi sai đơn vị.</p>"
};

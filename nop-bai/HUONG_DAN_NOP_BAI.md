# Cài đặt để bài nộp của học sinh tự về Google Sheet

> **Mỗi lớp một Google Sheet riêng.** Vật lí 10, Vật lí 11 (và sau này Vật lí 12) mỗi bộ gửi về Sheet của riêng nó. Cả ba dùng **cùng một file** `google-apps-script.gs` (nhận mọi mã VL10., VL11., VL12.…); chỉ khác địa chỉ web app dán trong `nop-bai/config.js` của từng bộ.
>
> **Vật lí 11 đã có Sheet riêng** (địa chỉ web app đã dán sẵn trong `nop-bai/config.js`). Chỉ cần cập nhật mã cho Sheet đó một lần: mở Sheet lớp 11 → **Tiện ích mở rộng → Apps Script** → xoá mã cũ, dán toàn bộ file `google-apps-script.gs` mới, bấm Lưu → **Triển khai → Quản lý các bản triển khai → ✏️ Chỉnh sửa → Phiên bản: Phiên bản mới → Triển khai**. Địa chỉ giữ nguyên. Nếu trang `KetQua` cũ có cột khác, bài mới sẽ ghi vào trang `KetQua2`.
>
> **Khi có Vật lí 12:** tạo Sheet mới theo các bước bên dưới, dán cùng file này, lấy địa chỉ web app dán vào `nop-bai/config.js` của bộ lớp 12.

Làm một lần, khoảng 10 phút. Đăng nhập Google bằng tài khoản dohuuminhnhut@gmail.com trước khi bắt đầu.

## Bước 1. Tạo Google Sheet và dán mã
1. Vào https://sheets.new để tạo bảng tính mới, đặt tên, ví dụ "Kết quả Vật lí 11".
2. Trên thanh menu chọn **Tiện ích mở rộng (Extensions) > Apps Script**.
3. Xoá hết mã có sẵn, mở file `google-apps-script.gs` trong thư mục này, sao chép toàn bộ rồi dán vào. Bấm 💾 Lưu.
4. Ở ô chọn hàm phía trên, chọn `caiDat` rồi bấm **Chạy (Run)**. Google hỏi quyền: chọn tài khoản của thầy/cô > **Nâng cao (Advanced)** > **Đi tới … (không an toàn)** > **Cho phép**. (Cảnh báo này xuất hiện với mọi script tự viết; script chỉ ghi vào chính bảng tính này.) Quay lại Sheet sẽ thấy trang tính **KetQua** có dòng tiêu đề.

## Bước 2. Triển khai thành Web app
1. Trong Apps Script bấm **Triển khai (Deploy) > Tùy chọn triển khai mới (New deployment)**.
2. Bấm biểu tượng ⚙ cạnh "Chọn loại", chọn **Ứng dụng web (Web app)**.
3. **Thực thi với tư cách (Execute as): Tôi (Me)**. **Người có quyền truy cập (Who has access): Bất kỳ ai (Anyone)**. Bấm Triển khai.
4. Copy **URL ứng dụng web** (dạng `https://script.google.com/macros/s/…/exec`).
5. Mở URL đó trên trình duyệt: nếu thấy dòng "Web app nhận bài đang hoạt động." là đúng.

## Bước 3. Dán URL vào trang web
Mở `nop-bai/config.js`, dán URL vào giữa hai dấu nháy:
```js
window.SUBMIT_URL = 'https://script.google.com/macros/s/XXXX/exec';
```

## Bước 4. Đưa trang web lên mạng cho học sinh vào
Cách nhanh nhất: vào https://app.netlify.com/drop, kéo thả **cả thư mục** `vatli11` vào. Netlify cho một đường link, gửi link đó cho học sinh (có thể tạo mã QR). Hoặc dùng GitHub Pages nếu đã quen. Mỗi lần sửa file thì kéo thả lại.

Không gửi file `bai-XX.html` lẻ cho học sinh: thiếu các thư mục `he-thong`, `noi-dung`, `giao-dien`, `nop-bai` sẽ không chạy.

## Học sinh nộp bài thế nào
Làm xong bài, cuối trang bấm **📤 Nộp bài**. Khi hiện dòng xanh "Đã nộp thành công" là Sheet đã nhận (trang chờ Google trả lời rồi mới báo, không báo bừa).
- Mất mạng: bài được lưu trên máy, học sinh bấm "Gửi lại"; lần sau mở trang có mạng sẽ tự gửi.
- Bấm gửi nhiều lần không bị ghi trùng.
- Dự phòng: mục "Không nộp được?" có mã `VL11.…` để gửi qua Zalo; thầy/cô dán vào `nop-bai/teacher.html` để xem.

## Trong Sheet có gì
Mỗi lượt nộp một dòng: thời gian nộp, họ tên, lớp, trường, tên bài, số sao, điểm thang 10, số phút làm, số mục bị gắn cờ nghi đoán, loại cờ, chi tiết từng mục (thời gian nghĩ, số lần sai), mã lượt nộp, mã gốc. Dùng **Dữ liệu > Tạo bộ lọc** để lọc theo lớp hoặc bài.

## Khi sửa mã Apps Script
Phải vào **Triển khai > Quản lý các lần triển khai > ✏ Sửa > Phiên bản: Phiên bản mới > Triển khai** thì thay đổi mới có hiệu lực (URL giữ nguyên).

## Lưu ý
- Mã nộp chưa có chữ ký, học sinh rành máy tính có thể sửa số sao. Coi là dữ liệu tham khảo.
- Sheet chứa họ tên học sinh: chỉ chia sẻ cho người cần, theo quy định bảo vệ dữ liệu học sinh của trường.
- Cờ nghi đoán (trả lời quá nhanh, thử từng đáp án…) dùng ngưỡng tạm (`MINTH` = 9 giây trong `noi-dung/bai-XX.js` (sửa bằng `noi-dung/soan-noi-dung.html`)); nên chỉnh sau khi chạy thử với lớp thật.

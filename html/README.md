# Thịt Heo Đức Trọng – bản HTML/CSS tĩnh

Chuyển từ https://thitheogiasi.com (tải ngày 27/11/2026).
HTML + CSS + JavaScript thuần. Không cần build, không dùng thư viện bên thứ ba.

## Mở trang

Link nội bộ không có `.html` (dạng `/dich-vu`, `/products/nac-vai`) nên **mở trực tiếp file bằng trình duyệt hoặc dùng `python3 -m http.server` thì bấm link sẽ lỗi**. Xem thử bằng một trong hai lệnh, chạy trong thư mục `html/`:

    npx serve .
    npx vercel dev

## Deploy lên Vercel

Thư mục đưa lên là `html/` (không cần build). `vercel.json` bật `cleanUrls`; `.vercelignore` bỏ qua `assets/data` và tài liệu.

- CLI: `cd html && npx vercel` (bản xem thử), `npx vercel --prod` (bản chính thức).
- Qua GitHub: trong Vercel đặt Root Directory = `html`, Framework Preset = Other, không có lệnh build.

Khi thêm trang mới, viết link không có `.html`; trang chủ là `./` (hoặc `../` từ `products/`).

## Cấu trúc

    html/
    ├── index.html, gioi-thieu.html, san-pham.html, dich-vu.html, bang-gia.html,
    │   tin-tuc.html, lien-he.html, nguon-anh.html, trang bài viết,
    │   gio-hang.html, thanh-toan.html
    ├── danh-muc-*.html      7 trang danh mục
    ├── products/            21 trang chi tiết
    └── assets/
        ├── data/products.json           nguồn sản phẩm (HTML viết sẵn, không tự đọc file này)
        ├── css/
        │   ├── fonts.css                @font-face (font lưu sẵn trong máy)
        │   ├── components/carousel.css  carousel
        │   ├── home.css                 biến màu, khung chung, trang chủ
        │   └── pages.css                phần thân các trang con
        ├── js/
        ├── images/          home-temp/ là ảnh tạm, cần thay trước khi dùng thật
        └── fonts/

Giao diện mô tả trong `../AGENTS.md`. Giữ thứ tự CSS: carousel → home → pages.
Header, menu, footer được chép vào từng trang: sửa phải sửa đủ 39 trang.
Các file CSS khác trong `assets/css/` thuộc giao diện cũ, hiện không trang nào nạp.

Các mục bên dưới được viết cho bản chuyển đổi ban đầu; phần nói về giao diện có thể đã cũ.

## Ảnh

Ảnh trong `assets/images/` dùng WebP (JPEG nén quality 80, giữ nguyên kích thước).
Riêng favicon vẫn là PNG. Ảnh JPEG/PNG gốc nằm ở `../images-original/`,
ngoài thư mục website, không cần đưa lên máy chủ.

## JavaScript (chỉ cho phần cần tương tác)

| File | Việc |
|---|---|
| `header.js` | Mở/đóng ô tìm kiếm, gợi ý trong 21 sản phẩm |
| `mobile-menu.js` | Menu ngăn kéo trên điện thoại |
| `carousel.js` | Banner, tin tức, đánh giá, sản phẩm liên quan |
| `lightbox.js` | Phóng to ảnh sản phẩm |
| `forms.js` | Kiểm tra dữ liệu form |
| `cart.js` | Giỏ hàng, trang thanh toán (giỏ và nội dung đơn do JS vẽ) |

Nội dung nằm sẵn trong HTML, trừ giỏ hàng và nội dung đơn do `cart.js` vẽ.

## Khác với trang gốc

- Form **chưa gửi dữ liệu đi đâu**: người dùng chỉ thấy thông báo gọi hotline.
  Nối API của bạn trong `assets/js/forms.js`. Captcha đã bỏ vì cần máy chủ PHP gốc,
  nên khi nối API cần thêm biện pháp chống spam.
- Một số liên kết tin tức vẫn trỏ về thitheogiasi.com.
- Nút "Xem thêm" ở trang sản phẩm đã được thay bằng cách hiện sẵn đủ sản phẩm.
  Ở trang tin tức, nút này mở trang tin tức gốc.
- Tìm kiếm chỉ tìm trong 21 sản phẩm của `products.json`.
- Đã bỏ Google Analytics, jQuery cùng các plugin, hiệu ứng xuất hiện khi cuộn,
  hiệu ứng đếm số và một số thẻ meta (Open Graph, dữ liệu geo, canonical).
- Icon Font Awesome được thay bằng SVG tự vẽ; nút chia sẻ là liên kết thường.
- Thêm nút mở menu trên màn hình nhỏ (trang gốc có menu ngăn kéo nhưng không thấy nút mở).
- Bản đồ ở trang liên hệ / bảng giá vẫn là khung nhúng Google Maps, cần có mạng.
- Số lượt xem là số cố định tại thời điểm tải.
- `class` trong HTML phần lớn giữ theo CSS của trang gốc.

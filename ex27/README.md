# EX27 – Trang sản phẩm du lịch với Card, Modal & Accordion

## Description

Trang **Danh lam thắng cảnh** dùng Bootstrap 6.0.0-alpha.2 (CDN, JavaScript nạp dạng module), kết hợp 3 thành phần: lưới **Card** 3 địa danh, hộp thoại **Dialog** (thẻ `<dialog>` gốc, thay cho `.modal` của v5) và **Accordion** dựng trên `<details>`.

## Features

- Lưới `.row.g-7`, mỗi cột `sm:col-6 lg:col-4`: 1 cột trên điện thoại, 2 cột từ 576px, 3 cột từ 1024px
- Thẻ `.card.h-100.shadow-sm`, ảnh `.card-img-top` cao 175px với `object-fit: cover` (trong `css/style.css`)
- Nút `btn-solid theme-danger` “Chi tiết” mở `#md` bằng `data-bs-toggle="dialog"`; mỗi nút mang `data-title`, `data-info`
- Script module lắng nghe `show.bs.dialog`, đọc `event.relatedTarget` để cập nhật `#mdTitle`, `#mdBody`
- Accordion `.accordion.theme-primary#ac`: 2 mục `details` cùng `name="ac"` nên mở mục này thì mục kia tự đóng, không cần JavaScript; mục 1 mở sẵn (`open`)
- Hộp thoại có nút `.btn-close` và nút “Đóng” `data-bs-dismiss="dialog"`; trình duyệt tự lo nền mờ, phím Esc và giữ tiêu điểm
- Ảnh có `alt` mô tả, hộp thoại có `aria-labelledby`, tôn trọng `prefers-reduced-motion`

## Project structure

```text
ex27/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── 2-son-doong.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
├── screenshot.png
└── README.md
```

## Installation

1. Clone repository: `git clone https://github.com/dungnt200907-rgb/cse122-2551261012.git`
2. Mở thư mục `ex27/` bằng VS Code. Bootstrap nạp qua CDN nên cần kết nối Internet.

## Usage

- Mở `ex27/index.html` bằng *Live Server* (JavaScript dạng module cần chạy qua máy chủ, không mở trực tiếp bằng `file://` trên một số trình duyệt).
- Bấm “Chi tiết” ở từng thẻ để xem lịch trình và giá vé; bấm tiêu đề trong khối câu hỏi để mở/đóng.

## Demo

![Giao diện bài 27](screenshot.png)

## Author

- Nguyễn Tiến Dũng – MSSV 2551261012
- Môn CSE122 – Phát triển ứng dụng Web cơ bản, Trường Đại học Thủy Lợi

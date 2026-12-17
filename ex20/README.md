# EX20 – Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

## Description

Ứng dụng thử 13 hiệu ứng ảnh bằng CSS3 `filter`, `transform`, `mask-image` và bộ lọc SVG `<filter id="song">` tạo hiệu ứng gợn sóng; chữ “Special For You” ánh kim bằng `background-clip: text`.

## Features

- Khung `.khung-anh` nền `#1c2226`, bo góc 12px
- 13 nút trong `.thanh-nut`: Gray · Xray · Invert · FlipH · FlipV · Glow · Shadow · Bold Shadow · DropShadow · Blur · Wave · Mask · Alpha
- Mặc định chọn Gray (`grayscale(1)`), nút đang chọn màu `#0d6efd`
- Đổi hiệu ứng mượt bằng `transition`
- Nút dùng `aria-pressed`, dòng trạng thái `aria-live` cho trình đọc màn hình
- JavaScript nạp bằng `defer`; tôn trọng `prefers-reduced-motion`

## Project structure

```text
ex20/
├── index.html
├── css/style.css
├── js/script.js
└── images/hoahong.gif
```

## Installation

1. Clone repository: `git clone https://github.com/dungnt200907-rgb/cse122-2551261012.git`
2. Mở thư mục `ex20/` bằng VS Code.
3. Không cần cài thêm thư viện: bài chỉ dùng HTML, CSS, JavaScript thuần.

## Usage

- Mở trực tiếp `ex20/index.html` bằng trình duyệt, hoặc
- Dùng tiện ích **Live Server** của VS Code (chuột phải `index.html` → *Open with Live Server*).

## Demo

![Giao diện ex20](../screenshots/ex20.png)

## Author

- Nguyễn Tiến Dũng – MSSV 2551261012
- Môn CSE122 – Phát triển ứng dụng Web cơ bản, Trường Đại học Thủy Lợi

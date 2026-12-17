# EX22 – Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

## Description

Minh họa Dark / Light Theme: bảng màu khai báo bằng biến CSS trong `:root` (Sáng) và ghi đè trong `body.toi` (Tối), nút gạt bật/tắt bằng JavaScript, màu chuyển mượt bằng `transition`.

## Features

- Biến `--nen`, `--chu`, `--the`, `--vien`, `--nhan` đúng giá trị của đề
- Thanh `.thanh-dau`: tiêu đề trái, nút gạt `.cong-gat` 64px × 32px phải
- Nút gạt là `button role="switch"` có `aria-checked` → dùng được bằng bàn phím
- Nhớ lựa chọn bằng `localStorage`, lần đầu theo `prefers-color-scheme`
- Dòng trạng thái `aria-live` báo chế độ đang bật

## Project structure

```text
ex22/
├── index.html
├── css/style.css
└── js/script.js
```

## Installation

1. Clone repository: `git clone https://github.com/dungnt200907-rgb/cse122-2551261012.git`
2. Mở thư mục `ex22/` bằng VS Code.
3. Không cần cài thêm thư viện: bài chỉ dùng HTML, CSS, JavaScript thuần.

## Usage

- Mở trực tiếp `ex22/index.html` bằng trình duyệt, hoặc
- Dùng tiện ích **Live Server** của VS Code (chuột phải `index.html` → *Open with Live Server*).

## Demo

![Giao diện ex22](../screenshots/ex22.png)

## Author

- Nguyễn Tiến Dũng – MSSV 2551261012
- Môn CSE122 – Phát triển ứng dụng Web cơ bản, Trường Đại học Thủy Lợi

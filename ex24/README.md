# EX24 – Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

## Description

Trang **Bảng giá khoá học** gồm 3 gói Starter – Pro – Team trên lưới 3 cột `repeat(3, 1fr)`. Gói Pro ở giữa được làm nổi bật bằng viền `2px solid #4f46e5`, nhấc cao `translateY(-10px)` và bóng `rgba(79, 70, 229, 0.22)`. Chỉ dùng CSS thuần, không nạp Bootstrap.

## Features

- 3 thẻ cao bằng nhau; Flexbox dọc trong thẻ, danh sách quyền lợi `flex: 1` để nút thẳng hàng ở đáy
- Gói Pro: nhãn “Phổ biến nhất”, nút “Đăng ký ngay” nền chàm `#4f46e5` chữ trắng
- Hiệu ứng nhấc thẻ khi rê chuột bằng `transition`
- Màn hình ≤ 768px chuyển 1 cột và bỏ `translateY` của gói Pro
- Dark mode (`prefers-color-scheme`), tôn trọng `prefers-reduced-motion`
- Thẻ ngữ nghĩa `main`, `header`, `article`, `ul`; mỗi thẻ gói có `aria-labelledby`

## Project structure

```text
ex24/
├── index.html
├── css/
│   └── style.css
├── screenshot.png
└── README.md
```

## Installation

1. Clone repository: `git clone https://github.com/dungnt200907-rgb/cse122-2551261012.git`
2. Mở thư mục `ex24/` bằng VS Code. Không cần cài thư viện.

## Usage

- Mở `ex24/index.html` bằng trình duyệt, hoặc chuột phải → *Open with Live Server*.
- Thu nhỏ cửa sổ dưới 768px để xem bố cục 1 cột.

## Demo

![Giao diện bài 24](screenshot.png)

## Author

- Nguyễn Tiến Dũng – MSSV 2551261012
- Môn CSE122 – Phát triển ứng dụng Web cơ bản, Trường Đại học Thủy Lợi

# EX18 – Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột

## Description

Trang bài viết giới thiệu bông điên điển mùa nước nổi, bố cục 2 cột bằng CSS Grid (2fr : 1fr), chữ cái đầu đoạn phóng to (drop cap) và hộp “Hương vị miền Nam” với danh sách chia 2 cột.

## Features

- Bố cục `grid-template-columns: 2fr 1fr`, gộp 1 cột trên màn hình ≤ 600px
- Drop cap bằng `p:first-of-type::first-letter`
- Danh sách món ăn 2 cột bằng thuộc tính `columns`
- Biến màu CSS và dark mode bằng `prefers-color-scheme`
- Ảnh có `alt`, `width/height`, `loading="lazy"`

## Project structure

```text
ex18/
├── index.html
├── css/style.css
└── images/Diendien.jpg
```

## Installation

1. Clone repository: `git clone https://github.com/dungnt200907-rgb/cse122-2551261012.git`
2. Mở thư mục `ex18/` bằng VS Code.
3. Không cần cài thêm thư viện: bài chỉ dùng HTML, CSS.

## Usage

- Mở trực tiếp `ex18/index.html` bằng trình duyệt, hoặc
- Dùng tiện ích **Live Server** của VS Code (chuột phải `index.html` → *Open with Live Server*).

## Demo

![Giao diện ex18](../screenshots/ex18.png)

## Author

- Nguyễn Tiến Dũng – MSSV 2551261012
- Môn CSE122 – Phát triển ứng dụng Web cơ bản, Trường Đại học Thủy Lợi

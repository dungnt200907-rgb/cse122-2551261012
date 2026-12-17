# EX23 – Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

## Description

Thư viện 6 ảnh danh thắng Việt Nam trên lưới 3 cột; ảnh phóng to mượt khi rê chuột (`scale(1.12)`), lớp phủ tên địa danh dùng `position: absolute` và `linear-gradient`.

## Features

- Ô ảnh `.o-anh` bo góc 12px, bóng mềm, `overflow: hidden`
- Ảnh cao 180px, `object-fit: cover`
- `.o-anh:hover img { transform: scale(1.12); }` có `transition`
- Lớp phủ `.lop-phu` gradient trong suốt → tối ở đáy ảnh
- Dùng `figure`/`figcaption`; ô ảnh nhận focus bằng phím Tab
- Responsive 3 → 2 → 1 cột, dark mode, `prefers-reduced-motion`

## Project structure

```text
ex23/
├── index.html
├── css/style.css
└── images/1-vinh-ha-long.jpg … 6-phong-nha.jpg
```

## Installation

1. Clone repository: `git clone https://github.com/dungnt200907-rgb/cse122-2551261012.git`
2. Mở thư mục `ex23/` bằng VS Code.
3. Không cần cài thêm thư viện: bài chỉ dùng HTML, CSS.

## Usage

- Mở trực tiếp `ex23/index.html` bằng trình duyệt, hoặc
- Dùng tiện ích **Live Server** của VS Code (chuột phải `index.html` → *Open with Live Server*).

## Demo

![Giao diện ex23](../screenshots/ex23.png)

## Author

- Nguyễn Tiến Dũng – MSSV 2551261012
- Môn CSE122 – Phát triển ứng dụng Web cơ bản, Trường Đại học Thủy Lợi

# EX21 – Bố cục cổng thông tin 4 vùng với CSS Grid Areas

## Description

Cổng thông tin 4 vùng banner – menu – nội dung – quảng cáo dựng bằng `grid-template-areas` (thay cho `<frameset>` cũ), gộp về 1 cột trên thiết bị di động.

## Features

- `grid-template-areas: "banner banner banner" "menu main qc"`
- Banner nền `#C62828` kết hợp ảnh `Nen_banner.jpg`, logo `LogoTT.gif`
- Menu rộng 200px, nền chuyển sắc `#C62828 → #8E0000`, 4 liên kết
- Vùng quảng cáo `Qcao01.gif`, `Qcao02.gif`
- Thẻ ngữ nghĩa `header`, `nav`, `main`, `aside`
- `@media (max-width: 768px)` gộp về 1 cột; dark mode

## Project structure

```text
ex21/
├── index.html
├── css/style.css
├── images/LogoTT.gif
├── images/Nen_banner.jpg
├── images/Qcao01.gif
└── images/Qcao02.gif
```

## Installation

1. Clone repository: `git clone https://github.com/dungnt200907-rgb/cse122-2551261012.git`
2. Mở thư mục `ex21/` bằng VS Code.
3. Không cần cài thêm thư viện: bài chỉ dùng HTML, CSS.

## Usage

- Mở trực tiếp `ex21/index.html` bằng trình duyệt, hoặc
- Dùng tiện ích **Live Server** của VS Code (chuột phải `index.html` → *Open with Live Server*).

## Demo

![Giao diện ex21](../screenshots/ex21.png)

## Author

- Nguyễn Tiến Dũng – MSSV 2551261012
- Môn CSE122 – Phát triển ứng dụng Web cơ bản, Trường Đại học Thủy Lợi

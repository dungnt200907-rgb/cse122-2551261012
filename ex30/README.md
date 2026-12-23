# EX30 – Bảng điều khiển quản trị Admin Dashboard

## Description

Giao diện **Bảng điều khiển quản trị – CSE.TLU Admin** toàn màn hình dùng Bootstrap 6.0.0-alpha.2 (CDN, JavaScript nạp dạng module): thanh bên cố định, 4 thẻ chỉ số thống kê có thanh tiến độ và danh sách tiến độ theo chương.

## Features

- Khung `.container-fluid.px-0 > .row.g-0.min-vh-100`: cao tối thiểu 100vh, thanh bên dính sát nội dung
- Thanh bên `aside.sidebar.bg-inverse.fg-white.p-5` rộng 230px (trong `css/style.css`); menu dọc `nav flex-column gap-1`, mục đang chọn “Tổng quan” có `active bg-primary fg-white rounded` và `aria-current="page"`, các mục khác chữ trắng mờ `fg-white fg-opacity-50`
- Nội dung `main.col.p-7`: tiêu đề `h3` và nút `btn-solid theme-primary btn-sm` “+ Thêm bài tập”
- 4 thẻ KPI `.row.g-5` × `md:col-3`: Sinh viên 128, Đã nộp 96, Chưa nộp 32, Điểm TB 7.8; mỗi thẻ có thanh `.progress` (`role="progressbar"`, `aria-valuenow`, `aria-label`) cao 6px qua `--bs-progress-height`
- Khối “Tiến độ theo chương”: `list-group list-group-flush` với huy hiệu `theme-success / primary / info / warning`
- Dưới 768px thanh bên trải hết chiều ngang, 4 thẻ xếp mỗi thẻ một hàng

## Project structure

```text
ex30/
├── index.html
├── css/
│   └── style.css
├── screenshot.png
└── README.md
```

## Installation

1. Clone repository: `git clone https://github.com/dungnt200907-rgb/cse122-2551261012.git`
2. Mở thư mục `ex30/` bằng VS Code. Bootstrap nạp qua CDN nên cần kết nối Internet.

## Usage

- Mở `ex30/index.html` bằng *Live Server*.
- Thu hẹp cửa sổ dưới 768px để xem bố cục 1 cột.

## Demo

![Giao diện bài 30](screenshot.png)

## Author

- Nguyễn Tiến Dũng – MSSV 2551261012
- Môn CSE122 – Phát triển ứng dụng Web cơ bản, Trường Đại học Thủy Lợi

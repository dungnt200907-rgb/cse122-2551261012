# EX29 – Bảng dữ liệu sinh viên & Phân trang

## Description

Giao diện **Bảng kết quả học tập** dùng Bootstrap 6.0.0-alpha.2 (CDN, JavaScript nạp dạng module): thanh tiêu đề kèm huy hiệu học kỳ, bảng dữ liệu 5 sinh viên đáp ứng màn hình nhỏ và thanh phân trang.

## Features

- Khung `.container > .card.shadow-sm > .card-body.p-7` trên nền `body.bg-1`
- Tiêu đề `h4.fw-bold` và huy hiệu `badge badge-lg theme-primary` “Học kỳ 2 - 2026”
- Bảng `.table-responsive > table.table-striped.table-hover.align-middle`; đầu bảng `thead data-bs-theme="dark"` (thay `.table-dark` đã bỏ ở v6), ô tiêu đề `th scope="col"`, cột thứ tự `th scope="row"`
- Huy hiệu trạng thái `theme-success` “Đạt” và `theme-warning` “Thi lại”
- Phân trang `nav[aria-label] > ul.pagination`: Trước (`disabled`), trang 1 (`active`, `aria-current="page"`), 2, 3, Sau
- Script module (phần khuyến khích): bấm 1, 2, 3 hoặc Trước/Sau thì `.active` và `aria-current` chuyển sang trang tương ứng; Trước tự khóa ở trang 1, Sau tự khóa ở trang 3
- Ô bảng không xuống dòng nên trên điện thoại (375px) bảng cuộn ngang thay vì vỡ hàng

## Project structure

```text
ex29/
├── index.html
├── css/
│   └── style.css
├── screenshot.png
└── README.md
```

## Installation

1. Clone repository: `git clone https://github.com/dungnt200907-rgb/cse122-2551261012.git`
2. Mở thư mục `ex29/` bằng VS Code. Bootstrap nạp qua CDN nên cần kết nối Internet.

## Usage

- Mở `ex29/index.html` bằng *Live Server*.
- Bấm số trang để xem trạng thái `active` chuyển theo; thu hẹp trình duyệt xuống 375px để thấy thanh cuộn ngang của bảng.

## Demo

![Giao diện bài 29](screenshot.png)

## Author

- Nguyễn Tiến Dũng – MSSV 2551261012
- Môn CSE122 – Phát triển ứng dụng Web cơ bản, Trường Đại học Thủy Lợi

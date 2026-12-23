# EX28 – Trình chiếu ảnh Carousel & Tabs

## Description

Trang **Khám phá điểm đến** dùng Bootstrap 6.0.0-alpha.2 (CDN, JavaScript nạp dạng module): bộ trình chiếu ảnh **Carousel** (v6 dựng trên CSS `scroll-snap`) và thanh **Nav Pills / Tab Content** chuyển giữa Giới thiệu – Lịch trình – Chi phí.

## Features

- `#trinh.carousel.carousel-overlay.slide` bo góc, cắt tràn, đổ bóng; tự chạy bằng `data-bs-autoplay="true"` (tạm dừng khi rê chuột)
- 3 slide ảnh cao 360px, `object-fit: cover`; slide đầu `.active`
- Chú thích tự dựng bằng tiện ích (v6 bỏ `.carousel-caption`): hộp `position-absolute bottom-0 start-50 translate-middle-x` nền đen mờ 50%
- Hàng điều khiển `.carousel-overlay-controls`: nút Trước – thanh chỉ mục 3 nút – nút Tiếp, có chữ ẩn `visually-hidden` cho trình đọc màn hình
- 3 tab `button.nav-link` dùng `data-bs-toggle="tab"`, khung `.tab-content` chứa 3 `.tab-pane` (v6 tự mờ dần, không cần `.fade`)
- `role="tablist"`, `aria-controls`, `aria-selected`, `aria-labelledby` đầy đủ
- Container giới hạn `max-width: 900px`; ảnh thấp 240px trên điện thoại

## Project structure

```text
ex28/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   └── 3-thac-ban-gioc.jpg
├── screenshot.png
└── README.md
```

## Installation

1. Clone repository: `git clone https://github.com/dungnt200907-rgb/cse122-2551261012.git`
2. Mở thư mục `ex28/` bằng VS Code. Bootstrap nạp qua CDN nên cần kết nối Internet.

## Usage

- Mở `ex28/index.html` bằng *Live Server*.
- Bấm mũi tên hoặc chấm chỉ mục để đổi ảnh; bấm các nút Giới thiệu / Lịch trình / Chi phí để đổi nội dung.

## Demo

![Giao diện bài 28](screenshot.png)

## Author

- Nguyễn Tiến Dũng – MSSV 2551261012
- Môn CSE122 – Phát triển ứng dụng Web cơ bản, Trường Đại học Thủy Lợi

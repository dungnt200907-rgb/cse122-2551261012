# Bài 07 – Trang chương trình khuyến mãi dầu gội Double Rich

Môn: CSE122 – Phát triển ứng dụng Web cơ bản
Sinh viên: Nguyễn Tiến Dũng – MSSV 2551261012

## Mô tả

Trang giới thiệu chương trình khuyến mãi dầu gội Double Rich, gồm:

- Dải tiêu đề chính "Công nghệ dầu gội dưỡng tóc mới" (nền đỏ `#C8102E`, chữ trắng).
- Dải tiêu đề phụ "TỎA SÁNG CÙNG DOUBLE RICH" (nền hồng nhạt `#FBE3E8`, chữ đỏ in đậm).
- Phần thân chia 2 cột bằng CSS Grid `1fr 1px 1fr`, cột giữa 1px là vạch phân cách dọc.
- Cột trái: ảnh sản phẩm nổi (float) góc phải, mục "Sản phẩm khuyến mãi" và "Đối tượng tham gia".
- Cột phải: mục "Cách thức nhận giải".

## Cấu trúc thư mục

```
ex07/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── DoubleRich.jpg
```

## Kỹ thuật sử dụng

- HTML ngữ nghĩa: `main`, `article.khung-km`, `header`, `section`.
- CSS Grid `grid-template-columns: 1fr 1px 1fr` cho bố cục 2 cột có vạch ngăn.
- `float: right` cho ảnh sản phẩm, ảnh có sẵn `width`/`height` để không nhảy bố cục.
- Biến CSS (`--mau-do`, `--mau-hong-nhat`…) để quản lý màu.
- Responsive: màn hình dưới 600px chuyển thành 1 cột, vạch ngăn thành đường ngang.

## Cách xem

Mở `index.html` bằng trình duyệt, hoặc dùng extension Live Server trong VS Code.

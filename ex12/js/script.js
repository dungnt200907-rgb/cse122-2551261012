/* === Bài 12: In lịch tờ theo Ngày – Tháng – Năm === */

/** Hiển thị tờ lịch dựa trên ngày, tháng, năm */
function hienThiLich(ngay, thang, nam) {
  /* new Date(year, monthIndex, day) — monthIndex tính từ 0 */
  var date = new Date(nam, thang - 1, ngay);

  /* Tính thứ trong tuần bằng Intl.DateTimeFormat */
  var thuFormat = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });
  var tenThu = thuFormat.format(date);
  /* Viết hoa chữ cái đầu */
  tenThu = tenThu.charAt(0).toUpperCase() + tenThu.slice(1);

  /* Cập nhật giao diện tờ lịch */
  document.getElementById("nam").textContent = nam;
  document.getElementById("thang").textContent = "Tháng " + thang;
  document.getElementById("ngay").textContent = ngay;
  document.getElementById("thu").textContent = tenThu;
}

/** Lời chào tự động theo giờ thực tế */
function layLoiChao() {
  var gio = new Date().getHours();
  if (gio >= 5 && gio < 11) return "Chào buổi sáng!";
  if (gio >= 11 && gio < 13) return "Chào buổi trưa!";
  if (gio >= 13 && gio < 18) return "Chào buổi chiều!";
  return "Chào buổi tối!";
}

/* --- Khởi tạo khi tải trang --- */
(function () {
  var homNay = new Date();
  var ngay = homNay.getDate();
  var thang = homNay.getMonth() + 1;
  var nam = homNay.getFullYear();

  /* Điền giá trị mặc định vào ô nhập */
  document.getElementById("inp-ngay").value = ngay;
  document.getElementById("inp-thang").value = thang;
  document.getElementById("inp-nam").value = nam;

  /* Hiển thị lịch ngày hiện tại */
  hienThiLich(ngay, thang, nam);

  /* Hiển thị lời chào */
  document.getElementById("loi-chao").textContent = layLoiChao();
})();

/* --- Xử lý sự kiện bấm nút "In lịch" --- */
document.getElementById("form-lich").addEventListener("submit", function (event) {
  event.preventDefault(); /* Chặn tải lại trang */

  var ngay = parseInt(document.getElementById("inp-ngay").value, 10);
  var thang = parseInt(document.getElementById("inp-thang").value, 10);
  var nam = parseInt(document.getElementById("inp-nam").value, 10);

  if (isNaN(ngay) || isNaN(thang) || isNaN(nam)) return;

  hienThiLich(ngay, thang, nam);
});

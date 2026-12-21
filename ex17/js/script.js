/* === Bài 17: Kiểm tra dữ liệu biểu mẫu bằng JavaScript === */

/* Biểu thức chính quy kiểm tra email */
var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Hiển thị thông báo lỗi / hợp lệ bên dưới ô nhập
 * @param {string} idTb   - id phần tử thông báo
 * @param {string} idInput - id ô nhập
 * @param {boolean} hopLe - true = hợp lệ, false = lỗi
 * @param {string} noiDung - nội dung thông báo
 */
function hienTb(idTb, idInput, hopLe, noiDung) {
  var tb = document.getElementById(idTb);
  var input = document.getElementById(idInput);

  tb.textContent = noiDung;
  tb.className = "tb " + (hopLe ? "ok" : "loi");
  input.className = hopLe ? "ok" : "loi";
}

/** Xóa trạng thái thông báo */
function xoaTb(idTb, idInput) {
  document.getElementById(idTb).textContent = "";
  document.getElementById(idTb).className = "tb";
  document.getElementById(idInput).className = "";
}

/* --- Kiểm tra từng trường --- */

function kiemTraHoTen() {
  var val = document.getElementById("ho-ten").value.trim();
  if (val === "") {
    hienTb("tb-ho-ten", "ho-ten", false, "Vui lòng nhập họ và tên.");
    return false;
  }
  hienTb("tb-ho-ten", "ho-ten", true, "✓ Hợp lệ");
  return true;
}

function kiemTraEmail() {
  var val = document.getElementById("email").value.trim();
  if (val === "") {
    hienTb("tb-email", "email", false, "Vui lòng nhập email.");
    return false;
  }
  if (!emailRegex.test(val)) {
    hienTb("tb-email", "email", false, "Email không đúng định dạng.");
    return false;
  }
  hienTb("tb-email", "email", true, "✓ Hợp lệ");
  return true;
}

function kiemTraMatKhau() {
  var val = document.getElementById("mat-khau").value;
  if (val.length < 6) {
    hienTb("tb-mat-khau", "mat-khau", false, "Mật khẩu phải có ít nhất 6 ký tự.");
    return false;
  }
  hienTb("tb-mat-khau", "mat-khau", true, "✓ Hợp lệ");
  return true;
}

function kiemTraXacNhan() {
  var mk = document.getElementById("mat-khau").value;
  var xn = document.getElementById("xac-nhan").value;
  if (xn === "") {
    hienTb("tb-xac-nhan", "xac-nhan", false, "Vui lòng xác nhận mật khẩu.");
    return false;
  }
  if (xn !== mk) {
    hienTb("tb-xac-nhan", "xac-nhan", false, "Mật khẩu xác nhận không khớp.");
    return false;
  }
  hienTb("tb-xac-nhan", "xac-nhan", true, "✓ Hợp lệ");
  return true;
}

/* --- Lắng nghe sự kiện input (real-time) --- */
document.getElementById("ho-ten").addEventListener("input", kiemTraHoTen);
document.getElementById("email").addEventListener("input", kiemTraEmail);
document.getElementById("mat-khau").addEventListener("input", function () {
  kiemTraMatKhau();
  /* Nếu ô xác nhận đã có giá trị, kiểm tra lại */
  if (document.getElementById("xac-nhan").value !== "") {
    kiemTraXacNhan();
  }
});
document.getElementById("xac-nhan").addEventListener("input", kiemTraXacNhan);

/* --- Xử lý submit --- */
document.getElementById("form-dk").addEventListener("submit", function (e) {
  e.preventDefault();

  var hopLe = true;
  if (!kiemTraHoTen()) hopLe = false;
  if (!kiemTraEmail()) hopLe = false;
  if (!kiemTraMatKhau()) hopLe = false;
  if (!kiemTraXacNhan()) hopLe = false;

  if (hopLe) {
    alert("Đăng ký thành công!");
  }
});

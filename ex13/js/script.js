/* === Bài 13: Đồng hồ số điện tử thời gian thực === */

/**
 * Tách chữ số hàng chục và hàng đơn vị,
 * ánh xạ sang tên file ảnh 00.gif … 09.gif
 */
function datAnh(id, giaTri) {
  var chuc = Math.floor(giaTri / 10);
  var donVi = giaTri % 10;
  document.getElementById(id + "1").src = "images/0" + chuc + ".gif";
  document.getElementById(id + "2").src = "images/0" + donVi + ".gif";
}

/** Cập nhật đồng hồ mỗi giây */
function capNhatDongHo() {
  var now = new Date();
  datAnh("h", now.getHours());
  datAnh("m", now.getMinutes());
  datAnh("s", now.getSeconds());
}

/** Lời chào theo buổi */
function layLoiChao() {
  var gio = new Date().getHours();
  if (gio >= 5 && gio < 11) return "Chào buổi sáng!";
  if (gio >= 11 && gio < 13) return "Chào buổi trưa!";
  if (gio >= 13 && gio < 18) return "Chào buổi chiều!";
  return "Chào buổi tối!";
}

/* Chạy ngay khi tải trang */
capNhatDongHo();
document.getElementById("loi-chao").textContent = layLoiChao();

/* Cập nhật mỗi 1000ms (1 giây) */
setInterval(capNhatDongHo, 1000);

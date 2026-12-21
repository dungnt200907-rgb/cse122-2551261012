/* === Bài 15: Máy tính bỏ túi đơn giản === */

var bieuThuc = "";
var manHinh = document.getElementById("man-hinh");

/** Thêm ký tự vào biểu thức */
function them(kyTu) {
  if (bieuThuc === "0" && kyTu !== ".") {
    bieuThuc = kyTu;
  } else {
    bieuThuc += kyTu;
  }
  manHinh.textContent = bieuThuc;
}

/** Xóa toàn bộ (nút C) */
function xoaHet() {
  bieuThuc = "";
  manHinh.textContent = "0";
}

/** Xóa một ký tự cuối (nút ⌫) */
function xoaMot() {
  bieuThuc = bieuThuc.slice(0, -1);
  manHinh.textContent = bieuThuc || "0";
}

/** Tính kết quả biểu thức (nút =) */
function tinhKetQua() {
  if (bieuThuc === "") return;

  try {
    /* Chỉ cho phép ký tự số và phép tính cơ bản để an toàn */
    if (/[^0-9+\-*/.%() ]/.test(bieuThuc)) {
      manHinh.textContent = "Lỗi";
      bieuThuc = "";
      return;
    }

    /* Xử lý phép % */
    var bt = bieuThuc.replace(/%/g, "/100");

    var ketQua = Function('"use strict"; return (' + bt + ")")();

    /* Làm tròn tối đa 10 chữ số thập phân */
    ketQua = Math.round(ketQua * 1e10) / 1e10;

    manHinh.textContent = ketQua;
    bieuThuc = String(ketQua);
  } catch (e) {
    manHinh.textContent = "Lỗi";
    bieuThuc = "";
  }
}

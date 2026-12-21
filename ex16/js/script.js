/* === Bài 16: Quản lý danh sách việc cần làm (To-do List) === */

var danhSach = []; /* Mảng lưu trạng thái công việc */

/** Render lại toàn bộ danh sách từ mảng */
function renderDanhSach() {
  var ul = document.getElementById("danh-sach");
  ul.innerHTML = "";

  for (var i = 0; i < danhSach.length; i++) {
    var viec = danhSach[i];

    var li = document.createElement("li");
    if (viec.done) li.className = "done";

    /* Checkbox */
    var cb = document.createElement("input");
    cb.type = "checkbox";
    cb.className = "o-kiem";
    cb.checked = viec.done;
    cb.setAttribute("data-index", i);
    cb.addEventListener("change", function () {
      var idx = parseInt(this.getAttribute("data-index"), 10);
      danhSach[idx].done = this.checked;
      renderDanhSach();
    });

    /* Tên việc */
    var span = document.createElement("span");
    span.className = "ten-viec";
    span.textContent = viec.ten;

    /* Nút xóa */
    var btnXoa = document.createElement("button");
    btnXoa.className = "btn-xoa";
    btnXoa.textContent = "Xóa";
    btnXoa.setAttribute("data-index", i);
    btnXoa.addEventListener("click", function () {
      var idx = parseInt(this.getAttribute("data-index"), 10);
      danhSach.splice(idx, 1);
      renderDanhSach();
    });

    li.appendChild(cb);
    li.appendChild(span);
    li.appendChild(btnXoa);
    ul.appendChild(li);
  }

  capNhatBoDem();
}

/** Cập nhật bộ đếm việc chưa hoàn thành */
function capNhatBoDem() {
  var chuaXong = 0;
  for (var i = 0; i < danhSach.length; i++) {
    if (!danhSach[i].done) chuaXong++;
  }
  document.getElementById("bo-dem").textContent =
    "Còn " + chuaXong + " việc chưa hoàn thành";
}

/* --- Xử lý thêm việc mới --- */
document.getElementById("form-them").addEventListener("submit", function (e) {
  e.preventDefault();
  var oNhap = document.getElementById("o-nhap");
  var ten = oNhap.value.trim();
  if (ten === "") return;

  danhSach.push({ ten: ten, done: false });
  oNhap.value = "";
  renderDanhSach();
});

/* Render ban đầu */
renderDanhSach();

/* === Bài 14: 6 Kỳ quan thiên nhiên Việt Nam === */

/* Mảng dữ liệu 6 kỳ quan */
var kyQuanData = [
  {
    ten: "Vịnh Hạ Long",
    anh: "images/1-vinh-ha-long.jpg",
    moTa: "Gần 2.000 đảo đá vôi trải dài trên vịnh biển xanh ngọc, Di sản thiên nhiên thế giới UNESCO từ năm 1994."
  },
  {
    ten: "Hang Sơn Đoòng",
    anh: "images/2-son-doong.jpg",
    moTa: "Hang động lớn nhất thế giới nằm trong Vườn quốc gia Phong Nha – Kẻ Bàng, thuộc tỉnh Quảng Bình."
  },
  {
    ten: "Thác Bản Giốc",
    anh: "images/3-thac-ban-gioc.jpg",
    moTa: "Thác nước hùng vĩ nằm trên biên giới Việt–Trung, cao 53 m, rộng hơn 300 m, thuộc Cao Bằng."
  },
  {
    ten: "Fansipan",
    anh: "images/4-fansipan.jpg",
    moTa: "\"Nóc nhà Đông Dương\" cao 3.147 m, thuộc dãy Hoàng Liên Sơn, tỉnh Lào Cai."
  },
  {
    ten: "Sông Mekong",
    anh: "images/5-mekong.jpg",
    moTa: "Vựa lúa, mật vườn sông nước trù phú miền Nam, hệ thống kênh rạch chằng chịt vùng đồng bằng."
  },
  {
    ten: "Phong Nha – Kẻ Bàng",
    anh: "images/6-phong-nha.jpg",
    moTa: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới, nơi lưu giữ nhiều loài đặc hữu quý hiếm."
  }
];

/* Render từ mảng dữ liệu ra giao diện bằng JavaScript */
(function () {
  var container = document.getElementById("luoi-ky-quan");

  for (var i = 0; i < kyQuanData.length; i++) {
    var kq = kyQuanData[i];

    var the = document.createElement("div");
    the.className = "the-ky-quan";

    the.innerHTML =
      '<img src="' + kq.anh + '" alt="' + kq.ten + '" loading="lazy" decoding="async">' +
      '<h3><span class="stt">' + (i + 1) + '</span>' + kq.ten + '</h3>' +
      '<p>' + kq.moTa + '</p>';

    container.appendChild(the);
  }
})();

// Bài 20: bấm nút → đổi lớp hiệu ứng trên ảnh và đánh dấu nút đang chọn
const image = document.getElementById('lab-image');
const effectName = document.getElementById('effect-name');
const buttons = document.querySelectorAll('.thanh-nut button');

function applyEffect(button) {
  // Bỏ mọi lớp fx-* cũ trên ảnh
  image.className = '';
  image.classList.add('fx-' + button.dataset.effect);

  // Chỉ nút vừa bấm ở trạng thái "đang chọn"
  buttons.forEach((btn) => btn.setAttribute('aria-pressed', String(btn === button)));
  effectName.textContent = button.textContent;
}

buttons.forEach((button) => {
  button.addEventListener('click', () => applyEffect(button));
});

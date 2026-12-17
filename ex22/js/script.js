// Bài 22: nút gạt thêm/bỏ class .toi trên <body> để đổi bảng màu
const toggle = document.querySelector('.cong-gat');
const statusText = document.getElementById('trang-thai');
const STORAGE_KEY = 'ex22-theme';

function setDarkMode(isDark) {
  document.body.classList.toggle('toi', isDark);
  toggle.setAttribute('aria-checked', String(isDark));
  toggle.setAttribute('aria-label', isDark ? 'Tắt chế độ tối' : 'Bật chế độ tối');
  statusText.textContent = isDark
    ? 'Đây là giao diện ở chế độ TỐI (đang bật).'
    : 'Đây là giao diện ở chế độ SÁNG (đang bật).';
}

// Lấy lựa chọn đã lưu; nếu chưa có thì theo cài đặt của hệ điều hành
function getSavedTheme() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch (error) {
    return null; // trình duyệt chặn localStorage
  }
}

const saved = getSavedTheme();
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
setDarkMode(saved ? saved === 'dark' : prefersDark);

toggle.addEventListener('click', () => {
  const isDark = !document.body.classList.contains('toi');
  setDarkMode(isDark);
  try {
    localStorage.setItem(STORAGE_KEY, isDark ? 'dark' : 'light');
  } catch (error) {
    // Không lưu được thì vẫn đổi giao diện bình thường
  }
});

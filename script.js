// Toggle menu mobile
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

  // Active link khi cuộn trang
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-links a');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 100;
      if (scrollY >= top) current = sec.getAttribute('id');
    });
    links.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  });

  // Hiệu ứng xuất hiện khi cuộn
  document.querySelectorAll('.skill-card, .project-card, .t-item, .tool-chip').forEach(el => el.classList.add('reveal'));
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('show'); });
  }, { threshold: .15 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // Gửi form liên hệ qua Formspree (AJAX, không reload trang)
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    formStatus.textContent = 'Đang gửi...';
    try {
      const res = await fetch(contactForm.action, {
        method: 'POST',
        body: new FormData(contactForm),
        headers: { 'Accept': 'application/json' }
      });
      if (res.ok) {
        formStatus.textContent = 'Đã gửi thành công! Cảm ơn bạn đã liên hệ.';
        formStatus.style.color = '#16A34A';
        contactForm.reset();
      } else {
        formStatus.textContent = 'Gửi thất bại, vui lòng thử lại hoặc liên hệ trực tiếp qua email.';
        formStatus.style.color = '#DC2626';
      }
    } catch (err) {
      formStatus.textContent = 'Lỗi kết nối, vui lòng thử lại sau.';
      formStatus.style.color = '#DC2626';
    }
  });

// ===== ĐẾM LƯỢT TRUY CẬP WEB (con mắt 👁) =====
// Dùng CounterAPI.dev — miễn phí, không cần đăng nhập, tự tạo workspace ở lượt gọi đầu tiên.
// "ngo-quoc-cuong-cv" là tên workspace riêng của bạn — có thể đổi thành tên khác nếu muốn (chỉ bạn dùng tên đó).
(async function () {
  const countEl = document.getElementById('viewCount');
  if (!countEl) return;
  try {
    const res = await fetch('https://api.counterapi.dev/v1/ngo-quoc-cuong-cv/website-views/up');
    const data = await res.json();
    countEl.textContent = data.count.toLocaleString('vi-VN');
  } catch (err) {
    countEl.textContent = '—';
  }
})();

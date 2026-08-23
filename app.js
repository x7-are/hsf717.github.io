const header = document.querySelector('[data-header]');
const toast = document.querySelector('[data-toast]');
const checksum = '225cd9537d87394ae4d34480f08753709035383a34eae88374210c4b4699282e';

if (window.lucide) {
  window.lucide.createIcons({ attrs: { 'stroke-width': 1.8 } });
}

const updateHeader = () => header?.classList.toggle('scrolled', window.scrollY > 24);
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

const observer = 'IntersectionObserver' in window
  ? new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.13 })
  : null;

document.querySelectorAll('.reveal').forEach((element) => {
  if (observer) observer.observe(element);
  else element.classList.add('visible');
});

const clock = document.querySelector('[data-clock]');
const refreshClock = () => {
  if (!clock) return;
  clock.textContent = new Intl.DateTimeFormat('zh-CN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).format(new Date());
};
refreshClock();
setInterval(refreshClock, 30000);

document.querySelector('[data-copy-checksum]')?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(checksum);
    toast?.classList.add('show');
    setTimeout(() => toast?.classList.remove('show'), 1800);
  } catch {
    window.prompt('复制 SHA-256 校验值', checksum);
  }
});

document.querySelector('[data-year]').textContent = String(new Date().getFullYear());

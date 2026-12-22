(() => {
  const mobileStyles = document.createElement('link');
  mobileStyles.rel = 'stylesheet';
  mobileStyles.href = './mobile.css';
  document.head.append(mobileStyles);
  const installButton = document.createElement('button');
  installButton.type = 'button';
  installButton.id = 'installAppBtn';
  installButton.className = 'install-app-button';
  installButton.setAttribute('aria-label', 'ติดตั้งแอปฟาร์มดี');
  installButton.textContent = '＋ ติดตั้งแอป';
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelector('.top-actions')?.append(installButton);
  }, { once: true });

  let installPrompt = null;
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.MSStream;
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  if (isStandalone) installButton.hidden = true;

  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installPrompt = event;
    installButton.hidden = false;
  });
  installButton.addEventListener('click', async () => {
    if (installPrompt) {
      installPrompt.prompt();
      await installPrompt.userChoice;
      installPrompt = null;
      return;
    }
    if (isIOS) {
      alert('ติดตั้งบน iPhone: กดปุ่มแชร์ใน Safari แล้วเลือก “เพิ่มไปยังหน้าจอโฮม”');
    } else {
      alert('ติดตั้งแอป: เปิดเมนูเบราว์เซอร์ ⋮ แล้วเลือก “ติดตั้งแอป” หรือ “เพิ่มลงในหน้าจอหลัก”');
    }
  });

  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', () => navigator.serviceWorker.register('./service-worker.js').catch(() => {}));
  }
})();

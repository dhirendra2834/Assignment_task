
    (() => {
      const root = document.documentElement;
      const themeToggle = document.getElementById('themeToggle');
      const themeLabel = document.getElementById('themeLabel');
      const themeIcon = document.getElementById('themeIcon');
      const copyButton = document.getElementById('copyEmail');
      const toast = document.getElementById('toast');
      const toastMessage = document.getElementById('toastMessage');
      const email = 'dhirendra.singh@example.com';
      let toastTimer;

      function applyTheme(theme) {
        const dark = theme === 'dark';
        root.dataset.theme = dark ? 'dark' : 'light';
        themeLabel.textContent = dark ? 'Dark mode' : 'Light mode';
        themeToggle.setAttribute('aria-pressed', String(dark));
        themeToggle.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} mode`);
        themeIcon.innerHTML = dark
          ? '<path d="M20.3 15.4A8.5 8.5 0 0 1 8.6 3.7 8.6 8.6 0 1 0 20.3 15.4Z"/>'
          : '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>';
        document.querySelector('meta[name="theme-color"]').content = dark ? '#111522' : '#f5f7fb';
      }
      let savedTheme = 'light';
      try { savedTheme = localStorage.getItem('profile-theme') || 'light'; } catch (_) { /* Storage may be disabled. */ }
      applyTheme(savedTheme === 'dark' ? 'dark' : 'light');

      themeToggle.addEventListener('click', () => {
        const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        try { localStorage.setItem('profile-theme', next); } catch (_) { /* Theme still works for this visit. */ }
      });

      function showToast(message) {
        toastMessage.textContent = message;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
      }
      async function copyFallback() {
        const field = document.createElement('textarea');
        field.value = email;
        field.setAttribute('readonly', '');
        field.style.position = 'fixed';
        field.style.opacity = '0';
        document.body.appendChild(field);
        field.select();
        const copied = document.execCommand('copy');
        field.remove();
        if (!copied) throw new Error('Copy failed');
      }
      copyButton.addEventListener('click', async () => {
        try {
          if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(email);
          else await copyFallback();
          showToast('Email copied to clipboard');
        } catch (_) {
          showToast('Copy unavailable — dhirendra.singh@example.com');
        }
      });
    })();
  

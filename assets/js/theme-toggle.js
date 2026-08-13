// Theme & RTL Toggle Script
(function () {
  const currentTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', currentTheme);

  const currentDir = localStorage.getItem('dir') || 'ltr';
  document.documentElement.setAttribute('dir', currentDir);

  window.addEventListener('DOMContentLoaded', () => {
    // --- Theme Toggle ---
    const toggleButtons = document.querySelectorAll('.theme-toggle-btn');
    
    function updateToggleButtons(theme) {
      toggleButtons.forEach(btn => {
        if (theme === 'dark') {
          btn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.364 17.636l-.707.707M17.636 17.636l-.707-.707M6.364 6.364l-.707-.707M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>`;
          btn.setAttribute('aria-label', 'Switch to Light Mode');
        } else {
          btn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
          </svg>`;
        }
      });
    }

    updateToggleButtons(currentTheme);

    toggleButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        let theme = document.documentElement.getAttribute('data-theme');
        let targetTheme = theme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', targetTheme);
        localStorage.setItem('theme', targetTheme);
        updateToggleButtons(targetTheme);
      });
    });

    // --- RTL Toggle ---
    const rtlButtons = document.querySelectorAll('.rtl-toggle-btn');

    function updateRtlButtons(direction) {
      rtlButtons.forEach(btn => {
        btn.textContent = direction === 'rtl' ? 'LTR' : 'RTL';
        btn.setAttribute('aria-label', direction === 'rtl' ? 'Switch to LTR Mode' : 'Switch to RTL Mode');
      });
    }

    updateRtlButtons(currentDir);

    rtlButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        let dir = document.documentElement.getAttribute('dir');
        let targetDir = dir === 'rtl' ? 'ltr' : 'rtl';
        document.documentElement.setAttribute('dir', targetDir);
        localStorage.setItem('dir', targetDir);
        updateRtlButtons(targetDir);
      });
    });
  });
})();

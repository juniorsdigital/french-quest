// French Quest - Boot / Init
// Wires up navigation, theme, and renders initial pages

(function () {
  // Extend FQ with navigate
  FQ.navigate = function (page) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const target = document.getElementById('page-' + page);
    if (target) {
      target.classList.add('active');
      target.scrollTop = 0;
    }
    FQ.setActiveNav(page);
    FQ.state.currentPage = page;

    // Update topbar title
    const titles = {
      dashboard: 'Dashboard',
      flashcards: 'Flashcards',
      grammar: 'Grammar',
      speaking: 'Speaking',
      phrases: 'Phrases',
      quiz: 'Quiz',
      progress: 'Progress',
      about: 'Quebec Guide',
    };
    const topTitle = document.getElementById('topbar-title');
    if (topTitle) topTitle.textContent = titles[page] || page;

    // Lazy-render page content
    renderPage(page);

    // Close mobile sidebar
    closeSidebar();
  };

  function renderPage(page) {
    switch (page) {
      case 'dashboard': if (typeof renderDashboard === 'function') renderDashboard(); break;
      case 'flashcards': if (typeof renderFlashcards === 'function') renderFlashcards(); break;
      case 'grammar': if (typeof renderGrammar === 'function') renderGrammar(); break;
      case 'speaking': if (typeof renderSpeaking === 'function') renderSpeaking(); break;
      case 'phrases': if (typeof renderPhrases === 'function') renderPhrases(); break;
      case 'quiz': if (typeof renderQuiz === 'function') renderQuiz(); break;
      case 'progress': if (typeof renderProgress === 'function') renderProgress(); break;
      case 'about': if (typeof renderAbout === 'function') renderAbout(); break;
    }
  }

  // Theme toggle wiring
  document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
    btn.addEventListener('click', () => {
      FQ.toggleTheme();
      const isDark = FQ.state.theme === 'dark';
      // Update all toggle icons
      document.querySelectorAll('[data-theme-toggle] i[data-lucide]').forEach(icon => {
        icon.setAttribute('data-lucide', isDark ? 'sun' : 'moon');
      });
      document.querySelectorAll('[data-theme-toggle] span').forEach(span => {
        if (span.textContent === 'Dark mode' || span.textContent === 'Light mode') {
          span.textContent = isDark ? 'Light mode' : 'Dark mode';
        }
      });
      if (typeof lucide !== 'undefined') lucide.createIcons();
    });
  });

  // Mobile sidebar
  window.openSidebar = function () {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    sidebar && sidebar.classList.add('open');
    overlay && overlay.classList.add('open');
  };

  window.closeSidebar = function () {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    sidebar && sidebar.classList.remove('open');
    overlay && overlay.classList.remove('open');
  };

  document.getElementById('sidebar-close') &&
    document.getElementById('sidebar-close').addEventListener('click', closeSidebar);

  // Init
  FQ.initTheme();

  // Render Lucide icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  } else {
    document.addEventListener('DOMContentLoaded', () => {
      if (typeof lucide !== 'undefined') lucide.createIcons();
    });
  }

  // Render initial page
  FQ.navigate('dashboard');

  // Keyboard shortcut: ? for help
  document.addEventListener('keydown', (e) => {
    if (e.key === '?' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
      FQ.navigate('about');
    }
  });
})();

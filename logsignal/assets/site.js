(() => {
  'use strict';
  // URL-only preference: no cookies, storage, SDK, analytics or network calls.
  const titles = {
    company: { ko: '회사 소개', en: 'Our studio' },
    home: { ko: '게임 소개', en: 'The game' },
    privacy: { ko: '개인정보처리방침', en: 'Privacy policy' },
    support: { ko: '지원', en: 'Support' },
    terms: { ko: '이용·구매 안내', en: 'Use and purchases' }
  };
  const descriptions = {
    ko: 'LogSignal 게임 소개, 개인정보처리방침 및 고객지원 안내.',
    en: 'Official game information, privacy policy and support for LogSignal.'
  };
  function setLanguage(lang, updateUrl) {
    lang = lang === 'en' ? 'en' : 'ko';
    document.documentElement.lang = lang;
    document.body.dataset.lang = lang;
    const company = document.body.dataset.page === 'company';
    document.title = `${titles[document.body.dataset.page][lang]} · ${company ? 'Poison Arrow Remover' : 'LogSignal'}`;
    document.querySelector('meta[name="description"]').content = company
      ? (lang === 'en' ? 'Official games, app information and support from Poison Arrow Remover.' : '포이즌 애로우 리무버의 공식 게임, 앱 소개와 고객지원.')
      : descriptions[lang];
    document.querySelector('[data-nav-label]').setAttribute('aria-label', lang === 'en' ? 'Main navigation' : '주요 메뉴');
    document.querySelectorAll('[data-set-lang]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.setLang === lang));
    });
    document.querySelectorAll('a').forEach(link => {
      const href = link.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('mailto:')) return;
      const url = new URL(href, location.href);
      if (url.origin !== location.origin) return;
      url.searchParams.set('lang', lang);
      link.setAttribute('href', `${url.pathname}${url.search}${url.hash}`);
    });
    if (updateUrl) {
      const url = new URL(location.href);
      url.searchParams.set('lang', lang);
      history.replaceState(null, '', url);
    }
  }
  document.querySelectorAll('[data-set-lang]').forEach(button => {
    button.addEventListener('click', () => setLanguage(button.dataset.setLang, true));
  });
  window.addEventListener('popstate', () => setLanguage(new URL(location.href).searchParams.get('lang'), false));
  setLanguage(new URL(location.href).searchParams.get('lang'), false);
})();

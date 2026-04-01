window.LANDING_CONFIG = {
  freebieUrl: 'https://gumroad.com/l/YOUR-FREEBIE-LINK',
  bundleUrl: 'https://gumroad.com/l/YOUR-BUNDLE-LINK'
};

(function hydrateLinks() {
  const config = window.LANDING_CONFIG || {};
  const links = [
    ['freebie-link', config.freebieUrl],
    ['freebie-link-text', config.freebieUrl],
    ['bundle-link', config.bundleUrl]
  ];

  links.forEach(([id, url]) => {
    const el = document.getElementById(id);
    if (!el || !url) {
      return;
    }

    if (el.tagName === 'A') {
      el.href = url;
      return;
    }

    el.textContent = url.replace(/^https?:\/\//, '');
  });
})();

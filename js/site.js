(() => {
  const defaults = window.DEFAULT_PORTFOLIO;
  const $ = id => document.getElementById(id);
  const replaceText = (id, value) => { if ($(id)) $(id).textContent = value || ''; };
  const node = (tag, className, text) => { const el = document.createElement(tag); if (className) el.className = className; if (text != null) el.textContent = text; return el; };
  const setMeta = (id, value) => { const el = $(id); if (el) el.content = value; };
  const initials = name => (name || 'SS').split(' ').map(x => x[0]).slice(0, 2).join('').toUpperCase();

  function render(data) {
    const d = { ...defaults, ...data };
    const role = String(d.role || '').replace(/(\s*\|\s*)+$/, '').trim();
    const title = (d.name || defaults.name) + ' — Cybersecurity Portfolio';
    const description = (d.intro || defaults.intro).slice(0, 160);

    replaceText('heroHeadingName', d.name); replaceText('footerName', d.name); replaceText('headline', d.headline);
    replaceText('role', role); replaceText('intro', d.intro); replaceText('aboutText', d.about);
    replaceText('location', d.location); replaceText('availability', d.availability);
    document.title = title;
    setMeta('metaDescription', description);
    setMeta('ogTitle', title); setMeta('ogDescription', description);
    setMeta('twitterTitle', title); setMeta('twitterDescription', description);

    const avatar = $('avatar'); avatar.replaceChildren();
    const avatarUrl = window.PortfolioDB.safeUrl(d.photoUrl);
    if (avatarUrl) {
      const img = node('img'); img.src = avatarUrl; img.alt = 'Portrait of ' + (d.name || 'profile owner');
      img.onerror = () => { avatar.textContent = initials(d.name); };
      avatar.append(img);
    } else avatar.textContent = initials(d.name);

    const email = (d.email || '').trim();
    $('emailLink').href = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'mailto:' + encodeURIComponent(email) : 'mailto:ssalahuddin072@gmail.com';
    for (const [id, url] of [['githubLink', d.githubUrl], ['linkedinLink', d.linkedinUrl], ['resumeLink', d.resumeUrl]]) {
      const a = $(id); const valid = window.PortfolioDB.safeUrl(url); a.classList.toggle('hidden', !valid); if (valid) a.href = valid;
    }

    const skills = $('skillsGrid'); skills.replaceChildren();
    (Array.isArray(d.skills) ? d.skills : defaults.skills).slice(0, 24).forEach((item, i) => {
      const card = node('article', 'skill-card'); card.append(node('span', 'number', String(i + 1).padStart(2, '0')));
      card.append(node('h3', '', String(item.title || '')), node('p', '', String(item.detail || '')));
      skills.append(card);
    });

    const projects = $('projectsGrid'); projects.replaceChildren();
    (Array.isArray(d.projects) ? d.projects : defaults.projects).slice(0, 20).forEach((item, i) => {
      const card = node('article', 'project-card'); card.append(node('div', 'project-num', 'SELECTED PROJECT / ' + String(i + 1).padStart(2, '0')));
      card.append(node('h3', '', String(item.title || '')), node('p', '', String(item.description || '')));
      const tags = node('div', 'tags'); (Array.isArray(item.tags) ? item.tags : []).slice(0, 8).forEach(t => tags.append(node('span', 'tag', String(t)))); card.append(tags);
      const url = window.PortfolioDB.safeUrl(item.url);
      if (url) { const a = node('a', 'project-link', 'Explore project ↗'); a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'; card.append(a); }
      projects.append(card);
    });

    // Security Labs — if a database entry has no report URL, fall back to the matching default link.
    const labsGrid = $('caseStudiesGrid');
    if (labsGrid) {
      labsGrid.replaceChildren();
      const fallbackLabs = Array.isArray(defaults.caseStudies) ? defaults.caseStudies : [];
      const labs = (Array.isArray(d.caseStudies) && d.caseStudies.length ? d.caseStudies : fallbackLabs).map((item, i) => {
        const fb = fallbackLabs[i] || {};
        return { ...fb, ...item, url: (item && item.url) || fb.url || '' };
      });
      labs.slice(0, 12).forEach((item, i) => {
        const card = node('article', 'case-card');
        card.append(node('div', 'case-icon', String(i + 1).padStart(2, '0')));
        card.append(node('h3', '', String(item.title || '')), node('p', '', String(item.description || '')));
        if (item.tag) card.append(node('span', 'case-tag', String(item.tag)));
        if (item.scope) card.append(node('small', 'case-scope', String(item.scope)));
        const url = window.PortfolioDB.safeUrl(item.url);
        if (url) {
          const link = node('a', 'project-link', 'View report ↗');
          link.href = url; link.target = '_blank'; link.rel = 'noopener noreferrer';
          card.append(link);
        }
        labsGrid.append(card);
      });
    }
  }

  async function loadContent() {
    if (!window.PortfolioDB.isConfigured()) return;
    try {
      await window.PortfolioDB.loadSdk();
      const db = window.PortfolioDB.get();
      const { data, error } = await db.from('portfolio_content').select('body').eq('id', 'main').single();
      if (error) throw error;
      if (data?.body) { render(data.body); $('contentStatus').textContent = 'Latest portfolio content loaded'; }
    } catch (err) {
      console.warn('Using default portfolio content:', err.message);
      $('contentStatus').textContent = 'Using saved fallback content';
    }
  }

  $('year').textContent = new Date().getFullYear();
  render(defaults);
  loadContent();
  document.addEventListener('visibilitychange', () => { if (!document.hidden) loadContent(); });

  // Close the mobile menu after tapping a link.
  const mobileNav = document.querySelector('.mobile-nav');
  if (mobileNav) mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileNav.removeAttribute('open')));
})();

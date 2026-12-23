(() => {
  const config = window.TRIO_CONFIG || {};
  const apiBase = String(config.apiBase || '').replace(/\/$/, '');
  const grid = document.querySelector('.projects-grid');
  if (!grid || !apiBase || apiBase.includes('REPLACE-WITH-WORKER')) return;

  const assetUrl = (path) => /^https:\/\//i.test(path) ? path : `${apiBase}${path}`;
  const make = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const mediaIsVideo = (path) => /\.(mp4|webm|mov)(?:$|\?)/i.test(path || '');

  function buildCard(project) {
    const card = make('div', 'pcard glass reveal');
    const preview = make('div', 'pimg');
    const coverUrl = assetUrl(project.coverUrl);
    const gallery = Array.isArray(project.gallery) ? project.gallery : [];
    if (gallery.length > 1) {
      // Only image previews can be scrub frames; video URLs must not become broken <img> layers.
      const scrubFrames = gallery.filter((slot) =>
        /^(jpe?g|png|webp|gif)$/i.test(String(slot.previewExtension || '')) ||
        (!/\.(mp4|webm|mov)(?:$|\?)/i.test(slot.previewUrl || '') && /\.(jpe?g|png|webp|gif)(?:$|\?)/i.test(slot.previewUrl || ''))
      );
      if (scrubFrames.length > 1) preview.dataset.scrub = scrubFrames.map((slot) => assetUrl(slot.previewUrl)).join('|');
    }
    const image = make('img');
    image.src = coverUrl;
    image.alt = project.titleFa || 'نمونه‌کار';
    image.loading = 'lazy';
    if (mediaIsVideo(coverUrl)) {
      const video = make('video');
      video.src = coverUrl;
      video.muted = true;
      video.playsInline = true;
      video.preload = 'metadata';
      preview.append(video);
    } else {
      preview.append(image);
    }
    card.append(preview);

    const body = make('div', 'pbody');
    const hFa = make('h4', '', project.titleFa);
    hFa.dataset.fa = '';
    const hEn = make('h4', '', project.titleEn);
    hEn.dataset.en = '';
    body.append(hFa, hEn, make('br'));
    const dFa = make('p', '', project.descriptionFa);
    dFa.dataset.fa = '';
    const dEn = make('p', '', project.descriptionEn);
    dEn.dataset.en = '';
    body.append(dFa, dEn);
    const badges = make('div', 'badges');
    const catFa = make('span', 'badge', project.categoryFa);
    catFa.dataset.fa = '';
    const catEn = make('span', 'badge', project.categoryEn);
    catEn.dataset.en = '';
    badges.append(catFa, catEn);
    (project.tags || []).forEach((tag) => badges.append(make('span', 'badge', String(tag))));
    body.append(badges);
    const actions = make('div', 'pactions');
    const anchor = make('a');
    anchor.href = 'project.html#p=' + encodeURIComponent(project.slug || project.id || '');
    const icon = make('i', 'fa-solid fa-arrow-up-right-from-square');
    anchor.append(icon);
    const faLabel = make('span', '', 'مشاهده'); faLabel.dataset.fa = '';
    const enLabel = make('span', '', 'View'); enLabel.dataset.en = '';
    anchor.append(faLabel, enLabel);
    actions.append(anchor);
    body.append(actions);
    card.append(body);
    return card;
  }

  async function hydrate() {
    try {
      const response = await fetch(`${apiBase}/api/public/projects`, {
        method: 'GET',
        headers: { Accept: 'application/json' },
        cache: 'default',
        credentials: 'omit',
      });
      if (!response.ok) return; // Keep the original static cards as a safe fallback.
      const payload = await response.json();
      if (!Array.isArray(payload.projects)) return;
      // A successful empty API result is authoritative (e.g. Owner unpublished everything).
      // Only API/network failure preserves the legacy static fallback.
      grid.replaceChildren(...payload.projects.map(buildCard));
      if (typeof window.setLang === 'function') window.setLang(document.documentElement.lang === 'en' ? 'en' : 'fa');
      window.dispatchEvent(new CustomEvent('trio:projects-updated'));
      if (window.SmoothScroll && typeof window.SmoothScroll.refresh === 'function') window.SmoothScroll.refresh();
    } catch (error) {
      console.error('Portfolio API hydrate failed:', error);
      // The original eight cards remain visible whenever the API is unavailable.
    }
  }
  hydrate();
})();

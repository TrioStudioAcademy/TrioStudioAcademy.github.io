/* ---------- public project detail page ---------- */
(function(){
  const config = window.TRIO_CONFIG || {};
  const apiBase = String(config.apiBase || '').replace(/\/$/, '');
  const notFound = document.getElementById('pd-notfound');
  const content = document.getElementById('pd-content');

  function slugFromHash(){
    const m = (location.hash || '').match(/^#p=([^&]+)/);
    if (!m) return '';
    try {
      return decodeURIComponent(m[1]);
    } catch {
      // Malformed percent-encoding must show the not-found state, not break the page.
      return '';
    }
  }
  function isSafeSiteUrl(url){
    return typeof url === 'string' && /^https:\/\/[^\s]+$/i.test(url) && url.length <= 500;
  }
  function assetUrl(path){
    return /^https?:\/\//i.test(path || '') ? path : apiBase + path;
  }
  const IMAGE_EXT = /^(jpe?g|png|webp|gif)$/i;
  const VIDEO_EXT = /^(mp4|webm|mov)$/i;
  /** Classify a gallery item as 'image', 'video', or 'unsupported' (never a broken <img> for the latter). */
  function mediaKind(item){
    const ext = String(item.previewExtension || '').trim().toLowerCase();
    if (VIDEO_EXT.test(ext)) return 'video';
    if (IMAGE_EXT.test(ext)) return 'image';
    const url = item.previewUrl || '';
    if (/\.(mp4|webm|mov)(?:$|\?)/i.test(url)) return 'video';
    if (/\.(jpe?g|png|webp|gif)(?:$|\?)/i.test(url)) return 'image';
    return 'unsupported';
  }
  /** Cover is also media-typed: a video cover must never be fed to the fixed <img id="pd-cover">. */
  function coverKind(project){
    const ext = String(project.coverExtension || '').trim().toLowerCase();
    if (IMAGE_EXT.test(ext)) return 'image';
    if (VIDEO_EXT.test(ext)) return 'video';
    const url = project.coverUrl || '';
    if (/\.(mp4|webm|mov)(?:$|\?)/i.test(url)) return 'video';
    if (/\.(jpe?g|png|webp|gif)(?:$|\?)/i.test(url)) return 'image';
    return 'unknown';
  }
  function showNotFound(){
    notFound.hidden = false;
    content.hidden = true;
    document.title = 'پروژه پیدا نشد | Trio Studio';
  }

  async function load(){
    const slug = slugFromHash();
    if (!slug) return showNotFound();
    let payload = null;
    try {
      if (!apiBase || apiBase.includes('REPLACE-WITH-WORKER')) throw new Error('api unavailable');
      const response = await fetch(apiBase + '/api/public/projects', { method:'GET', headers:{ Accept:'application/json' }, credentials:'omit' });
      if (!response.ok) throw new Error('api ' + response.status);
      payload = await response.json();
      if (!Array.isArray(payload.projects)) throw new Error('bad payload');
    } catch (error) {
      console.error('Project detail load failed:', error);
      return showNotFound();
    }
    const project = payload.projects.find((p) => p.slug === slug || p.id === slug);
    if (!project) return showNotFound();
    render(project);
  }

  function render(project){
    document.title = (project.titleFa || project.titleEn || 'پروژه') + ' | Trio Studio';
    document.getElementById('pd-category').textContent = project.categoryFa || project.categoryEn || '';
    document.getElementById('pd-title-fa').textContent = project.titleFa || project.titleEn || '';
    document.getElementById('pd-title-en').textContent = project.titleEn || '';
    document.getElementById('pd-desc-fa').textContent = project.descriptionFa || '';
    document.getElementById('pd-desc-en').textContent = project.descriptionEn || '';

    const cover = document.getElementById('pd-cover');
    if (project.coverUrl && coverKind(project) === 'image') {
      cover.src = assetUrl(project.coverUrl);
      cover.alt = project.titleFa || 'تصویر پروژه';
      cover.hidden = false;
    } else {
      // Video/unknown/missing cover: the media is shown in the gallery (never duplicate it),
      // and pointing the fixed <img> at an MP4/WebM URL would render a broken image.
      cover.hidden = true;
    }

    /* actions: optional online-site link only (ZIP handled separately later) */
    const actions = document.getElementById('pd-actions');
    actions.replaceChildren();
    if (isSafeSiteUrl(project.siteUrl)) {
      const a = document.createElement('a');
      a.className = 'btn primary';
      a.href = project.siteUrl;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = 'مشاهده وب‌سایت آنلاین';
      actions.append(a);
    }
    if (!actions.children.length) actions.hidden = true;
    else actions.hidden = false;

    const galleryHost = document.getElementById('pd-gallery');
    galleryHost.replaceChildren();
    const gallery = Array.isArray(project.gallery) ? project.gallery.filter((g) => g && g.previewUrl) : [];
    // Lightbox operates over images only; a video before an image must not shift slide indices.
    const imageItems = gallery.filter((item) => mediaKind(item) === 'image');
    if (!gallery.length) galleryHost.hidden = true;
    else {
      galleryHost.hidden = false;
      for (const item of gallery) {
        const kind = mediaKind(item);
        if (kind === 'unsupported') continue; // no broken media element for unknown formats
        const fig = document.createElement('figure');
        fig.className = 'pd-fig';
        if (kind === 'video') {
          const video = document.createElement('video');
          video.src = assetUrl(item.previewUrl);
          video.controls = true;
          video.playsInline = true;
          video.preload = 'metadata';
          video.title = item.caption || project.titleFa || '';
          fig.append(video);
        } else {
          const img = document.createElement('img');
          img.loading = 'lazy';
          img.src = assetUrl(item.previewUrl);
          img.alt = item.caption || project.titleFa || 'تصویر پروژه';
          img.dataset.index = String(imageItems.indexOf(item));
          fig.append(img);
        }
        if (item.caption) {
          const cap = document.createElement('figcaption');
          cap.textContent = item.caption;
          fig.append(cap);
        }
        galleryHost.append(fig);
      }
      if (!galleryHost.children.length) galleryHost.hidden = true;
    }

    notFound.hidden = true;
    content.hidden = false;
    initLightbox(imageItems);
  }

  /* ---------- lightbox: same markup/classes as the homepage lightbox ---------- */
  const lbRoot = document.getElementById('lightbox');
  const lbStage = document.getElementById('lbStage');
  const lbCounter = document.getElementById('lbCounter');
  let lbItems = [];
  let lbIndex = 0;

  function lbRenderSlide(){
    lbStage.replaceChildren();
    const item = lbItems[lbIndex];
    const img = document.createElement('img');
    img.src = assetUrl(item.previewUrl);
    img.alt = item.caption || '';
    lbStage.append(img);
    lbCounter.textContent = (lbIndex + 1) + ' / ' + lbItems.length;
  }
  function lbOpen(){
    if (!lbItems.length) return;
    lbRenderSlide();
    lbRoot.classList.add('open');
    lbRoot.setAttribute('aria-hidden', 'false');
  }
  function lbClose(){
    lbRoot.classList.remove('open');
    lbRoot.setAttribute('aria-hidden', 'true');
  }
  function lbStep(delta){
    if (!lbItems.length) return;
    lbIndex = (lbIndex + delta + lbItems.length) % lbItems.length;
    lbRenderSlide();
  }
  /* Static bindings are registered once; repeated render/load must not duplicate them. */
  document.getElementById('pd-gallery').addEventListener('click', (e) => {
    const img = e.target.closest('.pd-fig img');
    if (img) {
      const at = Number(img.dataset.index || 0);
      if (Number.isFinite(at)) { lbIndex = at; lbOpen(); }
    }
  });
  document.getElementById('lbClose').addEventListener('click', lbClose);
  document.getElementById('lbPrev').addEventListener('click', () => lbStep(-1));
  document.getElementById('lbNext').addEventListener('click', () => lbStep(1));
  lbRoot.addEventListener('click', (e) => { if (e.target === lbRoot) lbClose(); });
  document.addEventListener('keydown', (e) => {
    if (!lbRoot.classList.contains('open')) return;
    if (e.key === 'Escape') lbClose();
    else if (e.key === 'ArrowRight') lbStep(-1);
    else if (e.key === 'ArrowLeft') lbStep(1);
  });

  function initLightbox(items){
    lbItems = items;
    lbIndex = 0;
  }

  load();
  /* Re-run when the hash changes without a page reload (e.g. manual hash edit). */
  window.addEventListener('hashchange', () => load());
})();

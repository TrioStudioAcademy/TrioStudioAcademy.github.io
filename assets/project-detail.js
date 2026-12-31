/* ---------- public project detail page ---------- */
(function(){
  /* Phase 20.19: public project data and media are served statically from this site (GitHub Pages).
     The Worker API remains the admin/D1 backend only; this page never contacts it. */
  const SNAPSHOT_URL = 'data/projects.json?v=20.19';
  const SNAPSHOT_SCHEMA_VERSION = 1;
  const notFound = document.getElementById('pd-notfound');
  const content = document.getElementById('pd-content');
  const errorBox = document.getElementById('pd-error');
  const loadingBox = document.getElementById('pd-loading');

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
  /* ---------- strict static asset path policy (previews, videos, gallery, lightbox, downloads) ----------
     Accepts only site-relative, percent-encoded paths inside known public folders, e.g.
     "Graphic%20images/S0.jpg". Everything else (absolute/protocol-relative URLs, schemes, backslashes,
     literal or encoded traversal, malformed encoding, unknown folders, query/fragment) is rejected.
     URL normalization is used only as a final same-origin/same-directory confirmation. */
  const ASSET_ROOTS = new Set(['Profs', 'Logos', 'Videos', 'Cards', 'Certificate', 'Covers', 'Graphic images', 'PowerPoint']);
  const ASSET_PATH_CHARS = /^[A-Za-z0-9._~%\/-]+$/;
  let siteBase = null;
  try { siteBase = new URL('./', document.baseURI); } catch { /* no base: every asset path is rejected */ }

  /** Returns the absolute same-origin URL for a valid asset path, or null with a reason code. */
  function checkAssetPath(path){
    if (typeof path !== 'string' || !path || path.length > 300) return { url:null, reason:'empty-or-too-long' };
    if (!ASSET_PATH_CHARS.test(path)) return { url:null, reason:'invalid-characters' }; // rejects \, :, ?, #, whitespace
    if (path.startsWith('/')) return { url:null, reason:'absolute-or-protocol-relative' };
    if (/%(2e|2f|5c|00)/i.test(path)) return { url:null, reason:'encoded-separator-or-dot' };
    const segments = path.split('/');
    if (segments.length < 2) return { url:null, reason:'no-folder' };
    const decoded = [];
    for (const segment of segments) {
      if (!segment) return { url:null, reason:'empty-segment' };
      let value;
      try { value = decodeURIComponent(segment); } catch { return { url:null, reason:'malformed-encoding' }; }
      if (value === '.' || value === '..' || /[\/\\\u0000-\u001f]/.test(value)) return { url:null, reason:'traversal' };
      decoded.push(value);
    }
    if (!ASSET_ROOTS.has(decoded[0])) return { url:null, reason:'unknown-folder' };
    if (!siteBase) return { url:null, reason:'no-base' };
    let resolved;
    try { resolved = new URL(path, siteBase); } catch { return { url:null, reason:'unparseable' }; }
    if (resolved.origin !== siteBase.origin || !resolved.pathname.startsWith(siteBase.pathname) || resolved.search || resolved.hash) {
      return { url:null, reason:'outside-site' };
    }
    return { url:resolved.href, reason:'' };
  }
  function assetUrl(path){
    return checkAssetPath(path).url;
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
  /* ---------- downloads: only explicit gallery[].downloads[] entries, never gallery previews ---------- */
  function isSafeDownloadUrl(url){
    const result = checkAssetPath(url);
    if (!result.url) console.warn('Rejected download entry:', result.reason);
    return Boolean(result.url);
  }

  /* ---------- snapshot schema validation (fail closed: a malformed record is an explicit error) ---------- */
  function isText(value){ return typeof value === 'string'; }
  function validateSnapshot(payload){
    const problems = [];
    const fail = (where, why) => problems.push(where + ': ' + why);
    if (!payload || typeof payload !== 'object') throw new Error('snapshot: not an object');
    if (payload.schemaVersion !== SNAPSHOT_SCHEMA_VERSION) throw new Error('snapshot: unsupported schemaVersion ' + String(payload.schemaVersion));
    if (!Array.isArray(payload.projects)) throw new Error('snapshot: projects is not an array');
    payload.projects.forEach((p, i) => {
      const at = 'projects[' + i + ']';
      if (!p || typeof p !== 'object') return fail(at, 'not an object');
      if (!isText(p.slug) || !p.slug || !isText(p.id) || !p.id) fail(at, 'missing id/slug');
      for (const key of ['titleFa', 'titleEn', 'descriptionFa', 'descriptionEn', 'categoryFa', 'categoryEn']) {
        if (p[key] != null && !isText(p[key])) fail(at, key + ' is not text');
      }
      if (p.coverUrl != null && !checkAssetPath(p.coverUrl).url) fail(at, 'coverUrl rejected (' + checkAssetPath(p.coverUrl).reason + ')');
      if (p.siteUrl != null && !isSafeSiteUrl(p.siteUrl)) fail(at, 'siteUrl rejected');
      if (!Array.isArray(p.gallery)) return fail(at, 'gallery is not an array');
      p.gallery.forEach((g, j) => {
        const gat = at + '.gallery[' + j + ']';
        if (!g || typeof g !== 'object') return fail(gat, 'not an object');
        if (!checkAssetPath(g.previewUrl).url) fail(gat, 'previewUrl rejected (' + checkAssetPath(g.previewUrl).reason + ')');
        if (g.caption != null && !isText(g.caption)) fail(gat, 'caption is not text');
        if (!Array.isArray(g.downloads)) return fail(gat, 'downloads is not an array');
        g.downloads.forEach((d, k) => {
          const dat = gat + '.downloads[' + k + ']';
          if (!d || typeof d !== 'object') return fail(dat, 'not an object');
          if (!isText(d.name) || !d.name.trim()) fail(dat, 'missing name');
          if (d.extension != null && !isText(d.extension)) fail(dat, 'extension is not text');
          if (!checkAssetPath(d.url).url) fail(dat, 'url rejected (' + checkAssetPath(d.url).reason + ')');
        });
      });
    });
    if (problems.length) {
      console.error('Project snapshot validation failed:', problems);
      throw new Error('snapshot: ' + problems.length + ' invalid field(s)');
    }
    return payload;
  }
  function collectDownloads(project){
    const out = [];
    const seen = new Set();
    if (!project || !Array.isArray(project.gallery)) return out;
    for (const item of project.gallery) {
      if (!item || !Array.isArray(item.downloads)) continue;
      for (const entry of item.downloads) {
        if (!entry || typeof entry !== 'object') continue;
        if (typeof entry.name !== 'string' || !entry.name.trim()) continue;
        if (!isSafeDownloadUrl(entry.url)) continue;
        if (seen.has(entry.url)) continue; // a file attached to several items is listed once
        seen.add(entry.url);
        out.push({ url: entry.url, name: entry.name.trim(), extension: typeof entry.extension === 'string' ? entry.extension.trim() : '' });
      }
    }
    return out;
  }
  function downloadDisplayName(entry){
    const base = entry.name.replace(/\.[A-Za-z0-9]{1,10}$/, '').replace(/[_\-\s]+/g, ' ').trim();
    return base || entry.name;
  }
  function downloadTypeLabel(entry){
    let ext = entry.extension;
    if (!/^[A-Za-z0-9]{1,10}$/.test(ext)) {
      const match = /\.([A-Za-z0-9]{1,10})$/.exec(entry.name);
      ext = match ? match[1] : '';
    }
    return ext ? ext.toUpperCase() : 'FILE';
  }
  function clearDownloads(){
    const section = document.getElementById('pd-downloads');
    const list = document.getElementById('pd-downloads-list');
    if (list) list.replaceChildren();
    if (section) section.hidden = true;
  }
  function renderDownloads(project){
    const section = document.getElementById('pd-downloads');
    const list = document.getElementById('pd-downloads-list');
    if (!section || !list) return; // older template without the section: never break the rest of the page
    list.replaceChildren();
    const entries = collectDownloads(project);
    for (const entry of entries) {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.className = 'pd-download';
      link.href = assetUrl(entry.url);
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.title = entry.name;
      const name = document.createElement('span');
      name.className = 'pd-download-name';
      name.textContent = downloadDisplayName(entry);
      const type = document.createElement('span');
      type.className = 'pd-download-type';
      type.textContent = downloadTypeLabel(entry);
      link.append(name, type);
      item.append(link);
      list.append(item);
    }
    section.hidden = entries.length === 0;
  }

  function hideStatusBoxes(){
    if (loadingBox) loadingBox.hidden = true;
    if (errorBox) errorBox.hidden = true;
  }
  function showNotFound(){
    hideStatusBoxes();
    clearDownloads();
    notFound.hidden = false;
    content.hidden = true;
    document.title = 'پروژه پیدا نشد | Trio Studio';
  }
  /* Network/server failures are not "project missing": show a loading state, a bounded timeout,
     exactly one retry, and then an explicit error state with a manual retry button. */
  function showLoading(){
    hideStatusBoxes();
    notFound.hidden = true;
    content.hidden = true;
    if (loadingBox) loadingBox.hidden = false;
    document.title = 'در حال بارگذاری | Trio Studio';
  }
  function showLoadError(){
    hideStatusBoxes();
    clearDownloads();
    notFound.hidden = true;
    content.hidden = true;
    if (errorBox) errorBox.hidden = false;
    document.title = 'ارتباط برقرار نشد | Trio Studio';
  }

  const API_TIMEOUT_MS = 12000;
  const RETRY_DELAY_MS = 1200;
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  let loadSeq = 0; // only the newest navigation may update the page

  async function requestProjects(){
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), API_TIMEOUT_MS);
    try {
      const response = await fetch(SNAPSHOT_URL, { method:'GET', headers:{ Accept:'application/json' }, credentials:'omit', signal: controller.signal });
      if (!response.ok) throw new Error('snapshot ' + response.status);
      const payload = await response.json();
      return validateSnapshot(payload);
    } finally {
      clearTimeout(timer);
    }
  }

  async function load(){
    const seq = ++loadSeq;
    const slug = slugFromHash();
    if (!slug) return showNotFound();
    showLoading();
    let payload = null;
    try {
      try {
        payload = await requestProjects();
      } catch (firstError) {
        if (seq !== loadSeq) return;
        await wait(RETRY_DELAY_MS); // one retry covers a transient network/API failure; no loop
        if (seq !== loadSeq) return;
        payload = await requestProjects();
      }
    } catch (error) {
      if (seq !== loadSeq) return;
      console.error('Project detail load failed:', error);
      return showLoadError();
    }
    if (seq !== loadSeq) return; // a newer hashchange superseded this response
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
    if (project.coverUrl && coverKind(project) === 'image' && assetUrl(project.coverUrl)) {
      cover.src = assetUrl(project.coverUrl);
      cover.alt = project.titleFa || 'تصویر پروژه';
      cover.hidden = false;
    } else {
      // Video/unknown/missing cover: the media is shown in the gallery (never duplicate it),
      // and pointing the fixed <img> at an MP4/WebM URL would render a broken image.
      cover.hidden = true;
    }

    /* actions: optional online-site link only (downloadable files are rendered separately below) */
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
    const imageItems = gallery.filter((item) => mediaKind(item) === 'image' && assetUrl(item.previewUrl));
    if (!gallery.length) galleryHost.hidden = true;
    else {
      galleryHost.hidden = false;
      for (const item of gallery) {
        const kind = mediaKind(item);
        if (kind === 'unsupported') continue; // no broken media element for unknown formats
        if (!assetUrl(item.previewUrl)) continue; // unreachable after validateSnapshot; defense in depth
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

    renderDownloads(project);

    hideStatusBoxes();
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

  /* Manual retry after the automatic attempt is exhausted (user-initiated, never a loop). */
  const retryButton = document.getElementById('pd-retry');
  if (retryButton) retryButton.addEventListener('click', () => load());

  /* Image load resilience: a failed image request gets exactly one delayed retry, then is left alone.
     The retry uses a distinct URL (?r=1): re-assigning an identical src to a failed image is answered
     from the document's memory cache in Chromium and never reaches the network. */
  document.addEventListener('error', (e) => {
    const img = e.target;
    if (!img || img.tagName !== 'IMG' || img.dataset.retried === '1') return;
    const src = img.getAttribute('src');
    if (!src) return;
    let resolved;
    try { resolved = new URL(src, location.href); } catch { return; }
    if (resolved.protocol !== 'http:' && resolved.protocol !== 'https:') return;
    img.dataset.retried = '1';
    setTimeout(() => { img.src = src + (src.includes('?') ? '&' : '?') + 'r=1'; }, 1500);
  }, true);

  function initLightbox(items){
    lbItems = items;
    lbIndex = 0;
  }

  load();
  /* Re-run when the hash changes without a page reload (e.g. manual hash edit). */
  window.addEventListener('hashchange', () => load());
})();

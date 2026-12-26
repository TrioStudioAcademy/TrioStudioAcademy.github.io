/* ---------- language handling ---------- */
const htmlEl = document.documentElement;
const langBtn = document.getElementById('langToggle');
const langLabel = document.getElementById('langLabel');

const typeStringsFA = ["Web Design & Development","Business Card Design","Smart NFC Card Production","Logo & Branding Design","Certificate Design","AI Video Production","Photo & Video Editing","ICDL Training & Support"];
const typeStringsEN = typeStringsFA;

function setLang(lang){
  if(lang==='en'){
    htmlEl.setAttribute('lang','en');
    htmlEl.setAttribute('dir','ltr');
    langLabel.textContent = 'FA';
  } else {
    htmlEl.setAttribute('lang','fa');
    htmlEl.setAttribute('dir','rtl');
    langLabel.textContent = 'EN';
  }
  document.querySelectorAll('.form-card label[data-en]').forEach(el=>{
    el.style.display = lang==='en' ? 'block' : 'none';
  });
  document.querySelectorAll('.form-card label[data-fa]').forEach(el=>{
    el.style.display = lang==='en' ? 'none' : 'block';
  });
  document.querySelectorAll('.form-note[data-en]').forEach(el=> el.style.display = lang==='en' ? 'block':'none');
  document.querySelectorAll('.form-note[data-fa]').forEach(el=> el.style.display = lang==='en' ? 'none':'block');

  /* explicit enforcement so fa/en text can never render at once, regardless of CSS timing */
  document.querySelectorAll('[data-fa]:not(.form-card label):not(.form-note)').forEach(el=>{
    el.style.display = lang==='fa' ? '' : 'none';
  });
  document.querySelectorAll('[data-en]:not(.form-card label):not(.form-note)').forEach(el=>{
    el.style.display = lang==='en' ? '' : 'none';
  });
}
let currentLang = 'fa';
setLang(currentLang);
langBtn.addEventListener('click', ()=>{
  currentLang = currentLang==='fa' ? 'en' : 'fa';
  setLang(currentLang);
});

/* ---------- typing effect ---------- */
const typeTarget = document.getElementById('typeTarget');
let tIndex=0, cIndex=0, deleting=false;
function tick(){
  const list = typeStringsFA;
  const word = list[tIndex];
  if(!deleting){
    cIndex++;
    typeTarget.textContent = word.slice(0,cIndex);
    if(cIndex===word.length){ deleting=true; setTimeout(tick,1400); return; }
  } else {
    cIndex--;
    typeTarget.textContent = word.slice(0,cIndex);
    if(cIndex===0){ deleting=false; tIndex=(tIndex+1)%list.length; }
  }
  setTimeout(tick, deleting? 35:70);
}
tick();

/* ---------- navbar scroll ---------- */
const nav = document.getElementById('siteNav');
window.addEventListener('scroll', ()=>{
  nav.classList.toggle('scrolled', window.scrollY>40);
},{passive:true});

/* ---------- mobile menu ---------- */
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');
function closeMobileMenu(){
  burger.classList.remove('open');
  navLinks.classList.remove('open');
}
burger.addEventListener('click', ()=>{
  burger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

/* ---------- Apple-like inertial smooth scroll ----------
   Intercepts wheel/keyboard input and drives window scroll through a
   requestAnimationFrame loop with exponential (lerp) easing, giving the
   heavy, weighted "glide" feel of Apple product pages while remaining
   fully native-scroll based (so anchors, IntersectionObserver reveals,
   the fixed nav, etc. keep working untouched). Touch devices and
   prefers-reduced-motion fall back to plain native smooth scrolling,
   since OS-level touch momentum already feels right there and forcing
   our own inertia on top of it only fights the browser. */
const SmoothScroll = (function(){
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

  if(reduceMotion || isCoarsePointer){
    return {
      setTarget(y){ window.scrollTo({ top:y, behavior: reduceMotion ? 'auto' : 'smooth' }); },
      refresh(){}
    };
  }

  const EASE = 0.085;          // 0..1 — lower = heavier/more inertia, higher = snappier
  const WHEEL_LINE_PX = 18;    // px-per-line fallback for line-mode wheel events
  const MAX_STEP_PX = 140;     // clamps a single wheel tick so trackpad flicks stay controllable

  let current = window.scrollY;
  let target = window.scrollY;
  let raf = null;

  const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const clamp = (v) => Math.min(maxScroll(), Math.max(0, v));

  function tick(){
    current += (target - current) * EASE;
    if(Math.abs(target - current) < 0.4){
      current = target;
      window.scrollTo(0, current);
      raf = null;
      return;
    }
    window.scrollTo(0, current);
    raf = requestAnimationFrame(tick);
  }
  function kick(){ if(!raf) raf = requestAnimationFrame(tick); }

  window.addEventListener('wheel', function(e){
    // let pinch-zoom / modifier-scroll pass through untouched
    if(e.ctrlKey || e.metaKey) return;
    e.preventDefault();
    let dy = e.deltaY;
    if(e.deltaMode === 1) dy *= WHEEL_LINE_PX;
    else if(e.deltaMode === 2) dy *= window.innerHeight;
    dy = Math.max(-MAX_STEP_PX, Math.min(MAX_STEP_PX, dy));
    target = clamp(target + dy);
    kick();
  }, { passive:false });

  window.addEventListener('keydown', function(e){
    const tag = document.activeElement && document.activeElement.tagName;
    if(tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    const page = window.innerHeight * 0.85;
    let dy = null;
    switch(e.key){
      case 'PageDown': dy = page; break;
      case 'PageUp': dy = -page; break;
      case ' ': dy = e.shiftKey ? -page : page; break;
      case 'ArrowDown': dy = 80; break;
      case 'ArrowUp': dy = -80; break;
      case 'Home': target = 0; e.preventDefault(); kick(); return;
      case 'End': target = maxScroll(); e.preventDefault(); kick(); return;
      default: return;
    }
    e.preventDefault();
    target = clamp(target + dy);
    kick();
  }, { passive:false });

  window.addEventListener('resize', function(){
    target = clamp(target);
    current = clamp(current);
  }, { passive:true });

  return {
    setTarget(y){ target = clamp(y); kick(); },
    refresh(){ target = clamp(target); current = clamp(current); }
  };
})();

/* ---------- smooth in-page navigation (prevents the browser/webview from
   treating fragment links as external navigation) ---------- */
function smoothScrollTo(hash){
  const target = document.querySelector(hash);
  if(!target) return;
  const offset = nav.offsetHeight + 12;
  const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
  SmoothScroll.setTarget(top);
}
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', function(e){
    const hash = this.getAttribute('href');
    if(!hash || hash === '#') return;
    e.preventDefault();
    const menuWasOpen = navLinks.classList.contains('open');
    if(menuWasOpen) closeMobileMenu();
    setTimeout(()=> smoothScrollTo(hash), menuWasOpen ? 320 : 0);
  });
});

/* ---------- skill cards jump to Projects ---------- */
document.querySelectorAll('#skillsWrap .skill-card').forEach(card=>{
  card.setAttribute('tabindex','0');
  card.setAttribute('role','link');
  card.setAttribute('aria-label','Go to Projects');
  const goToProjects = ()=> smoothScrollTo('#projects');
  card.addEventListener('click', goToProjects);
  card.addEventListener('keydown', function(e){
    if(e.key === 'Enter' || e.key === ' '){
      e.preventDefault();
      goToProjects();
    }
  });
});

/* ---------- reveal on scroll ---------- */
// The CSS hidden state (.js .reveal) activates only after the observer is
// constructed successfully. If this script never runs, throws earlier, or
// IntersectionObserver is unavailable, .reveal elements stay visible.
let io = null;
try {
  if (typeof IntersectionObserver !== 'function') throw new Error('IntersectionObserver unavailable');
  io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add('in');
        if(e.target.id==='skillsWrap'){
          e.target.querySelectorAll('.bar').forEach(b=>{
            b.querySelector('i').style.width = b.dataset.level + '%';
          });
        }
        io.unobserve(e.target);
        setTimeout(()=> SmoothScroll.refresh(), 400);
      }
    });
  },{threshold:0.15});
  // Reaching this point means the reveal system initialized successfully.
  document.documentElement.classList.add('js');
  document.querySelectorAll('.reveal').forEach(el=> io.observe(el));
} catch(err){
  io = null;
  document.documentElement.classList.remove('js'); // guarantee visibility on any init failure
}
window.addEventListener('trio:projects-updated', ()=>{
  if(!io) return;
  document.querySelectorAll('.projects-grid .reveal:not(.in)').forEach(el=> io.observe(el));
});
window.addEventListener('load', ()=> SmoothScroll.refresh());

/* ---------- hero video deferred activation ----------
   The markup carries no src/autoplay, so nothing downloads during HTML
   parsing. Sources are attached after the load event (initial content has
   had its chance), then play() is attempted; autoplay rejection or load
   failure is ignored and the glowing .core circle simply stays static. */
(function(){
  const heroVideo = document.querySelector('video[data-hero-video]');
  if(!heroVideo) return;
  function activateHeroVideo(){
    try{
      heroVideo.querySelectorAll('source[data-src]').forEach(source=>{
        source.src = source.dataset.src;
      });
      heroVideo.load();
      const attempt = heroVideo.play();
      if(attempt && typeof attempt.catch === 'function') attempt.catch(()=>{});
    }catch(e){ /* video must never block the page */ }
  }
  if(document.readyState === 'complete') activateHeroVideo();
  else window.addEventListener('load', activateHeroVideo, {once:true});
})();

/* ---------- animated stat counters ---------- */
(function(){
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function animateCounter(el){
    const target = parseInt(el.dataset.countTo, 10) || 0;
    const duration = parseInt(el.dataset.countDuration, 10) || 2000;
    if(reduceMotion){ el.textContent = target + '+'; return; }
    const start = performance.now();
    function tick(now){
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(eased * target);
      el.textContent = value + '+';
      if(progress < 1){ requestAnimationFrame(tick); }
      else { el.textContent = target + '+'; }
    }
    requestAnimationFrame(tick);
  }
  const counterIO = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        animateCounter(e.target);
        counterIO.unobserve(e.target);
      }
    });
  },{threshold:0.4});
  document.querySelectorAll('.counter[data-count-to]').forEach(el=> counterIO.observe(el));
})();

/* ---------- contact form (direct AJAX submit to Formspree, no reCAPTCHA) ---------- */
(function(){
  const form = document.getElementById('contactForm');
  const statusBox = document.getElementById('formStatus');

  const MESSAGES = {
    success: { fa: 'پیام شما با موفقیت ارسال شد. به‌زودی پاسخ می‌دهیم.', en: 'Your message was sent successfully. We\'ll get back to you soon.' },
    error:   { fa: 'ارسال پیام با خطا مواجه شد. لطفاً دوباره تلاش کنید یا مستقیماً ایمیل بزنید.', en: 'Something went wrong sending your message. Please try again or email us directly.' }
  };

  function showStatus(type, msgKey){
    const text = MESSAGES[msgKey][currentLang] || MESSAGES[msgKey].fa;
    const icon = msgKey === 'success' ? 'fa-circle-check' : 'fa-circle-exclamation';
    statusBox.innerHTML = `<i class="fa-solid ${icon}"></i><span>${text}</span>`;
    statusBox.className = 'form-status show ' + type;
  }
  function hideStatus(){
    statusBox.className = 'form-status';
    statusBox.innerHTML = '';
  }

  form.addEventListener('submit', function(e){
    e.preventDefault();
    hideStatus();

    const btn = this.querySelector('button[type="submit"]');
    if(btn.disabled) return; /* prevents double-submit while a request is already in flight */
    const original = btn.innerHTML;
    btn.disabled = true;
    btn.classList.add('btn-loading');
    btn.innerHTML = `<span class="btn-spinner"></span><span>${currentLang==='fa' ? 'در حال ارسال...' : 'Sending...'}</span>`;

    const restoreButton = () => {
      btn.disabled = false;
      btn.classList.remove('btn-loading');
      btn.innerHTML = original;
    };

    const formData = new FormData(form);

    fetch(form.action, {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: formData
    })
    .then((response) => {
      if(response.ok){
        showStatus('success', 'success');
        form.reset();
      } else {
        showStatus('error', 'error');
      }
    })
    .catch(()=>{
      showStatus('error', 'error');
    })
    .finally(restoreButton);
  });
})();

/* ---------- page-wide particle constellation canvas ---------- */
(function(){
  const canvas = document.getElementById('hero-canvas');
  const ctx = canvas.getContext('2d');
  let w,h,particles=[];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function resize(){
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  function init(){
    resize();
    const count = Math.min(70, Math.floor(w/22));
    particles = Array.from({length:count},()=>({
      x:Math.random()*w, y:Math.random()*h,
      vx:(Math.random()-.5)*.35, vy:(Math.random()-.5)*.35, r:Math.random()*1.6+.6
    }));
  }
  function draw(){
    ctx.clearRect(0,0,w,h);
    for(let p of particles){
      p.x+=p.vx; p.y+=p.vy;
      if(p.x<0||p.x>w) p.vx*=-1;
      if(p.y<0||p.y>h) p.vy*=-1;
      ctx.beginPath();
      ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle='rgba(150,215,180,.6)';
      ctx.fill();
    }
    for(let i=0;i<particles.length;i++){
      for(let j=i+1;j<particles.length;j++){
        const a=particles[i], b=particles[j];
        const d = Math.hypot(a.x-b.x,a.y-b.y);
        if(d<120){
          ctx.beginPath();
          ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y);
          ctx.strokeStyle = `rgba(212,175,55,${(1-d/120)*.2})`;
          ctx.lineWidth=1;
          ctx.stroke();
        }
      }
    }
    if(rafPending) rafId = requestAnimationFrame(draw);
  }
  /* Pause the loop while the tab is hidden; resume exactly one loop on return. */
  let rafId = 0, rafPending = false;
  function startLoop(){
    if(rafPending || reduceMotion || document.hidden) return;
    rafPending = true;
    rafId = requestAnimationFrame(draw);
  }
  function stopLoop(){
    rafPending = false;
    cancelAnimationFrame(rafId);
  }
  document.addEventListener('visibilitychange', ()=>{
    if(document.hidden) stopLoop(); else startLoop();
  });
  window.addEventListener('resize', ()=>{ init(); if(!rafPending) startLoop(); },{passive:true});
  init();
  startLoop();
})();

/* ---------- portfolio hover-scrub preview ---------- */
(function(){
  const canHover = window.matchMedia('(hover:hover) and (pointer:fine)').matches;

  function activateVideo(video){
    if(!video || video.dataset.srcLoaded === '1') return;
    const path = video.dataset.src;
    if(!path) return;

    video.dataset.srcLoaded = '1';
    video.preload = 'metadata';
    video.loop = true;

    video.addEventListener('loadeddata', ()=>{
      try{ video.currentTime = 0.1; }catch(e){}
    }, {once:true});

    video.src = path;
    video.load();
  }

  function activateImage(image){
    if(!image || image.dataset.srcLoaded === '1') return;
    const path = image.dataset.src;
    if(!path) return;

    image.dataset.srcLoaded = '1';
    image.src = path;
  }
  const cardObserver = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(!entry.isIntersecting) return;

      const container = entry.target;
      const firstImage = container.querySelector('img.scrub-layer[data-src]');
      const firstVideo = container.querySelector('video[data-src]');
      // Touch devices never get scrub layers built; keep this guard so a scroll
      // can only activate the poster video there, never a full-size image.
      if(firstImage && canHover) activateImage(firstImage);
      if(firstVideo) activateVideo(firstVideo);

      cardObserver.unobserve(container);
    });
  }, {rootMargin:'250px 0px', threshold:0.01});

  function fileIsVideo(path){ return /\.(mp4|webm|mov)$/i.test(path); }

  function buildScrubber(container){
    const paths = container.dataset.scrub.split('|').map(s=>s.trim()).filter(Boolean);
    if(paths.length < 2) return;

    container.innerHTML = '';

    const layers = paths.map((path, i)=>{
      let el;

      if(fileIsVideo(path)){
        el = document.createElement('video');
        el.dataset.src = path;
        el.muted = true;
        el.playsInline = true;
        el.preload = 'none';
      } else {
        el = document.createElement('img');
        el.dataset.src = path;
        el.alt = container.parentElement.querySelector('h4[data-fa]')?.textContent || 'Project preview';
      }

      el.className = 'scrub-layer' + (i===0 ? ' active' : '');
      container.appendChild(el);
      return el;
    });

    let activeIndex = 0;
    let activeVideo = null;

    function setActive(idx){
      if(idx === activeIndex) return;

      layers[activeIndex].classList.remove('active');
      layers[idx].classList.add('active');
      activeIndex = idx;

      if(layers[idx].tagName === 'VIDEO'){
        if(activeVideo && activeVideo !== layers[idx]){ try{ activeVideo.pause(); }catch(e){} }
        activateVideo(layers[idx]);
        // Play only from a pointer-gesture path; promise guards autoplay-policy rejections.
        layers[idx].play().catch(()=>{});
        activeVideo = layers[idx];
      } else if(layers[idx].tagName === 'IMG'){
        if(activeVideo){ try{ activeVideo.pause(); }catch(e){} activeVideo = null; }
        activateImage(layers[idx]);
      }
    }

    container.addEventListener('mousemove', (e)=>{
      const rect = container.getBoundingClientRect();
      if(!rect.width) return;

      const relX = (e.clientX - rect.left) / rect.width;
      const idx = Math.min(layers.length - 1, Math.max(0, Math.floor(relX * layers.length)));
      setActive(idx);
    });

    container.addEventListener('mouseleave', ()=>{
      if(activeVideo){ try{ activeVideo.pause(); }catch(e){} activeVideo = null; }
      if(activeIndex === 0) return;
      layers[activeIndex].classList.remove('active');
      layers[0].classList.add('active');
      activeIndex = 0;
    });
  }

  function initScrubbers(){
    document.querySelectorAll('.pimg[data-scrub]:not([data-scrub-ready])').forEach(el=>{
      el.dataset.scrubReady = '1';

      if(canHover){
        buildScrubber(el);
      }

      cardObserver.observe(el);
    });
  }

  window.addEventListener('trio:projects-updated', initScrubbers);
  initScrubbers();
})();

/* ---------- image load resilience ---------- */
// A failed image request (transient network/API hiccup) gets exactly one delayed retry, then is left alone.
// The retry uses a distinct URL (?r=1): re-assigning an identical src to a failed image is answered
// from the document's memory cache in Chromium and never reaches the network.
(function(){
  document.addEventListener('error', (e)=>{
    const img = e.target;
    if(!img || img.tagName !== 'IMG' || img.dataset.retried === '1') return;
    const src = img.getAttribute('src');
    if(!src) return;
    let resolved;
    try{ resolved = new URL(src, location.href); }catch{ return; }
    if(resolved.protocol !== 'http:' && resolved.protocol !== 'https:') return;
    img.dataset.retried = '1';
    setTimeout(()=>{ img.src = src + (src.includes('?') ? '&' : '?') + 'r=1'; }, 1500);
  }, true);
})();

/* ---------- portfolio lightbox gallery ---------- */
(function(){
  const modal = document.getElementById('lightbox');
  const stage = document.getElementById('lbStage');
  const counter = document.getElementById('lbCounter');
  const btnPrev = document.getElementById('lbPrev');
  const btnNext = document.getElementById('lbNext');
  const btnClose = document.getElementById('lbClose');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let items = [];
  let index = 0;
  let animating = false;

  function fileType(path){
    const ext = path.split('.').pop().toLowerCase();
    if(['jpg','jpeg','png','webp','gif'].includes(ext)) return 'image';
    if(['mp4','webm','mov'].includes(ext)) return 'video';
    if(ext === 'pdf') return 'pdf';
    return 'other';
  }

  function slideContent(idx){
    const raw = items[idx];
    const [main, ...links] = raw.split('::');
    const type = fileType(main);
    if(type === 'image' && links.length){
      /* image preview paired with one or more download links (PDF and/or PowerPoint) */
      const buttons = links.map(link=>{
        const ext = link.split('.').pop().toLowerCase();
        const fname = link.split('/').pop();
        if(ext === 'pptx' || ext === 'ppt'){
          return `<a class="btn btn-primary btn-sm" href="${link}" download="${fname}">
            <i class="fa-solid fa-file-powerpoint"></i><span data-fa>دانلود PowerPoint</span><span data-en>Download PowerPoint</span>
          </a>`;
        }
        if(ext === 'pdf'){
          return `<a class="btn btn-primary btn-sm" href="${link}" target="_blank" rel="noopener noreferrer">
            <i class="fa-solid fa-file-pdf"></i><span data-fa>مشاهده / دانلود PDF</span><span data-en>View / Download PDF</span>
          </a>`;
        }
        const icon = ['doc','docx','odt'].includes(ext) ? 'fa-file-word' : (['xls','xlsx','ods','csv'].includes(ext) ? 'fa-file-excel' : (['zip','7z','tar','apk'].includes(ext) ? 'fa-file-zipper' : 'fa-file-arrow-down'));
        return `<a class="btn btn-primary btn-sm" href="${link}" download="${fname}">
          <i class="fa-solid ${icon}"></i><span data-fa>دانلود فایل</span><span data-en>Download file</span>
        </a>`;
      }).join('');
      return `<div class="lb-pdf-preview">
        <img src="${main}" alt="پیش‌نمایش فایل">
        <div class="lb-dl-group">${buttons}</div></div>`;
    } else if(type === 'image'){
      const filename = main.split('/').pop();
      return `<div class="lb-pdf-preview">
        <img src="${main}" alt="نمونه کار">
        <a class="btn btn-primary btn-sm lb-pdf-dl" href="${main}" download="${filename}">
          <i class="fa-solid fa-download"></i><span data-fa>دانلود عکس</span><span data-en>Download Image</span>
        </a></div>`;
    } else if(type === 'video'){
      const filename = main.split('/').pop();
      return `<div class="lb-video-wrap">
        <video src="${main}" controls autoplay playsinline></video>
        <a class="btn btn-primary btn-sm" href="${main}" download="${filename}">
          <i class="fa-solid fa-download"></i><span data-fa>دانلود ویدیو</span><span data-en>Download Video</span>
        </a></div>`;
    } else if(type === 'pdf'){
      return `<div class="lb-pdf"><i class="fa-solid fa-file-pdf"></i>
        <a class="btn btn-primary btn-sm" href="${main}" target="_blank" rel="noopener noreferrer">
          <span data-fa>مشاهده / دانلود PDF</span><span data-en>View / Download PDF</span>
        </a></div>`;
    }
    const filename = main.split('/').pop();
    const ext = filename.includes('.') ? filename.split('.').pop().toLowerCase() : 'file';
    const icon = ['ppt','pptx'].includes(ext) ? 'fa-file-powerpoint' : (['doc','docx','odt'].includes(ext) ? 'fa-file-word' : (['xls','xlsx','ods','csv'].includes(ext) ? 'fa-file-excel' : (['zip','7z','tar','apk'].includes(ext) ? 'fa-file-zipper' : 'fa-file-arrow-down')));
    return `<div class="lb-pdf"><i class="fa-solid ${icon}"></i><a class="btn btn-primary btn-sm" href="${main}" download="${filename}"><span data-fa>دانلود فایل (${ext.toUpperCase()})</span><span data-en>Download file (${ext.toUpperCase()})</span></a></div>`;
  }

  function stopSlideMedia(root){
    if(!root) return;
    root.querySelectorAll('video').forEach(video=>{
      video.pause();
      video.removeAttribute('src');
      video.querySelectorAll('source').forEach(source=>source.removeAttribute('src'));
      video.load();
    });
  }

  function createSlide(idx){
    const slide = document.createElement('div');
    slide.className = 'lb-slide';
    slide.innerHTML = slideContent(idx);

    slide.querySelectorAll('video').forEach(video=>{
      video.addEventListener('error', ()=>{
        const message = document.createElement('p');
        message.className = 'lb-media-error';
        message.innerHTML = '<span data-fa>بارگیری ویدئو ناموفق بود. لطفاً بعداً دوباره تلاش کنید.</span><span data-en>Video could not be loaded. Please try again later.</span>';
        video.replaceWith(message);
        setLang(currentLang);
      }, {once:true});
    });

    return slide;
  }

  function updateChrome(){
    counter.textContent = `${index+1} / ${items.length}`;
    btnPrev.disabled = items.length < 2;
    btnNext.disabled = items.length < 2;
  }

  /* Initial mount for a freshly opened item — no transition, appears instantly stable. */
  function render(){
    stopSlideMedia(stage);
    stage.innerHTML = '';
    stage.appendChild(createSlide(index));
    updateChrome();
    setLang(currentLang);
  }

  /* Navigating between items — smooth directional slide + fade.
     dir = 1 (Next: exits left, enters from right) or -1 (Previous: exits right, enters from left). */
  function step(dir){
    if(items.length < 2 || animating) return;
    const oldSlide = stage.querySelector('.lb-slide');
    stopSlideMedia(oldSlide);
    index = (index + dir + items.length) % items.length;
    updateChrome();

    if(reduceMotion || !oldSlide){
      render();
      return;
    }

    animating = true;
    const newSlide = createSlide(index);
    newSlide.style.transform = `translateX(${dir*100}%)`;
    newSlide.style.opacity = '0';
    stage.appendChild(newSlide);
    setLang(currentLang);

    /* force a reflow so the starting position is committed before we animate to the target */
    void newSlide.offsetWidth;

    requestAnimationFrame(()=>{
      oldSlide.style.transform = `translateX(${-dir*100}%)`;
      oldSlide.style.opacity = '0';
      newSlide.style.transform = 'translateX(0)';
      newSlide.style.opacity = '1';
    });

    let finished = false;
    function finish(){
      if(finished) return;
      finished = true;
      oldSlide.remove();
      newSlide.style.transform = '';
      newSlide.style.opacity = '';
      animating = false;
    }
    newSlide.addEventListener('transitionend', finish, {once:true});
    setTimeout(finish, 720); /* safety fallback in case transitionend doesn't fire */
  }

  function openLightbox(fileList){
    items = fileList.split('|').map(s=>s.trim()).filter(Boolean);
    if(!items.length) return;
    index = 0;
    animating = false;
    render();
    modal.classList.add('open');
    modal.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox(){
    stopSlideMedia(stage);
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden','true');
    stage.innerHTML = '';
    animating = false;
    document.body.style.overflow = '';
  }

  /* Event delegation also supports project cards hydrated from the API after page load. */
  const projectsGrid = document.querySelector('.projects-grid');
  if(projectsGrid){
    projectsGrid.addEventListener('click', function(e){
      const trigger = e.target.closest('[data-gallery]');
      if(!trigger || !projectsGrid.contains(trigger)) return;
      e.preventDefault();
      openLightbox(trigger.dataset.gallery || '');
    });
  }
  btnPrev.addEventListener('click', ()=> step(-1));
  btnNext.addEventListener('click', ()=> step(1));
  btnClose.addEventListener('click', closeLightbox);
  /* Closing is only allowed via the explicit close (X) button — clicking
     the backdrop/empty area intentionally does nothing. */
  document.addEventListener('keydown', (e)=>{
    if(!modal.classList.contains('open')) return;
    if(e.key === 'Escape') closeLightbox();
    if(e.key === 'ArrowLeft') step(document.documentElement.getAttribute('dir')==='ltr' ? 1 : -1);
    if(e.key === 'ArrowRight') step(document.documentElement.getAttribute('dir')==='ltr' ? -1 : 1);
  });
})();

/* ---------- soft glowing cursor trail (desktop pointers only) ---------- */
(function(){
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduceMotion) return;

  const canvas = document.createElement('canvas');
  canvas.id = 'cursor-trail';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  /* two-tone trail: the fresh end (near the cursor) and the fading tail
     are two different brand colors — emerald and gold — and which end
     carries which color slowly swaps back and forth every 2s, so you
     get "green head / gold tail" one moment and the reverse the next */
  const EMERALD = {r:52,g:211,b:153};   /* #34d399 */
  const GOLD    = {r:212,g:175,b:55};   /* #d4af37 */
  function lerpRGB(c1,c2,t){
    return { r:c1.r+(c2.r-c1.r)*t, g:c1.g+(c2.g-c1.g)*t, b:c1.b+(c2.b-c1.b)*t };
  }
  function rgbStr(c){ return `${Math.round(c.r)},${Math.round(c.g)},${Math.round(c.b)}`; }

  let w,h, points = [];
  function resize(){ w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; }
  resize();
  window.addEventListener('resize', resize, {passive:true});

  let lastX = null, lastY = null;
  window.addEventListener('pointermove', (e)=>{
    if(lastX !== null && Math.hypot(e.clientX-lastX, e.clientY-lastY) < 5) return;
    lastX = e.clientX; lastY = e.clientY;
    points.push({ x:e.clientX, y:e.clientY, born:performance.now() });
    if(points.length > 46) points.shift();
  }, {passive:true});

  const maxLife = 850;     /* ms a single trail point stays visible */
  const swapPeriod = 4000; /* ms for a full back-and-forth — each direction takes 2s */
  function draw(now){
    ctx.clearRect(0,0,w,h);
    /* 0..1, smoothly oscillating — which color sits at the head right now */
    const swap = (Math.sin((now/swapPeriod)*Math.PI*2 - Math.PI/2) + 1) / 2;
    const headC = lerpRGB(EMERALD, GOLD, swap);
    const tailC = lerpRGB(GOLD, EMERALD, swap);
    points = points.filter(p => now - p.born < maxLife);
    for(const p of points){
      const age = (now - p.born) / maxLife; /* 0 = head/fresh, 1 = tail/about to fade */
      const color = rgbStr(lerpRGB(headC, tailC, age));
      const alpha = (1 - age) * 0.4;
      const radius = 34 + age * 30;
      const grad = ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,radius);
      grad.addColorStop(0, `rgba(${color},${alpha})`);
      grad.addColorStop(1, `rgba(${color},0)`);
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(p.x,p.y,radius,0,Math.PI*2);
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
})();

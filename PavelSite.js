// PavelSite.js - FULL FIXED CLEAN URL VERSION
document.addEventListener("DOMContentLoaded", function () {
  // === DOM Elements ===
  var carouselInner = document.querySelector('.carousel-inner');
  var slides = document.querySelectorAll('.carousel-slide');
  var btnPrev = document.querySelector('.btn.prev');
  var btnNext = document.querySelector('.btn.next');
  var menuBtn = document.getElementById('menuBtn');
  var menuIcon = document.getElementById("menuIcon");
  var menuOverlay = document.getElementById('menuOverlay');
  var projectButtons = document.querySelectorAll('.project-thumb');
  var titleEl = document.getElementById('carousel-title');
  var switchImages = document.querySelectorAll('.switch-img');
  var aboutBtn = document.getElementById('aboutBtn');
  var overlay = document.getElementById('overlay');
  var aboutModal = document.getElementById('aboutModal');
  var closeBtn = document.querySelector('.close-btn');
  var progressBar = document.querySelector('.progress-bar');
  var projectGrid = document.querySelector('.project-grid');
  var aboutOverlay = document.getElementById("aboutOverlay");
  var aboutIcon = document.getElementById("aboutIcon");
  var aboutItems = document.querySelectorAll("#aboutOverlay .about-item");

  var currentIndex = 0;
  var switchIndex = 0;
  var menuOpen = false;
  var originalTitle = titleEl ? titleEl.textContent : '';

  // === Get current project ID (CLEAN URL FIX) ===
function getCurrentProjectId() {
  if (typeof projectIds === 'undefined') return null;
  
  // Get current path and clean it
  var path = window.location.pathname.replace(/^\/|\/$/g, '');
  if (path === '') path = 'pxp'; // default project
  
  console.log('Looking for project:', path); // Debug
  
  // First try exact match (clean URL)
  var id = projectIds[path];
  
  // If not found, try without .html extension
  if (id === undefined && path.endsWith('.html')) {
    var cleanPath = path.replace('.html', '');
    id = projectIds[cleanPath];
    console.log('Trying without .html:', cleanPath, 'found:', id);
  }
  
  // If still not found, try adding .html extension
  if (id === undefined && !path.endsWith('.html')) {
    var htmlPath = path + '.html';
    id = projectIds[htmlPath];
    console.log('Trying with .html:', htmlPath, 'found:', id);
  }
  
  console.log('Final project ID:', id);
  return id !== undefined ? id : null;
}
	
	

function navigateTo(page) {
  if (!page) return;
  var cleanPage = page.replace(/\.html$/, '');
  // Resolve against current directory, so it works on any subpath or custom domain
  var baseUrl = new URL('.', window.location.href).href;
  if (cleanPage === 'pxp' || cleanPage === 'index') {
    window.location.href = baseUrl;      // e.g. /portfolio/
  } else {
    window.location.href = baseUrl + cleanPage;
  }
}

  function getCurrentProjectNav() {
    var id = getCurrentProjectId();
    return id !== null ? projectNavigation[id] : null;
  }

  function updateProgressBar() {
    if (!progressBar) return;
    var id = getCurrentProjectId();
    if (id !== null && id !== undefined) {
      var percent = ((id + 1) / totalProjects) * 100;
      progressBar.style.width = percent + '%';
    }
  }

  function setupNavigationButtons() {
    var nav = getCurrentProjectNav();
    if (btnNext && nav && nav.next) btnNext.onclick = function(){ navigateTo(nav.next); };
    if (btnPrev && nav && nav.prev) btnPrev.onclick = function(){ navigateTo(nav.prev); };
  }

  // === Multi-page swipe ===
  function setupSwipeNavigation() {
    var startX = 0, swipeActive=false;
    document.addEventListener('touchstart', e => { startX=e.touches[0].clientX; swipeActive=true; }, {passive:true});
    document.addEventListener('touchmove', e => {
      if(!swipeActive) return;
      var diffX = startX - e.touches[0].clientX;
      if(Math.abs(diffX)>10) e.preventDefault();
    }, {passive:false});
    document.addEventListener('touchend', e => {
      if(!swipeActive) return; swipeActive=false;
      var diffX = startX - e.changedTouches[0].clientX;
      var nav = getCurrentProjectNav();
      if(Math.abs(diffX)>100){
        if(diffX>0 && nav && nav.next) navigateTo(nav.next);
        else if(diffX<0 && nav && nav.prev) navigateTo(nav.prev);
      }
    }, {passive:true});
  }

  // === Trackpad multi-page ===
  function setupTrackpadNavigation() {
    var active=false;
    document.addEventListener('wheel', e => {
      if(active) return;
      var nav = getCurrentProjectNav();
      if(Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX)>25){
        e.preventDefault(); active=true;
        if(e.deltaX>0 && nav && nav.next) navigateTo(nav.next);
        else if(e.deltaX<0 && nav && nav.prev) navigateTo(nav.prev);
        setTimeout(()=>active=false, 500);
      }
    }, {passive:false});
  }

  function initMultiPageNavigation() {
    updateProgressBar();
    setupNavigationButtons();
    setupSwipeNavigation();
    setupTrackpadNavigation();
  }

  // === Carousel helpers ===
  var canSwipe=true;
  function updateCarouselProgressBar(idx){
    if(progressBar) progressBar.style.width=((idx+1)/slides.length*100)+'%';
  }

  function showSlide(idx){
    if(!slides.length) return;
    for(var i=0;i<slides.length;i++){
      slides[i].style.display=i===idx?'block':'none';
      var imgs=slides[i].querySelectorAll('.together,.together2');
      for(var j=0;j<imgs.length;j++){
        imgs[j].classList.remove('reveal-animate'); void imgs[j].offsetWidth;
        if(i===idx) imgs[j].classList.add('reveal-animate');
      }
    }
    currentIndex=idx; updateCarouselProgressBar(idx);
  }

  function nextSlide(){ if(!canSwipe||!slides.length) return; canSwipe=false; showSlide((currentIndex+1)%slides.length); setTimeout(()=>canSwipe=true,400); }
  function prevSlide(){ if(!canSwipe||!slides.length) return; canSwipe=false; showSlide((currentIndex-1+slides.length)%slides.length); setTimeout(()=>canSwipe=true,400); }
  function triggerHeroAnimations(){
    var imgs=document.querySelectorAll('.together,.together2'); for(var i=0;i<imgs.length;i++){ imgs[i].classList.remove('reveal-animate'); void imgs[i].offsetWidth; imgs[i].classList.add('reveal-animate'); }
  }

  // === Initialize page ===
  var currentProjectId = getCurrentProjectId();
  var isMultiPageProject = currentProjectId !== null && currentProjectId !== undefined;
  if(isMultiPageProject){ initMultiPageNavigation(); triggerHeroAnimations(); }
  else if(slides.length>1){
    if(btnNext) btnNext.addEventListener('click', nextSlide);
    if(btnPrev) btnPrev.addEventListener('click', prevSlide);
    showSlide(currentIndex);
    var touchStartX=0;
    if(carouselInner){
      carouselInner.addEventListener('touchstart', e=>touchStartX=e.touches[0].clientX, {passive:true});
      carouselInner.addEventListener('touchend', e=>{
        if(!canSwipe) return;
        var diffX=touchStartX-e.changedTouches[0].clientX;
        if(Math.abs(diffX)>30){ if(diffX>0) prevSlide(); else nextSlide(); }
      }, {passive:true});
      carouselInner.addEventListener('wheel', e=>{
        if(!canSwipe) return;
        if(Math.abs(e.deltaX)>Math.abs(e.deltaY) && Math.abs(e.deltaX)>10){
          e.preventDefault(); if(e.deltaX>0) nextSlide(); else prevSlide();
        }
      }, {passive:false});
    }
  } else { triggerHeroAnimations(); }

  // === Image Switcher ===
  setInterval(function(){
    for(var i=0;i<switchImages.length;i++) switchImages[i].classList.toggle('active', i===switchIndex);
    switchIndex=(switchIndex+1)%switchImages.length;
  },1000);

  // === IntersectionObserver header title ===
  var observer = new IntersectionObserver(function(entries){
    var mostVisible=null,maxRatio=0;
    for(var i=0;i<entries.length;i++){ var e=entries[i]; if(e.intersectionRatio>maxRatio){ mostVisible=e; maxRatio=e.intersectionRatio; } }
    if(mostVisible && mostVisible.isIntersecting && menuOverlay.classList.contains('hidden')){
      var t=mostVisible.target.getAttribute('data-title');
      if(t && titleEl) titleEl.textContent=t;
    }
  }, { root:carouselInner, threshold:Array.from({length:101},(_,i)=>i/100) });
  for(var i=0;i<slides.length;i++) observer.observe(slides[i]);

  // === Menu toggle ===
  if(menuBtn) menuBtn.addEventListener('click', function(){
    menuOpen=!menuOpen;
    if(menuOverlay) menuOverlay.classList.toggle('hidden');
    if(menuIcon) menuIcon.src=menuOpen?"Images/Close.png":"Images/Choose.png";
    if(menuOpen){
      if(titleEl) titleEl.textContent="Select Project";
      if(projectGrid){ projectGrid.classList.remove("animate"); void projectGrid.offsetWidth; projectGrid.classList.add("animate"); }
    } else { if(titleEl) titleEl.textContent=slides[currentIndex]?slides[currentIndex].getAttribute('data-title'):originalTitle; if(projectGrid) projectGrid.classList.remove("animate"); }
  });

  if(menuOverlay) menuOverlay.addEventListener('click', e=>{
    if(e.target===menuOverlay){ menuOverlay.classList.add("hidden"); menuOpen=false; if(menuIcon) menuIcon.src="Images/Choose.png"; if(titleEl) titleEl.textContent=slides[currentIndex]?slides[currentIndex].getAttribute('data-title'):originalTitle; }
  });

  // === Project buttons ===
  for(var i=0;i<projectButtons.length;i++){
    projectButtons[i].addEventListener('click', function(){
      var idx=parseInt(this.getAttribute('data-index'));
      if(!isNaN(idx)){ showSlide(idx); if(menuOverlay) menuOverlay.classList.add('hidden'); menuOpen=false; if(menuIcon) menuIcon.src="Images/Choose.png"; if(titleEl) titleEl.textContent=slides[idx]?slides[idx].getAttribute('data-title'):originalTitle; }
    });
  }

  // === About modal ===
  if(aboutBtn && overlay && aboutModal && closeBtn){
    aboutBtn.addEventListener('click', ()=>{ overlay.style.display='block'; aboutModal.style.display='block'; });
    closeBtn.addEventListener('click', ()=>{ overlay.style.display='none'; aboutModal.style.display='none'; });
    overlay.addEventListener('click', e=>{ if(e.target===overlay){ overlay.style.display='none'; aboutModal.style.display='none'; }});
  }

  // === About overlay fade ===
  if(aboutBtn && aboutOverlay && aboutItems.length){
    aboutBtn.addEventListener("click", function(){
      var hidden = aboutOverlay.classList.toggle("hidden");
      if(!hidden){ if(titleEl) titleEl.textContent="About me"; if(aboutIcon) aboutIcon.src="Images/Close.png"; for(var i=0;i<aboutItems.length;i++) aboutItems[i].classList.remove("visible"); for(var i=0;i<aboutItems.length;i++){ (function(idx){ setTimeout(()=>aboutItems[idx].classList.add("visible"), idx*150); })(i); } }
      else{ if(titleEl) titleEl.textContent=originalTitle; if(aboutIcon) aboutIcon.src="Images/AboutI4.png"; }
    });
    aboutOverlay.addEventListener("click", e=>{ if(e.target===aboutOverlay){ aboutOverlay.classList.add("hidden"); for(var i=0;i<aboutItems.length;i++) aboutItems[i].classList.remove("visible"); if(titleEl) titleEl.textContent=originalTitle; if(aboutIcon) aboutIcon.src="Images/AboutI4.png"; }});
  }

  // === Copy email/phone ===
  var copyElements=[{el:document.getElementById("copyEmail"),label:"Phone number"},{el:document.getElementById("emailText"),label:"Email"}];
  for(var i=0;i<copyElements.length;i++){
    var c=copyElements[i];
    if(!c.el) continue;
    c.el.addEventListener("click", function(){
      var text=this.textContent||this.innerText;
      var label=this.id==='copyEmail'?"Phone number":"Email";
      navigator.clipboard.writeText(text).then(()=>{
        var toast=document.createElement("div");
        toast.textContent=label+" copied";
        Object.assign(toast.style,{position:"fixed",bottom:"20px",left:"50%",transform:"translateX(-50%)",background:"rgba(0,0,0,0.8)",color:"white",padding:"10px 20px",borderRadius:"5px",fontFamily:"Roboto, sans-serif",zIndex:10000,opacity:"0",transition:"opacity 0.3s"});
        document.body.appendChild(toast);
        setTimeout(()=>toast.style.opacity="1",10);
        setTimeout(()=>{ toast.style.opacity="0"; setTimeout(()=>document.body.removeChild(toast),300); },2000);
      }).catch(()=>alert("Failed to copy "+label+". Please copy manually."));
    });
  }
});

// === Loading animation ===
function showLoadingAnimation(){
  var loadingIcon=document.getElementById('loadingIcon'); if(!loadingIcon) return;
  var count=0, max=3; loadingIcon.style.display='block';
  function run(){
    loadingIcon.classList.remove('active'); void loadingIcon.offsetWidth; loadingIcon.classList.add('active'); count++;
    if(count<max) setTimeout(run,1000); else setTimeout(()=>{ loadingIcon.style.display='none'; loadingIcon.classList.remove('active'); },1000);
  }
  run();
}
window.addEventListener('load', ()=>setTimeout(showLoadingAnimation,10));

// === Paragraph reveal ===
function initParagraphReveal(){
  var sections=document.querySelectorAll('.paragraph');
  var observer=new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){ e.target.style.opacity='1'; e.target.classList.add('has-been-visible'); }
    });
  }, {threshold:0.2, rootMargin:'0px'});
  sections.forEach(s=>{ s.style.opacity='0'; s.style.transition='opacity 0.6s ease'; observer.observe(s); });
}
document.addEventListener('DOMContentLoaded', initParagraphReveal);

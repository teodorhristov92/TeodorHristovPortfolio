(function() {
  "use strict";

  const updateDetailsPage = () => {
    const urlString = window.location.href;
    if (!urlString.includes('id=')) return;

    const projectId = urlString.split('id=')[1].split('&')[0];
    const currentLang = localStorage.getItem("lang") || "en";

    if (typeof projectData === 'undefined') return;

    const project = projectData.find(p => String(p.id) === String(projectId));

    if (project) {
      // --- Update Text Content ---
      const fields = ['title', 'description', 'category', 'tools', 'problem', 'process', 'outcome'];
      fields.forEach(field => {
        const el = document.querySelector(`[data-key="${field}"]`) || document.querySelector(`.project-${field}`);
        if (el && project[field]) el.textContent = project[field][currentLang];
      });

      // --- Update Media (Images) ---
      const swiperWrapper = document.querySelector('#detailsSwiper .swiper-wrapper');
      
      if (swiperWrapper) {
        const imageList = project.images || (Array.isArray(project.image) ? project.image : [project.image]);
        
        swiperWrapper.innerHTML = imageList.map(img => {
          const cleanPath = img.trim().startsWith('/') ? img.trim().substring(1) : img.trim();
          return `<div class="swiper-slide"><img src="${cleanPath}" class="img-fluid" alt=""></div>`;
        }).join('');

        // --- Initialize Swiper ---
        if (typeof Swiper !== 'undefined') {
          const swiperContainer = document.querySelector('#detailsSwiper');
          if (swiperContainer.swiper) swiperContainer.swiper.destroy(true, true);

          const mainSwiper = new Swiper('#detailsSwiper', {
            speed: 600,
            loop: imageList.length > 1,
            observer: true,
            observeParents: true,
            pagination: { el: '.swiper-pagination', clickable: true },
            navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
            on: {
              // Pass the whole project object to access both .videos and .videos_title
              init: function() { updateLink(this, project, currentLang); },
              slideChange: function() { updateLink(this, project, currentLang); }
            }
          });
        }
      }
    }
  };

  // Updated Helper: Uses index to match URL from .videos and Name from .videos_title
  function updateLink(swiperInst, project, lang) {
    const linkContainer = document.querySelector('#current-video-link');
    if (!linkContainer || !project.videos) return;

    const index = swiperInst.realIndex;
    const currentVideoUrl = project.videos[index];
    
    // Pull the name object (e.g., {en: "...", bg: "..."}) from videos_title
    const currentTitleObj = project.videos_title ? project.videos_title[index] : null;

    if (currentVideoUrl) {
      // If a title exists for this index, use it. Otherwise, use a default string.
      const videoName = currentTitleObj ? currentTitleObj[lang] : (lang === 'en' ? 'Video' : 'Видео');
      const actionText = lang === 'en' ? 'Watch' : 'Виж';

      linkContainer.innerHTML = `
        <a href="${currentVideoUrl}" target="_blank" class="btn btn-primary mt-3">
          <i class="bi bi-play-circle"></i> ${actionText}: ${videoName}
        </a>
      `;
    } else {
      linkContainer.innerHTML = ''; 
    }
  }

  window.addEventListener('load', updateDetailsPage);
})();
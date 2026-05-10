(function() {
  "use strict";

  const renderPortfolio = () => {
    const portfolioGrid = document.getElementById('portfolio-grid');
    // It's better to fetch the language from localStorage to match your main.js logic
    const currentLang = localStorage.getItem("lang") || 'en'; 

    if (!portfolioGrid || typeof projectData === 'undefined') return;

    // 1. Inject the HTML
    portfolioGrid.innerHTML = projectData.map(project => `
        <div class="col-xl-4 col-lg-4 col-md-6 portfolio-item isotope-item ${project.category}">
            <article class="portfolio-entry">
                <figure class="entry-image">
                    <img src="${
                        Array.isArray(project.image) 
                          ? (project.image.find(img => img.endsWith('.gif')) || project.image[0]) 
                          : project.image
                      }" 
                      class="img-fluid" 
                      alt="${project.title[currentLang]}" 
                      loading="lazy">
                    <div class="entry-overlay">
                        <div class="overlay-content">
                            <div class="entry-meta">${project.category[currentLang]}</div>
                            <h3 class="entry-title">${project.title[currentLang]}</h3>
                            <div class="entry-links">
                                <a href="${Array.isArray(project.image) ? project.image[0] : project.image}" class="glightbox" 
                                   data-gallery="portfolio-gallery-${project.category}" 
                                   data-glightbox="title: ${project.title[currentLang]}; description: ${project.description ? project.description[currentLang] : ''}">
                                    <i class="bi bi-arrows-angle-expand"></i>
                                </a>
                                <a href="portfolio-details.html?id=${project.id}">
                                    <i class="bi bi-arrow-right"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                </figure>
            </article>
        </div>
    `).join('');

    // 2. Wait for images to load before initializing layout
    imagesLoaded(portfolioGrid, function() {
        
        // 3. Re-initialize Isotope
        if (typeof Isotope !== 'undefined') {
            const iso = new Isotope(portfolioGrid, {
                itemSelector: '.portfolio-item',
                layoutMode: 'masonry',
                filter: '*'
            });
            iso.layout();
        }

        // 4. RE-INITIALIZE GLIGHTBOX 
        const lightbox = GLightbox({
            selector: '.glightbox'
        });

        // 5. Refresh AOS
        if (typeof AOS !== 'undefined') {
            AOS.refresh();
        }
    });
};

  // Run the function
  renderPortfolio();

  // OPTIONAL: Make it global if main.js still needs to call it for language switching
  window.updateContent = renderPortfolio;

})();
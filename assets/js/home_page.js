(function () {
    "use strict";
    let currentLanguage = localStorage.getItem("lang") || "en";
    window.setLanguage = function (lang) {
        currentLanguage = lang;
        localStorage.setItem("lang", lang);

    }
    const lang = currentLanguage;

    const education_title = document.getElementById("education_title");
    const exp_title = document.getElementById("exp_title");
    education_title.textContent = heroText[currentLanguage].education_title;
    exp_title.textContent = heroText[currentLanguage].exp_title;

    // Exp
    const exp_one_title = document.getElementById("exp_one_title");
    const exp_one_company = document.getElementById("exp_one_company");
    const exp_one_desc = document.getElementById("exp_one_desc");

    const exp_two_title = document.getElementById("exp_two_title");
    const exp_two_company = document.getElementById("exp_two_company");
    const exp_two_desc = document.getElementById("exp_two_desc");

    const exp_three_title = document.getElementById("exp_three_title");
    const exp_three_company = document.getElementById("exp_three_company");
    const exp_three_desc = document.getElementById("exp_three_desc");

    const exp_four_title = document.getElementById("exp_four_title");
    const exp_four_company = document.getElementById("exp_four_company");
    const exp_four_desc = document.getElementById("exp_four_desc");

    exp_one_title.textContent = heroText[currentLanguage].exp_one_title;
    exp_one_company.textContent = heroText[currentLanguage].exp_one_company;
    exp_one_desc.textContent = heroText[currentLanguage].exp_one_desc;

    exp_two_title.textContent = heroText[currentLanguage].exp_two_title;
    exp_two_company.textContent = heroText[currentLanguage].exp_two_company;
    exp_two_desc.textContent = heroText[currentLanguage].exp_two_desc;

    exp_three_title.textContent = heroText[currentLanguage].exp_three_title;
    exp_three_company.textContent = heroText[currentLanguage].exp_three_company;
    exp_three_desc.textContent = heroText[currentLanguage].exp_three_desc;

    exp_four_title.textContent = heroText[currentLanguage].exp_four_title;
    exp_four_company.textContent = heroText[currentLanguage].exp_four_company;
    exp_four_desc.textContent = heroText[currentLanguage].exp_four_desc;

    // Edu
    const master_title = document.getElementById("master_title");
    const master_info = document.getElementById("master_info");
    const master_desc = document.getElementById("master_desc");

    master_title.textContent = heroText[currentLanguage].master_title;
    master_info.textContent = heroText[currentLanguage].master_info;
    master_desc.textContent = heroText[currentLanguage].master_desc;

    const bachelor_title = document.getElementById("bachelor_title");
    const bachelor_info = document.getElementById("bachelor_info");
    const bachelor_desc = document.getElementById("bachelor_desc");

    bachelor_title.textContent = heroText[currentLanguage].bachelor_title;
    bachelor_info.textContent = heroText[currentLanguage].bachelor_info;
    bachelor_desc.textContent = heroText[currentLanguage].bachelor_desc;

    const school_title = document.getElementById("school_title");
    const school_info = document.getElementById("school_info");
    const school_desc = document.getElementById("school_desc");

    school_title.textContent = heroText[currentLanguage].school_title;
    school_info.textContent = heroText[currentLanguage].school_info;
    school_desc.textContent = heroText[currentLanguage].school_desc;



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
                    <img src="${Array.isArray(project.image)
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
        imagesLoaded(portfolioGrid, function () {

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
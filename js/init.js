/**
 * Main Application Initializer
 * Orchestrates loading of sections and initialization of all components
 */
(function() {
    'use strict';

    // Initialize OverlayScrollbars immediately (before section loading)
    if (window.ScrollbarModule) {
        ScrollbarModule.init();
    }

    // Section loading configuration - order matters!
    const sections = [
        { name: 'nav', target: '#app-container', method: 'append' },
        { name: 'hero', target: '#app-container', method: 'append' },
        { name: 'technical', target: '#app-container', method: 'append' },
        { name: 'academic', target: '#app-container', method: 'append' },
        { name: 'experience', target: '#app-container', method: 'append' },
        { name: 'about', target: '#app-container', method: 'append' },
        { name: 'contact', target: '#app-container', method: 'append' },
        { name: 'utilities', target: '#utilities-container', method: 'append' }
    ];

    // Experience sub-sections configuration (chronological order - newest first)
    const experienceSubSections = [
        // 2023-Present: CONNECTED-IN
        { name: 'south-korea/connected-in', target: '#experiences-container', method: 'append' },
        // 2020-2023: Yonsei Researcher
        { name: 'south-korea/yonsei-researcher', target: '#experiences-container', method: 'append' },
        // 2018-2019: Tessi (France)
        { name: 'france/tessi', target: '#experiences-container', method: 'append' },
        // 2016-2019: ALLWEB
        { name: 'cambodia/allweb', target: '#experiences-container', method: 'append' },
        // 2017-2018: Lecturers (Puthisastra + INSTINCT)
        { name: 'cambodia/lecturers', target: '#experiences-container', method: 'append' },
        // 2015-2016: Kirirom Institute
        { name: 'cambodia/kirirom', target: '#experiences-container', method: 'append' },
        // 2015: PATHMAZING
        { name: 'cambodia/pathmazing', target: '#experiences-container', method: 'append' },
        // 2014: Enciris (France)
        { name: 'france/enciris', target: '#experiences-container', method: 'append' },
        // 2011: TeSA (France)
        { name: 'france/tesa', target: '#experiences-container', method: 'append' },
        // 2008-2010: Mobile internships (Cambodia)
        { name: 'cambodia/mobile-internships', target: '#experiences-container', method: 'append' },
        // 2023-2024: Yonsei Instructors (non-IT role, moved to Others)
        { name: 'south-korea/yonsei-instructors', target: '#others-container', method: 'append' },
        // 2018: Community (hackathons, speaking, volunteering) - stays in Others section
        { name: 'cambodia/community', target: '#others-container', method: 'append' }
    ];
    const experienceBasePath = './sections/experiences/';

    /**
     * Initialize all components after sections are loaded
     */
    function initializeComponents() {
        // Wait for jQuery ready
        $(function() {
            // Materialize components
            if (window.MaterializeInit) {
                MaterializeInit.init();
            }

            // Typed.js effects (must run after hero section is loaded)
            if (window.TypedEffects) {
                TypedEffects.init();
            }

            // Duration calculator for experience dates
            if (window.DurationCalc) {
                DurationCalc.init();
            }

            // Tech skill tooltips
            if (window.TooltipModule) {
                TooltipModule.init();
            }

            // PDF modal
            if (window.PdfModal) {
                PdfModal.init();
            }

            // Fancybox gallery
            if (window.FancyboxInit) {
                FancyboxInit.init();
            }

            // Scroll to top button
            if (window.ScrollTop) {
                ScrollTop.init();
            }
        });
    }

    /**
     * Hide loading screen
     */
    function hideLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.style.display = 'none';
        }
    }

    /**
     * Handle anchor navigation after sections are loaded
     */
    function handleAnchorNavigation() {
        if (window.location.hash) {
            const target = document.querySelector(window.location.hash);
            if (target) {
                setTimeout(function() {
                    target.scrollIntoView({ behavior: 'smooth' });
                }, 200);
            }
        }
    }

    /**
     * Main initialization sequence
     */
    async function initialize() {
        try {
            // Load all sections in sequence (maintains DOM order)
            await SectionLoader.loadSectionsSequential(sections);

            // Load experience sub-sections (must complete before component init)
            await SectionLoader.loadSubSectionsSequential(experienceSubSections, experienceBasePath);

            // Initialize all JavaScript components
            initializeComponents();

            // Handle anchor navigation (e.g., #experience)
            handleAnchorNavigation();

            // Hide loading screen after everything is ready
            // Use a small delay to ensure render is complete
            setTimeout(hideLoadingScreen, 100);

        } catch (error) {
            console.error('Application initialization failed:', error);
            // Fallback: hide loading screen anyway
            hideLoadingScreen();
            // Display error to user
            document.getElementById('app-container').innerHTML =
                '<div style="padding: 50px; text-align: center; color: red;">' +
                '<h2>Error Loading Page</h2>' +
                '<p>Please refresh the page or try again later.</p>' +
                '<p><small>' + error.message + '</small></p>' +
                '</div>';
        }
    }

    // Start initialization when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initialize);
    } else {
        initialize();
    }
})();

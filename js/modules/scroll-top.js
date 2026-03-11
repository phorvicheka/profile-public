/**
 * Scroll Top Module
 * Handles scroll-to-top button visibility and click action
 */
const ScrollTop = {
    init: function() {
        const $scrollBtn = $('.scrollToTop');

        if (!$scrollBtn.length) {
            console.warn('Scroll to top button not found');
            return;
        }

        // Show/hide button based on scroll position
        $(window).scroll(function() {
            if ($(this).scrollTop() > 100) {
                $scrollBtn.fadeIn();
            } else {
                $scrollBtn.fadeOut();
            }
        });

        // Smooth scroll to top on click
        $scrollBtn.click(function() {
            $('html, body').animate({
                scrollTop: 0
            }, 800);
            return false;
        });
    }
};

window.ScrollTop = ScrollTop;

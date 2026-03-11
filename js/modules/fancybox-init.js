/**
 * Fancybox Init Module
 * Initializes Fancybox image gallery
 */
const FancyboxInit = {
    init: function() {
        if (typeof $.fn.fancybox === 'undefined') {
            console.warn('Fancybox not loaded');
            return;
        }

        $("a.img-fancy-box, a.img-fancy-box-group").fancybox({
            helpers: {
                title: {
                    type: 'inside'
                },
                overlay: {
                    css: {
                        'background': 'rgba(238,238,238,0.85)'
                    }
                }
            }
        });
    }
};

window.FancyboxInit = FancyboxInit;

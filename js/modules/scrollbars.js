/**
 * Scrollbars Module
 * Initializes OverlayScrollbars with custom configuration
 */
const ScrollbarModule = {
    init: function() {
        if (typeof OverlayScrollbarsGlobal === 'undefined') {
            console.warn('OverlayScrollbars not loaded');
            return;
        }

        const { OverlayScrollbars, ClickScrollPlugin } = OverlayScrollbarsGlobal;

        // Use the ClickScrollPlugin to make "scrollbars.clickScroll: true" available
        OverlayScrollbars.plugin(ClickScrollPlugin);

        OverlayScrollbars(document.body, {
            scrollbars: {
                clickScroll: true,
                autoHide: 'scroll',
                autoHideDelay: 1000,
                dragScroll: true,
            },
            scroll: {
                smooth: true,
                smoothTime: 100,
                smoothDistribution: 0.5,
            }
        });
    }
};

window.ScrollbarModule = ScrollbarModule;

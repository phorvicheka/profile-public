/**
 * Tooltips Module
 * Handles tech skill tooltip display on hover
 */
const TooltipModule = {
    init: function() {
        const $tooltipContainer = $('.tooltip-container');

        if (!$tooltipContainer.length) {
            console.warn('Tooltip container not found');
            return;
        }

        $('.tech-item').hover(
            function() { // mouseenter
                const $item = $(this);
                const $tooltip = $item.find('.tech-details');

                if ($tooltip.length) {
                    const rect = this.getBoundingClientRect();
                    const $clonedTooltip = $tooltip.clone();

                    $clonedTooltip.css({
                        'top': rect.top + 'px',
                        'left': (rect.left + (rect.width / 2)) + 'px',
                        'transform': 'translate(-50%, -105%)'
                    });

                    $tooltipContainer.empty().append($clonedTooltip);
                }
            },
            function() { // mouseleave
                $tooltipContainer.empty();
            }
        );
    }
};

window.TooltipModule = TooltipModule;

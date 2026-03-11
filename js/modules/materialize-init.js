/**
 * Materialize Init Module
 * Initializes Materialize CSS components
 */
const MaterializeInit = {
    init: function() {
        // Initialize side navigation for mobile
        $('.button-collapse').sideNav({
            closeOnClick: true,
            draggable: true
        });

        // Initialize nested collapsibles (expandable, not accordion)
        $('.nested-collapsible').collapsible({
            accordion: false
        });

        // Initialize main collapsibles
        $('.collapsible').not('.nested-collapsible').collapsible();

        // Helper function to open first nested collapsible item
        function openFirstNestedItem($parentLi) {
            var $nestedCollapsible = $parentLi.find('.nested-collapsible');
            if ($nestedCollapsible.length) {
                // Open first item using Materialize's collapsible method
                $nestedCollapsible.collapsible('open', 0);
            }
        }

        // When parent collapsible is opened, expand first nested item
        $('.collapsible:not(.nested-collapsible) > li > .collapsible-header').on('click', function() {
            var $parentLi = $(this).parent('li');
            var wasActive = $parentLi.hasClass('active');

            setTimeout(function() {
                if (!wasActive && $parentLi.hasClass('active')) {
                    openFirstNestedItem($parentLi);
                }
            }, 400);
        });

        // Initialize parallax images
        $('.parallax').parallax();
    }
};

window.MaterializeInit = MaterializeInit;

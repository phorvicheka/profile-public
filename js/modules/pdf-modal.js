/**
 * PDF Modal Module
 * Handles PDF viewer modal open/close functionality
 */
const PdfModal = {
    init: function() {
        const $modal = $('#pdf-modal');
        const $iframe = $('#pdf-viewer');
        const $closeBtn = $('.pdfModal-close');

        if (!$modal.length) {
            console.warn('PDF modal not found');
            return;
        }

        // Function to open the modal
        function openModal(event) {
            event.preventDefault();
            const pdfUrl = $(this).attr('href');
            $iframe.attr('src', pdfUrl);
            $modal.show();
            $('body').addClass('pdfModal-open');
        }

        // Function to close the modal
        function closeModal() {
            $modal.hide();
            $iframe.attr('src', '');
            $('body').removeClass('pdfModal-open');
        }

        // Use event delegation for dynamically loaded content
        $(document).on('click', '.pdf-link', openModal);
        $closeBtn.on('click', closeModal);
        $modal.on('click', function(event) {
            if (event.target === this) {
                closeModal();
            }
        });
    }
};

window.PdfModal = PdfModal;

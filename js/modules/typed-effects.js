/**
 * Typed Effects Module
 * Initializes Typed.js animations for greeting and profession
 */
const TypedEffects = {
    init: function() {
        if (typeof Typed === 'undefined') {
            console.warn('Typed.js not loaded');
            return;
        }

        // Greeting animation
        if (document.getElementById('greeting')) {
            new Typed('#greeting', {
                strings: ["Hello, I'm <span class='white-text'><b>Vicheka PHOR</b>.</span>"],
                typeSpeed: 30,
                showCursor: false,
            });
        }

        // Profession animation
        if (document.getElementById('profession')) {
            new Typed('#profession', {
                strings: ["Researcher &amp; Software Engineering"],
                typeSpeed: 50,
                showCursor: false,
            });
        }
    }
};

window.TypedEffects = TypedEffects;

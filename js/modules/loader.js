/**
 * Section Loader Module
 * Fetches HTML partials and injects them into the DOM
 * Works on static hosting (GitHub Pages) without server-side processing
 */
const SectionLoader = {
    basePath: './sections/',

    /**
     * Load a single section
     * @param {string} sectionName - Name of section file (without .html)
     * @param {string} targetSelector - CSS selector for insertion point
     * @param {string} insertMethod - 'replace', 'append', 'prepend', 'before', 'after'
     * @param {string} customBasePath - Optional custom base path for nested sections
     * @returns {Promise<HTMLElement>}
     */
    async loadSection(sectionName, targetSelector, insertMethod = 'append', customBasePath = null) {
        const base = customBasePath || this.basePath;
        const url = `${base}${sectionName}.html`;

        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`Failed to load ${sectionName}: ${response.status}`);
            }

            const html = await response.text();
            const target = document.querySelector(targetSelector);

            if (!target) {
                throw new Error(`Target element not found: ${targetSelector}`);
            }

            // Create a temporary container to parse the HTML
            const temp = document.createElement('div');
            temp.innerHTML = html;

            // Get all child elements (there may be multiple root elements)
            const elements = Array.from(temp.children);

            switch (insertMethod) {
                case 'replace':
                    target.innerHTML = html;
                    break;
                case 'prepend':
                    elements.reverse().forEach(el => target.prepend(el));
                    break;
                case 'before':
                    elements.forEach(el => target.before(el));
                    break;
                case 'after':
                    elements.reverse().forEach(el => target.after(el));
                    break;
                case 'append':
                default:
                    elements.forEach(el => target.append(el));
            }

            return target;
        } catch (error) {
            console.error(`SectionLoader error:`, error);
            throw error;
        }
    },

    /**
     * Load multiple sections in sequence (maintains order)
     * @param {Array<{name: string, target: string, method?: string}>} sections
     * @returns {Promise<void>}
     */
    async loadSectionsSequential(sections) {
        for (const section of sections) {
            await this.loadSection(
                section.name,
                section.target,
                section.method || 'append'
            );
        }
    },

    /**
     * Load multiple sections in parallel (faster but order not guaranteed)
     * @param {Array<{name: string, target: string, method?: string}>} sections
     * @returns {Promise<void>}
     */
    async loadSectionsParallel(sections) {
        await Promise.all(sections.map(section =>
            this.loadSection(section.name, section.target, section.method || 'append')
        ));
    },

    /**
     * Load multiple sub-sections in sequence with custom base path
     * Used for nested sections like experiences within experience
     * @param {Array<{name: string, target: string, method?: string}>} sections
     * @param {string} basePath - Custom base path for these sub-sections
     * @returns {Promise<void>}
     */
    async loadSubSectionsSequential(sections, basePath) {
        for (const section of sections) {
            await this.loadSection(
                section.name,
                section.target,
                section.method || 'append',
                basePath
            );
        }
    }
};

// Export for use in init.js
window.SectionLoader = SectionLoader;

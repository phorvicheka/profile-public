/**
 * Duration Calculator Module
 * Calculates and displays duration for experience date ranges
 */
const DurationCalc = {
    init: function() {
        const self = this;

        $('.label-date').each(function() {
            const text = $(this).text().trim();

            // Skip empty or invalid text
            if (!text || (!text.includes("–") && !text.includes("-"))) {
                return;
            }

            // Skip if duration already present
            if (!text.includes("·")) {
                const durationText = self.getDurationText(text);
                if (durationText) {
                    $(this).text(text + ` · (${durationText})`);
                }
            }
        });
    },

    getDurationText: function(dateRange) {
        const [start, end] = dateRange.split(/[–-]/).map(part => part.trim());
        const startDate = this.parseDate(start);
        const endDate = end === "Present" ? new Date() : this.parseDate(end);

        if (!startDate || !endDate) {
            return null;
        }

        const { years, months } = this.calculateDuration(startDate, endDate);

        if (years < 0 || months < 0) {
            return null;
        }

        return this.formatDuration(years, months);
    },

    parseDate: function(dateStr) {
        const [month, year] = dateStr.split(" ");
        const monthIndex = new Date(`${month} 1`).getMonth();
        return isNaN(monthIndex) || isNaN(year) ? null : new Date(year, monthIndex, 1);
    },

    calculateDuration: function(start, end) {
        let years = end.getFullYear() - start.getFullYear();
        let months = end.getMonth() - start.getMonth();

        if (months < 0) {
            years -= 1;
            months += 12;
        }

        if (end.getDate() >= start.getDate()) {
            months += 1;
        }

        if (months >= 12) {
            years += 1;
            months -= 12;
        }

        return { years, months };
    },

    formatDuration: function(years, months) {
        const yearText = years > 0 ? `${years} yr${years > 1 ? "s" : ""}` : "";
        const monthText = months > 0 ? `${months} mo${months > 1 ? "s" : ""}` : "";
        return [yearText, monthText].filter(Boolean).join(" ");
    }
};

window.DurationCalc = DurationCalc;

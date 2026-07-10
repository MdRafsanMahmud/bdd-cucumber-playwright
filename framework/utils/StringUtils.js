export class StringUtils {
    /**
     * Removes double-quote characters and lowercases the string.
     * @param {string} str
     * @returns {string}
     */
    static cleanForComparison(str) {
        return str.replace(/"/g, '').toLowerCase();
    }
}

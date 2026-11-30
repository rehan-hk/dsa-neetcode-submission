class Solution {
    /**
     * @param {string} word1
     * @param {string} word2
     * @return {string}
     */
    mergeAlternately(word1: string, word2: string): string {
       const n = word1.length;
        const m = word2.length;
        let result = "";

        for (let i = 0; i < Math.max(n, m); i++) {
            if (i < n) result += word1[i];
            if (i < m) result += word2[i];
        }

        return result;
    }
}

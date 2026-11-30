class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        let solution = 0; 
        let lp=0; 
        let rp = 0;
        const seenSet = new Set();
        while ( rp < s.length ) { 
            const char = s.charAt(rp);
            if (!seenSet.has(char)) {     
                seenSet.add(char);
                solution = Math.max(solution, rp - lp +1);
                rp++;
            } else {
                seenSet.delete(s.charAt(lp));
                lp ++;
            }
        }

        return solution;
    }
}
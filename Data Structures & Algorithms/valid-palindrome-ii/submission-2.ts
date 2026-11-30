class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    validPalindrome(s: string): boolean {
        let l = 0;  
        let h = s.length-1;
        
        const isPalindromeRange = (i: number, j: number): boolean => {
            while (i < j) {
                if (s.charAt(i) !== s.charAt(j)) return false;
                i++;
                j--;
            }
            return true;
        };

        while (l <= h) { 
            if (s.charAt(l) === s.charAt(h)) { 
                l++;
                h--; 
            } else {
                return isPalindromeRange(l + 1, h) || isPalindromeRange(l, h - 1);
            }
        }   
        return true;
    }
}

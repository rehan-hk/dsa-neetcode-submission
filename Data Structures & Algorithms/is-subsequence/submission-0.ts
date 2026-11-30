class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isSubsequence(s: string, t: string): boolean {
        let pointerS = 0; 
        let pointerT = 0; 
        while (pointerS < s.length && pointerT < t.length) { 
            if (s.charAt(pointerS) === t.charAt(pointerT)) { 
                pointerS++; 
                pointerT++; 
            }
            else { 
                pointerT++; 
            }
        }

        if (pointerS === s.length && pointerT <= t.length){ 
            return true;
        }
        return false;
        
    }
}

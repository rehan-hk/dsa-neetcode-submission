class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLastWord(s: string): number {
        let startIndex = s.length - 1;
        let length=0;
        while(s.charAt(startIndex) === ' ') { 
            startIndex -- ;
        }
        for (let j = startIndex; j>= 0; j--) { 
            if (s.charAt(j) === ' ') { 
                return length; 
            }
            else if (s.charAt(j) !== ' ') { 
                length ++ ;
            }
        }
        return length;
    }
}
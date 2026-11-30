class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {number}
     */
    appendCharacters(s: string, t: string): number {
        let i = 0;
        let j = 0; 
        while (i < s.length && j < t.length) { 
            if (s.charAt(i)=== t.charAt(j)){ 
                i++; 
                j++;
            }
            else { 
                i++;
            }
        }
        if ((j === t.length -1) && i !== s.length ){ 
            return 0;
        }
        // else { 
        return (t.length - j)
        // }
    }
}

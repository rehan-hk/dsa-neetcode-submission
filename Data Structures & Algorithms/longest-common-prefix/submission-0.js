class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    longestCommonPrefix(strs) {
        let j =0;
        let minChar = Infinity; 
        let ans = '';
        strs.forEach(str => { 
            minChar = Math.min(str.length, minChar)
        });

        while (j < minChar ) { 
            const char = strs[0][j];
            for (let k =1; k < strs.length; k++ ) {     
                if (strs[k][j] !== char) { 
                    return ans;
                }

            }
            ans+=char;
            j++
        }

        return ans;
        
    }
}

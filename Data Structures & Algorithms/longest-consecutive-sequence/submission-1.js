class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        const sorted = Array.from(new Set(nums.sort((a,b) => a-b))); 
        let lcs = 0;
        let counter = 1;
        for ( let i =0 ; i< sorted.length; i ++) { 
            if( (sorted[i+1] - sorted[i]) ===1) { 
                counter++;
            } else { 
                if (counter> lcs) { 
                    lcs = counter;
                }
                counter=1;
            }
        }
        return lcs;
    }
}
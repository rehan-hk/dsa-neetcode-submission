class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        const set = new Set(nums);
        let ans =0;
        for ( const num of set) { 
            if (set.has(num-1))   { 
                continue; 
            }
            let length = 1;
            while( set.has(num + length)){ 
                length+=1;
            }
            ans = Math.max(ans, length);

        }

        return ans;

        
    }
}
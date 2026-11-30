class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     */

    // [2,-2, 0 , 0, 0, 0 , 0] k = 0 
    subarraySum(nums, k) {
        let count = 0 
        for ( let i = 0; i < nums.length; i ++ ) { 
            let sum = nums[i];
            if ( sum === k) count++;
            for ( let j = i+1 ; j < nums.length; j++) { 
                if ( sum + nums[j] === k) { 
                    count++;
                    
                } sum+=nums[j]
            }
        }

        return count;
    }
}

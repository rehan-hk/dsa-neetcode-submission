class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    searchInsert(nums, target) {
        let low = -1; 
        let high = nums.length-1;
        while (low<high) { 
            const mid = Math.ceil((low + high)/2); 

            if ( nums[mid] < target) { 
                low = mid; 
            } else { 
                high = mid -1;
            }
        }

        return low+1;
        
    }
        
}

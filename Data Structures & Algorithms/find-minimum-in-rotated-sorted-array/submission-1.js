class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums) {
        let low = 0; 
        let high  = nums.length-1;
        while ( low < high ) { 
            const mid = Math.floor((low + high)/2); 
            if ( nums[mid] <= nums[high]) { 
                high = mid; 
            } else if (nums[mid] > nums[high]){ 
                low = mid +1;
            }
        }

        return nums[low]; 

        /** [2,1] 
         * here the length is 2 so low. - 0, high = 1. 
         * 
         * now the mid = 0 
         * so we check if the mid<= high
         * that is not the case here since 2 is not less than 1. 
         *  so we increase the low. => mid + 1 
         * now low becomes 1
         * 
         * now 1 <=1 
         * sp we continue. 
         * mid = 1+1/2 = 1
         * now nums[1]= 1
         * is it less than or equal to high which is true yes then we return this as the min element only. 
         * 
         * 
         * 
         * 
         * */
    }
}

class Solution {
    /**
     * @param {number[]} nums
     * @return {void} Do not return anything, modify nums in-place instead.
     */
    sortColors(nums) {
        if ( nums.length <=1) return nums;


        let lastSortedIndex = 0;
        const colors = [0,1,2];

        for ( const color of colors) { 
            for (let i = lastSortedIndex; i < nums.length; i++) { 
                if (nums[i] === color) { 
                    const temp = nums[lastSortedIndex]; 
                    nums[lastSortedIndex] = nums[i];
                    nums[i] = temp; 
                    lastSortedIndex++;
                }
            }
        }

        return nums;
    }
}

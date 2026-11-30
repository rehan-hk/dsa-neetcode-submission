class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums: number[]): number[][] {
        const solution: number[][] = [];
        nums.sort((a, b) => a - b);
        for (let i = 0; i < nums.length; i++) {
            let j = i+1;
            let k = nums.length - 1;
            // if to the left of i we have the same element skip
            if ( i > 0 && nums[i] === nums[i-1]) continue
            while (j < k) {
                const sum = nums[i] + nums[j] + nums[k];
                if (sum === 0) {
                    solution.push([nums[i], nums[j], nums[k]]);
                    j++;
                    k--;
                    while( j < k && nums[j] === nums[j-1]) j++; 
                    while( j < k && nums[k] === nums[k+1]) k--; 

                } else if (sum > 0) {
                    k--;
                } else {
                    j++;
                }
            }
        }
        return solution;
    }
}

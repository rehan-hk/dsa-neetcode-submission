class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    getConcatenation(nums: number[]): number[] {
        // const ans = new Array(2 * nums.length).fill(0); 
        // for ( let i = 0; i < 2*nums.length; i++) { 
        //     ans[i] = nums[i%nums.length];
        // }

        // return ans;
        return [...nums , ...nums]
    }
}


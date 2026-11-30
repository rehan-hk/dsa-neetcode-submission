class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMaxConsecutiveOnes(nums: number[]): number {
        let counter = 0;
        let ans = 0;
        for (let i = 0; i < nums.length; i++) {
            if (nums[i] ===1) { 
                counter+=1;
            } else { 
                if (counter > ans) { 
                    ans = counter;
                }
                counter =0; 
            }
            
        }
        if (counter > ans) { 
            ans = counter;
        }
        return ans;
    }
}

class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const elementIndexMap = new Map(); 
        for (let i = 0; i < nums.length; i ++ ) { 
            const complement = target - nums[i]; 
            if (elementIndexMap.has(complement)) { 
                return [i, elementIndexMap.get(complement)];
            }

            elementIndexMap.set(nums[i], i)
        }
    }
}

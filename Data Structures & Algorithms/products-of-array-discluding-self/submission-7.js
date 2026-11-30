class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        
        const leftProduct = Array(nums.length).fill(1);
        const rightProduct = Array(nums.length).fill(1);
        const solution = Array(nums.length).fill(1);
        for (let i = 1; i < nums.length; i++) { 
            leftProduct[i] = leftProduct[i-1] * nums[i-1];
        } 

        for (let j = nums.length - 2; j >= 0; j --) { 
            rightProduct[j] = rightProduct[j+1] * nums[j+1];
        }

        for( let k = 0 ; k < nums.length ; k ++) { 
            solution[k] = leftProduct[k] * rightProduct[k];
        }


        return solution;


        

    }
}

class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        
        const product = Array(nums.length).fill(1);
        
        for (let i = 1; i < nums.length; i++) { 
            product[i] = product[i-1] * nums[i-1];
        } 

        let multiplier = 1;
        for (let j = nums.length - 1; j >= 0; j --) { 
            product[j] = product[j] * multiplier; 
            multiplier *= nums[j]
        }
        return product;


        

    }
}

class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        const rProductMap = new Map<number, number>(); 
        const lProductMap = new Map<number, number>(); 
        for (let i = 0; i < nums.length; i++){  
            let lProduct = 1; 
            let rProduct = 1; 
            for ( let j = 0; j < i; j++ ) { 
                lProduct*=nums[j];
            }
            lProductMap.set(i, lProduct); 
            for (let k= i+1; k < nums.length; k++){  
                rProduct*=nums[k];
            }
            rProductMap.set(i, rProduct);
        }
        const output = new Array(nums.length).fill(0);
        for(let i = 0; i< nums.length; i ++){ 
            output[i] = rProductMap.get(i) * lProductMap.get(i); 
        }
        return output;

        

        

        
    }
}

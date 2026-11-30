class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    firstMissingPositive(nums) {

        const n = nums.length; 

        for ( let i = 0; i < n; i ++ ) { 
            nums[i] = nums[i] > 0 ? nums[i] : 0
        }

        for ( let i = 0; i < n; i ++) { 
            const val = Math.abs(nums[i]); 
            if ( val >=1 && val <=n) { 
                const correctIndex = val-1; 
                if ( nums[correctIndex]  > 0)  { 
                    nums[correctIndex]*=-1;
                } else if ( nums[correctIndex] === 0) { 
                    nums[correctIndex] = -1*(n+1);
                }
            }
        }

        for ( let i = 0; i < n;i ++) { 
            if ( nums[i] >= 0){ 
                return i+1; 
            }
        }

        return n+1;


    }
}

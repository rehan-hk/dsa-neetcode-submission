class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const map = new Map<number,number>(); 
        for ( let i = 0 ; i < nums.length; i++ ) { 
            map.set(nums[i], i); 
        }   
        for ( let i = 0 ; i < nums.length; i++ ) { 
            const sub = target - nums[i]; 
            const hasSub = map.get(sub); 
            if( hasSub && hasSub !== i ) { 
                return hasSub > i ? [i, hasSub] : [hasSub, i];
            }
        }

        return [-1,-1]

    }

}

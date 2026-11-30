class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const hashMap = new Map<number, number>( ); 
        for (let i = 0; i< nums.length ; i++) { 
            const val = hashMap.get(nums[i])
            if (!val) { 
                hashMap.set(nums[i],1);
            } else { 
                hashMap.set(nums[i], val + 1);
            }
        }
         
        const sortedEntries = [...hashMap.entries()].sort((a, b) => b[1] - a[1]);
        const ans = sortedEntries.slice(0, k).map(entry => entry[0]);
        return ans;
        
        
    }
}

class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    majorityElement(nums) {
        const k = Math.floor(nums.length/3)
        const map = new Map()
        for ( let i = 0; i < nums.length; i ++ ) { 
            if (!map.get(nums[i])) { 
                map.set(nums[i],1)
            } else { 
                map.set(nums[i], map.get(nums[i]) +1)
            }
        }
        const ans = []
        for ( const entry of map) { 
            if ( entry[1] > k) { 
            ans.push(entry[0]) 
            }
        }

        return ans
    }
}

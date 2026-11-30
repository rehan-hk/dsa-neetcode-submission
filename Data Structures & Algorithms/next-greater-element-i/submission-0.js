class Solution {
    /**
     * @param {number[]} nums1
     * @param {number[]} nums2
     * @return {number[]}
     */
    nextGreaterElement(nums1, nums2) {
        const map = new Map(); 
        for ( let i = 0 ; i < nums1.length ; i++) { 
            map.set(nums1[i], i)
        }       
        const result = Array(nums1.length).fill(-1); 
        const stack = [];
        for ( let i = 0 ; i < nums2.length ; i++) { 
            const hasIndex = map.has(nums2[i]);
            while (stack.length && nums2[i] >  nums1[stack[stack.length-1]]) { 
                const pop = stack.pop();
                result[pop] = nums2[i];
            }
            if (hasIndex) { 
                stack.push(map.get(nums2[i]));
            }
            

        }       
        return result;
    }
}

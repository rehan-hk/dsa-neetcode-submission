class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        // create a count map; 
            //  iterate the array. ++ on occurence
        const frequencyMap = new Map(); 
        for (let i = 0; i < nums.length; i ++) { 
            if (!frequencyMap.has(nums[i])) { 
                frequencyMap.set(nums[i], 1);
            } else { 
                const currentCount = frequencyMap.get(nums[i]); 
                frequencyMap.set(nums[i], currentCount+1);
            }
        }
            // sort the map on the basis of the count.
        const array = Array.from(frequencyMap); 
        // sort and slice
        const sortedArray = array.sort((a, b ) => b[1] - a[1]); 

        const topKFrequencies = sortedArray.slice(0, k);
        return topKFrequencies.map(freq => freq[0]); 

    }
}

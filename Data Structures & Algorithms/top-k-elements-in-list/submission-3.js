class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const array = Array.from({ length: nums.length + 1 },() => []); 
        const frequencyMap = new Map(); 
        for (let i = 0; i < nums.length; i ++) { 
            if (!frequencyMap.has(nums[i])) { 
                frequencyMap.set(nums[i], 1);
            } else { 
                const currentCount = frequencyMap.get(nums[i]); 
                frequencyMap.set(nums[i], currentCount+1);
            }
        }

        for (const entry of frequencyMap) { 
            const count = entry[1]; 
            array[count].push(entry[0]); 
        }
        const solution = [];
        for (let i = array.length - 1; i >= 0; i -- ) { 
            if (array[i].length) { 
                for (let j =0 ; j < array[i].length; j++){ 
                    if (solution.length === k) { 
                        return solution;
                    }
                    solution.push(array[i][j]);
                }
            }
        }

        return solution;

        

    }
}

class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        let i = 1; 
        let j = numbers.length;
        while( i < j ){  
            const sum  = numbers[i-1] + numbers[j-1]; 
            if (sum > target) { 
                j--;
            } else if ( sum < target) { 
                i ++;
            } else if (sum === target){ 
                return [i, j]
            }
        }
    }
}

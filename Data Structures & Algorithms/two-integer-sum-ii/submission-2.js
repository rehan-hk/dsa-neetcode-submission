class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        let  leftPointerIndex = 0; 
        let  rightPointerIndex = numbers.length-1; 

        while (leftPointerIndex < rightPointerIndex) { 
            const sum = numbers[leftPointerIndex] + numbers[rightPointerIndex];
            if (sum === target) { 
                return [leftPointerIndex+1, rightPointerIndex+1];
            } else if ( sum < target ) { 
                leftPointerIndex+=1;
            } else { 
                rightPointerIndex-=1;
            }
        }

        return [-1,-1];
    }
}

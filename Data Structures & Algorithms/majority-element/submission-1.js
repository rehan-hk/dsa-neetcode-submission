class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    majorityElement(nums) {
        let count = 0;
        let number = -1;
        for ( const num of nums) { 
            if (count === 0) { 
                number= num;
            }
            if ( num === number){ 
                count++;
            } else { 
                count--;
            }
        }

        return number
    }
}

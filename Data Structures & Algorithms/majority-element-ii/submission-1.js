class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    majorityElement(nums) {
        let candidate1 = null; 
        let candidate2 = null; 

        let count1= 0;
        let count2= 0; 

        for ( const num of nums) { 
            if ( num === candidate1) { 
                count1++;
            } else if ( num === candidate2) { 
                count2++;
            } else if ( count1===0 ) { 
                candidate1= num; 
                count1++;
            } else if ( count2 === 0){ 
                candidate2=num; 
                count2++;
            } else { 
                count1--;
                count2--;
            }
        }
        let result = []
        const k = Math.floor(nums.length/3); 
        let count11= 0; 
        let count22 = 0;
        for ( const num of nums ) { 
            if( num === candidate1) count11++;
            else if ( num === candidate2) count22++
        }
        if ( count11 > k ) result.push(candidate1)
        if ( count22 > k ) result.push(candidate2)

        return result
        
    }
}

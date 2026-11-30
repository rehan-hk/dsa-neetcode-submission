class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
// sort the solution 
    const sorted = nums.sort((a, b) => a - b); 
    let solution = 0; 
    let currentMax = 1; 
    for ( let i = 0; i<= nums.length-1; i ++ ) { 
        if (sorted[i+1] - sorted[i] ===1) { 
            currentMax+=1; 
        } else if (sorted[i+1] - sorted[i] === 0) { 
            continue;
        }
         else { 
            if (currentMax > solution) { 
                solution = currentMax;
            }
            currentMax = 1;
        }

    }   
    return solution; 

    }
}
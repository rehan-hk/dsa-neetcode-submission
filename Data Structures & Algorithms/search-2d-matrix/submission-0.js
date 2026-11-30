class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix, target) {
        const flatArray = []; matrix.forEach(a => flatArray.push(...a))
        let low  = 0;
        let high = flatArray.length-1;

        while ( low <= high ) {
            const mid = Math.ceil((low + high) / 2); 
            if (flatArray[mid] === target) { 
                return true; 
            } else if (flatArray[mid] < target) { 
                low = mid+1;
            } else { 
                high = mid-1;
            }
        }
        return false;
    }
}

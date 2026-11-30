class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */

    searchInArray(array, target) {
        let low = 0;
        let high = array.length - 1;

        while (low <= high) {
            const mid =
                low + Math.floor((high - low) / 2);

            if (array[mid] === target) {
                return true;
            }

            if (array[mid] > target) {
                high = mid - 1;
            } else {
                low = mid + 1;
            }
        }

        return false;
    }
    searchMatrix(matrix, target) {
        if  (matrix.length === 0){  
            return false;
        }
        let low = 0;
        let high = matrix.length-1; 

        while ( low <= high ) { 
            const mid = Math.ceil((low + high) / 2); 
            const midArray = matrix[mid];
            if (!midArray || midArray.length===0) { 
                return false;
            }
            if (midArray[0]<=target && midArray[midArray.length-1] >= target) { 
                return this.searchInArray(midArray, target); 
            } else if ( target > midArray[midArray.length-1])  {
                low = mid + 1; 
            } else { 
                high = mid-1;
            }
        }
        return false;

    }
}

/** Pair class to store key-value pairs */
// class Pair {
//   /**
//    * @param {number} key The key to be stored in the pair
//    * @param {string} value The value to be stored in the pair
//    */
//   constructor(key, value) {
//       this.key = key;
//       this.value = value;
//   }
// }
class Solution {
    /**
     * @param {Pair[]} pairs
     * @returns {Pair[]}
     */


    merge(left, right){ 

        const sortedArr = []; 

        let i = 0; 
        let j = 0;
        
        while ( i < left.length && j < right.length) { 
            if (right[j].key >= left[i].key) { 
                sortedArr.push(left[i])
                i++;
            } else { 
                sortedArr.push(right[j])
                j++;
            }
        }

        while ( i < left.length ) { 
            sortedArr.push(left[i]); i++;
        }
        while ( j < right.length ) { 
            sortedArr.push(right[j]); j++;
        }

        return sortedArr;

    }
    mergeSort(pairs) {
        if (pairs.length <=1) return pairs;


        const mid = Math.floor(pairs.length/2); 
        const left = pairs.slice(0,mid); 
        const right = pairs.slice(mid);

        const leftSorted = this.mergeSort(left);
        const rightSorted  = this.mergeSort(right); 

        return this.merge(leftSorted ,rightSorted);
    }
}

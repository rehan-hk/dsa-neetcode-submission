class Solution {
    /**
     * @param {character[]} s
     * @return {void} Do not return anything, modify s in-place instead.
     */
    reverseString(s) {
        let low = 0 
        let high = s.length-1; 

        while ( low < high ) { 
            const temp = s[high]; 
            s[high] = s[low]; 
            s[low] = temp; 

            low ++; 
            high --; 
        }

        return s
    }
}

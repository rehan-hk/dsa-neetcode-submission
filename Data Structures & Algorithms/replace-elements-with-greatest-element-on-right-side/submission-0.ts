class Solution {
    /**
     * @param {number[]} arr
     * @return {number[]}
     */
    replaceElements(arr: number[]): number[] {
        const rMax = new Array(arr.length).fill(0); 
        for (let i = 0; i < arr.length; i++) { 
            let max = -1; 
            for (let j = i +1; j < arr.length; j ++) { 
                if ( arr[j] > max) { 
                    max= arr[j];
                }

            }
            rMax[i] = max;
        }
        return rMax;
    }
}

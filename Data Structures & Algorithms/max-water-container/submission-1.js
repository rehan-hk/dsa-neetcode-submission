class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */

    /** brute force : iterate all heights for each calculate the area of the water it can fill if this is max update sol and move on. until all bars have beeen explored. */

    /** the amount of water which can be present between any 2 bars is the min( h1,h2 ) * abs(index(h1) - index(h2))  */


    /** Greedy 2 pointer approach where i am going to be checking the widest possible container then shortening in the direction which has a shorter bar to eliminate it becuse I need to have the linger bar at each direction  */
    maxArea(heights) {
        let leftPointer = 0; 
        let rightPointer = heights.length-1; 
        let solution = 0; 
        while ( leftPointer < rightPointer ) { 
            const heightLimit = Math.min(heights[leftPointer] , heights[rightPointer]);
            const width = rightPointer - leftPointer; 
            const waterFilled = width * heightLimit; 

            solution = Math.max(waterFilled, solution); 

            if (heights[leftPointer] >= heights[rightPointer]) { 
                rightPointer-=1;
            } else { 
                leftPointer+=1;
            }
        }

        return solution;

    }
}

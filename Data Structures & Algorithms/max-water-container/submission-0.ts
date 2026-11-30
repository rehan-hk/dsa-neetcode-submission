class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */

    /**
     * if we do it using pointers then we would need to
     * start with the current index check the units the water can be hold and then
     * move forward.
     *
     * for this input - [1,7,2,5,4,7,3,6]
     *  brute force solution is O(N^2)
     *  we need O (N) solution for this
     * the max water which can be trapped can be calculated using =
     *
     *  if we choose the max to the right of the bar and to the leftof the bar
     *
     *  say at 7 height bar we have to the left 1 height max which can be filled is
     * 1
     * and to the right of it we have 2,5,4,7,3,6
     * we want to choose the 2 as far spaced as possibleand the max height as possible
     * nwo to the right of the 7 we have 7 as well as 6 but since 6 is more far we
     * can pick and use it to calculate the
     * we can start from the end as well as the start
     * if we start forom the end we have 6 as the height.
     * we go back we have 3 max stored is 3 units then one more back we have stored 6+6 =12
     * again if we enclose the 4 asa well then the max will be decreased...
     * since if we cross 4 then water is going to be coming out ...
     *
     *
     * so that algorithms wants to find 2 max heights which are far spaced such that the difference betwen the 2 height is minimum ...
     * i need to maximize the space between index while keeping the distance between the 2 as little as possible. 
     * 
     */

/**
 * I am going to be codign a solution which is going to be evaluating the solution using the left wall and the rigth wall for all solutions untill all is explored
 */
    maxArea(heights: number[]): number {
        let ans = 0; 
        for (let leftBoundIndex = 0; leftBoundIndex < heights.length; leftBoundIndex ++) { 
            for (let rightBoundIndex = leftBoundIndex + 1; rightBoundIndex < heights.length; rightBoundIndex ++) { 
                const waterLevel = Math.min(heights[leftBoundIndex] , heights[rightBoundIndex]); 
                const area = waterLevel * (rightBoundIndex - leftBoundIndex); 
                if (area > ans) { 
                    ans = area; 
                }
            }
        }
        return ans;
        

    }
}

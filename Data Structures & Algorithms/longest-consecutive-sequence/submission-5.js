class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    /**
     *
     * we are checking if a element exsist which is exactly just 1 smaller then this if yes then we are incrementing the count.
     * if not then we are treating this as the starting point.
     * now we need to maintain the count of the startiung anf then the current one. so if we can somehow make a hashmap which contains the mechanism for determining or putting the elements which have exactly one digit
     *
     *
     * if this element is where we need to start then we will ut it into a hashmap and set the count as the 1and key as the element . now we continue if the element which is less then it one less exsist we are goignto update the key and the count. and then we are goign to be returning the max fro this .
     */
    longestConsecutive(nums) {
        let longest = 0;
        const nonDuplicates = new Set(nums);
        for (const n of nums) {
            if (nonDuplicates.has(n-1)) { 
                continue;
            }

            let max = 1;
            let current = n;
            while (nonDuplicates.has(current+ 1)) { 
                max+=1; 
                current+=1;
            }

            if (max > longest) { 
                longest = max;
            }

        }

        return longest;
    }
}

class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    firstMissingPositive(nums) {
        let smallestPositiveSeen = Infinity;
        let maxPositiveSeen = -Infinity;

        for (const num of nums) {
            if (num > 0) {
                smallestPositiveSeen = Math.min(
                    smallestPositiveSeen,
                    num
                );

                maxPositiveSeen = Math.max(
                    maxPositiveSeen,
                    num
                );
            }
        }

        
        if (smallestPositiveSeen > 1) {
            return 1;
        }

        for (
            let candidate = smallestPositiveSeen + 1;
            candidate <= maxPositiveSeen + 1;
            candidate++
        ) {
            let found = false;

            for (const num of nums) {
                if (num === candidate) {
                    found = true;
                    break;
                }
            }

            if (!found) {
                return candidate;
            }
        }
    }
}
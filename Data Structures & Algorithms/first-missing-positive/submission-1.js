class Solution {
    firstMissingPositive(nums) {
        const n = nums.length;
        let i = 0;

        while (i < n) {
            const value = nums[i];
            const correctIndex = value - 1;

            const isRelevant = value >= 1 && value <= n;
            const isNotAlreadyPlaced =
                isRelevant && nums[correctIndex] !== value;

            if (isNotAlreadyPlaced) {
                [nums[i], nums[correctIndex]] =
                    [nums[correctIndex], nums[i]];
            } else {
                i++;
            }
        }

        for (let i = 0; i < n; i++) {
            if (nums[i] !== i + 1) {
                return i + 1;
            }
        }

        return n + 1;
    }
}
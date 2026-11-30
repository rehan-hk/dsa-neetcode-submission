class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) {
        const frequency = new Map();

        let left = 0;
        let longest = 0;

        for (let right = 0; right < s.length; right++) {
            const rightCharacter = s.charAt(right);

            frequency.set(
                rightCharacter,
                (frequency.get(rightCharacter) ?? 0) + 1
            );

            let maxFrequency = Math.max(...frequency.values());

            while (
                right - left + 1 - maxFrequency > k
            ) {
                const leftCharacter = s.charAt(left);
                const updatedFrequency =
                    frequency.get(leftCharacter) - 1;

                if (updatedFrequency === 0) {
                    frequency.delete(leftCharacter);
                } else {
                    frequency.set(
                        leftCharacter,
                        updatedFrequency
                    );
                }

                left++;
                maxFrequency = Math.max(...frequency.values());
            }

            longest = Math.max(
                longest,
                right - left + 1
            );
        }

        return longest;
    }
}
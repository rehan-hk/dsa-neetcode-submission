class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let solution = 0; 
        let minPriceEncounteredSoFar = prices[0]; 

        for (let i = 1; i < prices.length; i++) { 
            minPriceEncounteredSoFar = Math.min(prices[i], minPriceEncounteredSoFar);
            solution = Math.max(solution, prices[i] - minPriceEncounteredSoFar);
        }

        return solution;
    }
}

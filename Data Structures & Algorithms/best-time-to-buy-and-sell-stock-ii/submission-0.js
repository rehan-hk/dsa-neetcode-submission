class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let total = 0
        for ( let i = 1; i < prices.length; i ++  ) { 
            const diff = prices[i] - prices[i-1]
            if (diff > 0) { 
                total+=diff;
            }
        }
        return total
    }
}

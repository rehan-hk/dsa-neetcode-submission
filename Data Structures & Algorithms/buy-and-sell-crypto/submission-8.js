class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let solution = 0; 
        // for (let i = 0; i < prices.length; i ++ ) { 
        //     for (let j = i + 1; j < prices.length; j++) { 
        //         const difference = prices[j] - prices[i]; 
        //         solution = Math.max(difference, solution);
        //     }
        // }   

        let minPriceSeenSoFAR = prices[0];
        
        for (let i = 1; i < prices.length; i++) { 
            minPriceSeenSoFAR = Math.min(minPriceSeenSoFAR, prices[i]); 
            solution = Math.max(solution , (prices[i] - minPriceSeenSoFAR));
        }
        
        return solution; 
    }
}

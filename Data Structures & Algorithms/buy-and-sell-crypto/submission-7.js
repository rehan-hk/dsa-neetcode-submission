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

        const arr = Array(prices.length).fill(0); 
        arr[0]= prices[0]; 
        for (let i = 1; i < prices.length; i++) { 
            arr[i] = Math.min(arr[i-1], prices[i])
        }
        for ( let j = prices.length-1; j >=0; j--) { 
            solution = Math.max((prices[j]- arr[j]), solution);
        }
        return solution; 
    }
}

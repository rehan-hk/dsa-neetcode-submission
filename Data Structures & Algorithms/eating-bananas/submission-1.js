class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     * 
     * 
     * 
     * 
     * 
     * min speed - 1
     * max speed - max piles size. 
     * 
     * for all speed which speeds are able to finish in the h hours. 
     * 
     * 
     * in those speeds what the minimum is. 
     */
    getTotalTimeRequiredForEatingWithSpeed(piles, speed) { 
        let totalHour = 0; 
        for (let i = 0; i < piles.length; i++ ) { 
            totalHour += Math.ceil((piles[i] / speed)); 
        }

        return totalHour; 
    }

    minEatingSpeed(piles, h) {

        let maxPileSize = -1; 

        for (let i = 0; i< piles.length; i ++) { 
            if (piles[i] > maxPileSize) { 
                maxPileSize = piles[i]
            }
        }
        let low = 1; 
        let high = maxPileSize; 
        let k =1;
        while (low <= high) { 
            const mid = Math.ceil(( low + high )/2);  
            const hours = this.getTotalTimeRequiredForEatingWithSpeed(piles, mid);

            if (hours <= h) { 
                high = mid-1;
                k = mid;
            } else {
                low = mid + 1; 
            }

        }

        return k;


    }
}

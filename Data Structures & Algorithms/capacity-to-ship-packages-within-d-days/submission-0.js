class Solution {
    /**
     * @param {number[]} weights
     * @param {number} days
     * @return {number}
     */

    canShip(weights, days, capacity) { 
        let requiredDays = 0; 
        let i = 0; 
        let currentSum = 0; 
        let maxWeight = 0; 
        weights.forEach(weight => { maxWeight =  Math.max(maxWeight,weight)}) ; 
      
      if ( capacity >= maxWeight) { 
        for ( let i = 0; i <= weights.length-1; i ++ ){ 
          if ( weights[i] + currentSum > capacity) { 
              requiredDays+=1; 
            currentSum=weights[i];
          } else { 
            currentSum+=weights[i]; 
          }
        }
      
        if ( currentSum ) { 
            requiredDays+=1;
        }
        return requiredDays <= days; 
      }

      return false;
        
    }
    shipWithinDays(weights, days) {
        const sumOfAllPackets = weights.reduce((a, c) => { return a+c}, 0); 
        let maxWeight= -1; 
        for(let i = 0; i <= weights.length-1; i++ ) { 
            if ( weights[i] > maxWeight) { 
                maxWeight = weights[i]
            }
        }

        let low = maxWeight; 
        let high = sumOfAllPackets; 

        while ( low < high ) { 
            const mid = Math.floor((low + high)/2); 

            const canShipWithinDays = this.canShip(weights, days, mid, maxWeight);
            if ( canShipWithinDays) { 
                high = mid; 
            } else { 
                low = mid+ 1;
            }
        }
        return low; 
    }
}

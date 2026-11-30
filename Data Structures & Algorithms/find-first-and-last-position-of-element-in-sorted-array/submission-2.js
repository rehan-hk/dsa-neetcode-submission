class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */ 
    getLowerBoundIndex(nums, target) { 
        let low = 0; 
        let high = nums.length-1; 
        while ( low < high) { 
            const mid = Math.floor((low + high)/2);

            if ( nums[mid] >= target ) { 
                high = mid; 
            } else { 
                low = mid + 1;
            }
        }
        return low;
    }

    getUpperBoundIndex(nums, target) { 
      let low = 0; 
      let high = nums.length-1; 
      
      while ( low < high) { 
        const mid = Math.ceil((low + high)/2);
        if ( nums[mid] <= target) { 
          low = mid;
        } else { 
            high = mid-1
        }
      }
      return low;
    }
    searchRange(nums, target) {
        
        let firstOccurence = -1; 
        let lastOccurrence = -1; 
        if ( nums.length ){ 
            firstOccurence = this.getLowerBoundIndex(nums, target);
            if ( nums[firstOccurence] !== target) { 
                firstOccurence = -1;
            }
            lastOccurrence = this.getUpperBoundIndex(nums , target);
            if ( nums[lastOccurrence] !== target) { 
                lastOccurrence = -1;
            }     
        }
        
        return [firstOccurence, lastOccurrence]; 

        


        
    }
}

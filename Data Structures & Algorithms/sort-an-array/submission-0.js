class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    sortArray(nums) {
        
        if (nums.length <= 1) return nums; 
        
        const mid = Math.floor(nums.length / 2); 
        const left = nums.slice(0, mid)
        const right = nums.slice(mid);
        const sortedLeft = this.sortArray(left)
        const sortedRight = this.sortArray(right)


        return this.merge(sortedLeft, sortedRight)
    }


    merge(leftArr, rightArr) { 
        const lenLeft = leftArr.length; 
        const lenRight = rightArr.length;
        let i = 0; 
        let j = 0; 

        const sortedArr = []; 
        while ( i < lenLeft && j < lenRight) { 
            if (leftArr[i] > rightArr[j]) { 
                sortedArr.push(rightArr[j])
                j++
            } else { 
                sortedArr.push(leftArr[i]);
                i++
            }
        }   

        while ( i < leftArr.length){ 
            sortedArr.push(leftArr[i])
            i++
        }
        while( j < rightArr.length) { 
            sortedArr.push(rightArr[j])
            j++;
        }

        return sortedArr;
    }
}

class Solution {
    /**
     * @param {number[]} nums1
     * @param {number} m
     * @param {number[]} nums2
     * @param {number} n
     * @return {void} Do not return anything, modify nums1 in-place instead.
     */
        
    shiftOne(arr: number[], index: number) { 
        for ( let k = arr.length-1; k > index; k--){ 
            arr[k] = arr[k-1];
        }
    }
    
    merge(nums1: number[], m: number, nums2: number[], n: number): void {
        let i =0 ; 
        let j =0;
        let valid = m; 
        while ( i < valid && j < n) { 
            if ( nums2[j] <= nums1[i]) { 
                this.shiftOne(nums1, i)
                nums1[i]= nums2[j];
                j++;
                valid++; 
                i++;
            } else { 
                i++;
            }
        }
        
        while ( j < n) { 
            nums1[valid] = nums2[j]; 
            j++
            valid++ 
        }
        

    }
}

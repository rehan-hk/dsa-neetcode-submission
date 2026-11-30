class Solution:
    def shiftOne(self, arr: List[int], index) : 
        for i in range(len(arr)-1, index, -1): 
            arr[i] = arr[i-1]
    def merge(self, nums1: List[int], m: int, nums2: List[int], n: int) -> None:
        """
        Do not return anything, modify nums1 in-place instead.
        """

        i = 0 
        j = 0 
        valid= m 
        while i < valid and j < n : 
            if  nums1[i] > nums2[j]  :
                self.shiftOne(nums1, i)
                nums1[i] = nums2[j]
                i+=1
                j+=1
                valid+=1; 
            else:  
                i+=1
        while j < n : 
            nums1[valid] = nums2[j]
            j+=1 
            valid+=1
                

            
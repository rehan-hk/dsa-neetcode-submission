import math
class Solution:
    def mergeArrays(self, leftArr: List[int], rightArr: List[int]) -> List[int]:
        sortedList = []
        i = 0 
        j = 0 

        while i < len(leftArr) and j < len(rightArr): 
            if (leftArr[i] > rightArr[j]) : 
                sortedList.append(rightArr[j])
                j+=1
            else : 
                sortedList.append(leftArr[i])
                i+=1
        

        while i < len(leftArr): 
            sortedList.append(leftArr[i])
            i+=1
        while j < len(rightArr): 
            sortedList.append(rightArr[j])
            j+=1
        return sortedList


    def sortArray(self, nums: List[int]) -> List[int]:

        if len(nums) <=1: 
            return nums

        mid = math.floor(len(nums)/2)
        leftArr= nums[:mid]
        rightArr = nums[mid:]


        sortedLeft = self.sortArray(leftArr)
        sortedRight = self.sortArray(rightArr)

        return self.mergeArrays(sortedLeft, sortedRight)

        
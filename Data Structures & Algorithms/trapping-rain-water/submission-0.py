'''
trapping the water condition we need to find the walls which are such that there is a boundary / enclosure 


meaning we need to for each index have a left wall and the right wall and then for the current index the water trapped at it is just the min of the left and the right wall at this index. 

meaning : 

for an array like this : 
    [0 ,2 ,0,3,1,0,1,3,2,1]

for the height 0, left index wallet is none and the right index wall is 0 
so min = 0 , 

for the height 2, th eleft wall is 0 , and the right wall is now 2 the same hieght as this. so the water trapped is min (0, 2) = 0 meaning no water trapped. 

for the height 0 , the left wall is 2, and the right wall is 3 : so now min is 2 and the water trapped is 2 - 0 (hieght if the bar itself ) -> totaltrapped = 2 


fro the nexxt which si the 3 left is 2, and right is 3 -> watter trappedis  
3-3 = 0 

for the next 1, the height is 1, left is 3 and the right is 3 so we have the watter trapped is 3-1 which is 2 units. 

for the next 0, the left and right boundart is still 3-0 -> meaning 3 units water trapped. 


fro the next unit 1 water trapped is 2 units 


for the next unit 3 -> watter trapped is 0 
for the enxt left is 3 and the right is none meaning no wall so no water trapped.. 

for the next same 
for the next same. 



-> meaning at each index 
    1) find the left wal and the right wall 
    2) calculate the watter trapped using tmin(left, right) - height of the current 
    3) add to total. 


how to calculate the heights of the right index and the left index 
maintain 2 arrays which will determine the hieghts of the left and the right walls 


'''

class Solution:
    def trap(self, height: List[int]) -> int:
        
        n = len(height)
        left_wall = [0] * n
        right_wall = [0] * n

        # 1. Forward pass for left_wall (including index i)
        left_wall[0] = height[0]
        for i in range(1, n):
            left_wall[i] = max(left_wall[i - 1], height[i])

        # 2. Backward pass for right_wall (including index i)
        right_wall[n - 1] = height[n - 1]
        for i in range(n - 2, -1, -1):
            right_wall[i] = max(right_wall[i + 1], height[i])
        
        # arrays full built 

        total = 0 
        for i in range(len(height)):
            leftWall = left_wall[i]
            rightWall = right_wall[i]


            waterMaxHeight = min(leftWall, rightWall)


            waterAtPosition = max(0, waterMaxHeight - height[i])

            total+=waterAtPosition 
        
        return total 



            


                

        
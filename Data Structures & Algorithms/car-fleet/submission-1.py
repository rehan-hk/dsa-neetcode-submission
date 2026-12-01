"""



# Keep the array of the position and speed pair in the sorted order. 


we will be keeping those in the stack 
and we calculate the time taken by the cars to reach teh target and then we check that if there is some car in the stack whose time is less then the current car if yes we will pop that and just append this time since this is the time which is there... and since the cars will be moving wth this speed. 

"""

class Solution:
    def carFleet(self, target: int, position: List[int], speed: List[int]) -> int:
        cars = []
        for i in range(len(position)): 
            cars.append([position[i] , speed[i]]) 
        cars = sorted(cars)
        stack = []
        for i in range(len(cars))[::-1]: 
            timeTaken = (target - cars[i][0]) / cars[i][1] 
            stack.append(timeTaken)
            if len(stack) >=2 and timeTaken <= stack[-2]: 
                stack.pop()
        return len(stack)


        







        
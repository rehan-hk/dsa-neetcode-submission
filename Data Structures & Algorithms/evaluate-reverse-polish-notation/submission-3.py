''' 
at any pointin the stack there will be only 2 element 



1, 2, 3 + -  ====> (1 + 2) - 3
'''


class Solution:
    def evalRPN(self, tokens: List[str]) -> int:

        stack = []
        for i in range(len(tokens)): 
            if tokens[i] in ["*", "-", "+", "/"]: 
                # we will be processing the element by popping the last 2 and storing the result . 
                num1 = stack.pop()
                num2 = stack.pop()
                if tokens[i] == "+" : 
                    stack.append(int(num1) + int(num2))
                elif tokens[i] == "-" : 
                    stack.append(int(num2) - int(num1))
                elif tokens[i] == "*" : 
                    stack.append(int(num1) * int( num2))
                elif tokens[i] == "/": 
                    if num1 != 0 and num2 != 0: 
                        stack.append(int(num2/num1))
                    else : 
                        stack.append(0)

            else : stack.append(int(tokens[i]))
        

        return stack[-1]




        
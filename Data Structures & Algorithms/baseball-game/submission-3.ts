class Solution {
    /**
     * @param {string[]} operations
     * @return {number}
     */
    calPoints(operations: string[]): number {
        const stack : string[]= []; 
        for (let i = 0; i < operations.length; i++) { 
            switch (operations[i]) { 
                case '+':  
                    const last = Number(stack[stack.length-1]);
                    const secondLast = Number(stack[stack.length-2]);
                    stack.push(String(last+secondLast));
                    break 
                case 'D' : 
                    const top = stack.at(-1);
                    const double = Number(top) * 2; 
                    stack.push(String(double));
                    break; 
                case 'C':  
                    stack.pop();
                    break; 
                default: 
                    stack.push(operations[i]);
                    break
            }
        }
            let sum = 0;
            stack.forEach(num=>sum+=Number(num) );
            return sum;

    }
}

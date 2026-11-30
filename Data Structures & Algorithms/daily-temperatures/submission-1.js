class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures) {
        const res = Array(temperatures.length).fill(0); 
        const stack = []; 
        for ( let i = 0; i < temperatures.length ; i ++) { 
            while ( stack.length && temperatures[stack[stack.length-1]] < temperatures[i]) { 
                const pop = stack.pop()
                res[pop] =  i - pop;
            }

            stack.push(i);
        }
        return res;

    }
}

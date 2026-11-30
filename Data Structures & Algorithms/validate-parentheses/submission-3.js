class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        if (s.length === 1) { 
            return false;
        }
        const stack = []; 
        const bracketsPair = new Map([[')' , '('], ['}' , '{'], ["]" ,"["]])
        for (let i = 0; i < s.length; i ++) { 
            if (!bracketsPair.has(s.charAt(i))){ 
                stack.push(s.charAt(i));
            } else { 
                const opening = stack.pop(); 
                if ( opening !== bracketsPair.get(s.charAt(i)))  { 
                    return false;
                }
            }
        }
        return stack.length ===0 
    }
}

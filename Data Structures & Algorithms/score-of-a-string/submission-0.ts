class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    scoreOfString(s: string): number {
        let sum = 0;
        for (let i = 0; i < s.length-1; i++) { 
            const codeI = s.charCodeAt(i); 
            const codeI1 =s.charCodeAt(i+1);
            const diff = Math.abs(codeI - codeI1);
            sum+=diff
        }      
        return sum
    }
}

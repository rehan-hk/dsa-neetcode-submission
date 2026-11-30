class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        const sMap = new Map<string, number>; 
        const tMap = new Map<string, number> ; 
        for (const char of s) { 
            if (!sMap.get(char)){ 
                 sMap.set(char,1);
            } else{ 
                const currCount = sMap.get(char); 
                sMap.set(char, currCount+1); 
            }
        }

        for (const char of t) { 
            if (!tMap.get(char)){ 
                 tMap.set(char,1);
            } else{ 
                const currCount = tMap.get(char); 
                tMap.set(char, currCount+1); 
            }
        }

        if (sMap.size !== tMap.size ){ 
            return false; 
        }
        for (const [char, n] of sMap) { 
            const tMapValue = tMap.get(char); 
            if (!tMapValue || (tMapValue !== n) ) { 
                return false;
            }
        }

        return true;
    }
}

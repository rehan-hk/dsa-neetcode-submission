class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        const hashMapS = new Map(); 
        const hashMapT = new Map(); 

        if (s.length !== t.length) { 
            return false;
        }
        for ( const char of s) { 
            if (!hashMapS.has(char)) { 
                hashMapS.set(char,1); 
            } else { 
                hashMapS.set(char, hashMapS.get(char) +1);
            }
        }   

        for ( const char of t) { 
            if (!hashMapT.has(char)) { 
                hashMapT.set(char,1); 
            } else { 
                hashMapT.set(char, hashMapT.get(char) +1);
            }
        }

        for ( let entry of hashMapS){ 
            const correspondingEntryInT = hashMapT.get(entry[0]); 
            if (correspondingEntryInT !== entry[1]) { 
                return false;
            }
        }

        return true;

    }
}

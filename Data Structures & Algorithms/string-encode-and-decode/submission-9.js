class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        let encodedStr ='';
        for ( const str of strs) { encodedStr+=`${str.length}#${str}`
        }
        return encodedStr; 
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        if (!str.length) return []
        let decodedStrings = []; 

        let j = 0; 

        while( j < str.length) { 
            let word = '';
            let wordLengthStr = ''
            while (str.charAt(j) !== '#'){ 
                wordLengthStr+=str.charAt(j);
                j++;
            }
            const wordLength = Number(wordLengthStr);
            word = str.slice(j+1, j+wordLength+1);
            decodedStrings.push(word); 
            j = j+wordLength+1;
        }

        return decodedStrings;
    }
}

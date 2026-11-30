class Solution {
    /**
     * @param {string[]} words
     * @return {boolean}
     */


    isColumnSame(words,word,i) { 
        let columnWord = ''; 
        for (const w of words) { 
            if (w.charAt(i)){
                columnWord+=w.charAt(i);
            } else { 
                columnWord+=''
            }
            
        }
        if (columnWord === word) { 
            return true
        }

        return false;
    }
    validWordSquare(words) {
        for (let i = 0 ; i < words.length; i++) { 
            const word = words[i]
            if (!this.isColumnSame(words,word, i)){
                return false;
            }

        }

        return true
    }
}

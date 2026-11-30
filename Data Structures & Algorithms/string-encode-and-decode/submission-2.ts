class Solution {
    
    private  enc = '';
    private encdedA = [];
    encode(strs: string[]): string {
        let encodedString = '';
        for( const str of strs) { 
            const length = str.length; 
            const encodedSt = `${length}#${str}`
            encodedString+=encodedSt
        }   
        this.enc= encodedString
        this.encdedA = strs;
        return encodedString;

    }
    
    
    decode(str: string): string[] {
        
    //     let i = 0;       
    //     const output = [];
        
    //     while (i < str.length) { 
    //         let wordLengthStr = ''
    //         while(str.charAt(i)!== '#') {
    //             wordLengthStr += str.charAt(i); 
    //             i++
    //         }
    //         const currentWordLength = Number(wordLengthStr);

    //         let word = '';
    //         for (let k =i+1; k < i+currentWordLength+1; k ++) { 
    //             word+=str.charAt(k);
    //         }
    //         output.push(word);
    //         i+= currentWordLength +1;
    //         wordLengthStr= '';
    //     }
    //     return output;
    // }
    return this.encdedA;
}}




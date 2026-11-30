class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */

    /** we need to consider a way using which I can remove anything other than the  alpha numeric characters*/

    sanitizeCharacters(str) { 
        const validChar = ['a', 'b','c','d','e','f','g','h','i','j','k','l','m','n','o','p', 'q','r','s','t','u','v','w','x','y','z','0', '1','2','3','4','5','6','7','8','9']; 
        return str.split('').filter(char => validChar.includes(char)).join(''); 
    }
    isPalindrome(s) {
        
        const sanitizedString = this.sanitizeCharacters(s.toLowerCase());

        let leftPointerIndex = 0; 
        let rightPointerIndex = sanitizedString.length-1;

        while ( leftPointerIndex <= rightPointerIndex) { 
            if (
                sanitizedString.charAt(leftPointerIndex) 
                === sanitizedString.charAt(rightPointerIndex)
                ) {                 
        leftPointerIndex+=1 ; 
        rightPointerIndex-=1; 
                
            } else {  
            return false
            }
          
        }

        return true; 
    }
}
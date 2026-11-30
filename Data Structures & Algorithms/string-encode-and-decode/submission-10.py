class Solution:

    def encode(self, strs: List[str]) -> str:
        encoded = ''
        for i in range(len(strs)): 
            wordLength = len(strs[i]); 
            encoded+=f'{wordLength}#{strs[i]}'

        return encoded
            

    def decode(self, s: str) -> List[str]:

        j = 0;
        output = []
        while j < len(s) : 
            decodedWord = '';
            decodedWordLength = ''

            while (s[j] != '#') :
                decodedWordLength+=s[j]
                j+=1

            decodedWordLength=int(decodedWordLength);


            decodedWord = s[j+1:j+1+decodedWordLength]

            output.append(decodedWord)
            j = j+1+decodedWordLength

        return output

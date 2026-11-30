class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */

    getKey(str) { 
        // Hypothesis:   if I am able to sort the str and then give the output the sorted string which can become the key of the map then we can group the elements. Those which have the same key will obviusly be anagrams. 
    const key = str.split('').sort().join(''); 
    return key;


    }
    groupAnagrams(strs) {
        const hashMap = new Map(); 
        for ( let i = 0; i < strs.length ; i ++) { 
            const key = this.getKey(strs[i]); 
            if (!hashMap.has(key)) { 
                hashMap.set(key, [strs[i]]);
            } else { 
                hashMap.get(key).push(strs[i])
            }
        }
        const solution = [];
        for (const entry of hashMap.values()) { 
            solution.push(entry);
        }
        return solution;
    }
}

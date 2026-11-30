class Solution {
    insertionSort(pairs: Pair[]): Pair[][] {
        let op: Pair[][] = [];
        if (pairs.length === 0) return op;

        for (let i = 0; i < pairs.length; i++) { 
            let j = i - 1;
            const currentElemt = pairs[i];
            
            while (j >= 0 && pairs[j].key > currentElemt.key) { 
                pairs[j + 1] = pairs[j];
                j--;
            }
            
            pairs[j + 1] = currentElemt;
            op.push([...pairs])
        }
        
        return op;
    }
}
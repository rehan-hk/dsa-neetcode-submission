class Solution {
    insertionSort(pairs: Pair[]): Pair[][] {
        let op: Pair[][] = [];
        if (pairs.length === 0) return op;
        
        // FIX 1: Start at i = 0 to capture the initial state!
        for (let i = 0; i < pairs.length; i++) { 
            let j = i - 1;
            const currentElemt = pairs[i];
            
            while (j >= 0 && pairs[j].key > currentElemt.key) { 
                pairs[j + 1] = pairs[j];
                j--;
            }
            
            pairs[j + 1] = currentElemt;
            
            // FIX 2 (Optional): Deep cloning the pairs. 
            // If [...pairs] still fails the state check on your platform,
            // use this map function to create completely fresh Pair objects in memory.
            op.push([...pairs])
        }
        
        return op;
    }
}
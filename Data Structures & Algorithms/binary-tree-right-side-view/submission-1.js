/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {number[]}
     * 
     * 
     * I'll do a level order traversal and at each level of the tree return the last element of the array . 
     * since this si going to be handling all the cases.... 
     * can be simplified by using a singlke answer and during the bfs only we are going to be storing the result to the arr if thecurrent is the levelSize -1 meaning the final of the array instead of doing one more traversal.... 
     * 
     */
    rightSideView(root) {
        if (!root) return []
        let queueIndex = 0; 
        const queue = [root];
        const result = []

        while (queueIndex < queue.length) { 
            const levelSize = queue.length - queueIndex; 
            
            for ( let i = 0; i < levelSize; i++) { 
                const currentNode = queue[queueIndex++]; 
                if (i === levelSize - 1) result.push(currentNode.val);
                if (currentNode.left) queue.push(currentNode.left);
                if (currentNode.right) queue.push(currentNode.right); 
            }
            
        }
        

        return result;
    }
}

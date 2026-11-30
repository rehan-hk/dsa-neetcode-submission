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
     * @return {number[][]}
     */
    levelOrder(root) {
        if (!root) return []
        const queue = [root]; 
        let queueIndex = 0; 
        let ans = []
        while ( queueIndex < queue.length) { 
            const levelSize = queue.length - queueIndex; 


            const currentLevel = []

            for (let i =0 ; i < levelSize; i++) { 
                const currentNode = queue[queueIndex]; 
                queueIndex++; 


                currentLevel.push(currentNode.val); 
                if (currentNode.left) { 
                    queue.push(currentNode.left)
                }
                if (currentNode.right){ 
                    queue.push(currentNode.right)
                }
            }

            ans.push(currentLevel)
            
        }
        return ans;
        
    }


}
    
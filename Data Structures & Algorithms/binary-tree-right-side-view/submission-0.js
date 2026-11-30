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
     * 
     * since this si going to be handling all the cases.... 
     * 
     */
    rightSideView(root) {
        if (!root) return []
        let queueIndex = 0; 
        const queue = [root];

        const levelTraversal = []; 


        while (queueIndex < queue.length) { 
            const levelSize = queue.length - queueIndex; 
            const levelArray = []
            for ( let i = 0; i < levelSize; i++) { 
                const currentNode = queue[queueIndex++]; 
                levelArray.push(currentNode.val); 
                if (currentNode.left) queue.push(currentNode.left);
                if (currentNode.right) queue.push(currentNode.right); 
            }
            levelTraversal.push(levelArray); 
        }
        const answer = []

        for ( const arr of levelTraversal) { 
            const length = arr.length; 

            const rightMostElement = arr[length-1];
            answer.push(rightMostElement)
        }

        return answer
    }
}

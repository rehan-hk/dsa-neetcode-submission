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
     * @param {number} k
     * @return {number}
     */

    
    kthSmallest(root, k) {
        let visitedCount = 0; 
        let answer;
        const traverseInOrderAndSetAnswer = (node) => { 
            if(!node || answer !== undefined)return ;             
            traverseInOrderAndSetAnswer(node.left); 
            if (answer !==undefined) { 
                return; 
            }
            visitedCount++; 
            if (visitedCount === k){
                answer = node.val;
                return
            }
            traverseInOrderAndSetAnswer(node.right);
        }
        traverseInOrderAndSetAnswer(root); 
        return answer
        
        
    }
}

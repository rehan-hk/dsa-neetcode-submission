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
        const inOrder = []
        
        const traverseInOrder = (node) => { 
            if(!node)return ; 
            
            traverseInOrder(node.left); 
            inOrder.push(node.val);
            traverseInOrder(node.right);
        }
        traverseInOrder(root); 
        return inOrder[k-1]; 
        
    }
}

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
        let nodeNumber = 0; 
        const traverseInOrder = (node, nodeNumber) => { 
            if(!node)return ; 
            if (nodeNumber === k-1) { 
                return node.val;
            }
            traverseInOrder(node.left, nodeNumber+1); 
            inOrder.push(node.val);
            traverseInOrder(node.right, nodeNumber+1);
        }
        traverseInOrder(root); 
        return inOrder[k-1]; 
        
    }
}

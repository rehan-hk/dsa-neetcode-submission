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
     * @param {TreeNode} p
     * @param {TreeNode} q
     * @return {boolean}
     */
    isSameTree(p, q) {
        // idea is to do a preorder inorder traversal compare the root, left and right if at any place we find it is is nnot equal then we are going to be returning faslse; 



        if (p===null && q===null) {
            return true; 
        }

        if (p=== null || q===null) { 
            return false;
        }

        
        return (p.val === q.val && this.isSameTree(p.left, q.left) && this.isSameTree(p.right, q.right));  
    }
}

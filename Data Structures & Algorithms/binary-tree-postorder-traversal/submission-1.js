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
     */

    helper(node, arr) { 
        if (!node) return arr; 

        this.helper(node.left,arr)
        this.helper(node.right,arr)
        arr.push(node.val)
    }
    postorderTraversal(root) {
        let arr = []
        this.helper(root,arr)
        return arr
    }
}

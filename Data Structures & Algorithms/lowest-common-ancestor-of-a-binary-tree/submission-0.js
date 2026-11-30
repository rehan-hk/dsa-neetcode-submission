/**
 * Definition for a binary tree node.
 * function TreeNode(val) {
 *     this.val = val;
 *     this.left = this.right = null;
 * }
 */
class Solution {
    /**
     * @param {TreeNode} root
     * @param {TreeNode} p
     * @param {TreeNode} q
     * @return {TreeNode}
     * 
     * 
     * 
     * at each  level check if the right subtree contains p or q or the left subtree contains the p or q the node which has the 
     */
        
    lowestCommonAncestor(root, p, q) {
        
        if (!root) return null 
        if (root ===p || root ==q) return root

        const right = this.lowestCommonAncestor(root.left, p,q)
        const left = this.lowestCommonAncestor(root.right, p,q)

        if ( right && left) return root;

        return left? left : right

    }
}

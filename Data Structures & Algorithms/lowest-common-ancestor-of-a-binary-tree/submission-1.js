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
        
    lowestCommonAncestor(node, p, q) {
        if (!node) return null 
        if (node ===p || node ==q) return node
        const right = this.lowestCommonAncestor(node.left, p,q)
        const left = this.lowestCommonAncestor(node.right, p,q)
        if ( right && left) return node;
        return left? left : right
    }
}

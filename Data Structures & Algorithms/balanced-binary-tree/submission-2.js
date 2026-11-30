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
     * @return {boolean}
     */


    getHeightIfBalanced(node) { 
            if (!node) return 0; 
            const leftHeight = this.getHeightIfBalanced(node.left); 
            if (leftHeight===-1) { 
                return -1;
            }

            const rightHeight = this.getHeightIfBalanced(node.right);   
            if (rightHeight===-1) return -1;

            if (Math.abs(leftHeight - rightHeight) >1) { 
                return -1;
            }

            return 1+Math.max(leftHeight, rightHeight);
    }

    isBalanced(root) {
        return this.getHeightIfBalanced(root)!==-1
    }
}

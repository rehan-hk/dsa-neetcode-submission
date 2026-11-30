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
     * @return {number}
     * 
     * g
     * 
     **/

    
    getHeight(node, diameter) { 
        if (node===null) { 
            return 0; 
        }
        diameter = 1+Math.max(this.getHeight(node.left), this.getHeight(node.right));
        return diameter
    }

    diameterOfBinaryTree(root) { 
        let diameter = 0; 

        if (!root) { 
            return 0; 
        }

        const leftTreeHeight = this.getHeight(root.left, diameter); 
        const rightTreeHeight = this.getHeight(root.right, diameter); 

        return Math.max(this.diameterOfBinaryTree(root.left), 
        this.diameterOfBinaryTree(root.right), leftTreeHeight + rightTreeHeight);
    }


}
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

    
    

    diameterOfBinaryTree(root) { 

        let diameter = 0; 

        if (!root) return 0; 

        const getHeight = (node) => { 
            if (!node) return 0; 

            const leftHeight = getHeight(node.left); 
            const rightHeight = getHeight(node.right); 


            diameter = Math.max(diameter, leftHeight + rightHeight); 


            return 1 + Math.max(leftHeight, rightHeight)
        }

        getHeight(root);


        return diameter


        
    }


}
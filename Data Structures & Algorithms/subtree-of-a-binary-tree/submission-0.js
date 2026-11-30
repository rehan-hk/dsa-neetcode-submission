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
     * @param {TreeNode} subRoot
     * @return {boolean}
     * 
     * we can obviously do the iterative inorder traversal of both the tree from the point where the root matches and see that the math is there but we are implementing a recursive solution whih is going to be implementing the solution the idea is to compare the root and subroot at eah point then when they match we check if the left tree of root and the left tree of subroot is same and we also and it with the right subtree of root and right subtree of subroot..... 
     * and we return for this case where the root is subroot equal we return uf the left and right subtrees odf the root and subroot are same..... other wise we check the left and right subtree again and again until the condition is met;
     */
    isSameTree(root1,root2){ 
        if (!root1 && !root2) return true;
        if (!root1 || !root2) return false; 

        if (root1.val === root2.val) { 
            return this.isSameTree(root1.left, root2.left) && this.isSameTree(root1.right, root2.right); 
        } else { 
            return false;
        }
    }
    
    isSubtree(root, subRoot) {
        if (!subRoot) return true; 
        if (!root) return false;


        if (this.isSameTree(root, subRoot)) return true; 


        return (this.isSubtree(root.left, subRoot) || this.isSubtree(root.right, subRoot))


            

        
    }
}

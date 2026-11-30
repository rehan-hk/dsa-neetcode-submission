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
     * 
     * we need to check if the nodes value is within the provieded bounds we need to ensure at every node that it is following the constraints which is the val of the node is within the permitted bound, which is a upper bound which is if it is on the left side then it has to be lower then the value of the current node. so when passing node.left to the recurssion we will be using the value of the currentNode to ensure that the subtree of the left node is never crossing the nodes original value. and for the right side we need to ensure that the values in the right subtree are never less than the valuye of the current node. which is for the right subtree we are. going to be passing the valyue of the current node in such a way it acts as a lower bound for -> so we need to design a function which is going to be letting us pass the bounds to the left and the right subtree and this is what is going to be what we need to follow ..
     * 
     * 
     * 
     */




    validate(lowerBound, node, upperBound) { 
        if (!node) return true; 

        if (node.val > lowerBound && node.val < upperBound) { 
            return ( 
                this.validate( lowerBound, node.left, node.val) 
                && 
                this.validate( node.val , node.right, upperBound)
            )
        } else { 
            return false;
        }
    }
    isValidBST(root) {
        return this.validate(-Infinity, root, Infinity);
    }
}

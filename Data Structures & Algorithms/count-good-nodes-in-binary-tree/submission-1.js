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
     * I am thinking of a solution where travelling we check the max val encountered till reaching that path if at the current node the max value which is seen is less than the ccurrent node value, this node is. agood node, we count it else we dont count it and at each step we simply update the max with the value whicch we are at this node..... 
     */

    getCount(node, maxValueOnPath) { 
        if (!node) return 0; 


        if (node.val >= maxValueOnPath) { 
            this.goodNodeCount++;
        }

        maxValueOnPath = Math.max(maxValueOnPath, node.val); 

        this.getCount(node.left, maxValueOnPath); 
        this.getCount(node.right, maxValueOnPath);



    }
    goodNodes(root) {
        this.goodNodeCount = 0; 
        this.getCount(root, -Infinity); 
        return this.goodNodeCount; 
    }
}

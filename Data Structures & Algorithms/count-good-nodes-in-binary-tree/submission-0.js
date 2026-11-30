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
        if (!node) return 0 

        const nodeCount = node.val >= maxValueOnPath? 1: 0; 

        maxValueOnPath = Math.max(maxValueOnPath, node.val)
        
        const leftTreeCount = this.getCount(node.left, maxValueOnPath)
        const rightTreeCount = this.getCount(node.right, maxValueOnPath)
        return leftTreeCount + rightTreeCount + nodeCount

    }
    goodNodes(root) {
        return this.getCount(root, -Infinity)
    }
}

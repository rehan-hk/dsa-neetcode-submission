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
     * @return {number[][]}
     * 
     * 
     * starting with the root node. 
     * 
     * 
     * we have [root] -> now we start with the queueIndex at 0. 
     * until the queueIndex has reached the end of the quue lenght. meaning all the nodes level wise have been explored we are going to be traversing 
     * so we do firstly we find the number of the nodes at the level which can be given by the queue length - current index so at that level we have to explore that many nodes. 
     * so at the root level the queue length is 1 and queue index at 0 so we have 1 node which need exploration. 
     * 
     * 
     * we take the for loop inside a while loop and explore the level./ 
     * now at eaach node which we can take using the queueIndex.  we put all nodes inside a common array and we add their children toik the queu. 
     * now when all nodes at this level is done. we simply put the current level queue to the answer array and continue until the final condition is met.
     * 
     * 
     * 
     */
    levelOrder(root) {
        if (!root) return []
        const queue = [root]; 
        const finalArray = []
        let queueIndex = 0; 

        while ( queueIndex < queue.length) { 
            const levelSize = queue.length - queueIndex; 
            const levelArray = [];
            for (let i =0;i <levelSize; i ++){ 

                const currentNode = queue[queueIndex++]; 
                levelArray.push(currentNode.val); 

                
                if (currentNode.left) { 
                    queue.push(currentNode.left)
                }
                if( currentNode.right) { 
                    queue.push(currentNode.right)
                }
            }
            finalArray.push(levelArray);
        }


        return finalArray
    }


}
    
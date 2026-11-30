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
     * @param {number} val
     * @return {TreeNode}
     */
    insertIntoBST(root, val) {
        if (!root) return new TreeNode(val)

        let queue = [root];
        let index = 0; 
        while ( index < queue.length) { 
            const node = queue[index++];
            
            if (val > node.val) { 
                if (node.right) { 
                    queue.push(node.right);
                } else { 
                    node.right = new TreeNode(val);
                    break;
                }
            } else { 
                if (node.left) { 
                    queue.push(node.left)
                } else { 
                    node.left = new TreeNode(val)
                    break
                }
            }
        }

        return root
    }
}

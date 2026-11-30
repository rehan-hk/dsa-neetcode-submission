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
     * @param {TreeNode} p
     * @param {TreeNode} q
     * @return {boolean}
     */
    isSameTree(p, q) {
 
        // store the nodes in a array and then we do a simple n time traversal over the arrays and ensuer that the elelments are identicval prior to checking thatg the length of the arrays is same and is not emopty if both is emptyh then it is fine , if one is emopty it is nopt fine. ... but this adds a additional coimpelxity to our solution recursive solution is generall ytmuch better 


        // since to much simple 



        if (p === null && q=== null) { 
            return true;
        }

        if (p === null || q=== null) { 
            return false;
        }


        return ( p.val === q.val && this.isSameTree(p.left, q.left) &&  this.isSameTree(p.right, q.right))

    }
}

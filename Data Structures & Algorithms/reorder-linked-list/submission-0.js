/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @return {void}
     */
    reorderList(head) {

        const nodes = [ ]; 

        let curr = head;
        let dummy = head;

        while ( curr !==null) { 
            nodes.push(curr); 
            curr = curr.next; 
        }

        let low = 0; let high = nodes.length-1; 

        while ( low < high ) { 
            nodes[low].next = nodes[high]; 
            low++;

            nodes[high].next = nodes[low]; 
            high--;
        }

        nodes[low].next = null;

        return dummy;
        
    }
}

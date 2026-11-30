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
     * @return {ListNode}
     */
    middleNode(head) {
        let fast = head; 
        let slow = head; 
        let count = 0; 
        while (fast !==null) { 
            count++;
            fast= fast.next; 
        }
        let mid = Math.floor(count/2); 
        
        while ( mid > 0 ) { 
            
            slow = slow.next;   
            mid-=1;
        }

        return slow
    }
}

/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 *          ptr1      ptr2 = ptr2.next.next;     
 *   ptr1 <- ptr2
 *  [ ] =>    [ ] =>   [ ] =>   [ ]
 *  [ ] <= [ ] <=   [ ]  <=  [ ]
 *  
 * 
 * 
 *  take a prev and next pointer. 
 *  while next.next is not null meaning we have not traversed the list
 *  do this :
 *      - we keep the newNext which is the next value stored as a reference in const
 *      - we assign the current.next = prev ; reversigin the value ordering.
 *      - we move the current to the new Next; 
 *      - we also move the prev to the current
 */

class Solution {
    /**
     * @param {ListNode} head
     * @return {ListNode}
     */
    reverseList(head: ListNode | null): ListNode {
        if (!head) { 
            return null; 
        }
        if (!head.next) { 
            return head; 
        }
        let prev = head; 
        let curr = prev.next; 
        
        prev.next = null; 
        while (curr !== null) { 
            const newNext = curr.next;
            curr.next = prev;
            prev = curr; 
            curr = newNext; 
        }

        return prev; 

    }
}

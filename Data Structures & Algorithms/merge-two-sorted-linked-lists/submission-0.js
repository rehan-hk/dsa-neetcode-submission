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
     * @param {ListNode} list1
     * @param {ListNode} list2
     * @return {ListNode}
     */
    mergeTwoLists(list1, list2) {
        let head = new ListNode();
        let prev = head;
        let curr1 = list1; 
        let curr2 = list2; 


        while ( curr1!==null && curr2!==null) { 
            if ( curr1.val <= curr2.val) { 
                prev.next = curr1; 
                curr1 = curr1.next;
            } else { 
                prev.next = curr2; 
                curr2 = curr2.next;
            }
            prev = prev.next;
        }


        if ( curr1 !== null) { 
            prev.next = curr1; 
        } else { 
            prev.next = curr2;
        }
       
        return head.next; 
    }
}

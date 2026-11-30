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
     * @return {boolean}
     */
    isPalindrome(head) {
        let curr = head; 
        const arr = []
        while ( curr !== null) { 
            arr.push(curr.val); 
            curr = curr.next; 
        }
        let low = 0; 
        let high = arr.length-1; 
        while ( low <= high ) { 
            if (arr[low] === arr[high]) { 
                low++; 
                high--;
            } else { 
                return false;
            }
        }

        return true;

    }
}

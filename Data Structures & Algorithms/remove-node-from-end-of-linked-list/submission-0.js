class Solution {
    /**
     * @param {ListNode} head
     * @param {number} n
     * @return {ListNode}
     */
    removeNthFromEnd(head, n) {
        const dummy = new ListNode(0, head);

        let slow = dummy;
        let fast = head;

        // Advance fast by n nodes.
        for (let i = 0; i < n; i++) {
            fast = fast.next;
        }

        // When fast exits, slow is immediately before
        // the node that must be removed.
        while (fast !== null) {
            slow = slow.next;
            fast = fast.next;
        }

        slow.next = slow.next.next;

        return dummy.next;
    }
}
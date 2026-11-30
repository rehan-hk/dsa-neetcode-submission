class Solution {
    /**
     * @param {ListNode} l1
     * @param {ListNode} l2
     * @return {ListNode}
     */
    addTwoNumbers(l1, l2) {
        let carry = 0;
        let curr1 = l1;
        let curr2 = l2;

        const dummy = new ListNode();
        let tail = dummy;

        while (curr1 !== null && curr2 !== null) {
            const sum = curr1.val + curr2.val + carry;

            const digit = sum % 10;
            carry = Math.floor(sum / 10);

            tail.next = new ListNode(digit);
            tail = tail.next;

            curr1 = curr1.next;
            curr2 = curr2.next;
        }

        while (curr1 !== null) {
            const sum = curr1.val + carry;

            const digit = sum % 10;
            carry = Math.floor(sum / 10);

            tail.next = new ListNode(digit);
            tail = tail.next;

            curr1 = curr1.next;
        }

        while (curr2 !== null) {
            const sum = curr2.val + carry;

            const digit = sum % 10;
            carry = Math.floor(sum / 10);

            tail.next = new ListNode(digit);
            tail = tail.next;

            curr2 = curr2.next;
        }

        if (carry > 0) {
            tail.next = new ListNode(carry);
        }

        return dummy.next;
    }
}
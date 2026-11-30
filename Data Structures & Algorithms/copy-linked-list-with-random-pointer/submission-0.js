class Solution {
    /**
     * @param {Node} head
     * @return {Node}
     */
    copyRandomList(head) {
        const copies = new Map();

        // This makes null next/random pointers easy to handle.
        copies.set(null, null);

        let current = head;

        // Pass 1: Create one copy for every original node.
        while (current !== null) {
            copies.set(current, new Node(current.val));
            current = current.next;
        }

        current = head;

        // Pass 2: Connect each copied node.
        while (current !== null) {
            const copiedNode = copies.get(current);

            copiedNode.next = copies.get(current.next);
            copiedNode.random = copies.get(current.random);

            current = current.next;
        }

        return copies.get(head);
    }
}
var addTwoNumbers = function(l1, l2) {
    let dummy = new ListNode(0);
    let current = dummy;
    let carry = 0;

    while (l1 !== null || l2 !== null) {
        let sum = carry;

        if (l1 !== null) {
            sum += l1.val;
        }

        if (l2 !== null) {
            sum += l2.val;
        }

        if (sum >= 10) {
            current.next = new ListNode(sum - 10);
            carry = 1;
        } else {
            current.next = new ListNode(sum);
            carry = 0;
        }

        current = current.next;

        // move pointers (this replaces i++)
        if (l1 !== null) l1 = l1.next;
        if (l2 !== null) l2 = l2.next;
    }

    // handle leftover carry (you missed this before)
    if (carry === 1) {
        current.next = new ListNode(1);
    }

    return dummy.next;
};
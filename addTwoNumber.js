/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} l1
 * @param {ListNode} l2
 * @return {ListNode}
 */
var addTwoNumbers = function(l1, l2) {
    let arr = [];
    let carry = 0
    let i = 0
    for(i = 0; i<l1.length; i++){
        let sum = l1[i] + l2[i] + carry;
        if(sum >= 10){
            arr[i] = sum - 10
            carry = 1
        } else {
            arr[i] = sum
            carry = 0
        }
    }
    return arr[1]
};
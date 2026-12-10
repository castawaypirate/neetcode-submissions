class ListNode {
    constructor(val, next=null) {
        this.value = val;
        this.next = next;
    }
}

class LinkedList {
    constructor() {
        this.head = new ListNode(-1);
        this.tail = this.head;
    }

    /**
     * @param {number} index
     * @return {number}
     */
    get(index) {
        let current = this.head.next;
        let i = 0;
        while (current) {
            if (index === i) {
               return current.value; 
            }
            i++;
            current = current.next;
        }
        return -1;
    }

    /**
     * @param {number} val
     * @return {void}
     */
    insertHead(val) {
        const newHead = new ListNode(val, this.head.next);
        this.head.next = newHead;
        if (!newHead.next) {
            this.tail = newHead
        }
    }

    /**
     * @param {number} val
     * @return {void}
     */
    insertTail(val) {
        const newTail = new ListNode(val);
        this.tail.next = newTail;
        this.tail = newTail;
    }

    /**
     * @param {number} index
     * @return {boolean}
     */
    remove(index) {
        let current = this.head;
        let i = 0;
        while (i < index && current) {
            current = current.next
            i++;
        }
        if (current && current.next) {
            if (!current.next.next) {
                this.tail = current;
            }
            current.next = current.next.next;
            return true;
        }
        return false;
    }

    /**
     * @return {number[]}
     */
    getValues() {
        let current = this.head.next;
        const arr = []
        while (current) {
            arr.push(current.value);
            current = current.next;
        }

        return arr;
    }
}

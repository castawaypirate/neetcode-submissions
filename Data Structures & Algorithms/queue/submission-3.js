class ListNode {
    constructor(value) {
        this.value = value;
        this.next = null;
        this.prev = null;
    }
}

class MyDeque {
    constructor() {
        this.head = new ListNode(-1);
        this.tail = new ListNode(-1);
        this.head.next = this.tail;
        this.tail.prev = this.head;
    }

    /**
     * @return {boolean}
     */
    isEmpty() {
        if (this.head.next === this.tail) {
            return true;
        }
        return false;
    }

    /**
     * @param {number} value
     */
    append(value) {
        const newNode = new ListNode(value);
        const tailPrev = this.tail.prev;
        tailPrev.next = newNode;
        this.tail.prev = newNode;
        newNode.next = this.tail;
        newNode.prev = tailPrev;
    }

    /**
     * @param {number} value
     * @return {void}
     */
    appendleft(value) {
        const newNode = new ListNode(value);
        const headNext = this.head.next;
        this.head.next = newNode;
        headNext.prev = newNode;
        newNode.next = headNext;
        newNode.prev = this.head;
    }

    /**
     * @return {number}
     */
    pop() {
        if (this.isEmpty()) {
            return -1;
        }
        const targetNode = this.tail.prev;
        const targetPrev = targetNode.prev;
        targetPrev.next = this.tail;
        this.tail.prev = targetPrev;
        return targetNode.value;
    }

    /**
     * @return {number}
     */
    popleft() {
        if (this.isEmpty()) {
            return -1;
        }
        const targetNode = this.head.next;
        const targetNext = targetNode.next;
        targetNext.prev = this.head;
        this.head.next = targetNext;
        return targetNode.value;
    }
}

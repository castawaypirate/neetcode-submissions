class MyDeque {
    constructor() {
        this.queue = [];
        this.length = 0;
    }

    /**
     * @return {boolean}
     */
    isEmpty() {
        if (this.length === 0) {
            return true;
        }
        return false;
    }

    /**
     * @param {number} value
     */
    append(value) {
        this.queue.push(value);
        this.length++;
    }

    /**
     * @param {number} value
     * @return {void}
     */
    appendleft(value) {
        let newArr = [];
        newArr.push(value);
        for (let i = 0;i<this.length;i++) {
            newArr.push(this.queue[i]);
        }
        this.queue = newArr;
        this.length++;
    }

    /**
     * @return {number}
     */
    pop() {
        if (this.length <= 0) {
            return -1;
        }
        let newArr = []
        let popped = this.queue[this.length-1]
        for (let i = 0;i<this.length-1;i++) {
            newArr.push(this.queue[i]);
        }
        this.length--;
        this.queue = newArr;
        return popped;
    }

    /**
     * @return {number}
     */
    popleft() {
        if (this.length <= 0) {
            return -1
        }
        let newArr = []
        let popped = this.queue[0]
        for (let i = 1;i<this.length;i++) {
            newArr.push(this.queue[i]);
        }
        this.length--;
        this.queue = newArr;
        return popped;
    }
}

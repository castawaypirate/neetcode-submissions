class DynamicArray {
    /**
     * @constructor
     * @param {number} capacity
     */
    constructor(capacity) {
        this.capacity = capacity;
        this.size = 0;
        this.array = [];
    }

    /**
     * @param {number} i
     * @returns {number}
     */
    get(i) {
        return this.array[i];
    }

    /**
     * @param {number} i
     * @param {number} n
     * @returns {void}
     */
    set(i, n) {
        this.array[i] = n;
    }

    /**
     * @param {number} n
     * @returns {void}
     */
    pushback(n) {
        this.size++;
        if (this.size > this.capacity) {
            this.resize();
        }
        this.array.push(n);
    }

    /**
     * @returns {number}
     */
    popback() {
        if (this.size > 0) {
            this.size--;
        }
        return this.array.pop();
    }

    /**
     * @returns {void}
     */
    resize() {
        this.capacity *= 2;
        const newArr = []
        for (let item of this.array) {
            newArr.push(item);
        }
        this.array = newArr;
    }

    /**
     * @returns {number}
     */
    getSize() {
        return this.size;
    }

    /**
     * @returns {number}
     */
    getCapacity() {
        return this.capacity;
    }
}

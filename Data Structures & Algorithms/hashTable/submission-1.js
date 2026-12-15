class HashNode {
    constructor(key, value) {
        this.key = key;
        this.value = value;
        this.next = null;
    }
}

class HashTable {
    /**
     * @param {number} capacity
     */
    constructor(capacity) {
        this.capacity = capacity;
        this.size = 0;
        this.arr = new Array(this.capacity).fill(null);
    }

    hashFunction(key) {
        return ((key % this.capacity) + this.capacity) % this.capacity;
    }

    /**
     * @param {number} key
     * @param {number} value
     * @return {void}
     */
    insert(key, value) {
        let index = this.hashFunction(key);
        let node = this.arr[index];

        if (!node) {
            this.arr[index] = new HashNode(key, value);
            this.size++;
        }
        else {
            let prev = null;
            while (node) {
                if (node.key === key) {
                    node.value = value;
                    return;
                }
                prev = node;
                node = node.next;
            }
            prev.next = new HashNode(key, value);
            this.size++;
        }

        if (this.size / this.capacity >= 0.5) {
            this.resize();
        }
    }

    /**
     * @param {number} key
     * @returns {number}
     */
    get(key) {
        let index = this.hashFunction(key);
        let node = this.arr[index];
        while (node) {
            if (node.key === key) {
                return node.value;
            }
            node = node.next;
        }
        return -1;
    }

    /**
     * @param {number} key
     * @returns {boolean}
     */
    remove(key) {
        let index = this.hashFunction(key);
        let node = this.arr[index];
        let prev = null;

        while (node) {
            if (node.key === key) {
                if (prev) {
                    prev.next = node.next;
                }
                else {
                    this.arr[index] = node.next;
                }
                this.size--;
                return true;
            }
            prev = node;
            node = node.next;
        }
        return false;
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

    /**
     * @return {void}
     */
    resize() {
        let newCapacity = 2 * this.capacity;
        let newArr = new Array(newCapacity).fill(null);

        for (let node of this.arr) {
            while (node) {
                let index = ((node.key % newCapacity) + newCapacity) % newCapacity;
                let current = newArr[index];
                
                if (!current) {
                    newArr[index] = new HashNode(node.key, node.value);
                }
                else {
                    let newNode = newArr[index];
                    while (newNode.next) {
                        newNode = newNode.next
                    }
                    newNode.next = new HashNode(node.key, node.value);
                }
                node = node.next;
            }
        }
        this.capacity = newCapacity;
        this.arr = newArr;
    }
}

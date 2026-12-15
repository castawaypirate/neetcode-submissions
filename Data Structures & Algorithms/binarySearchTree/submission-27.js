class TreeNode {
    constructor(key, value) {
        this.key = key;
        this.value = value;
        this.left = null;
        this.right = null;
    }
}

class TreeMap {
    constructor() {
        this.root = null;
    }

    /**
     * @param {number} key
     * @param {number} val
     * @returns {void}
     */
    insert(key, val) {
        let newNode = new TreeNode(key, val);
        if (!this.root) {
            this.root = newNode;
            return;
        }

        let current = this.root;
        while (true) {
            if (key < current.key) {
                if (!current.left) {
                    current.left = newNode;
                    return;
                }
                current = current.left;
            }
            else if (key > current.key) {
                if (!current.right) {
                    current.right = newNode;
                    return;
                }
                current = current.right;
            }
            else {
                current.value = newNode.value;
                return;
            }
        }
    }

    /**
     * @param {number} key
     * @returns {number}
     */
    get(key) {
        let current = this.root;
        while (current) {
            if (key < current.key) {
                current = current.left;
            }
            else if (key > current.key) {
                current = current.right;
            }
            else {
                return current.value;
            }
        }
        return -1;
    }

    /**
     * @returns {number}
     */
    getMin() {
        let minNode = this.findMin(this.root);
        return minNode ? minNode.value : -1;
    }

    findMin(node) {
        while (node && node.left) {
            node = node.left;
        }
        return node;
    }

    /**
     * @returns {number}
     */
    getMax() {
        let current = this.root;
        while (current && current.right) {
            current = current.right;
        }
        return current ? current.value : -1;
    }

    /**
     * @param {number} key
     * @returns {void}
     */
    remove(key) {
        this.root = this.removeHelper(key, this.root);
    }

    removeHelper(key, node) {
        if (!node) {
            return null;
        }

        if (key > node.key) {
            node.right = this.removeHelper(key, node.right);
        }
        else if (key < node.key) {
            node.left = this.removeHelper(key, node.left);
        }
        else {
            if (!node.right) {
                return node.left;
            }
            else if (!node.left) {
                return node.right;
            }
            else {
                let minNode = this.findMin(node.right);
                node.key = minNode.key;
                node.value = minNode.value
                node.right = this.removeHelper(minNode.key, node.right);
            }
        }
        return node;
    }

    /**
     * @returns {number[]}
     */
    getInorderKeys() {
        let result = [];
        this.inorderTraversal(this.root, result);
        return result;
    }

    inorderTraversal(node, result) {
        if (node) {
            this.inorderTraversal(node.left, result);
            result.push(node.key);
            this.inorderTraversal(node.right, result);
        }
    }
}

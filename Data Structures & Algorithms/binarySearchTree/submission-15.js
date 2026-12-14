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
        if (this.root === null) {
            this.root = new TreeNode(key, val)
            return;
        }

        let current = this.root;
        while (true) {
            if (current.key > key) {
                if (!current.left) {
                    current.left = new TreeNode(key, val);
                    return;
                }
                current = current.left;
            }
            else if (current.key < key) {
                if (!current.right) {
                    current.right = new TreeNode(key, val);
                    return;
                }
                current = current.right;
            }
            else {
                current.value = val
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
            if (current.key > key) {
                current = current.left;
            }
            else if (current.key < key) {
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
        this.root = this.removeHelper(this.root, key);
    }

    removeHelper(curr, key) {
        if (curr === null) {
            return null;
        }

        if (curr.key < key) {
            curr.right = this.removeHelper(curr.right, key)
        }
        else if (curr.key > key) {
            curr.left = this.removeHelper(curr.left, key)
        }
        else {
            if (curr.left === null) {
                return curr.right;
            }
            else if (curr.right === null) {
                return curr.left;
            }
            else {
                let minNode = this.findMin(curr.right);
                curr.key = minNode.key;
                curr.value = minNode.value;
                curr.right = this.removeHelper(curr.right, minNode.key);
            }
        }
        return curr;
    }

    /**
     * @returns {number[]}
     */
    getInorderKeys() {
        let result = [];
        this.inorderTraversal(this.root, result);
        return result;
    }

    inorderTraversal(root, result) {
        if (root !== null) {
            this.inorderTraversal(root.left, result);
            result.push(root.key);
            this.inorderTraversal(root.right, result);
        }
    }
}

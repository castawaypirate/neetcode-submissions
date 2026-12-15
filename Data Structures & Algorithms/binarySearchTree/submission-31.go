type TreeNode struct {
	key int
	value int
	left *TreeNode
	right *TreeNode
}

func NewTreeNode(key int, value int) *TreeNode {
	return &TreeNode {
		key: key,
		value: value,
		left: nil,
		right: nil,
	}
}

type TreeMap struct {
	root *TreeNode
}

func NewTreeMap() *TreeMap {
	return &TreeMap {
		root: nil,
	}
}

func (tm *TreeMap) Insert(key int, val int) {
	newNode := NewTreeNode(key, val)
	if tm.root == nil {
		tm.root = newNode
		return
	}

	current := tm.root;
	for current != nil {
		if key < current.key {
			if current.left == nil {
				current.left = newNode
				return
			}
			current = current.left
		} else if key > current.key {
			if current.right == nil {
				current.right = newNode
				return
			}
			current = current.right
		} else {
			current.value = newNode.value
			return
		}
	}
}

func (tm *TreeMap) Get(key int) int {
	current := tm.root
	for current != nil {
		if key < current.key {
			current = current.left
		} else if key > current.key {
			current = current.right
		} else {
			return current.value
		}
	}
	return -1
}

func (tm *TreeMap) GetMin() int {
	minNode := tm.FindMin(tm.root)
	if minNode != nil {
		return minNode.value
	}
	return -1
}

func (tm *TreeMap) FindMin(node *TreeNode) *TreeNode{
	for node != nil && node.left != nil {
		node = node.left
	}
	return node
}

func (tm *TreeMap) GetMax() int {
	current := tm.root
	for current != nil && current.right != nil {
		current = current.right
	}

	if current != nil {
		return current.value
	}
	return -1
}

func (tm *TreeMap) Remove(key int) {
	tm.root = tm.RemoveHelper(key, tm.root)
}

func (tm *TreeMap) RemoveHelper(key int, node *TreeNode) *TreeNode {
	if node == nil {
		return nil
	}

	if key < node.key {
		node.left = tm.RemoveHelper(key, node.left)
	} else if key > node.key {
		node.right = tm.RemoveHelper(key, node.right)
	} else {
		if node.right == nil {
			return node.left
		} else if node.left == nil {
			return node.right
		} else {
			minNode := tm.FindMin(node.right)
			node.key = minNode.key
			node.value = minNode.value
			node.right = tm.RemoveHelper(minNode.key, node.right)
		}
	}
	return node
}

func (tm *TreeMap) GetInorderKeys() []int {
	result := make([]int, 0)
	tm.InorderTraversal(tm.root, &result)
	return result
}

func (tm *TreeMap) InorderTraversal(node *TreeNode, result *[]int) {
	if node != nil {
		tm.InorderTraversal(node.left, result)
		*result = append(*result, node.key)
		tm.InorderTraversal(node.right, result)
	}
}
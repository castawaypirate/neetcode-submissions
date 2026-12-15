type HashNode struct {
	key int
	value int
	next *HashNode
}

func NewHashNode(key int, value int) *HashNode {
	return &HashNode{
		key: key,
		value: value,
		next: nil,
	}
}

type HashTable struct {
	capacity int
	size int
	arr []*HashNode
}

func NewHashTable(capacity int) *HashTable {
	return &HashTable {
		capacity: capacity,
		size: 0,
		arr: make([]*HashNode, capacity),
	}
}

func (ht *HashTable) HashFunction(key int) int {
	return ((key % ht.capacity) + ht.capacity) % ht.capacity
}

func (ht *HashTable) Insert(key, value int) {
	index := ht.HashFunction(key)
	node := ht.arr[index]

	if node == nil {
		ht.arr[index] = NewHashNode(key, value)
		ht.size++
	} else {
		prev := node
		for node != nil {
			if node.key == key {
				node.value = value
				return
			}
			prev = node
			node = node.next
		}
		prev.next = NewHashNode(key, value)
		ht.size++
	}

	if ht.size * 2 >= ht.capacity {
		ht.Resize()
	}
}

func (ht *HashTable) Get(key int) int {
	index := ht.HashFunction(key)
	node := ht.arr[index]

	for node != nil {
		if node.key == key {
			return node.value
		}
		node = node.next
	}
	return -1
}

func (ht *HashTable) Remove(key int) bool {
	index := ht.HashFunction(key)
	node := ht.arr[index]
	var prev *HashNode

	for node != nil {
		if node.key == key {
			if prev != nil {
				prev.next = node.next
			} else {
				ht.arr[index] = node.next
			}
			ht.size--
			return true
		}
		prev = node
		node = node.next
	}

	return false
}

func (ht *HashTable) GetSize() int {
	return ht.size
}

func (ht *HashTable) GetCapacity() int {
	return ht.capacity
}

func (ht *HashTable) Resize() {
	newCapacity := 2 * ht.capacity
	newArr := make([]*HashNode, newCapacity)

	for _, node := range ht.arr {
		for node != nil {
			index := ((node.key % newCapacity) + newCapacity) % newCapacity
			newNode := newArr[index]
			if newNode == nil {
				newArr[index] = NewHashNode(node.key, node.value)
			} else {
				for newNode.next != nil {
					newNode = newNode.next
				}
				newNode.next = NewHashNode(node.key, node.value)
			}
			node = node.next
		}
	}

	ht.capacity = newCapacity
	ht.arr = newArr
}

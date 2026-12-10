type ListNode struct {
	value int
	next *ListNode
}

func NewListNode(value int, next *ListNode) *ListNode {
	return &ListNode{
		value : value,
		next : next,
	}
}

type LinkedList struct {
	head *ListNode
	tail *ListNode
}

func NewLinkedList() *LinkedList {
	head := NewListNode(-1, nil)
	return &LinkedList{
		head : head,
		tail : head,
	}
}

func (ll *LinkedList) Get(index int) int {
	current := ll.head.next
	i := 0
	for current != nil {
		if index == i {
			return current.value
		}
		current = current.next
		i++
	}
	return -1
}

func (ll *LinkedList) InsertHead(val int) {
	newHead := NewListNode(val, ll.head.next)
	ll.head.next = newHead
	if ll.head == ll.tail {
		ll.tail = ll.head.next
	}
}

func (ll *LinkedList) InsertTail(val int) {
	newTail := NewListNode(val, nil)
	ll.tail.next = newTail
	ll.tail = newTail
}

func (ll *LinkedList) Remove(index int) bool {
	if index < 0 {
		return false
	}
	current := ll.head
	i := 0
	for i<index && current != nil {
		current = current.next
		i++
	}
	
	if current != nil && current.next != nil {
		if ll.tail == current.next {
			ll.tail = current
		}
		current.next = current.next.next
		return true
	}
	return false
}

func (ll *LinkedList) GetValues() []int {
	current := ll.head.next
	arr := make([]int, 0)
	for current != nil {
		arr = append(arr, current.value)
		current = current.next
	}
	return arr
}

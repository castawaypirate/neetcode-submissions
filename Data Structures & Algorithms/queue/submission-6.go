type ListNode struct {
	value int
	next *ListNode
	prev *ListNode
}

func NewListNode(value int) *ListNode {
	return &ListNode {
		value: value,
		next: nil,
		prev: nil,
	}
}

type Deque struct {
	head *ListNode
	tail *ListNode
}


func NewDeque() *Deque {
	head := NewListNode(-1)
	tail := NewListNode(-1)
	head.next = tail
	tail.prev = head
	return &Deque {
		head: head,
		tail: tail,
	}
}

func (d *Deque) IsEmpty() bool {
	return d.head.next == d.tail
}

func (d *Deque) Append(value int) {
	newNode := NewListNode(value)
	tailPrev := d.tail.prev
	d.tail.prev = newNode
	newNode.next = d.tail
	tailPrev.next = newNode
	newNode.prev = tailPrev
}

func (d *Deque) AppendLeft(value int) {
	newNode := NewListNode(value)
	headNext := d.head.next
	d.head.next = newNode
	newNode.prev = d.head
	headNext.prev = newNode
	newNode.next = headNext
}

func (d *Deque) Pop() int {
	if d.IsEmpty() {
		return -1;
	}
	targetNode := d.tail.prev
	targetPrev := targetNode.prev
	targetPrev.next = d.tail
	d.tail.prev = targetPrev

	return targetNode.value
}

func (d *Deque) PopLeft() int {
	if d.IsEmpty() {
		return -1;
	}
	targetNode := d.head.next
	targetNext := targetNode.next
	targetNext.prev = d.head
	d.head.next = targetNext

	return targetNode.value
}

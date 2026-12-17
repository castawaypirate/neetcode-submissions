type MinHeap struct {
	heap []int
}

func NewMinHeap() *MinHeap {
	return &MinHeap {
		heap: make([]int, 0),
	}

}

func (mh *MinHeap) Push(val int) {
	mh.heap = append(mh.heap, val)
	mh._bubbleUp(len(mh.heap) - 1)
	fmt.Println(mh.heap)
}

func (mh *MinHeap) Pop() int {
	if len(mh.heap) == 0 {
		return -1
	}
	if len(mh.heap) == 1 {
		popped := mh.heap[len(mh.heap)-1]
		mh.heap = mh.heap[:len(mh.heap)-1] 
		return popped
	}

	root := mh.heap[0]
	mh.heap[0], mh.heap = mh.heap[len(mh.heap)-1], mh.heap[:len(mh.heap)-1]
	mh._bubbleDown(0)
	
	return root
}

func (mh *MinHeap) Top() int {
	if len(mh.heap) == 0 {
		return -1
	}
	return mh.heap[0]
}

func (mh *MinHeap) Heapify(nums []int) {
	mh.heap = append([]int{}, nums...)
	for i:= int(len(mh.heap) / 2) - 1 ; i >= 0 ; i-- {
		mh._bubbleDown(i)
	}
}

func (mh *MinHeap) _bubbleUp(index int) {
	parent := int((index - 1) / 2)
	for index > 0 && mh.heap[parent] > mh.heap[index] {
		mh.heap[parent], mh.heap[index] = mh.heap[index], mh.heap[parent]
		index = parent
		parent = int((index - 1) / 2)
	}
}

func (mh *MinHeap) _bubbleDown(index int) {
	child := 2 * index + 1
	for child < len(mh.heap) {
		if child + 1 < len(mh.heap) && mh.heap[child] > mh.heap[child + 1] {
			child++
		}

		if (mh.heap[index] <= mh.heap[child]) {
			break
		}

		mh.heap[child], mh.heap[index] = mh.heap[index], mh.heap[child]
		index = child
		child = 2 * index + 1
	}
}

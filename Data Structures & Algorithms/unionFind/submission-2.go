type UnionFind struct {
	parent []int
	size []int
	numComponents int
}

func NewUnionFind(n int) *UnionFind {
	parent := make([]int, n)
	size := make([]int, n)
	for i:=0;i<n;i++ {
		parent[i] = i
		size[i] = 1
	}
	return &UnionFind {
		parent: parent,
		size: size,
		numComponents: n,
	}
}

func (uf *UnionFind) Find(x int) int {
	if uf.parent[x] != x {
		uf.parent[x] = uf.Find(uf.parent[x])
	}
	return uf.parent[x]
}

func (uf *UnionFind) IsSameComponent(x, y int) bool {
	return uf.Find(x) == uf.Find(y)
}

func (uf *UnionFind) Union(x, y int) bool {
	root_x := uf.Find(x)
	root_y := uf.Find(y)
	if root_x != root_y {
		if uf.size[root_x] > uf.size[root_y] {
			uf.parent[root_y] = root_x
			uf.size[root_x] += uf.size[root_y]
		} else {
			uf.parent[root_x] = root_y
			uf.size[root_y] += uf.size[root_x]
		}
		uf.numComponents--
		return true
	}
	return false
}

func (uf *UnionFind) GetNumComponents() int {
	return uf.numComponents
}

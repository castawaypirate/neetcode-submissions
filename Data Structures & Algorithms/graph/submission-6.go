type Graph struct {
	adjList map[int]map[int]bool
}

func NewGraph() *Graph {
	return &Graph {
		adjList: make(map[int]map[int]bool),
	}
}

func (g *Graph) AddEdge(src, dst int) {
	if _, exists := g.adjList[src]; !exists {
		g.adjList[src] = make(map[int]bool)
	}

	if _, exists := g.adjList[dst]; !exists {
		g.adjList[dst] = make(map[int]bool)
	}

	g.adjList[src][dst] = true
}

func (g *Graph) RemoveEdge(src, dst int) bool {
	if _, exists := g.adjList[src]; !exists {
		return false;
	}

	if _, exists := g.adjList[src][dst]; !exists {
		return false
	}

	delete(g.adjList[src], dst)
	return true
}

func (g *Graph) HasPath(src, dst int) bool {
	visited := make(map[int]bool)
	return g._dfs(src, dst, visited)
}

func (g *Graph) _dfs(src, dst int, visited map[int]bool) bool {
	if src == dst {
		return true
	}
	visited[src] = true
	if neighbors, exists := g.adjList[src]; exists {
		for neighbor := range neighbors {
			if visited[neighbor] == false {
				if g._dfs(neighbor, dst, visited) {
					return true
				}
			}
		}
	}
	return false
}

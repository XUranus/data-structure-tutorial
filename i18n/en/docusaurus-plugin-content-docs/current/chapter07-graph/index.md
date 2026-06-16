---
title: Graph
sidebar_position: 8
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Graph

## What is a Graph?

In the previous chapters, we learned about linear structures (arrays, linked lists, stacks, queues) and tree structures (binary trees, heaps). These structures share a common characteristic: the relationship between elements is one-to-one or one-to-many. However, in reality, many relationships are **many-to-many** -- for example:

- **Social networks**: You and your friends follow each other; your friend's friend may also be your friend, with complex interconnections
- **City maps**: Cities are connected by multiple roads; there may be multiple routes from city A to city B
- **Web links**: A web page can link to multiple pages and can also be linked to by multiple pages

These **many-to-many** relationships require a **Graph** to represent.

```mermaid
graph LR
    A((Beijing)) --- B((Tianjin))
    A --- C((Shijiazhuang))
    B --- D((Jinan))
    C --- D
    A --- D
    B --- E((Qingdao))
    D --- E
    style A fill:#3b82f6,color:#fff
    style D fill:#10b981,color:#fff
```

> A graph is a data structure composed of **vertices** and **edges**, used to represent many-to-many relationships between elements.

## Basic Graph Terminology

Before learning about graphs, we need to understand some basic concepts:

| Term | English | Meaning | Analogy |
|------|---------|---------|---------|
| Vertex | Vertex | A node in the graph | A person in a social network |
| Edge | Edge | A line connecting two vertices | A friendship between two people |
| Directed Graph | Directed Graph | A graph whose edges have direction | Weibo follow (A follows B, B doesn't necessarily follow A) |
| Undirected Graph | Undirected Graph | A graph whose edges have no direction | WeChat friends (mutual friends) |
| Weight | Weight | A value on an edge | Distance between two cities |
| Degree | Degree | Number of edges connected to a vertex | Number of friends a person has |
| In-Degree | In-Degree | Number of edges pointing to a vertex | How many people follow you |
| Out-Degree | Out-Degree | Number of edges going out from a vertex | How many people you follow |

```mermaid
graph LR
    A((A)) -->|2| B((B))
    A -->|5| C((C))
    B -->|1| C
    B -->|7| D((D))
    C -->|3| D
    style A fill:#3b82f6,color:#fff
    style D fill:#f59e0b,color:#fff
```

The graph above is a **directed weighted graph**:
- Vertex A has an out-degree of 2 (pointing to B and C) and an in-degree of 0
- Vertex B has an in-degree of 1 (from A) and an out-degree of 2 (pointing to C and D)
- The numbers on the edges represent weights (e.g., distance or cost)

## Graph Storage Methods

There are two common ways to store graphs in memory: **Adjacency Matrix** and **Adjacency List**.

### Adjacency Matrix

An adjacency matrix is a 2D array `matrix[i][j]`. If there is an edge between vertex i and vertex j, then `matrix[i][j] = 1` (or the weight value); otherwise it is 0.

For the following graph:

```mermaid
graph LR
    A((0)) --- B((1))
    A --- C((2))
    B --- C
    B --- D((3))
    C --- D
    style A fill:#3b82f6,color:#fff
    style D fill:#f59e0b,color:#fff
```

Its adjacency matrix is:

| | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| **0** | 0 | 1 | 1 | 0 |
| **1** | 1 | 0 | 1 | 1 |
| **2** | 1 | 1 | 0 | 1 |
| **3** | 0 | 1 | 1 | 0 |

**Characteristics**:
- Space complexity: O(V^2), where V is the number of vertices
- Check if two vertices are connected: O(1)
- Find all neighbors of a vertex: O(V)
- Suitable for **dense graphs** (graphs with many edges)

### Adjacency List

An adjacency list maintains a list for each vertex, storing the indices of all its neighbors.

```mermaid
graph TD
    subgraph Adjacency List
    A0["0"] --> A1["1"]
    A0 --> A2["2"]
    B0["1"] --> B1["0"]
    B0 --> B2["2"]
    B0 --> B3["3"]
    C0["2"] --> C1["0"]
    C0 --> C2["1"]
    C0 --> C3["3"]
    D0["3"] --> D1["1"]
    D0 --> D2["2"]
    end
```

**Characteristics**:
- Space complexity: O(V + E), where E is the number of edges
- Check if two vertices are connected: O(degree)
- Find all neighbors of a vertex: O(degree)
- Suitable for **sparse graphs** (graphs with fewer edges)

### Comparison of the Two Representations

| Feature | Adjacency Matrix | Adjacency List |
|---------|-----------------|----------------|
| Space complexity | O(V^2) | O(V + E) |
| Check if edge exists | O(1) | O(degree) |
| Traverse all neighbors | O(V) | O(degree) |
| Add edge | O(1) | O(1) |
| Best for | Dense graphs | Sparse graphs |
| Implementation difficulty | Simple | Slightly more complex |

> In practice, **adjacency lists are more commonly used** because real-world graphs are mostly sparse (e.g., in a social network, a person cannot be friends with everyone).

## Graph Traversal

Graph traversal means starting from a vertex and visiting all vertices in the graph according to some rule. The two most common traversal methods are **Breadth-First Search (BFS)** and **Depth-First Search (DFS)**.

### Breadth-First Search (BFS)

The core idea of BFS is to **expand level by level** -- first visit all vertices at distance 1 from the starting point, then visit vertices at distance 2, and so on. It is implemented using a **queue**.

```mermaid
graph TD
    A((A)) --> B((B))
    A --> C((C))
    B --> D((D))
    B --> E((E))
    C --> F((F))
    C --> G((G))
    style A fill:#ef4444,color:#fff
```

**BFS traversal process** (starting from A):

| Step | Queue State | Visited Node | Description |
|------|-------------|--------------|-------------|
| 1 | [A] | A | Starting point A enters the queue |
| 2 | [B, C] | B | A dequeued, neighbors B and C enqueued |
| 3 | [C, D, E] | C | B dequeued, neighbors D and E enqueued |
| 4 | [D, E, F, G] | D | C dequeued, neighbors F and G enqueued |
| 5 | [E, F, G] | E | D dequeued, no new neighbors |
| 6 | [F, G] | F | E dequeued, no new neighbors |
| 7 | [G] | G | F dequeued, no new neighbors |
| 8 | [] | - | G dequeued, queue is empty, traversal complete |

Traversal order: A -> B -> C -> D -> E -> F -> G

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
from collections import deque

def bfs(graph, start):
    """Breadth-First Search"""
    visited = set()       # Track visited vertices
    queue = deque([start]) # Use a queue
    visited.add(start)
    result = []

    while queue:
        vertex = queue.popleft()  # Dequeue from front
        result.append(vertex)

        for neighbor in graph[vertex]:
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)

    return result

# Represent graph using adjacency list
graph = {
    'A': ['B', 'C'],
    'B': ['A', 'D', 'E'],
    'C': ['A', 'F', 'G'],
    'D': ['B'],
    'E': ['B'],
    'F': ['C'],
    'G': ['C']
}

print(bfs(graph, 'A'))  # ['A', 'B', 'C', 'D', 'E', 'F', 'G']
```

</TabItem>
<TabItem value="c" label="C">

```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MAX_VERTICES 100

// Adjacency list node
typedef struct Node {
    int vertex;
    struct Node* next;
} Node;

// Graph structure
typedef struct {
    Node* adj[MAX_VERTICES]; // Adjacency list
    int numVertices;
} Graph;

// Create new node
Node* createNode(int v) {
    Node* newNode = (Node*)malloc(sizeof(Node));
    newNode->vertex = v;
    newNode->next = NULL;
    return newNode;
}

// Initialize graph
Graph* createGraph(int vertices) {
    Graph* graph = (Graph*)malloc(sizeof(Graph));
    graph->numVertices = vertices;
    for (int i = 0; i < vertices; i++) {
        graph->adj[i] = NULL;
    }
    return graph;
}

// Add undirected edge
void addEdge(Graph* graph, int src, int dest) {
    Node* newNode = createNode(dest);
    newNode->next = graph->adj[src];
    graph->adj[src] = newNode;

    newNode = createNode(src);
    newNode->next = graph->adj[dest];
    graph->adj[dest] = newNode;
}

// Breadth-First Search
void bfs(Graph* graph, int start) {
    int visited[MAX_VERTICES] = {0};
    int queue[MAX_VERTICES];
    int front = 0, rear = 0;

    visited[start] = 1;
    queue[rear++] = start;

    printf("BFS: ");
    while (front < rear) {
        int vertex = queue[front++];
        printf("%d ", vertex);

        Node* temp = graph->adj[vertex];
        while (temp) {
            if (!visited[temp->vertex]) {
                visited[temp->vertex] = 1;
                queue[rear++] = temp->vertex;
            }
            temp = temp->next;
        }
    }
    printf("\n");
}

int main() {
    Graph* graph = createGraph(7);
    addEdge(graph, 0, 1);  // A-B
    addEdge(graph, 0, 2);  // A-C
    addEdge(graph, 1, 3);  // B-D
    addEdge(graph, 1, 4);  // B-E
    addEdge(graph, 2, 5);  // C-F
    addEdge(graph, 2, 6);  // C-G

    bfs(graph, 0);  // BFS: 0 1 2 3 4 5 6
    return 0;
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
#include <iostream>
#include <vector>
#include <queue>
using namespace std;

class Graph {
    int numVertices;
    vector<vector<int>> adj;

public:
    Graph(int v) : numVertices(v), adj(v) {}

    void addEdge(int src, int dest) {
        adj[src].push_back(dest);
        adj[dest].push_back(src); // Undirected graph
    }

    vector<int> bfs(int start) {
        vector<bool> visited(numVertices, false);
        queue<int> q;
        vector<int> result;

        visited[start] = true;
        q.push(start);

        while (!q.empty()) {
            int vertex = q.front();
            q.pop();
            result.push_back(vertex);

            for (int neighbor : adj[vertex]) {
                if (!visited[neighbor]) {
                    visited[neighbor] = true;
                    q.push(neighbor);
                }
            }
        }
        return result;
    }
};

int main() {
    Graph g(7);
    g.addEdge(0, 1); // A-B
    g.addEdge(0, 2); // A-C
    g.addEdge(1, 3); // B-D
    g.addEdge(1, 4); // B-E
    g.addEdge(2, 5); // C-F
    g.addEdge(2, 6); // C-G

    vector<int> result = g.bfs(0);
    cout << "BFS: ";
    for (int v : result) cout << v << " ";
    // BFS: 0 1 2 3 4 5 6
    return 0;
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
use std::collections::{VecDeque, HashSet, HashMap};

fn bfs(graph: &HashMap<char, Vec<char>>, start: char) -> Vec<char> {
    let mut visited = HashSet::new();
    let mut queue = VecDeque::new();
    let mut result = Vec::new();

    visited.insert(start);
    queue.push_back(start);

    while let Some(vertex) = queue.pop_front() {
        result.push(vertex);

        if let Some(neighbors) = graph.get(&vertex) {
            for &neighbor in neighbors {
                if !visited.contains(&neighbor) {
                    visited.insert(neighbor);
                    queue.push_back(neighbor);
                }
            }
        }
    }

    result
}

fn main() {
    let mut graph = HashMap::new();
    graph.insert('A', vec!['B', 'C']);
    graph.insert('B', vec!['A', 'D', 'E']);
    graph.insert('C', vec!['A', 'F', 'G']);
    graph.insert('D', vec!['B']);
    graph.insert('E', vec!['B']);
    graph.insert('F', vec!['C']);
    graph.insert('G', vec!['C']);

    let result = bfs(&graph, 'A');
    println!("BFS: {:?}", result);
    // BFS: ['A', 'B', 'C', 'D', 'E', 'F', 'G']
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
import java.util.*;

public class GraphBFS {
    private int numVertices;
    private List<List<Integer>> adj;

    public GraphBFS(int v) {
        this.numVertices = v;
        this.adj = new ArrayList<>();
        for (int i = 0; i < v; i++) {
            adj.add(new ArrayList<>());
        }
    }

    public void addEdge(int src, int dest) {
        adj.get(src).add(dest);
        adj.get(dest).add(src); // Undirected graph
    }

    public List<Integer> bfs(int start) {
        boolean[] visited = new boolean[numVertices];
        Queue<Integer> queue = new LinkedList<>();
        List<Integer> result = new ArrayList<>();

        visited[start] = true;
        queue.offer(start);

        while (!queue.isEmpty()) {
            int vertex = queue.poll();
            result.add(vertex);

            for (int neighbor : adj.get(vertex)) {
                if (!visited[neighbor]) {
                    visited[neighbor] = true;
                    queue.offer(neighbor);
                }
            }
        }
        return result;
    }

    public static void main(String[] args) {
        GraphBFS g = new GraphBFS(7);
        g.addEdge(0, 1); // A-B
        g.addEdge(0, 2); // A-C
        g.addEdge(1, 3); // B-D
        g.addEdge(1, 4); // B-E
        g.addEdge(2, 5); // C-F
        g.addEdge(2, 6); // C-G

        System.out.println("BFS: " + g.bfs(0));
        // BFS: [0, 1, 2, 3, 4, 5, 6]
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import java.util.LinkedList
import java.util.Queue

class Graph(private val numVertices: Int) {
    private val adj = Array(numVertices) { mutableListOf<Int>() }

    fun addEdge(src: Int, dest: Int) {
        adj[src].add(dest)
        adj[dest].add(src) // Undirected graph
    }

    fun bfs(start: Int): List<Int> {
        val visited = BooleanArray(numVertices)
        val queue: Queue<Int> = LinkedList()
        val result = mutableListOf<Int>()

        visited[start] = true
        queue.offer(start)

        while (queue.isNotEmpty()) {
            val vertex = queue.poll()
            result.add(vertex)

            for (neighbor in adj[vertex]) {
                if (!visited[neighbor]) {
                    visited[neighbor] = true
                    queue.offer(neighbor)
                }
            }
        }
        return result
    }
}

fun main() {
    val g = Graph(7)
    g.addEdge(0, 1) // A-B
    g.addEdge(0, 2) // A-C
    g.addEdge(1, 3) // B-D
    g.addEdge(1, 4) // B-E
    g.addEdge(2, 5) // C-F
    g.addEdge(2, 6) // C-G

    println("BFS: ${g.bfs(0)}")
    // BFS: [0, 1, 2, 3, 4, 5, 6]
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
package main

import "fmt"

type Graph struct {
    numVertices int
    adj         [][]int
}

func NewGraph(v int) *Graph {
    adj := make([][]int, v)
    for i := range adj {
        adj[i] = []int{}
    }
    return &Graph{numVertices: v, adj: adj}
}

func (g *Graph) AddEdge(src, dest int) {
    g.adj[src] = append(g.adj[src], dest)
    g.adj[dest] = append(g.adj[dest], src) // Undirected graph
}

func (g *Graph) BFS(start int) []int {
    visited := make([]bool, g.numVertices)
    queue := []int{start}
    visited[start] = true
    result := []int{}

    for len(queue) > 0 {
        vertex := queue[0]
        queue = queue[1:]
        result = append(result, vertex)

        for _, neighbor := range g.adj[vertex] {
            if !visited[neighbor] {
                visited[neighbor] = true
                queue = append(queue, neighbor)
            }
        }
    }
    return result
}

func main() {
    g := NewGraph(7)
    g.AddEdge(0, 1) // A-B
    g.AddEdge(0, 2) // A-C
    g.AddEdge(1, 3) // B-D
    g.AddEdge(1, 4) // B-E
    g.AddEdge(2, 5) // C-F
    g.AddEdge(2, 6) // C-G

    fmt.Println("BFS:", g.BFS(0))
    // BFS: [0 1 2 3 4 5 6]
}
```

</TabItem>
</Tabs>

### Depth-First Search (DFS)

The core idea of DFS is to **go as deep as possible, then backtrack** -- starting from the starting point, go as deep as possible along one path, and when you can't go further, backtrack to the last fork and continue exploring other paths. It is implemented using a **stack** (or recursion).

```mermaid
graph TD
    A((A)) --> B((B))
    A --> C((C))
    B --> D((D))
    B --> E((E))
    C --> F((F))
    C --> G((G))
    style A fill:#ef4444,color:#fff
```

**DFS traversal process** (starting from A, recursive implementation):

| Step | Current Node | Operation | Description |
|------|-------------|-----------|-------------|
| 1 | A | Visit A, go to B | Start from A, choose first neighbor B |
| 2 | B | Visit B, go to D | Continue deeper, choose first neighbor D |
| 3 | D | Visit D, backtrack | D has no unvisited neighbors, backtrack to B |
| 4 | B | Go to E | Return to B, explore next neighbor E |
| 5 | E | Visit E, backtrack | E has no unvisited neighbors, backtrack to B, then to A |
| 6 | A | Go to C | Return to A, explore next neighbor C |
| 7 | C | Visit C, go to F | Continue deeper, choose first neighbor F |
| 8 | F | Visit F, backtrack | F has no unvisited neighbors, backtrack to C |
| 9 | C | Go to G | Return to C, explore next neighbor G |
| 10 | G | Visit G, done | G has no unvisited neighbors, backtrack to C, then to A, traversal complete |

Traversal order: A -> B -> D -> E -> C -> F -> G

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
def dfs_recursive(graph, vertex, visited=None, result=None):
    """Depth-First Search (recursive implementation)"""
    if visited is None:
        visited = set()
    if result is None:
        result = []

    visited.add(vertex)
    result.append(vertex)

    for neighbor in graph[vertex]:
        if neighbor not in visited:
            dfs_recursive(graph, neighbor, visited, result)

    return result

def dfs_iterative(graph, start):
    """Depth-First Search (iterative implementation, using stack)"""
    visited = set()
    stack = [start]
    result = []

    while stack:
        vertex = stack.pop()
        if vertex not in visited:
            visited.add(vertex)
            result.append(vertex)
            # Note: push in reverse order to maintain consistent visit order
            for neighbor in reversed(graph[vertex]):
                if neighbor not in visited:
                    stack.append(neighbor)

    return result

# Represent graph using adjacency list
graph = {
    'A': ['B', 'C'],
    'B': ['A', 'D', 'E'],
    'C': ['A', 'F', 'G'],
    'D': ['B'],
    'E': ['B'],
    'F': ['C'],
    'G': ['C']
}

print(dfs_recursive(graph, 'A'))  # ['A', 'B', 'D', 'E', 'C', 'F', 'G']
print(dfs_iterative(graph, 'A'))  # ['A', 'B', 'D', 'E', 'C', 'F', 'G']
```

</TabItem>
<TabItem value="c" label="C">

```c
#include <stdio.h>
#include <stdlib.h>

#define MAX_VERTICES 100

typedef struct Node {
    int vertex;
    struct Node* next;
} Node;

typedef struct {
    Node* adj[MAX_VERTICES];
    int numVertices;
} Graph;

Node* createNode(int v) {
    Node* newNode = (Node*)malloc(sizeof(Node));
    newNode->vertex = v;
    newNode->next = NULL;
    return newNode;
}

Graph* createGraph(int vertices) {
    Graph* graph = (Graph*)malloc(sizeof(Graph));
    graph->numVertices = vertices;
    for (int i = 0; i < vertices; i++) {
        graph->adj[i] = NULL;
    }
    return graph;
}

void addEdge(Graph* graph, int src, int dest) {
    Node* newNode = createNode(dest);
    newNode->next = graph->adj[src];
    graph->adj[src] = newNode;

    newNode = createNode(src);
    newNode->next = graph->adj[dest];
    graph->adj[dest] = newNode;
}

// Depth-First Search (recursive)
void dfsHelper(Graph* graph, int vertex, int visited[]) {
    visited[vertex] = 1;
    printf("%d ", vertex);

    Node* temp = graph->adj[vertex];
    while (temp) {
        if (!visited[temp->vertex]) {
            dfsHelper(graph, temp->vertex, visited);
        }
        temp = temp->next;
    }
}

void dfs(Graph* graph, int start) {
    int visited[MAX_VERTICES] = {0};
    printf("DFS: ");
    dfsHelper(graph, start, visited);
    printf("\n");
}

int main() {
    Graph* graph = createGraph(7);
    addEdge(graph, 0, 1);
    addEdge(graph, 0, 2);
    addEdge(graph, 1, 3);
    addEdge(graph, 1, 4);
    addEdge(graph, 2, 5);
    addEdge(graph, 2, 6);

    dfs(graph, 0);  // DFS: 0 1 3 4 2 5 6
    return 0;
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
#include <iostream>
#include <vector>
#include <stack>
using namespace std;

class Graph {
    int numVertices;
    vector<vector<int>> adj;

public:
    Graph(int v) : numVertices(v), adj(v) {}

    void addEdge(int src, int dest) {
        adj[src].push_back(dest);
        adj[dest].push_back(src);
    }

    // DFS recursive implementation
    void dfsHelper(int vertex, vector<bool>& visited, vector<int>& result) {
        visited[vertex] = true;
        result.push_back(vertex);

        for (int neighbor : adj[vertex]) {
            if (!visited[neighbor]) {
                dfsHelper(neighbor, visited, result);
            }
        }
    }

    vector<int> dfs(int start) {
        vector<bool> visited(numVertices, false);
        vector<int> result;
        dfsHelper(start, visited, result);
        return result;
    }

    // DFS iterative implementation
    vector<int> dfsIterative(int start) {
        vector<bool> visited(numVertices, false);
        stack<int> s;
        vector<int> result;

        s.push(start);

        while (!s.empty()) {
            int vertex = s.top();
            s.pop();

            if (!visited[vertex]) {
                visited[vertex] = true;
                result.push_back(vertex);

                for (auto it = adj[vertex].rbegin(); it != adj[vertex].rend(); ++it) {
                    if (!visited[*it]) {
                        s.push(*it);
                    }
                }
            }
        }
        return result;
    }
};

int main() {
    Graph g(7);
    g.addEdge(0, 1);
    g.addEdge(0, 2);
    g.addEdge(1, 3);
    g.addEdge(1, 4);
    g.addEdge(2, 5);
    g.addEdge(2, 6);

    vector<int> result = g.dfs(0);
    cout << "DFS: ";
    for (int v : result) cout << v << " ";
    // DFS: 0 1 3 4 2 5 6
    return 0;
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
use std::collections::{HashSet, HashMap};

fn dfs(graph: &HashMap<char, Vec<char>>, start: char) -> Vec<char> {
    let mut visited = HashSet::new();
    let mut result = Vec::new();
    dfs_helper(graph, start, &mut visited, &mut result);
    result
}

fn dfs_helper(
    graph: &HashMap<char, Vec<char>>,
    vertex: char,
    visited: &mut HashSet<char>,
    result: &mut Vec<char>,
) {
    visited.insert(vertex);
    result.push(vertex);

    if let Some(neighbors) = graph.get(&vertex) {
        for &neighbor in neighbors {
            if !visited.contains(&neighbor) {
                dfs_helper(graph, neighbor, visited, result);
            }
        }
    }
}

fn main() {
    let mut graph = HashMap::new();
    graph.insert('A', vec!['B', 'C']);
    graph.insert('B', vec!['A', 'D', 'E']);
    graph.insert('C', vec!['A', 'F', 'G']);
    graph.insert('D', vec!['B']);
    graph.insert('E', vec!['B']);
    graph.insert('F', vec!['C']);
    graph.insert('G', vec!['C']);

    let result = dfs(&graph, 'A');
    println!("DFS: {:?}", result);
    // DFS: ['A', 'B', 'D', 'E', 'C', 'F', 'G']
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
import java.util.*;

public class GraphDFS {
    private int numVertices;
    private List<List<Integer>> adj;

    public GraphDFS(int v) {
        this.numVertices = v;
        this.adj = new ArrayList<>();
        for (int i = 0; i < v; i++) {
            adj.add(new ArrayList<>());
        }
    }

    public void addEdge(int src, int dest) {
        adj.get(src).add(dest);
        adj.get(dest).add(src);
    }

    // DFS recursive implementation
    private void dfsHelper(int vertex, boolean[] visited, List<Integer> result) {
        visited[vertex] = true;
        result.add(vertex);

        for (int neighbor : adj.get(vertex)) {
            if (!visited[neighbor]) {
                dfsHelper(neighbor, visited, result);
            }
        }
    }

    public List<Integer> dfs(int start) {
        boolean[] visited = new boolean[numVertices];
        List<Integer> result = new ArrayList<>();
        dfsHelper(start, visited, result);
        return result;
    }

    // DFS iterative implementation
    public List<Integer> dfsIterative(int start) {
        boolean[] visited = new boolean[numVertices];
        Deque<Integer> stack = new ArrayDeque<>();
        List<Integer> result = new ArrayList<>();

        stack.push(start);

        while (!stack.isEmpty()) {
            int vertex = stack.pop();
            if (!visited[vertex]) {
                visited[vertex] = true;
                result.add(vertex);

                List<Integer> neighbors = adj.get(vertex);
                for (int i = neighbors.size() - 1; i >= 0; i--) {
                    if (!visited[neighbors.get(i)]) {
                        stack.push(neighbors.get(i));
                    }
                }
            }
        }
        return result;
    }

    public static void main(String[] args) {
        GraphDFS g = new GraphDFS(7);
        g.addEdge(0, 1);
        g.addEdge(0, 2);
        g.addEdge(1, 3);
        g.addEdge(1, 4);
        g.addEdge(2, 5);
        g.addEdge(2, 6);

        System.out.println("DFS: " + g.dfs(0));
        // DFS: [0, 1, 3, 4, 2, 5, 6]
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
class Graph(private val numVertices: Int) {
    private val adj = Array(numVertices) { mutableListOf<Int>() }

    fun addEdge(src: Int, dest: Int) {
        adj[src].add(dest)
        adj[dest].add(src)
    }

    // DFS recursive implementation
    private fun dfsHelper(vertex: Int, visited: BooleanArray, result: MutableList<Int>) {
        visited[vertex] = true
        result.add(vertex)

        for (neighbor in adj[vertex]) {
            if (!visited[neighbor]) {
                dfsHelper(neighbor, visited, result)
            }
        }
    }

    fun dfs(start: Int): List<Int> {
        val visited = BooleanArray(numVertices)
        val result = mutableListOf<Int>()
        dfsHelper(start, visited, result)
        return result
    }

    // DFS iterative implementation
    fun dfsIterative(start: Int): List<Int> {
        val visited = BooleanArray(numVertices)
        val stack = ArrayDeque<Int>()
        val result = mutableListOf<Int>()

        stack.push(start)

        while (stack.isNotEmpty()) {
            val vertex = stack.pop()
            if (!visited[vertex]) {
                visited[vertex] = true
                result.add(vertex)

                for (neighbor in adj[vertex].reversed()) {
                    if (!visited[neighbor]) {
                        stack.push(neighbor)
                    }
                }
            }
        }
        return result
    }
}

fun main() {
    val g = Graph(7)
    g.addEdge(0, 1)
    g.addEdge(0, 2)
    g.addEdge(1, 3)
    g.addEdge(1, 4)
    g.addEdge(2, 5)
    g.addEdge(2, 6)

    println("DFS: ${g.dfs(0)}")
    // DFS: [0, 1, 3, 4, 2, 5, 6]
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
package main

import "fmt"

type Graph struct {
    numVertices int
    adj         [][]int
}

func NewGraph(v int) *Graph {
    adj := make([][]int, v)
    for i := range adj {
        adj[i] = []int{}
    }
    return &Graph{numVertices: v, adj: adj}
}

func (g *Graph) AddEdge(src, dest int) {
    g.adj[src] = append(g.adj[src], dest)
    g.adj[dest] = append(g.adj[dest], src)
}

// DFS recursive implementation
func (g *Graph) dfsHelper(vertex int, visited []bool, result *[]int) {
    visited[vertex] = true
    *result = append(*result, vertex)

    for _, neighbor := range g.adj[vertex] {
        if !visited[neighbor] {
            g.dfsHelper(neighbor, visited, result)
        }
    }
}

func (g *Graph) DFS(start int) []int {
    visited := make([]bool, g.numVertices)
    result := []int{}
    g.dfsHelper(start, visited, &result)
    return result
}

// DFS iterative implementation
func (g *Graph) DFSIterative(start int) []int {
    visited := make([]bool, g.numVertices)
    stack := []int{start}
    result := []int{}

    for len(stack) > 0 {
        vertex := stack[len(stack)-1]
        stack = stack[:len(stack)-1]

        if !visited[vertex] {
            visited[vertex] = true
            result = append(result, vertex)

            neighbors := g.adj[vertex]
            for i := len(neighbors) - 1; i >= 0; i-- {
                if !visited[neighbors[i]] {
                    stack = append(stack, neighbors[i])
                }
            }
        }
    }
    return result
}

func main() {
    g := NewGraph(7)
    g.AddEdge(0, 1)
    g.AddEdge(0, 2)
    g.AddEdge(1, 3)
    g.AddEdge(1, 4)
    g.AddEdge(2, 5)
    g.AddEdge(2, 6)

    fmt.Println("DFS:", g.DFS(0))
    // DFS: [0 1 3 4 2 5 6]
}
```

</TabItem>
</Tabs>

### BFS vs DFS Comparison

| Feature | BFS (Breadth-First) | DFS (Depth-First) |
|---------|---------------------|-------------------|
| Data Structure | Queue | Stack / Recursion |
| Search Method | Expand level by level | Go deep, then backtrack |
| Space Complexity | O(V) | O(V) |
| Time Complexity | O(V + E) | O(V + E) |
| Shortest Path | Finds shortest path in unweighted graphs | Does not guarantee shortest path |
| Use Cases | Shortest path, level-order traversal | Topological sorting, connectivity check, path search |

## Shortest Path: Dijkstra's Algorithm

In weighted graphs, we often need to find the path between two vertices with the **minimum total weight**. Dijkstra's algorithm is one of the most classic shortest path algorithms.

**Core idea**: Starting from the source, always choose the unvisited vertex closest to the source and update the shortest distances of its neighbors.

```mermaid
graph LR
    A((A)) -->|4| B((B))
    A -->|2| C((C))
    B -->|3| D((D))
    C -->|1| B((B))
    C -->|5| D((D))
    B -->|1| E((E))
    D -->|2| E((E))
    style A fill:#ef4444,color:#fff
    style E fill:#10b981,color:#fff
```

**Finding the shortest path from A to E**:

| Step | Current Node | dist[A] | dist[B] | dist[C] | dist[D] | dist[E] | Description |
|------|-------------|---------|---------|---------|---------|---------|-------------|
| Initial | - | 0 | infinity | infinity | infinity | infinity | Source distance is 0 |
| 1 | A | 0 | 4 | **2** | infinity | infinity | Update A's neighbors |
| 2 | C | 0 | **3** | 2 | **7** | infinity | C's neighbors are closer, update B and D |
| 3 | B | 0 | 3 | 2 | **6** | **4** | Update D and E |
| 4 | E | 0 | 3 | 2 | 6 | 4 | E has no better path |
| 5 | D | 0 | 3 | 2 | 6 | 4 | D's neighbors have no better path |

Shortest path: A -> C -> B -> E, total distance = 2 + 1 + 1 = **4**

> **Note**: Dijkstra's algorithm requires all edge weights to be non-negative. If there are negative weight edges, you need to use the Bellman-Ford algorithm.

## Applications of Graphs

Graphs have extremely wide applications in computer science:

| Application Area | Purpose | Graph Algorithm Used |
|-----------------|---------|---------------------|
| Social networks | Friend recommendation, relationship analysis | BFS, connected components |
| Navigation systems | Shortest route planning | Dijkstra, A* |
| Network routing | Optimal packet path | OSPF, BFS |
| Search engines | Web page ranking, link analysis | PageRank |
| Compilers | Dependency analysis, code optimization | Topological sort, DFS |
| Recommendation systems | User interest graphs | Graph traversal, community detection |
| Map coloring | Frequency allocation, scheduling | Graph coloring algorithms |

## Summary

In this chapter, we learned about the powerful data structure called graphs:

- **Graph definition**: Composed of vertices and edges, representing many-to-many relationships
- **Storage methods**: Adjacency matrix for dense graphs, adjacency list for sparse graphs
- **Traversal algorithms**: BFS uses a queue to search level by level, DFS uses a stack/recursion to explore deeply
- **Shortest path**: Dijkstra's algorithm can efficiently find the shortest path in weighted graphs

## Practice Problems

1. **Basic**: Store an undirected graph with 5 vertices using an adjacency list. Traverse from vertex 0 using both BFS and DFS, and output the traversal order.

2. **Intermediate**: Implement a function to determine whether there is a path between two vertices in an undirected graph (connectivity check).

3. **Thought problem**: In a maze problem, how would you use BFS to find the shortest path from the start to the end? Hint: Treat each cell in the maze as a vertex of a graph.

4. **Challenge**: Implement Dijkstra's algorithm. Given a weighted directed graph and a starting point, output the shortest distances to all other vertices.

:::tip Learning Advice
Graphs are one of the most frequently tested data structures in interviews. It is recommended to first draw the graph structure on paper, manually simulate the BFS and DFS processes, and then write the code. Once you understand the principles, the code will come naturally.
:::

---
title: 图
sidebar_position: 8
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# 图（Graph）

## 什么是图？

在前面的章节中，我们学习了线性结构（数组、链表、栈、队列）和树形结构（二叉树、堆）。这些结构有一个共同特点：元素之间是一对一或一对多的关系。但现实中，很多关系是**多对多**的——比如：

- **社交网络**：你和你的朋友之间互相关注，你朋友的朋友可能也是你的朋友，关系错综复杂
- **城市地图**：城市之间有多条道路相连，从 A 城到 B 城可能有多条路线
- **网页链接**：一个网页可以链接到多个网页，同时也可以被多个网页链接

这种**多对多**的关系，就需要用**图（Graph）**来表示。

```mermaid
graph LR
    A((北京)) --- B((天津))
    A --- C((石家庄))
    B --- D((济南))
    C --- D
    A --- D
    B --- E((青岛))
    D --- E
    style A fill:#3b82f6,color:#fff
    style D fill:#10b981,color:#fff
```

> 图是一种由**顶点（Vertex）**和**边（Edge）**组成的数据结构，用于表示元素之间的多对多关系。

## 图的基本术语

在学习图之前，我们需要了解一些基本概念：

| 术语 | 英文 | 含义 | 类比 |
|------|------|------|------|
| 顶点 | Vertex | 图中的一个节点 | 社交网络中的一个人 |
| 边 | Edge | 连接两个顶点的线 | 两个人之间的朋友关系 |
| 有向图 | Directed Graph | 边有方向的图 | 微博关注（A 关注 B，B 不一定关注 A） |
| 无向图 | Undirected Graph | 边没有方向的图 | 微信好友（互为好友） |
| 权重 | Weight | 边上的数值 | 两个城市之间的距离 |
| 度 | Degree | 一个顶点连接的边数 | 一个人的朋友数量 |
| 入度 | In-Degree | 指向该顶点的边数 | 有多少人关注了你 |
| 出度 | Out-Degree | 从该顶点出发的边数 | 你关注了多少人 |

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

上图是一个**有向加权图**：
- 顶点 A 的出度为 2（指向 B 和 C），入度为 0
- 顶点 B 的入度为 1（来自 A），出度为 2（指向 C 和 D）
- 边上的数字表示权重（例如距离或代价）

## 图的存储方式

图在内存中有两种常见的存储方式：**邻接矩阵**和**邻接表**。

### 邻接矩阵（Adjacency Matrix）

邻接矩阵是一个二维数组 `matrix[i][j]`，如果顶点 i 和顶点 j 之间有边，则 `matrix[i][j] = 1`（或权重值），否则为 0。

对于下图：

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

其邻接矩阵如下：

| | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| **0** | 0 | 1 | 1 | 0 |
| **1** | 1 | 0 | 1 | 1 |
| **2** | 1 | 1 | 0 | 1 |
| **3** | 0 | 1 | 1 | 0 |

**特点**：
- 空间复杂度：O(V^2)，V 是顶点数量
- 判断两点是否相连：O(1)
- 查找某个顶点的所有邻居：O(V)
- 适合**稠密图**（边很多的图）

### 邻接表（Adjacency List）

邻接表为每个顶点维护一个列表，存储它所有邻居的编号。

```mermaid
graph TD
    subgraph 邻接表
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

**特点**：
- 空间复杂度：O(V + E)，E 是边的数量
- 判断两点是否相连：O(degree)
- 查找某个顶点的所有邻居：O(degree)
- 适合**稀疏图**（边较少的图）

### 两种表示方式对比

| 特性 | 邻接矩阵 | 邻接表 |
|------|----------|--------|
| 空间复杂度 | O(V^2) | O(V + E) |
| 判断是否有边 | O(1) | O(degree) |
| 遍历所有邻居 | O(V) | O(degree) |
| 添加边 | O(1) | O(1) |
| 适用场景 | 稠密图 | 稀疏图 |
| 实现难度 | 简单 | 稍复杂 |

> 💡 **实际开发中，邻接表更常用**，因为现实中的图大多是稀疏的（比如社交网络中，一个人不可能和所有人都成为好友）。

## 图的遍历

图的遍历是指从某个顶点出发，按照某种规则访问图中所有顶点。最常见的两种遍历方式是**广度优先搜索（BFS）**和**深度优先搜索（DFS）**。

### 广度优先搜索（BFS）

BFS 的核心思想是**一层一层地扩展**——先访问所有距离起点为 1 的顶点，再访问距离为 2 的顶点，以此类推。实现时使用**队列**。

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

**BFS 遍历过程**（从 A 出发）：

| 步骤 | 队列状态 | 访问节点 | 说明 |
|------|---------|---------|------|
| 1 | [A] | A | 起点 A 入队 |
| 2 | [B, C] | B | A 出队，邻居 B、C 入队 |
| 3 | [C, D, E] | C | B 出队，邻居 D、E 入队 |
| 4 | [D, E, F, G] | D | C 出队，邻居 F、G 入队 |
| 5 | [E, F, G] | E | D 出队，无新邻居 |
| 6 | [F, G] | F | E 出队，无新邻居 |
| 7 | [G] | G | F 出队，无新邻居 |
| 8 | [] | - | G 出队，队列为空，遍历结束 |

遍历顺序：A -> B -> C -> D -> E -> F -> G

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
from collections import deque

def bfs(graph, start):
    """广度优先搜索"""
    visited = set()       # 记录已访问的顶点
    queue = deque([start]) # 使用队列
    visited.add(start)
    result = []

    while queue:
        vertex = queue.popleft()  # 从队首取出顶点
        result.append(vertex)

        for neighbor in graph[vertex]:
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)

    return result

# 使用邻接表表示图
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

// 邻接表节点
typedef struct Node {
    int vertex;
    struct Node* next;
} Node;

// 图结构
typedef struct {
    Node* adj[MAX_VERTICES]; // 邻接表
    int numVertices;
} Graph;

// 创建新节点
Node* createNode(int v) {
    Node* newNode = (Node*)malloc(sizeof(Node));
    newNode->vertex = v;
    newNode->next = NULL;
    return newNode;
}

// 初始化图
Graph* createGraph(int vertices) {
    Graph* graph = (Graph*)malloc(sizeof(Graph));
    graph->numVertices = vertices;
    for (int i = 0; i < vertices; i++) {
        graph->adj[i] = NULL;
    }
    return graph;
}

// 添加无向边
void addEdge(Graph* graph, int src, int dest) {
    Node* newNode = createNode(dest);
    newNode->next = graph->adj[src];
    graph->adj[src] = newNode;

    newNode = createNode(src);
    newNode->next = graph->adj[dest];
    graph->adj[dest] = newNode;
}

// 广度优先搜索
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
        adj[dest].push_back(src); // 无向图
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
        adj.get(dest).add(src); // 无向图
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
        adj[dest].add(src) // 无向图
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
    g.adj[dest] = append(g.adj[dest], src) // 无向图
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

### 深度优先搜索（DFS）

DFS 的核心思想是**一路走到底再回头**——从起点出发，沿着一条路尽可能深入，走不通时回退到上一个分叉口，继续探索其他路径。实现时使用**栈**（或递归）。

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

**DFS 遍历过程**（从 A 出发，递归实现）：

| 步骤 | 当前节点 | 操作 | 说明 |
|------|---------|------|------|
| 1 | A | 访问 A，前往 B | 从 A 出发，选择第一个邻居 B |
| 2 | B | 访问 B，前往 D | 继续深入，选择第一个邻居 D |
| 3 | D | 访问 D，回溯 | D 没有未访问的邻居，回退到 B |
| 4 | B | 前往 E | 回到 B，探索下一个邻居 E |
| 5 | E | 访问 E，回溯 | E 没有未访问的邻居，回退到 B，再回退到 A |
| 6 | A | 前往 C | 回到 A，探索下一个邻居 C |
| 7 | C | 访问 C，前往 F | 继续深入，选择第一个邻居 F |
| 8 | F | 访问 F，回溯 | F 没有未访问的邻居，回退到 C |
| 9 | C | 前往 G | 回到 C，探索下一个邻居 G |
| 10 | G | 访问 G，结束 | G 没有未访问的邻居，回溯到 C，再到 A，遍历完成 |

遍历顺序：A -> B -> D -> E -> C -> F -> G

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
def dfs_recursive(graph, vertex, visited=None, result=None):
    """深度优先搜索（递归实现）"""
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
    """深度优先搜索（迭代实现，使用栈）"""
    visited = set()
    stack = [start]
    result = []

    while stack:
        vertex = stack.pop()
        if vertex not in visited:
            visited.add(vertex)
            result.append(vertex)
            # 注意：逆序入栈以保证访问顺序一致
            for neighbor in reversed(graph[vertex]):
                if neighbor not in visited:
                    stack.append(neighbor)

    return result

# 使用邻接表表示图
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

// 深度优先搜索（递归）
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

    // DFS 递归实现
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

    // DFS 迭代实现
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

    // DFS 递归实现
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

    // DFS 迭代实现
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

    // DFS 递归实现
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

    // DFS 迭代实现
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

// DFS 递归实现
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

// DFS 迭代实现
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

### BFS 与 DFS 对比

| 特性 | BFS（广度优先） | DFS（深度优先） |
|------|----------------|----------------|
| 数据结构 | 队列（Queue） | 栈（Stack）/ 递归 |
| 搜索方式 | 逐层扩展 | 一路到底再回溯 |
| 空间复杂度 | O(V) | O(V) |
| 时间复杂度 | O(V + E) | O(V + E) |
| 最短路径 | 能找到无权图最短路径 | 不保证最短路径 |
| 适用场景 | 最短路径、层序遍历 | 拓扑排序、连通性检测、路径搜索 |

## 最短路径：Dijkstra 算法

在加权图中，我们常常需要找到两个顶点之间**总权重最小**的路径。Dijkstra（迪杰斯特拉）算法是最经典的最短路径算法之一。

**核心思想**：从起点开始，每次都选择距离起点最近的未访问顶点，更新其邻居的最短距离。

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

**求 A 到 E 的最短路径**：

| 步骤 | 当前节点 | dist[A] | dist[B] | dist[C] | dist[D] | dist[E] | 说明 |
|------|---------|---------|---------|---------|---------|---------|------|
| 初始 | - | 0 | ∞ | ∞ | ∞ | ∞ | 起点距离为 0 |
| 1 | A | 0 | 4 | **2** | ∞ | ∞ | 更新 A 的邻居 |
| 2 | C | 0 | **3** | 2 | **7** | ∞ | C 的邻居更近，更新 B 和 D |
| 3 | B | 0 | 3 | 2 | **6** | **4** | 更新 D 和 E |
| 4 | E | 0 | 3 | 2 | 6 | 4 | E 没有更优路径 |
| 5 | D | 0 | 3 | 2 | 6 | 4 | D 的邻居没有更优路径 |

最短路径：A -> C -> B -> E，总距离 = 2 + 1 + 1 = **4**

> ⚠️ **注意**：Dijkstra 算法要求图中所有边的权重为非负数。如果存在负权边，需要使用 Bellman-Ford 算法。

## 图的应用

图在计算机科学中有着极其广泛的应用：

| 应用领域 | 用途 | 使用的图算法 |
|---------|------|-------------|
| 社交网络 | 好友推荐、关系分析 | BFS、连通分量 |
| 导航系统 | 最短路线规划 | Dijkstra、A* |
| 网络路由 | 数据包最优路径 | OSPF、BFS |
| 搜索引擎 | 网页排名、链接分析 | PageRank |
| 编译器 | 依赖分析、代码优化 | 拓扑排序、DFS |
| 推荐系统 | 用户兴趣图谱 | 图遍历、社区检测 |
| 地图着色 | 频率分配、调度问题 | 图着色算法 |

## 总结

本章我们学习了图这一强大的数据结构：

- **图的定义**：由顶点和边组成，表示多对多的关系
- **存储方式**：邻接矩阵适合稠密图，邻接表适合稀疏图
- **遍历算法**：BFS 用队列逐层搜索，DFS 用栈/递归深入探索
- **最短路径**：Dijkstra 算法可以高效找到加权图中的最短路径

## 练习题

1. **基础题**：用邻接表存储一个包含 5 个顶点的无向图，分别用 BFS 和 DFS 从顶点 0 开始遍历，输出遍历顺序。

2. **进阶题**：实现一个函数，判断无向图中两个顶点之间是否存在路径（连通性检测）。

3. **思考题**：在迷宫问题中，如何使用 BFS 找到从起点到终点的最短路径？提示：将迷宫的每个格子看作图的一个顶点。

4. **挑战题**：实现 Dijkstra 算法，输入一个加权有向图和起点，输出到所有其他顶点的最短距离。

:::tip 💡 学习建议
图是面试中最常考的数据结构之一。建议先用纸笔画出图的结构，手动模拟 BFS 和 DFS 的过程，再动手写代码。理解了原理，代码自然水到渠成。
:::

---
title: Tree
sidebar_position: 6
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import TreeVisualizer from '@site/src/components/TreeVisualizer';

# Tree

## What is a Tree?

In the previous chapters, we learned about arrays, linked lists, stacks, queues, and hash tables -- these are all **linear structures** where data elements have a one-to-one relationship. However, many things in the real world are not linear. For example, a family genealogy: one person can have multiple children; a company's organizational structure: a department can have multiple sub-departments. This kind of **one-to-many** hierarchical relationship is a **Tree** structure.

### Trees in Real Life

**Family Tree**: Your grandparents have multiple children, and each child has their own children, forming an upside-down "tree."

**File System**: The folder structure on your computer is a tree -- the root directory contains multiple subdirectories, and each subdirectory contains files and subdirectories.

```mermaid
graph TD
    Root["/ Root Directory"]
    Root --> Home["home/"]
    Root --> Etc["etc/"]
    Root --> Var["var/"]
    Home --> User["user/"]
    Home --> Guest["guest/"]
    User --> Docs["documents/"]
    User --> Pics["pictures/"]
    Etc --> Conf["config/"]
    Var --> Log["log/"]
    style Root fill:#3b82f6,color:#fff
    style Home fill:#10b981,color:#fff
    style Etc fill:#10b981,color:#fff
    style Var fill:#10b981,color:#fff
```

### Formal Definition of a Tree

A **Tree** is a finite set of `n` (n >= 0) nodes:
- When `n = 0`, it is called an **empty tree**
- When `n > 0`, there is exactly one special node called the **Root**, and the remaining nodes can be divided into `m` (m >= 0) disjoint subsets, each of which is itself a tree called a **Subtree** of the root

## Binary Tree Basics

A **Binary Tree** is a special type of tree where each node has **at most** two child nodes, called the **left child** and **right child**.

```mermaid
graph TD
    A((1)) --> B((2))
    A --> C((3))
    B --> D((4))
    B --> E((5))
    C --> F((6))
    C --> G((7))
    style A fill:#3b82f6,color:#fff
    style B fill:#10b981,color:#fff
    style C fill:#10b981,color:#fff
```

### Core Terminology

To understand binary trees, you first need to master the following terms:

| Term | English | Meaning | Example (above) |
|------|---------|---------|-----------------|
| Node | Node | Each element in the tree | 1, 2, 3, 4, 5, 6, 7 |
| Root | Root | The topmost node of the tree, has no parent | 1 |
| Parent | Parent | The direct ancestor of a node | 2 is the parent of 4 and 5 |
| Child | Child | The direct descendant of a node | 4 and 5 are children of 2 |
| Leaf | Leaf | A node with no children | 4, 5, 6, 7 |
| Depth | Depth | Number of edges from the root to the node | Depth of 4 is 2 |
| Height | Height | Number of edges from the node to the farthest leaf | Height of the tree is 2 |
| Level | Level | Depth + 1, root is at level 1 | 4 is at level 3 |

### Special Binary Trees

| Type | Definition | Characteristics |
|------|-----------|-----------------|
| Full Binary Tree | Every node has either 0 or 2 children | No node has only 1 child |
| Complete Binary Tree | All levels are full except the last, which is filled from left to right | Heaps are complete binary trees |
| Perfect Binary Tree | All internal nodes have two children, and all leaves are at the same level | Level k has exactly 2^(k-1) nodes |

## Binary Tree Traversal

Traversal is the most fundamental tree operation -- visiting every node in the tree in some order. There are four common traversal methods for binary trees:

### Pre-order Traversal

**Order: Root -> Left -> Right**. Visit the current node first, then recursively traverse the left subtree, and finally recursively traverse the right subtree.

```mermaid
graph TD
    A((1)) --> B((2))
    A --> C((3))
    B --> D((4))
    B --> E((5))
    C --> F((6))
    C --> G((7))
    A -.-> B
    B -.-> D
    B -.-> E
    A -.-> C
    C -.-> F
    C -.-> G
    style A fill:#ef4444,color:#fff
    style B fill:#f97316,color:#fff
    style D fill:#eab308,color:#fff
    style E fill:#22c55e,color:#fff
    style C fill:#3b82f6,color:#fff
    style F fill:#8b5cf6,color:#fff
    style G fill:#a855f7,color:#fff
```

Pre-order traversal result: **1 -> 2 -> 4 -> 5 -> 3 -> 6 -> 7**

### In-order Traversal

**Order: Left -> Root -> Right**. Recursively traverse the left subtree first, then visit the current node, and finally recursively traverse the right subtree.

```mermaid
graph TD
    A((1)) --> B((2))
    A --> C((3))
    B --> D((4))
    B --> E((5))
    C --> F((6))
    C --> G((7))
    D -.-> B
    B -.-> E
    A -.-> F
    C -.-> G
    style D fill:#ef4444,color:#fff
    style B fill:#f97316,color:#fff
    style E fill:#eab308,color:#fff
    style A fill:#22c55e,color:#fff
    style F fill:#3b82f6,color:#fff
    style C fill:#8b5cf6,color:#fff
    style G fill:#a855f7,color:#fff
```

In-order traversal result: **4 -> 2 -> 5 -> 1 -> 6 -> 3 -> 7**

:::tip Important Property
For a **Binary Search Tree (BST)**, the in-order traversal result is exactly in **ascending order**! This is one of the most important properties of a BST.
:::

### Post-order Traversal

**Order: Left -> Right -> Root**. Recursively traverse the left subtree first, then recursively traverse the right subtree, and finally visit the current node.

```mermaid
graph TD
    A((1)) --> B((2))
    A --> C((3))
    B --> D((4))
    B --> E((5))
    C --> F((6))
    C --> G((7))
    D -.-> E
    B -.-> F
    G -.-> C
    A
    style D fill:#ef4444,color:#fff
    style E fill:#f97316,color:#fff
    style B fill:#eab308,color:#fff
    style F fill:#22c55e,color:#fff
    style G fill:#3b82f6,color:#fff
    style C fill:#8b5cf6,color:#fff
    style A fill:#a855f7,color:#fff
```

Post-order traversal result: **4 -> 5 -> 2 -> 6 -> 7 -> 3 -> 1**

### Level-order Traversal

**Order: Level by level, left to right**. Also called **Breadth-First Search (BFS)**, implemented using a queue.

```mermaid
graph TD
    A((1)) --> B((2))
    A --> C((3))
    B --> D((4))
    B --> E((5))
    C --> F((6))
    C --> G((7))
    style A fill:#ef4444,color:#fff
    style B fill:#f97316,color:#fff
    style C fill:#f97316,color:#fff
    style D fill:#eab308,color:#fff
    style E fill:#eab308,color:#fff
    style F fill:#eab308,color:#fff
    style G fill:#eab308,color:#fff
```

Level-order traversal result: **1 -> 2 -> 3 -> 4 -> 5 -> 6 -> 7**

### Comparison of Four Traversal Methods

| Traversal | Order | Data Structure | Typical Application |
|-----------|-------|----------------|---------------------|
| Pre-order | Root -> Left -> Right | Stack/Recursion | Copy tree, serialization |
| In-order | Left -> Root -> Right | Stack/Recursion | BST ascending output |
| Post-order | Left -> Right -> Root | Stack/Recursion | Free memory, calculate directory size |
| Level-order | Level by level, left to right | Queue | Process by level, shortest path |

### Traversal Code Implementation

Below we implement four traversal methods in 7 languages:

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

# Pre-order traversal (recursive)
def preorder(root):
    if root is None:
        return []
    return [root.val] + preorder(root.left) + preorder(root.right)

# In-order traversal (recursive)
def inorder(root):
    if root is None:
        return []
    return inorder(root.left) + [root.val] + inorder(root.right)

# Post-order traversal (recursive)
def postorder(root):
    if root is None:
        return []
    return postorder(root.left) + postorder(root.right) + [root.val]

# Level-order traversal (BFS)
from collections import deque

def level_order(root):
    if root is None:
        return []
    result = []
    queue = deque([root])
    while queue:
        node = queue.popleft()
        result.append(node.val)
        if node.left:
            queue.append(node.left)
        if node.right:
            queue.append(node.right)
    return result
```

</TabItem>
<TabItem value="c" label="C">

```c
#include <stdio.h>
#include <stdlib.h>

typedef struct TreeNode {
    int val;
    struct TreeNode *left;
    struct TreeNode *right;
} TreeNode;

TreeNode* createNode(int val) {
    TreeNode* node = (TreeNode*)malloc(sizeof(TreeNode));
    node->val = val;
    node->left = NULL;
    node->right = NULL;
    return node;
}

// Pre-order traversal
void preorder(TreeNode* root) {
    if (root == NULL) return;
    printf("%d ", root->val);
    preorder(root->left);
    preorder(root->right);
}

// In-order traversal
void inorder(TreeNode* root) {
    if (root == NULL) return;
    inorder(root->left);
    printf("%d ", root->val);
    inorder(root->right);
}

// Post-order traversal
void postorder(TreeNode* root) {
    if (root == NULL) return;
    postorder(root->left);
    postorder(root->right);
    printf("%d ", root->val);
}

// Level-order traversal
void levelOrder(TreeNode* root) {
    if (root == NULL) return;
    TreeNode* queue[1000];
    int front = 0, rear = 0;
    queue[rear++] = root;
    while (front < rear) {
        TreeNode* node = queue[front++];
        printf("%d ", node->val);
        if (node->left)  queue[rear++] = node->left;
        if (node->right) queue[rear++] = node->right;
    }
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
#include <iostream>
#include <vector>
#include <queue>
using namespace std;

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
};

// Pre-order traversal
void preorder(TreeNode* root, vector<int>& result) {
    if (!root) return;
    result.push_back(root->val);
    preorder(root->left, result);
    preorder(root->right, result);
}

// In-order traversal
void inorder(TreeNode* root, vector<int>& result) {
    if (!root) return;
    inorder(root->left, result);
    result.push_back(root->val);
    inorder(root->right, result);
}

// Post-order traversal
void postorder(TreeNode* root, vector<int>& result) {
    if (!root) return;
    postorder(root->left, result);
    postorder(root->right, result);
    result.push_back(root->val);
}

// Level-order traversal
vector<int> levelOrder(TreeNode* root) {
    vector<int> result;
    if (!root) return result;
    queue<TreeNode*> q;
    q.push(root);
    while (!q.empty()) {
        TreeNode* node = q.front();
        q.pop();
        result.push_back(node->val);
        if (node->left)  q.push(node->left);
        if (node->right) q.push(node->right);
    }
    return result;
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
use std::collections::VecDeque;
use std::rc::Rc;
use std::cell::RefCell;

type TreeLink = Option<Rc<RefCell<TreeNode>>>;

#[derive(Debug)]
struct TreeNode {
    val: i32,
    left: TreeLink,
    right: TreeLink,
}

impl TreeNode {
    fn new(val: i32) -> TreeLink {
        Some(Rc::new(RefCell::new(TreeNode {
            val,
            left: None,
            right: None,
        })))
    }
}

// Pre-order traversal
fn preorder(root: &TreeLink, result: &mut Vec<i32>) {
    if let Some(node) = root {
        let node = node.borrow();
        result.push(node.val);
        preorder(&node.left, result);
        preorder(&node.right, result);
    }
}

// In-order traversal
fn inorder(root: &TreeLink, result: &mut Vec<i32>) {
    if let Some(node) = root {
        let node = node.borrow();
        inorder(&node.left, result);
        result.push(node.val);
        inorder(&node.right, result);
    }
}

// Post-order traversal
fn postorder(root: &TreeLink, result: &mut Vec<i32>) {
    if let Some(node) = root {
        let node = node.borrow();
        postorder(&node.left, result);
        postorder(&node.right, result);
        result.push(node.val);
    }
}

// Level-order traversal
fn level_order(root: &TreeLink) -> Vec<i32> {
    let mut result = Vec::new();
    if root.is_none() { return result; }
    let mut queue = VecDeque::new();
    queue.push_back(root.clone());
    while let Some(Some(node)) = queue.pop_front() {
        let node = node.borrow();
        result.push(node.val);
        if node.left.is_some()  { queue.push_back(node.left.clone()); }
        if node.right.is_some() { queue.push_back(node.right.clone()); }
    }
    result
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
import java.util.*;

class TreeNode {
    int val;
    TreeNode left, right;
    TreeNode(int val) { this.val = val; }
}

public class TreeTraversal {

    // Pre-order traversal
    void preorder(TreeNode root, List<Integer> result) {
        if (root == null) return;
        result.add(root.val);
        preorder(root.left, result);
        preorder(root.right, result);
    }

    // In-order traversal
    void inorder(TreeNode root, List<Integer> result) {
        if (root == null) return;
        inorder(root.left, result);
        result.add(root.val);
        inorder(root.right, result);
    }

    // Post-order traversal
    void postorder(TreeNode root, List<Integer> result) {
        if (root == null) return;
        postorder(root.left, result);
        postorder(root.right, result);
        result.add(root.val);
    }

    // Level-order traversal
    List<Integer> levelOrder(TreeNode root) {
        List<Integer> result = new ArrayList<>();
        if (root == null) return result;
        Queue<TreeNode> queue = new LinkedList<>();
        queue.offer(root);
        while (!queue.isEmpty()) {
            TreeNode node = queue.poll();
            result.add(node.val);
            if (node.left != null)  queue.offer(node.left);
            if (node.right != null) queue.offer(node.right);
        }
        return result;
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import java.util.LinkedList

data class TreeNode(
    var `val`: Int,
    var left: TreeNode? = null,
    var right: TreeNode? = null
)

// Pre-order traversal
fun preorder(root: TreeNode?): List<Int> {
    if (root == null) return emptyList()
    return listOf(root.`val`) + preorder(root.left) + preorder(root.right)
}

// In-order traversal
fun inorder(root: TreeNode?): List<Int> {
    if (root == null) return emptyList()
    return inorder(root.left) + listOf(root.`val`) + inorder(root.right)
}

// Post-order traversal
fun postorder(root: TreeNode?): List<Int> {
    if (root == null) return emptyList()
    return postorder(root.left) + postorder(root.right) + listOf(root.`val`)
}

// Level-order traversal
fun levelOrder(root: TreeNode?): List<Int> {
    if (root == null) return emptyList()
    val result = mutableListOf<Int>()
    val queue = LinkedList<TreeNode>()
    queue.offer(root)
    while (queue.isNotEmpty()) {
        val node = queue.poll()
        result.add(node.`val`)
        node.left?.let { queue.offer(it) }
        node.right?.let { queue.offer(it) }
    }
    return result
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
package main

import "fmt"

type TreeNode struct {
    Val   int
    Left  *TreeNode
    Right *TreeNode
}

// Pre-order traversal
func preorder(root *TreeNode, result *[]int) {
    if root == nil { return }
    *result = append(*result, root.Val)
    preorder(root.Left, result)
    preorder(root.Right, result)
}

// In-order traversal
func inorder(root *TreeNode, result *[]int) {
    if root == nil { return }
    inorder(root.Left, result)
    *result = append(*result, root.Val)
    inorder(root.Right, result)
}

// Post-order traversal
func postorder(root *TreeNode, result *[]int) {
    if root == nil { return }
    postorder(root.Left, result)
    postorder(root.Right, result)
    *result = append(*result, root.Val)
}

// Level-order traversal
func levelOrder(root *TreeNode) []int {
    if root == nil { return nil }
    var result []int
    queue := []*TreeNode{root}
    for len(queue) > 0 {
        node := queue[0]
        queue = queue[1:]
        result = append(result, node.Val)
        if node.Left != nil  { queue = append(queue, node.Left) }
        if node.Right != nil { queue = append(queue, node.Right) }
    }
    return result
}
```

</TabItem>
</Tabs>

## Binary Search Tree (BST)

A **Binary Search Tree (BST)** is one of the most important variants of binary trees. It adds one key rule on top of a regular binary tree:

> For any node in the tree, all nodes in its **left subtree** have values **less than** the node's value, and all nodes in its **right subtree** have values **greater than** the node's value.

```mermaid
graph TD
    A((50)) --> B((30))
    A --> C((70))
    B --> D((20))
    B --> E((40))
    C --> F((60))
    C --> G((80))
    style A fill:#3b82f6,color:#fff
    style B fill:#10b981,color:#fff
    style C fill:#f59e0b,color:#fff
```

In the diagram above:
- Root node 50: left subtree {20, 30, 40} are all less than 50, right subtree {60, 70, 80} are all greater than 50
- Node 30: left child 20 < 30, right child 40 > 30
- Node 70: left child 60 < 70, right child 80 > 70

This property enables BSTs to support efficient **lookup, insertion, and deletion** operations.

### BST Operation Time Complexity

| Operation | Average Time Complexity | Worst Time Complexity | Description |
|-----------|------------------------|----------------------|-------------|
| Search | O(log n) | O(n) | Worst case degrades to linked list |
| Insert | O(log n) | O(n) | Same as above |
| Delete | O(log n) | O(n) | Same as above |
| Traverse | O(n) | O(n) | All nodes must be visited |

### BST Insertion

When inserting a new node, start comparing from the root:
- If the new value is **less than** the current node, go to the **left subtree**
- If the new value is **greater than** the current node, go to the **right subtree**
- Continue until reaching an empty position, then place the new node there

The visualization below shows the process of inserting 50, 30, 70, 20, 40, 60, 80 in sequence:

<TreeVisualizer operation="insert" values={[50, 30, 70, 20, 40, 60, 80]} />

### BST Search

The search operation is similar to insertion -- start comparing from the root and narrow down the range. On average, each comparison eliminates half the nodes, so the time complexity is O(log n).

The visualization below shows the process of searching for value 60 in a BST:

<TreeVisualizer operation="search" values={[50, 30, 70, 20, 40, 60, 80]} searchTarget={60} />

### BST Deletion

Deletion is the most complex operation in a BST, requiring three different cases to handle:

**Case 1: Delete a leaf node (no children)**
Simply delete it; the tree structure is not affected.

```mermaid
graph LR
    subgraph Before Deletion
        A1((50)) --> B1((30))
        A1 --> C1((70))
        B1 --> D1((20))
    end
    subgraph After Deletion
        A2((50)) --> B2((30))
        A2 --> C2((70))
    end
    style D1 fill:#ef4444,color:#fff
```

**Case 2: Delete a node with one child**
Replace the node with its child.

```mermaid
graph LR
    subgraph Before Deletion
        A1((50)) --> B1((30))
        A1 --> C1((70))
        B1 --> D1((20))
    end
    subgraph After Deletion - Child Moves Up
        A2((50)) --> B2((20))
        A2 --> C2((70))
    end
    style B1 fill:#ef4444,color:#fff
```

**Case 3: Delete a node with two children**
Find the **minimum value in the right subtree** (i.e., the in-order successor), use it to replace the deleted node, then delete the successor.

```mermaid
graph LR
    subgraph Delete 50
        A1((50)) --> B1((30))
        A1 --> C1((70))
        C1 --> D1((60))
        C1 --> E1((80))
    end
    subgraph Replaced with 60
        A2((60)) --> B2((30))
        A2 --> C2((70))
        C2 --> E2((80))
    end
    style A1 fill:#ef4444,color:#fff
    style D1 fill:#f97316,color:#fff
```

### Complete BST Implementation

Below is the complete code for BST insertion, search, and deletion:

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

class BST:
    def __init__(self):
        self.root = None

    # Insert
    def insert(self, val):
        self.root = self._insert(self.root, val)

    def _insert(self, node, val):
        if node is None:
            return TreeNode(val)
        if val < node.val:
            node.left = self._insert(node.left, val)
        elif val > node.val:
            node.right = self._insert(node.right, val)
        return node

    # Search
    def search(self, val):
        return self._search(self.root, val)

    def _search(self, node, val):
        if node is None or node.val == val:
            return node
        if val < node.val:
            return self._search(node.left, val)
        return self._search(node.right, val)

    # Delete
    def delete(self, val):
        self.root = self._delete(self.root, val)

    def _delete(self, node, val):
        if node is None:
            return None
        if val < node.val:
            node.left = self._delete(node.left, val)
        elif val > node.val:
            node.right = self._delete(node.right, val)
        else:
            # Case 1 & 2: no children or one child
            if node.left is None:
                return node.right
            if node.right is None:
                return node.left
            # Case 3: two children, find minimum in right subtree
            min_node = self._find_min(node.right)
            node.val = min_node.val
            node.right = self._delete(node.right, min_node.val)
        return node

    def _find_min(self, node):
        while node.left:
            node = node.left
        return node
```

</TabItem>
<TabItem value="c" label="C">

```c
#include <stdio.h>
#include <stdlib.h>

typedef struct TreeNode {
    int val;
    struct TreeNode *left;
    struct TreeNode *right;
} TreeNode;

TreeNode* createNode(int val) {
    TreeNode* node = (TreeNode*)malloc(sizeof(TreeNode));
    node->val = val;
    node->left = NULL;
    node->right = NULL;
    return node;
}

// Insert
TreeNode* insert(TreeNode* root, int val) {
    if (root == NULL) return createNode(val);
    if (val < root->val)
        root->left = insert(root->left, val);
    else if (val > root->val)
        root->right = insert(root->right, val);
    return root;
}

// Search
TreeNode* search(TreeNode* root, int val) {
    if (root == NULL || root->val == val) return root;
    if (val < root->val)
        return search(root->left, val);
    return search(root->right, val);
}

// Find minimum node
TreeNode* findMin(TreeNode* root) {
    while (root->left) root = root->left;
    return root;
}

// Delete
TreeNode* deleteNode(TreeNode* root, int val) {
    if (root == NULL) return NULL;
    if (val < root->val)
        root->left = deleteNode(root->left, val);
    else if (val > root->val)
        root->right = deleteNode(root->right, val);
    else {
        if (root->left == NULL) {
            TreeNode* temp = root->right;
            free(root);
            return temp;
        }
        if (root->right == NULL) {
            TreeNode* temp = root->left;
            free(root);
            return temp;
        }
        TreeNode* minNode = findMin(root->right);
        root->val = minNode->val;
        root->right = deleteNode(root->right, minNode->val);
    }
    return root;
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
#include <iostream>
using namespace std;

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
};

class BST {
public:
    TreeNode* root = nullptr;

    // Insert
    TreeNode* insert(TreeNode* node, int val) {
        if (!node) return new TreeNode(val);
        if (val < node->val)
            node->left = insert(node->left, val);
        else if (val > node->val)
            node->right = insert(node->right, val);
        return node;
    }

    void insert(int val) { root = insert(root, val); }

    // Search
    TreeNode* search(TreeNode* node, int val) {
        if (!node || node->val == val) return node;
        if (val < node->val)
            return search(node->left, val);
        return search(node->right, val);
    }

    // Find minimum
    TreeNode* findMin(TreeNode* node) {
        while (node->left) node = node->left;
        return node;
    }

    // Delete
    TreeNode* remove(TreeNode* node, int val) {
        if (!node) return nullptr;
        if (val < node->val)
            node->left = remove(node->left, val);
        else if (val > node->val)
            node->right = remove(node->right, val);
        else {
            if (!node->left)  { auto t = node->right; delete node; return t; }
            if (!node->right) { auto t = node->left;  delete node; return t; }
            TreeNode* mn = findMin(node->right);
            node->val = mn->val;
            node->right = remove(node->right, mn->val);
        }
        return node;
    }

    void remove(int val) { root = remove(root, val); }
};
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
use std::cmp::Ordering;
use std::rc::Rc;
use std::cell::RefCell;

type TreeLink = Option<Rc<RefCell<TreeNode>>>;

#[derive(Debug)]
struct TreeNode {
    val: i32,
    left: TreeLink,
    right: TreeLink,
}

impl TreeNode {
    fn new(val: i32) -> TreeLink {
        Some(Rc::new(RefCell::new(TreeNode {
            val,
            left: None,
            right: None,
        })))
    }
}

struct BST {
    root: TreeLink,
}

impl BST {
    fn new() -> Self { BST { root: None } }

    // Insert
    fn insert(root: &TreeLink, val: i32) -> TreeLink {
        match root {
            None => TreeNode::new(val),
            Some(node) => {
                let mut node = node.borrow_mut();
                match val.cmp(&node.val) {
                    Ordering::Less    => node.left  = Self::insert(&node.left, val),
                    Ordering::Greater => node.right = Self::insert(&node.right, val),
                    Ordering::Equal   => {} // Ignore duplicate values
                }
                root.clone()
            }
        }
    }

    fn insert_val(&mut self, val: i32) {
        self.root = Self::insert(&self.root, val);
    }

    // Search
    fn search(root: &TreeLink, val: i32) -> bool {
        match root {
            None => false,
            Some(node) => {
                let node = node.borrow();
                match val.cmp(&node.val) {
                    Ordering::Equal   => true,
                    Ordering::Less    => Self::search(&node.left, val),
                    Ordering::Greater => Self::search(&node.right, val),
                }
            }
        }
    }

    // Find minimum
    fn find_min(root: &TreeLink) -> TreeLink {
        let mut current = root.clone();
        while let Some(node) = current.clone() {
            let node = node.borrow();
            if node.left.is_some() {
                current = node.left.clone();
            } else {
                break;
            }
        }
        current
    }

    // Delete
    fn delete(root: &TreeLink, val: i32) -> TreeLink {
        match root {
            None => None,
            Some(node) => {
                let mut node = node.borrow_mut();
                match val.cmp(&node.val) {
                    Ordering::Less    => { node.left  = Self::delete(&node.left, val);  }
                    Ordering::Greater => { node.right = Self::delete(&node.right, val); }
                    Ordering::Equal   => {
                        if node.left.is_none()  { return node.right.clone(); }
                        if node.right.is_none() { return node.left.clone(); }
                        if let Some(min_node) = Self::find_min(&node.right) {
                            node.val = min_node.borrow().val;
                            node.right = Self::delete(&node.right, node.val);
                        }
                    }
                }
                root.clone()
            }
        }
    }
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
class TreeNode {
    int val;
    TreeNode left, right;
    TreeNode(int val) { this.val = val; }
}

class BST {
    TreeNode root;

    // Insert
    TreeNode insert(TreeNode node, int val) {
        if (node == null) return new TreeNode(val);
        if (val < node.val)
            node.left = insert(node.left, val);
        else if (val > node.val)
            node.right = insert(node.right, val);
        return node;
    }

    void insert(int val) { root = insert(root, val); }

    // Search
    TreeNode search(TreeNode node, int val) {
        if (node == null || node.val == val) return node;
        if (val < node.val)
            return search(node.left, val);
        return search(node.right, val);
    }

    // Find minimum
    TreeNode findMin(TreeNode node) {
        while (node.left != null) node = node.left;
        return node;
    }

    // Delete
    TreeNode delete(TreeNode node, int val) {
        if (node == null) return null;
        if (val < node.val)
            node.left = delete(node.left, val);
        else if (val > node.val)
            node.right = delete(node.right, val);
        else {
            if (node.left == null)  return node.right;
            if (node.right == null) return node.left;
            TreeNode minNode = findMin(node.right);
            node.val = minNode.val;
            node.right = delete(node.right, minNode.val);
        }
        return node;
    }

    void delete(int val) { root = delete(root, val); }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
data class TreeNode(
    var `val`: Int,
    var left: TreeNode? = null,
    var right: TreeNode? = null
)

class BST {
    var root: TreeNode? = null

    // Insert
    fun insert(node: TreeNode?, val: Int): TreeNode? {
        if (node == null) return TreeNode(val)
        when {
            val < node.`val` -> node.left = insert(node.left, val)
            val > node.`val` -> node.right = insert(node.right, val)
        }
        return node
    }

    fun insert(val: Int) { root = insert(root, val) }

    // Search
    fun search(node: TreeNode?, val: Int): TreeNode? {
        if (node == null || node.`val` == val) return node
        return if (val < node.`val`) search(node.left, val)
        else search(node.right, val)
    }

    // Find minimum
    fun findMin(node: TreeNode): TreeNode {
        var current = node
        while (current.left != null) current = current.left!!
        return current
    }

    // Delete
    fun delete(node: TreeNode?, val: Int): TreeNode? {
        if (node == null) return null
        when {
            val < node.`val` -> node.left = delete(node.left, val)
            val > node.`val` -> node.right = delete(node.right, val)
            else -> {
                if (node.left == null) return node.right
                if (node.right == null) return node.left
                val minNode = findMin(node.right!!)
                node.`val` = minNode.`val`
                node.right = delete(node.right, minNode.`val`)
            }
        }
        return node
    }

    fun delete(val: Int) { root = delete(root, val) }
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
package main

type TreeNode struct {
    Val   int
    Left  *TreeNode
    Right *TreeNode
}

type BST struct {
    Root *TreeNode
}

// Insert
func (b *BST) Insert(val int) {
    b.Root = insert(b.Root, val)
}

func insert(node *TreeNode, val int) *TreeNode {
    if node == nil {
        return &TreeNode{Val: val}
    }
    if val < node.Val {
        node.Left = insert(node.Left, val)
    } else if val > node.Val {
        node.Right = insert(node.Right, val)
    }
    return node
}

// Search
func search(node *TreeNode, val int) *TreeNode {
    if node == nil || node.Val == val {
        return node
    }
    if val < node.Val {
        return search(node.Left, val)
    }
    return search(node.Right, val)
}

// Find minimum
func findMin(node *TreeNode) *TreeNode {
    for node.Left != nil {
        node = node.Left
    }
    return node
}

// Delete
func (b *BST) Delete(val int) {
    b.Root = deleteNode(b.Root, val)
}

func deleteNode(node *TreeNode, val int) *TreeNode {
    if node == nil {
        return nil
    }
    if val < node.Val {
        node.Left = deleteNode(node.Left, val)
    } else if val > node.Val {
        node.Right = deleteNode(node.Right, val)
    } else {
        if node.Left == nil {
            return node.Right
        }
        if node.Right == nil {
            return node.Left
        }
        minNode := findMin(node.Right)
        node.Val = minNode.Val
        node.Right = deleteNode(node.Right, minNode.Val)
    }
    return node
}
```

</TabItem>
</Tabs>

## Introduction to Balanced Binary Trees

A regular BST has a critical problem: when the data inserted is ordered (e.g., 1, 2, 3, 4, 5), the BST degrades into a linked list, and the time complexity of all operations degrades from O(log n) to O(n).

```mermaid
graph TD
    A((1)) --> B((2))
    B --> C((3))
    C --> D((4))
    D --> E((5))
    style A fill:#ef4444,color:#fff
    style B fill:#ef4444,color:#fff
    style C fill:#ef4444,color:#fff
    style D fill:#ef4444,color:#fff
    style E fill:#ef4444,color:#fff
```

To solve this problem, scientists invented **self-balancing binary search trees**, which can automatically adjust their structure after insertions and deletions to maintain balance.

### AVL Tree

The AVL tree is the earliest self-balancing binary search tree (invented in 1962). Its rule is:

> The height difference (balance factor) between the left and right subtrees of any node must not exceed 1.

When an insertion or deletion causes the balance factor to exceed 1, balance is restored through **rotation operations** (left rotation, right rotation, left-right rotation, right-left rotation).

```mermaid
graph LR
    subgraph Before Rotation
        A1((3)) --> B1[null]
        A1 --> C1((5))
        C1 --> D1[null]
        C1 --> E1((7))
    end
    subgraph After Left Rotation
        A2((5)) --> B2((3))
        A2 --> C2((7))
    end
    style A1 fill:#ef4444,color:#fff
    style A2 fill:#10b981,color:#fff
```

### Red-Black Tree

A Red-Black tree is another type of self-balancing binary search tree. It maintains approximate balance by coloring each node **red** or **black** and following these rules:

1. Every node is either red or black
2. The root node is black
3. All leaf nodes (NIL) are black
4. Both children of a red node must be black
5. Every path from a node to all its leaves has the same number of black nodes

Red-Black trees have less strict balancing conditions than AVL trees, so they require fewer rotations during insertions and deletions, resulting in better performance in scenarios with frequent insertions and deletions. Java's `TreeMap` and C++ STL's `std::map` are implemented using Red-Black trees underneath.

## Data Structure Comparison

| Feature | Array | Linked List | Hash Table | BST | Balanced BST |
|---------|-------|-------------|------------|-----|--------------|
| Search | O(n) / O(log n) sorted | O(n) | O(1) average | O(log n) average | O(log n) |
| Insert | O(n) | O(1) | O(1) average | O(log n) average | O(log n) |
| Delete | O(n) | O(1) | O(1) average | O(log n) average | O(log n) |
| Ordered traversal | O(n log n) sort | O(n log n) sort | O(n log n) sort | O(n) in-order | O(n) in-order |
| Ordered | Optional | Unordered | Unordered | Ordered | Ordered |
| Memory overhead | Low | Medium | High | Medium | Medium |

:::info When to use a tree?
- Need **ordered data** with efficient search/insert/delete --> use **BST / Balanced BST**
- Need fast lookup but don't need ordering --> use **Hash Table**
- Need hierarchical relationships (file system, DOM tree) --> use **Tree structure**
- Need a priority queue --> use **Heap** (covered in the next chapter)
:::

## Common Application Scenarios

| Scenario | Tree Used | Description |
|----------|-----------|-------------|
| Database indexing | B-Tree / B+ Tree | Disk-friendly balanced tree |
| File system | B-Tree | Hierarchical management of directories and files |
| DOM rendering | N-ary tree | Tree structure of HTML documents |
| Compiler parsing | Syntax tree | Structured representation of code |
| Routing tables | Trie (Prefix tree) | Longest prefix matching for IP addresses |
| AI decision making | Decision tree | Game playing and machine learning |
| OS scheduling | Red-Black tree | Linux CFS scheduler |

## Practice Problems

### Basic Problems

**1. Manually Build a BST**

Insert the following numbers into an empty BST in order: `[8, 3, 10, 1, 6, 14, 4, 7, 13]`

- Draw the final BST structure
- Write the in-order traversal result
- Write the pre-order traversal result

:::tip Hint
In-order traversal of a BST produces an ascending sequence: 1, 3, 4, 6, 7, 8, 10, 13, 14
:::

**2. Traversal Practice**

Given the following binary tree, write the pre-order, in-order, post-order, and level-order traversal results:

```
        1
       / \
      2   3
     / \   \
    4   5   6
```

<details>
<summary>Click to view the answer</summary>

- Pre-order: 1, 2, 4, 5, 3, 6
- In-order: 4, 2, 5, 1, 3, 6
- Post-order: 4, 5, 2, 6, 3, 1
- Level-order: 1, 2, 3, 4, 5, 6

</details>

### Advanced Problems

**3. Deletion Operation**

Delete nodes 3 and 10 in sequence from the BST in Problem 1. Draw the tree structure after each deletion.

<details>
<summary>Click to view the approach</summary>

Delete 3 (has two children): find the minimum value 4 in the right subtree, replace 3 with 4, then delete the original 4 node.
Delete 10 (has two children): find the minimum value 13 in the right subtree, replace 10 with 13, then delete the original 13 node.

</details>

**4. Validate BST**

Implement a function `isValidBST(root)` that determines whether a binary tree is a valid binary search tree.

:::tip Approach
You cannot just compare each node with its left and right children! You need to ensure that **all** nodes in the left subtree are less than the root, and **all** nodes in the right subtree are greater than the root. You can pass an allowed value range `[min, max]` to the recursive function.
:::

**5. Tree Height**

Implement a function to calculate the height of a binary tree. The height of an empty tree is 0, and a tree with only a root node has a height of 1.

<details>
<summary>Reference code (Python)</summary>

```python
def height(root):
    if root is None:
        return 0
    return 1 + max(height(root.left), height(root.right))
```

</details>

## Next Chapter Preview

In the next chapter, we will learn about **Heaps** -- a special type of complete binary tree that forms the foundation of priority queues. Heaps have wide applications in task scheduling, heap sort, and Top-K problems.

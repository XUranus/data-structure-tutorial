---
title: 树
sidebar_position: 6
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import TreeVisualizer from '@site/src/components/TreeVisualizer';

# 树

## 什么是树？

在前面的章节中，我们学习了数组、链表、栈、队列和哈希表——这些都是**线性结构**，数据元素之间是一对一的关系。然而，现实世界中很多事物并不是线性的。比如一个家族族谱，一个人可以有多个孩子；一个公司的组织架构，一个部门下面有多个子部门。这种**一对多**的层次关系，就是**树（Tree）**结构。

### 生活中的树

**家族树**：你的祖父母有多个子女，每个子女又有自己的孩子，形成一棵倒过来的"树"。

**文件系统**：你的电脑中的文件夹结构就是一棵树——根目录下有多个子目录，每个子目录下又有文件和子目录。

```mermaid
graph TD
    Root["/ 根目录"]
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

### 树的正式定义

**树**是由 `n`（n >= 0）个节点组成的有限集合：
- 当 `n = 0` 时，称为**空树**
- 当 `n > 0` 时，有且仅有一个特殊的节点称为**根节点（Root）**，其余节点可分为 `m`（m >= 0）个互不相交的子集，每个子集本身又是一棵树，称为根的**子树（Subtree）**

## 二叉树基础

**二叉树（Binary Tree）** 是一种特殊的树，它的每个节点**最多**有两个子节点，分别称为**左子节点**和**右子节点**。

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

### 核心术语

理解二叉树，首先要掌握以下术语：

| 术语 | 英文 | 含义 | 示例（上图） |
|------|------|------|------------|
| 节点 | Node | 树中的每个元素 | 1, 2, 3, 4, 5, 6, 7 |
| 根节点 | Root | 树最顶层的节点，没有父节点 | 1 |
| 父节点 | Parent | 某节点的直接上级节点 | 2 是 4 和 5 的父节点 |
| 子节点 | Child | 某节点的直接下级节点 | 4 和 5 是 2 的子节点 |
| 叶子节点 | Leaf | 没有子节点的节点 | 4, 5, 6, 7 |
| 深度 | Depth | 从根节点到该节点的边数 | 4 的深度为 2 |
| 高度 | Height | 从该节点到最远叶子的边数 | 树的高度为 2 |
| 层 | Level | 深度 + 1，根节点为第 1 层 | 4 在第 3 层 |

### 特殊的二叉树

| 类型 | 定义 | 特点 |
|------|------|------|
| 满二叉树 | 每个节点要么有 0 个子节点，要么有 2 个子节点 | 没有只有 1 个子节点的节点 |
| 完全二叉树 | 除最后一层外，每一层都是满的；最后一层从左到右连续 | 堆就是完全二叉树 |
| 完美二叉树 | 所有内部节点都有两个子节点，且所有叶子在同一层 | 第 k 层恰好有 2^(k-1) 个节点 |

## 二叉树的遍历

遍历是树操作中最基本的操作——按照某种顺序访问树中的每一个节点。二叉树有四种常见的遍历方式：

### 前序遍历（Pre-order）

**顺序：根 → 左 → 右**。先访问当前节点，再递归遍历左子树，最后递归遍历右子树。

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

前序遍历结果：**1 → 2 → 4 → 5 → 3 → 6 → 7**

### 中序遍历（In-order）

**顺序：左 → 根 → 右**。先递归遍历左子树，再访问当前节点，最后递归遍历右子树。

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

中序遍历结果：**4 → 2 → 5 → 1 → 6 → 3 → 7**

:::tip 重要性质
对于**二叉搜索树（BST）**，中序遍历的结果恰好是**升序排列**的！这是 BST 最重要的性质之一。
:::

### 后序遍历（Post-order）

**顺序：左 → 右 → 根**。先递归遍历左子树，再递归遍历右子树，最后访问当前节点。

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

后序遍历结果：**4 → 5 → 2 → 6 → 7 → 3 → 1**

### 层序遍历（Level-order）

**顺序：逐层从左到右**。也称为**广度优先遍历（BFS）**，使用队列实现。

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

层序遍历结果：**1 → 2 → 3 → 4 → 5 → 6 → 7**

### 四种遍历方式对比

| 遍历方式 | 顺序 | 数据结构 | 典型应用 |
|---------|------|---------|---------|
| 前序遍历 | 根 → 左 → 右 | 栈/递归 | 复制树、序列化 |
| 中序遍历 | 左 → 根 → 右 | 栈/递归 | BST 升序输出 |
| 后序遍历 | 左 → 右 → 根 | 栈/递归 | 释放内存、计算目录大小 |
| 层序遍历 | 逐层从左到右 | 队列 | 按层处理、最短路径 |

### 遍历代码实现

下面用 7 种语言实现四种遍历：

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

# 前序遍历（递归）
def preorder(root):
    if root is None:
        return []
    return [root.val] + preorder(root.left) + preorder(root.right)

# 中序遍历（递归）
def inorder(root):
    if root is None:
        return []
    return inorder(root.left) + [root.val] + inorder(root.right)

# 后序遍历（递归）
def postorder(root):
    if root is None:
        return []
    return postorder(root.left) + postorder(root.right) + [root.val]

# 层序遍历（BFS）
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

// 前序遍历
void preorder(TreeNode* root) {
    if (root == NULL) return;
    printf("%d ", root->val);
    preorder(root->left);
    preorder(root->right);
}

// 中序遍历
void inorder(TreeNode* root) {
    if (root == NULL) return;
    inorder(root->left);
    printf("%d ", root->val);
    inorder(root->right);
}

// 后序遍历
void postorder(TreeNode* root) {
    if (root == NULL) return;
    postorder(root->left);
    postorder(root->right);
    printf("%d ", root->val);
}

// 层序遍历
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

// 前序遍历
void preorder(TreeNode* root, vector<int>& result) {
    if (!root) return;
    result.push_back(root->val);
    preorder(root->left, result);
    preorder(root->right, result);
}

// 中序遍历
void inorder(TreeNode* root, vector<int>& result) {
    if (!root) return;
    inorder(root->left, result);
    result.push_back(root->val);
    inorder(root->right, result);
}

// 后序遍历
void postorder(TreeNode* root, vector<int>& result) {
    if (!root) return;
    postorder(root->left, result);
    postorder(root->right, result);
    result.push_back(root->val);
}

// 层序遍历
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

// 前序遍历
fn preorder(root: &TreeLink, result: &mut Vec<i32>) {
    if let Some(node) = root {
        let node = node.borrow();
        result.push(node.val);
        preorder(&node.left, result);
        preorder(&node.right, result);
    }
}

// 中序遍历
fn inorder(root: &TreeLink, result: &mut Vec<i32>) {
    if let Some(node) = root {
        let node = node.borrow();
        inorder(&node.left, result);
        result.push(node.val);
        inorder(&node.right, result);
    }
}

// 后序遍历
fn postorder(root: &TreeLink, result: &mut Vec<i32>) {
    if let Some(node) = root {
        let node = node.borrow();
        postorder(&node.left, result);
        postorder(&node.right, result);
        result.push(node.val);
    }
}

// 层序遍历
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

    // 前序遍历
    void preorder(TreeNode root, List<Integer> result) {
        if (root == null) return;
        result.add(root.val);
        preorder(root.left, result);
        preorder(root.right, result);
    }

    // 中序遍历
    void inorder(TreeNode root, List<Integer> result) {
        if (root == null) return;
        inorder(root.left, result);
        result.add(root.val);
        inorder(root.right, result);
    }

    // 后序遍历
    void postorder(TreeNode root, List<Integer> result) {
        if (root == null) return;
        postorder(root.left, result);
        postorder(root.right, result);
        result.add(root.val);
    }

    // 层序遍历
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

// 前序遍历
fun preorder(root: TreeNode?): List<Int> {
    if (root == null) return emptyList()
    return listOf(root.`val`) + preorder(root.left) + preorder(root.right)
}

// 中序遍历
fun inorder(root: TreeNode?): List<Int> {
    if (root == null) return emptyList()
    return inorder(root.left) + listOf(root.`val`) + inorder(root.right)
}

// 后序遍历
fun postorder(root: TreeNode?): List<Int> {
    if (root == null) return emptyList()
    return postorder(root.left) + postorder(root.right) + listOf(root.`val`)
}

// 层序遍历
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

// 前序遍历
func preorder(root *TreeNode, result *[]int) {
    if root == nil { return }
    *result = append(*result, root.Val)
    preorder(root.Left, result)
    preorder(root.Right, result)
}

// 中序遍历
func inorder(root *TreeNode, result *[]int) {
    if root == nil { return }
    inorder(root.Left, result)
    *result = append(*result, root.Val)
    inorder(root.Right, result)
}

// 后序遍历
func postorder(root *TreeNode, result *[]int) {
    if root == nil { return }
    postorder(root.Left, result)
    postorder(root.Right, result)
    *result = append(*result, root.Val)
}

// 层序遍历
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

## 二叉搜索树（BST）

**二叉搜索树（Binary Search Tree，简称 BST）** 是二叉树中最重要的变体之一。它在普通二叉树的基础上增加了一条关键规则：

> 对于树中的任意节点，其**左子树**中所有节点的值都**小于**该节点的值，其**右子树**中所有节点的值都**大于**该节点的值。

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

在上图中：
- 根节点 50：左子树 {20, 30, 40} 都小于 50，右子树 {60, 70, 80} 都大于 50
- 节点 30：左子节点 20 < 30，右子节点 40 > 30
- 节点 70：左子节点 60 < 70，右子节点 80 > 70

这个性质使得 BST 支持高效的**查找、插入和删除**操作。

### BST 的操作时间复杂度

| 操作 | 平均时间复杂度 | 最坏时间复杂度 | 说明 |
|------|-------------|-------------|------|
| 查找 | O(log n) | O(n) | 最坏情况退化为链表 |
| 插入 | O(log n) | O(n) | 同上 |
| 删除 | O(log n) | O(n) | 同上 |
| 遍历 | O(n) | O(n) | 需要访问所有节点 |

### BST 的插入操作

插入新节点时，从根节点开始比较：
- 如果新值**小于**当前节点，往**左子树**走
- 如果新值**大于**当前节点，往**右子树**走
- 直到到达一个空位置，将新节点放在这里

下面的可视化展示了依次插入 50, 30, 70, 20, 40, 60, 80 的过程：

<TreeVisualizer operation="insert" values={[50, 30, 70, 20, 40, 60, 80]} />

### BST 的查找操作

查找操作与插入类似，从根节点开始比较，逐步缩小范围。平均情况下，每比较一次就能排除一半的节点，因此时间复杂度为 O(log n)。

下面的可视化展示了在 BST 中搜索值 60 的过程：

<TreeVisualizer operation="search" values={[50, 30, 70, 20, 40, 60, 80]} searchTarget={60} />

### BST 的删除操作

删除节点是 BST 中最复杂的操作，需要分三种情况处理：

**情况 1：删除叶子节点（没有子节点）**
直接删除即可，不影响树的结构。

```mermaid
graph LR
    subgraph 删除前
        A1((50)) --> B1((30))
        A1 --> C1((70))
        B1 --> D1((20))
    end
    subgraph 删除后
        A2((50)) --> B2((30))
        A2 --> C2((70))
    end
    style D1 fill:#ef4444,color:#fff
```

**情况 2：删除只有一个子节点的节点**
用该节点的子节点替代它的位置。

```mermaid
graph LR
    subgraph 删除前
        A1((50)) --> B1((30))
        A1 --> C1((70))
        B1 --> D1((20))
    end
    subgraph 删除后-子节点上移
        A2((50)) --> B2((20))
        A2 --> C2((70))
    end
    style B1 fill:#ef4444,color:#fff
```

**情况 3：删除有两个子节点的节点**
找到该节点**右子树中的最小值**（即中序遍历的后继节点），用它替代被删除的节点，然后删除后继节点。

```mermaid
graph LR
    subgraph 删除50
        A1((50)) --> B1((30))
        A1 --> C1((70))
        C1 --> D1((60))
        C1 --> E1((80))
    end
    subgraph 替换为60后
        A2((60)) --> B2((30))
        A2 --> C2((70))
        C2 --> E2((80))
    end
    style A1 fill:#ef4444,color:#fff
    style D1 fill:#f97316,color:#fff
```

### BST 完整实现

下面是 BST 的插入、查找和删除的完整代码：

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

    # 插入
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

    # 查找
    def search(self, val):
        return self._search(self.root, val)

    def _search(self, node, val):
        if node is None or node.val == val:
            return node
        if val < node.val:
            return self._search(node.left, val)
        return self._search(node.right, val)

    # 删除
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
            # 情况 1 & 2：没有子节点或只有一个子节点
            if node.left is None:
                return node.right
            if node.right is None:
                return node.left
            # 情况 3：有两个子节点，找右子树最小值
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

// 插入
TreeNode* insert(TreeNode* root, int val) {
    if (root == NULL) return createNode(val);
    if (val < root->val)
        root->left = insert(root->left, val);
    else if (val > root->val)
        root->right = insert(root->right, val);
    return root;
}

// 查找
TreeNode* search(TreeNode* root, int val) {
    if (root == NULL || root->val == val) return root;
    if (val < root->val)
        return search(root->left, val);
    return search(root->right, val);
}

// 找最小值节点
TreeNode* findMin(TreeNode* root) {
    while (root->left) root = root->left;
    return root;
}

// 删除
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

    // 插入
    TreeNode* insert(TreeNode* node, int val) {
        if (!node) return new TreeNode(val);
        if (val < node->val)
            node->left = insert(node->left, val);
        else if (val > node->val)
            node->right = insert(node->right, val);
        return node;
    }

    void insert(int val) { root = insert(root, val); }

    // 查找
    TreeNode* search(TreeNode* node, int val) {
        if (!node || node->val == val) return node;
        if (val < node->val)
            return search(node->left, val);
        return search(node->right, val);
    }

    // 找最小值
    TreeNode* findMin(TreeNode* node) {
        while (node->left) node = node->left;
        return node;
    }

    // 删除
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

    // 插入
    fn insert(root: &TreeLink, val: i32) -> TreeLink {
        match root {
            None => TreeNode::new(val),
            Some(node) => {
                let mut node = node.borrow_mut();
                match val.cmp(&node.val) {
                    Ordering::Less    => node.left  = Self::insert(&node.left, val),
                    Ordering::Greater => node.right = Self::insert(&node.right, val),
                    Ordering::Equal   => {} // 忽略重复值
                }
                root.clone()
            }
        }
    }

    fn insert_val(&mut self, val: i32) {
        self.root = Self::insert(&self.root, val);
    }

    // 查找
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

    // 找最小值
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

    // 删除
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

    // 插入
    TreeNode insert(TreeNode node, int val) {
        if (node == null) return new TreeNode(val);
        if (val < node.val)
            node.left = insert(node.left, val);
        else if (val > node.val)
            node.right = insert(node.right, val);
        return node;
    }

    void insert(int val) { root = insert(root, val); }

    // 查找
    TreeNode search(TreeNode node, int val) {
        if (node == null || node.val == val) return node;
        if (val < node.val)
            return search(node.left, val);
        return search(node.right, val);
    }

    // 找最小值
    TreeNode findMin(TreeNode node) {
        while (node.left != null) node = node.left;
        return node;
    }

    // 删除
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

    // 插入
    fun insert(node: TreeNode?, val: Int): TreeNode? {
        if (node == null) return TreeNode(val)
        when {
            val < node.`val` -> node.left = insert(node.left, val)
            val > node.`val` -> node.right = insert(node.right, val)
        }
        return node
    }

    fun insert(val: Int) { root = insert(root, val) }

    // 查找
    fun search(node: TreeNode?, val: Int): TreeNode? {
        if (node == null || node.`val` == val) return node
        return if (val < node.`val`) search(node.left, val)
        else search(node.right, val)
    }

    // 找最小值
    fun findMin(node: TreeNode): TreeNode {
        var current = node
        while (current.left != null) current = current.left!!
        return current
    }

    // 删除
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

// 插入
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

// 查找
func search(node *TreeNode, val int) *TreeNode {
    if node == nil || node.Val == val {
        return node
    }
    if val < node.Val {
        return search(node.Left, val)
    }
    return search(node.Right, val)
}

// 找最小值
func findMin(node *TreeNode) *TreeNode {
    for node.Left != nil {
        node = node.Left
    }
    return node
}

// 删除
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

## 平衡二叉树简介

普通的 BST 有一个致命的问题：当插入的数据是有序的（比如 1, 2, 3, 4, 5），BST 会退化成一条链表，所有操作的时间复杂度从 O(log n) 退化为 O(n)。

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

为了解决这个问题，科学家们发明了**自平衡二叉搜索树**，它们能在插入和删除后自动调整结构，保持树的平衡。

### AVL 树

AVL 树是最早的自平衡二叉搜索树（1962 年发明）。它的规则是：

> 任何节点的左右子树高度差（平衡因子）不超过 1。

当插入或删除导致平衡因子超过 1 时，通过**旋转操作**（左旋、右旋、左右旋、右左旋）恢复平衡。

```mermaid
graph LR
    subgraph 旋转前
        A1((3)) --> B1[null]
        A1 --> C1((5))
        C1 --> D1[null]
        C1 --> E1((7))
    end
    subgraph 左旋后
        A2((5)) --> B2((3))
        A2 --> C2((7))
    end
    style A1 fill:#ef4444,color:#fff
    style A2 fill:#10b981,color:#fff
```

### 红黑树

红黑树是另一种自平衡二叉搜索树，它通过给每个节点标记**红色**或**黑色**，并遵循以下规则来保持近似平衡：

1. 每个节点要么是红色，要么是黑色
2. 根节点是黑色
3. 所有叶子节点（NIL）是黑色
4. 红色节点的两个子节点必须是黑色
5. 从任一节点到其所有叶子的路径上，黑色节点数量相同

红黑树的平衡条件比 AVL 树宽松，因此插入和删除时的旋转次数更少，在频繁插入删除的场景中性能更好。Java 的 `TreeMap` 和 C++ STL 的 `std::map` 底层就是红黑树。

## 数据结构对比

| 特性 | 数组 | 链表 | 哈希表 | BST | 平衡 BST |
|------|------|------|--------|-----|----------|
| 查找 | O(n) / O(log n)有序 | O(n) | O(1) 平均 | O(log n) 平均 | O(log n) |
| 插入 | O(n) | O(1) | O(1) 平均 | O(log n) 平均 | O(log n) |
| 删除 | O(n) | O(1) | O(1) 平均 | O(log n) 平均 | O(log n) |
| 有序遍历 | O(n log n)排序 | O(n log n)排序 | O(n log n)排序 | O(n) 中序遍历 | O(n) 中序遍历 |
| 是否有序 | 可选 | 无序 | 无序 | 有序 | 有序 |
| 内存开销 | 低 | 中 | 高 | 中 | 中 |

:::info 什么时候用树？
- 需要**有序数据**且支持高效查找/插入/删除 → 使用 **BST / 平衡 BST**
- 需要快速查找但不需要顺序 → 使用**哈希表**
- 需要层次关系（文件系统、DOM 树） → 使用**树结构**
- 需要优先级队列 → 使用**堆**（下一章介绍）
:::

## 常见应用场景

| 场景 | 使用的树 | 说明 |
|------|---------|------|
| 数据库索引 | B 树 / B+ 树 | 磁盘友好的平衡树 |
| 文件系统 | B 树 | 目录和文件的层次管理 |
| DOM 渲染 | 多叉树 | HTML 文档的树形结构 |
| 编译器语法分析 | 语法树 | 代码的结构化表示 |
| 路由表 | 前缀树（Trie） | IP 地址最长前缀匹配 |
| 人工智能决策 | 决策树 | 博弈和机器学习 |
| 操作系统调度 | 红黑树 | Linux CFS 调度器 |

## 练习题

### 基础题

**1. 手动构建 BST**

依次将以下数字插入一棵空的 BST：`[8, 3, 10, 1, 6, 14, 4, 7, 13]`

- 画出最终的 BST 结构
- 写出中序遍历的结果
- 写出前序遍历的结果

:::tip 提示
中序遍历 BST 会得到升序序列：1, 3, 4, 6, 7, 8, 10, 13, 14
:::

**2. 遍历练习**

给定以下二叉树，分别写出前序、中序、后序和层序遍历的结果：

```
        1
       / \
      2   3
     / \   \
    4   5   6
```

<details>
<summary>点击查看答案</summary>

- 前序：1, 2, 4, 5, 3, 6
- 中序：4, 2, 5, 1, 3, 6
- 后序：4, 5, 2, 6, 3, 1
- 层序：1, 2, 3, 4, 5, 6

</details>

### 进阶题

**3. 删除操作**

从上面练习 1 的 BST 中依次删除节点 3 和 10，画出每步删除后的树结构。

<details>
<summary>点击查看思路</summary>

删除 3（有两个子节点）：找到右子树最小值 4，用 4 替换 3，删除原 4 节点。
删除 10（有两个子节点）：找到右子树最小值 13，用 13 替换 10，删除原 13 节点。

</details>

**4. 验证 BST**

实现一个函数 `isValidBST(root)`，判断一棵二叉树是否是合法的二叉搜索树。

:::tip 思路
不能只比较每个节点和它的左右子节点！需要确保左子树中**所有**节点都小于根，右子树中**所有**节点都大于根。可以传递一个允许的值范围 `[min, max]` 给递归函数。
:::

**5. 树的高度**

实现一个函数计算二叉树的高度。空树的高度为 0，只有一个根节点的树高度为 1。

<details>
<summary>参考代码（Python）</summary>

```python
def height(root):
    if root is None:
        return 0
    return 1 + max(height(root.left), height(root.right))
```

</details>

## 下一章预告

在下一章中，我们将学习**堆（Heap）**——一种特殊的完全二叉树，它是实现优先级队列的基础。堆在任务调度、堆排序、Top-K 问题中有着广泛的应用。

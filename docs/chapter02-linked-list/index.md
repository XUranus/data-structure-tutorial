---
title: 链表
sidebar_position: 3
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import LinkedListVisualizer from '@site/src/components/LinkedListVisualizer';

# 链表（Linked List）

## 什么是链表？

想象你正在参加一场**寻宝游戏**。你拿到第一张纸条，上面写着宝藏线索和下一张纸条的藏匿位置。你按照线索找到第二张纸条，第二张纸条又指引你去第三张纸条……每张纸条只知道**自己的内容**和**下一张纸条在哪里**，这就是链表的核心思想。

再举一个更直观的例子：**火车**。一列火车由多节车厢组成，每节车厢自身载有货物（数据），同时通过挂钩与下一节车厢相连。如果你想在中间插入一节新车厢，只需要断开挂钩、重新连接即可，不需要移动其他车厢。

在计算机科学中，**链表（Linked List）** 是一种基础且重要的线性数据结构。与数组不同，链表中的元素（称为**节点**）在内存中**不必连续存储**，而是通过指针（引用）将各个节点串联在一起，形成一条"链条"。

链表的主要特点包括：

- **动态大小**：链表可以在运行时方便地增长或缩减，无需预先分配固定大小的内存。
- **高效的插入和删除**：在已知节点位置的情况下，插入和删除操作的时间复杂度为 O(1)。
- **不支持随机访问**：要访问链表中的第 k 个元素，必须从头节点开始遍历，时间复杂度为 O(n)。

---

## 节点结构

链表的基本组成单位是**节点（Node）**。每个节点包含两个部分：

1. **数据域（Data）**：存储实际的数据值。
2. **指针域（Next）**：存储指向下一个节点的地址（引用）。

```mermaid
graph LR
    subgraph 单个节点 Node
        D["数据域 Data"] --> P["指针域 Next"]
    end
```

将多个节点串联起来，就形成了一个完整的链表：

```mermaid
graph LR
    A["10 | *"] --> B["20 | *"] --> C["30 | *"] --> D["40 | NULL"]
    style A fill:#4CAF50,color:#fff
    style B fill:#2196F3,color:#fff
    style C fill:#FF9800,color:#fff
    style D fill:#9C27B0,color:#fff
```

上图展示了一个包含四个节点的单向链表。每个节点保存一个整数值，以及指向下一个节点的指针。最后一个节点的指针域为空（`NULL`），表示链表到此结束。我们通常用一个名为 `head` 的指针来指向链表的第一个节点，它是访问整个链表的入口。

---

## 插入操作

### 头插法（Insert at Head）

头插法是在链表的**最前面**插入一个新节点。操作步骤如下：

1. 创建一个新节点。
2. 将新节点的 `next` 指针指向当前的 `head`。
3. 将 `head` 更新为新节点。

这个过程就像在火车头前面接上一节新车厢——新车厢变成了第一节。

```mermaid
graph LR
    subgraph 插入前
        H1["head"] --> A1["10"] --> B1["20"] --> C1["30"]
    end
```

```mermaid
graph LR
    subgraph 插入后
        H2["head"] --> N["5"] --> A2["10"] --> B2["20"] --> C2["30"]
        style N fill:#E91E63,color:#fff
    end
```

下面尝试通过交互式可视化工具观察头插法的过程：

<LinkedListVisualizer operation="insertHead" />

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
class Node:
    def __init__(self, data):
        self.data = data
        self.next = None

class LinkedList:
    def __init__(self):
        self.head = None

    def insert_head(self, data):
        """在链表头部插入新节点"""
        new_node = Node(data)
        new_node.next = self.head
        self.head = new_node
```

</TabItem>
<TabItem value="c" label="C">

```c
#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int data;
    struct Node *next;
} Node;

// 在链表头部插入新节点
Node* insert_head(Node *head, int data) {
    Node *new_node = (Node *)malloc(sizeof(Node));
    new_node->data = data;
    new_node->next = head;
    return new_node; // 新节点成为新的头节点
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
struct Node {
    int data;
    Node *next;
    Node(int val) : data(val), next(nullptr) {}
};

class LinkedList {
public:
    Node *head;
    LinkedList() : head(nullptr) {}

    // 在链表头部插入新节点
    void insertHead(int data) {
        Node *new_node = new Node(data);
        new_node->next = head;
        head = new_node;
    }
};
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
pub struct Node {
    pub data: i32,
    pub next: Option<Box<Node>>,
}

pub struct LinkedList {
    pub head: Option<Box<Node>>,
}

impl LinkedList {
    pub fn new() -> Self {
        LinkedList { head: None }
    }

    // 在链表头部插入新节点
    pub fn insert_head(&mut self, data: i32) {
        let new_node = Box::new(Node {
            data,
            next: self.head.take(),
        });
        self.head = Some(new_node);
    }
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
public class LinkedList {
    private static class Node {
        int data;
        Node next;
        Node(int data) {
            this.data = data;
            this.next = null;
        }
    }

    private Node head;

    // 在链表头部插入新节点
    public void insertHead(int data) {
        Node newNode = new Node(data);
        newNode.next = head;
        head = newNode;
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
class Node(var data: Int, var next: Node? = null)

class LinkedList {
    private var head: Node? = null

    // 在链表头部插入新节点
    fun insertHead(data: Int) {
        val newNode = Node(data)
        newNode.next = head
        head = newNode
    }
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
package main

type Node struct {
    data int
    next *Node
}

type LinkedList struct {
    head *Node
}

// InsertHead 在链表头部插入新节点
func (ll *LinkedList) InsertHead(data int) {
    newNode := &Node{data: data, next: ll.head}
    ll.head = newNode
}
```

</TabItem>
</Tabs>

### 尾插法（Insert at Tail）

尾插法是在链表的**最后面**追加一个新节点。操作步骤如下：

1. 创建一个新节点。
2. 如果链表为空，直接将 `head` 指向新节点。
3. 否则，遍历链表找到最后一个节点，将其 `next` 指针指向新节点。

尾插法就像在火车的最后面接上一节新车厢。

<LinkedListVisualizer operation="insertTail" />

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
def insert_tail(self, data):
    """在链表尾部插入新节点"""
    new_node = Node(data)
    if self.head is None:
        self.head = new_node
        return
    current = self.head
    while current.next is not None:
        current = current.next
    current.next = new_node
```

</TabItem>
<TabItem value="c" label="C">

```c
// 在链表尾部插入新节点
Node* insert_tail(Node *head, int data) {
    Node *new_node = (Node *)malloc(sizeof(Node));
    new_node->data = data;
    new_node->next = NULL;

    if (head == NULL) {
        return new_node;
    }

    Node *current = head;
    while (current->next != NULL) {
        current = current->next;
    }
    current->next = new_node;
    return head;
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
// 在链表尾部插入新节点
void insertTail(int data) {
    Node *new_node = new Node(data);
    if (head == nullptr) {
        head = new_node;
        return;
    }
    Node *current = head;
    while (current->next != nullptr) {
        current = current->next;
    }
    current->next = new_node;
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
// 在链表尾部插入新节点
pub fn insert_tail(&mut self, data: i32) {
    let new_node = Box::new(Node {
        data,
        next: None,
    });
    let mut current = &mut self.head;
    while let Some(ref mut node) = current {
        current = &mut node.next;
    }
    *current = Some(new_node);
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
// 在链表尾部插入新节点
public void insertTail(int data) {
    Node newNode = new Node(data);
    if (head == null) {
        head = newNode;
        return;
    }
    Node current = head;
    while (current.next != null) {
        current = current.next;
    }
    current.next = newNode;
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
// 在链表尾部插入新节点
fun insertTail(data: Int) {
    val newNode = Node(data)
    if (head == null) {
        head = newNode
        return
    }
    var current = head!!
    while (current.next != null) {
        current = current.next!!
    }
    current.next = newNode
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
// InsertTail 在链表尾部插入新节点
func (ll *LinkedList) InsertTail(data int) {
    newNode := &Node{data: data}
    if ll.head == nil {
        ll.head = newNode
        return
    }
    current := ll.head
    for current.next != nil {
        current = current.next
    }
    current.next = newNode
}
```

</TabItem>
</Tabs>

---

## 删除操作

删除操作需要找到待删除节点的**前一个节点**（前驱节点），然后修改前驱节点的 `next` 指针，跳过待删除节点，直接指向其后继节点。这就好比在火车中断开两节挂钩，把中间那节车厢卸掉，再把前后两节重新连上。

特殊情况：如果要删除的是头节点，则直接将 `head` 指向第二个节点即可。

<LinkedListVisualizer operation="delete" />

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
def delete(self, data):
    """删除链表中第一个值为 data 的节点"""
    if self.head is None:
        return

    # 如果要删除的是头节点
    if self.head.data == data:
        self.head = self.head.next
        return

    current = self.head
    while current.next is not None:
        if current.next.data == data:
            current.next = current.next.next
            return
        current = current.next
```

</TabItem>
<TabItem value="c" label="C">

```c
// 删除链表中第一个值为 data 的节点
Node* delete(Node *head, int data) {
    if (head == NULL) return NULL;

    // 如果要删除的是头节点
    if (head->data == data) {
        Node *temp = head;
        head = head->next;
        free(temp);
        return head;
    }

    Node *current = head;
    while (current->next != NULL) {
        if (current->next->data == data) {
            Node *temp = current->next;
            current->next = current->next->next;
            free(temp);
            return head;
        }
        current = current->next;
    }
    return head;
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
// 删除链表中第一个值为 data 的节点
void remove(int data) {
    if (head == nullptr) return;

    // 如果要删除的是头节点
    if (head->data == data) {
        Node *temp = head;
        head = head->next;
        delete temp;
        return;
    }

    Node *current = head;
    while (current->next != nullptr) {
        if (current->next->data == data) {
            Node *temp = current->next;
            current->next = current->next->next;
            delete temp;
            return;
        }
        current = current->next;
    }
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
// 删除链表中第一个值为 data 的节点
pub fn delete(&mut self, data: i32) {
    // 如果要删除的是头节点
    if let Some(ref head) = self.head {
        if head.data == data {
            self.head = self.head.take().and_then(|n| n.next);
            return;
        }
    }

    let mut current = &mut self.head;
    while let Some(ref mut node) = current {
        if node.next.as_ref().map_or(false, |n| n.data == data) {
            let next = node.next.take();
            node.next = next.and_then(|n| n.next);
            return;
        }
        current = &mut node.next;
    }
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
// 删除链表中第一个值为 data 的节点
public void delete(int data) {
    if (head == null) return;

    // 如果要删除的是头节点
    if (head.data == data) {
        head = head.next;
        return;
    }

    Node current = head;
    while (current.next != null) {
        if (current.next.data == data) {
            current.next = current.next.next;
            return;
        }
        current = current.next;
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
// 删除链表中第一个值为 data 的节点
fun delete(data: Int) {
    if (head == null) return

    // 如果要删除的是头节点
    if (head?.data == data) {
        head = head?.next
        return
    }

    var current = head!!
    while (current.next != null) {
        if (current.next?.data == data) {
            current.next = current.next?.next
            return
        }
        current = current.next!!
    }
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
// Delete 删除链表中第一个值为 data 的节点
func (ll *LinkedList) Delete(data int) {
    if ll.head == nil {
        return
    }

    // 如果要删除的是头节点
    if ll.head.data == data {
        ll.head = ll.head.next
        return
    }

    current := ll.head
    for current.next != nil {
        if current.next.data == data {
            current.next = current.next.next
            return
        }
        current = current.next
    }
}
```

</TabItem>
</Tabs>

---

## 查找操作

查找操作从头节点开始，沿着 `next` 指针逐个访问节点，检查每个节点的数据是否等于目标值。如果找到，返回该节点（或其位置）；如果遍历到链表末尾仍未找到，则返回空。

这就像寻宝游戏中逐张翻看纸条，直到找到写着目标线索的那张。

<LinkedListVisualizer operation="search" value={9} />

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
def search(self, data):
    """查找链表中第一个值为 data 的节点，返回索引，未找到返回 -1"""
    current = self.head
    index = 0
    while current is not None:
        if current.data == data:
            return index
        current = current.next
        index += 1
    return -1
```

</TabItem>
<TabItem value="c" label="C">

```c
// 查找链表中第一个值为 data 的节点，返回索引，未找到返回 -1
int search(Node *head, int data) {
    Node *current = head;
    int index = 0;
    while (current != NULL) {
        if (current->data == data) {
            return index;
        }
        current = current->next;
        index++;
    }
    return -1;
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
// 查找链表中第一个值为 data 的节点，返回索引，未找到返回 -1
int search(int data) {
    Node *current = head;
    int index = 0;
    while (current != nullptr) {
        if (current->data == data) {
            return index;
        }
        current = current->next;
        index++;
    }
    return -1;
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
// 查找链表中第一个值为 data 的节点，返回索引，未找到返回 None
pub fn search(&self, data: i32) -> Option<usize> {
    let mut current = &self.head;
    let mut index = 0;
    while let Some(ref node) = current {
        if node.data == data {
            return Some(index);
        }
        current = &node.next;
        index += 1;
    }
    None
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
// 查找链表中第一个值为 data 的节点，返回索引，未找到返回 -1
public int search(int data) {
    Node current = head;
    int index = 0;
    while (current != null) {
        if (current.data == data) {
            return index;
        }
        current = current.next;
        index++;
    }
    return -1;
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
// 查找链表中第一个值为 data 的节点，返回索引，未找到返回 -1
fun search(data: Int): Int {
    var current = head
    var index = 0
    while (current != null) {
        if (current.data == data) {
            return index
        }
        current = current.next
        index++
    }
    return -1
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
// Search 查找链表中第一个值为 data 的节点，返回索引，未找到返回 -1
func (ll *LinkedList) Search(data int) int {
    current := ll.head
    index := 0
    for current != nil {
        if current.data == data {
            return index
        }
        current = current.next
        index++
    }
    return -1
}
```

</TabItem>
</Tabs>

---

## 反转链表

反转链表是一道经典的面试题，也是理解链表操作的重要练习。目标是将链表的方向翻转，使得原来的尾节点变成新的头节点。

例如：`1 -> 2 -> 3 -> 4` 反转后变为 `4 -> 3 -> 2 -> 1`。

核心思路是使用三个指针（`prev`、`current`、`next`）逐个翻转节点的 `next` 指针方向：

1. 用 `prev` 记录前一个节点（初始为 `null`）。
2. 用 `current` 遍历当前节点。
3. 暂存当前节点的后继节点到 `next`。
4. 将 `current.next` 指向 `prev`，完成一次翻转。
5. 移动 `prev` 和 `current`，继续处理下一个节点。

<LinkedListVisualizer operation="reverse" />

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
def reverse(self):
    """反转整个链表"""
    prev = None
    current = self.head
    while current is not None:
        next_node = current.next  # 暂存后继节点
        current.next = prev       # 翻转指针方向
        prev = current            # prev 前进一步
        current = next_node       # current 前进一步
    self.head = prev              # 更新头节点
```

</TabItem>
<TabItem value="c" label="C">

```c
// 反转整个链表
Node* reverse(Node *head) {
    Node *prev = NULL;
    Node *current = head;
    Node *next = NULL;

    while (current != NULL) {
        next = current->next;  // 暂存后继节点
        current->next = prev;  // 翻转指针方向
        prev = current;        // prev 前进一步
        current = next;        // current 前进一步
    }
    return prev; // prev 成为新的头节点
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
// 反转整个链表
void reverse() {
    Node *prev = nullptr;
    Node *current = head;
    Node *next = nullptr;

    while (current != nullptr) {
        next = current->next;  // 暂存后继节点
        current->next = prev;  // 翻转指针方向
        prev = current;        // prev 前进一步
        current = next;        // current 前进一步
    }
    head = prev; // 更新头节点
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
// 反转整个链表
pub fn reverse(&mut self) {
    let mut prev: Option<Box<Node>> = None;
    let mut current = self.head.take();

    while let Some(mut node) = current {
        let next = node.next.take(); // 暂存后继节点
        node.next = prev;            // 翻转指针方向
        prev = Some(node);           // prev 前进一步
        current = next;              // current 前进一步
    }
    self.head = prev; // 更新头节点
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
// 反转整个链表
public void reverse() {
    Node prev = null;
    Node current = head;
    Node next = null;

    while (current != null) {
        next = current.next;   // 暂存后继节点
        current.next = prev;   // 翻转指针方向
        prev = current;        // prev 前进一步
        current = next;        // current 前进一步
    }
    head = prev; // 更新头节点
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
// 反转整个链表
fun reverse() {
    var prev: Node? = null
    var current = head
    var next: Node?

    while (current != null) {
        next = current.next    // 暂存后继节点
        current.next = prev    // 翻转指针方向
        prev = current         // prev 前进一步
        current = next         // current 前进一步
    }
    head = prev // 更新头节点
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
// Reverse 反转整个链表
func (ll *LinkedList) Reverse() {
    var prev *Node
    current := ll.head

    for current != nil {
        next := current.next // 暂存后继节点
        current.next = prev  // 翻转指针方向
        prev = current       // prev 前进一步
        current = next       // current 前进一步
    }
    ll.head = prev // 更新头节点
}
```

</TabItem>
</Tabs>

---

## 双向链表（Doubly Linked List）

单向链表的每个节点只有一个指向后继节点的 `next` 指针，因此只能单向遍历。**双向链表**在此基础上增加了一个指向前驱节点的 `prev` 指针，使得链表可以**双向遍历**。

双向链表的每个节点包含三个部分：

| 字段 | 说明 |
|------|------|
| `prev` | 指向前一个节点的指针 |
| `data` | 存储的数据 |
| `next` | 指向后一个节点的指针 |

```mermaid
graph LR
    subgraph 双向链表结构
        A["prev | 10 | next"] <--> B["prev | 20 | next"]
        B <--> C["prev | 30 | next"]
        C <--> D["prev | 40 | next"]
    end
    style A fill:#4CAF50,color:#fff
    style B fill:#2196F3,color:#fff
    style C fill:#FF9800,color:#fff
    style D fill:#9C27B0,color:#fff
```

双向链表的优点：

- 可以从任意节点向前或向后遍历。
- 删除已知节点时不需要查找前驱节点，时间复杂度仍为 O(1)。

双向链表的缺点：

- 每个节点多占用一个指针的内存空间。
- 插入和删除操作需要同时维护 `prev` 和 `next` 两个指针，代码更复杂。

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
class DNode:
    def __init__(self, data):
        self.data = data
        self.prev = None
        self.next = None

class DoublyLinkedList:
    def __init__(self):
        self.head = None
        self.tail = None

    def insert_head(self, data):
        """在双向链表头部插入新节点"""
        new_node = DNode(data)
        if self.head is None:
            self.head = self.tail = new_node
        else:
            new_node.next = self.head
            self.head.prev = new_node
            self.head = new_node

    def delete(self, node):
        """删除双向链表中的指定节点（已知节点引用）"""
        if node.prev is not None:
            node.prev.next = node.next
        else:
            self.head = node.next  # 删除的是头节点

        if node.next is not None:
            node.next.prev = node.prev
        else:
            self.tail = node.prev  # 删除的是尾节点
```

</TabItem>
<TabItem value="c" label="C">

```c
#include <stdio.h>
#include <stdlib.h>

typedef struct DNode {
    int data;
    struct DNode *prev;
    struct DNode *next;
} DNode;

typedef struct {
    DNode *head;
    DNode *tail;
} DoublyLinkedList;

// 在双向链表头部插入新节点
void dll_insert_head(DoublyLinkedList *dll, int data) {
    DNode *new_node = (DNode *)malloc(sizeof(DNode));
    new_node->data = data;
    new_node->prev = NULL;
    new_node->next = dll->head;

    if (dll->head != NULL) {
        dll->head->prev = new_node;
    } else {
        dll->tail = new_node; // 链表为空时，新节点同时也是尾节点
    }
    dll->head = new_node;
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
struct DNode {
    int data;
    DNode *prev;
    DNode *next;
    DNode(int val) : data(val), prev(nullptr), next(nullptr) {}
};

class DoublyLinkedList {
public:
    DNode *head;
    DNode *tail;
    DoublyLinkedList() : head(nullptr), tail(nullptr) {}

    // 在双向链表头部插入新节点
    void insertHead(int data) {
        DNode *new_node = new DNode(data);
        if (head == nullptr) {
            head = tail = new_node;
        } else {
            new_node->next = head;
            head->prev = new_node;
            head = new_node;
        }
    }

    // 删除双向链表中的指定节点
    void remove(DNode *node) {
        if (node->prev != nullptr) {
            node->prev->next = node->next;
        } else {
            head = node->next;
        }
        if (node->next != nullptr) {
            node->next->prev = node->prev;
        } else {
            tail = node->prev;
        }
        delete node;
    }
};
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
use std::rc::Rc;
use std::cell::RefCell;

type DNodeRef = Rc<RefCell<DNode>>;

pub struct DNode {
    pub data: i32,
    pub prev: Option<DNodeRef>,
    pub next: Option<DNodeRef>,
}

pub struct DoublyLinkedList {
    pub head: Option<DNodeRef>,
    pub tail: Option<DNodeRef>,
}

impl DoublyLinkedList {
    pub fn new() -> Self {
        DoublyLinkedList { head: None, tail: None }
    }

    // 在双向链表头部插入新节点
    pub fn insert_head(&mut self, data: i32) {
        let new_node = Rc::new(RefCell::new(DNode {
            data,
            prev: None,
            next: self.head.clone(),
        }));

        if let Some(ref head) = self.head {
            head.borrow_mut().prev = Some(Rc::clone(&new_node));
        } else {
            self.tail = Some(Rc::clone(&new_node));
        }
        self.head = Some(new_node);
    }
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
public class DoublyLinkedList {
    private static class DNode {
        int data;
        DNode prev;
        DNode next;
        DNode(int data) {
            this.data = data;
        }
    }

    private DNode head;
    private DNode tail;

    // 在双向链表头部插入新节点
    public void insertHead(int data) {
        DNode newNode = new DNode(data);
        if (head == null) {
            head = tail = newNode;
        } else {
            newNode.next = head;
            head.prev = newNode;
            head = newNode;
        }
    }

    // 删除双向链表中的指定节点
    public void remove(DNode node) {
        if (node.prev != null) {
            node.prev.next = node.next;
        } else {
            head = node.next;
        }
        if (node.next != null) {
            node.next.prev = node.prev;
        } else {
            tail = node.prev;
        }
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
class DNode(var data: Int, var prev: DNode? = null, var next: DNode? = null)

class DoublyLinkedList {
    private var head: DNode? = null
    private var tail: DNode? = null

    // 在双向链表头部插入新节点
    fun insertHead(data: Int) {
        val newNode = DNode(data)
        if (head == null) {
            head = newNode
            tail = newNode
        } else {
            newNode.next = head
            head?.prev = newNode
            head = newNode
        }
    }

    // 删除双向链表中的指定节点
    fun remove(node: DNode) {
        if (node.prev != null) {
            node.prev?.next = node.next
        } else {
            head = node.next
        }
        if (node.next != null) {
            node.next?.prev = node.prev
        } else {
            tail = node.prev
        }
    }
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
package main

type DNode struct {
    data int
    prev *DNode
    next *DNode
}

type DoublyLinkedList struct {
    head *DNode
    tail *DNode
}

// InsertHead 在双向链表头部插入新节点
func (dll *DoublyLinkedList) InsertHead(data int) {
    newNode := &DNode{data: data}
    if dll.head == nil {
        dll.head = newNode
        dll.tail = newNode
    } else {
        newNode.next = dll.head
        dll.head.prev = newNode
        dll.head = newNode
    }
}

// Remove 删除双向链表中的指定节点
func (dll *DoublyLinkedList) Remove(node *DNode) {
    if node.prev != nil {
        node.prev.next = node.next
    } else {
        dll.head = node.next
    }
    if node.next != nil {
        node.next.prev = node.prev
    } else {
        dll.tail = node.prev
    }
}
```

</TabItem>
</Tabs>

---

## 循环链表（Circular Linked List）

**循环链表**是一种特殊的链表结构，它的**最后一个节点的 `next` 指针不再指向 `null`，而是指回头节点**，形成一个环。

```mermaid
graph LR
    A["10"] --> B["20"]
    B --> C["30"]
    C --> D["40"]
    D --> A
    style A fill:#4CAF50,color:#fff
    style B fill:#2196F3,color:#fff
    style C fill:#FF9800,color:#fff
    style D fill:#9C27B0,color:#fff
```

循环链表的特点：

- **没有明确的终点**：遍历时不能以 `next == null` 作为结束条件，而需要检测是否回到了头节点。
- **适合轮询场景**：操作系统中的**时间片轮转调度**、约瑟夫环问题等，天然适合用循环链表来建模。
- **双向循环链表**：结合双向链表和循环链表的特点，尾节点的 `next` 指向头节点，头节点的 `prev` 指向尾节点。

---

## 数组 vs 链表

数组和链表是最基础的两种线性数据结构，各有优劣。下表对它们进行了详细的对比：

| 比较项目 | 数组（Array） | 链表（Linked List） |
|---------|-------------|-------------------|
| **内存分配** | 连续的内存空间 | 分散的内存空间 |
| **大小** | 固定大小（静态数组）或需扩容（动态数组） | 动态大小，按需分配 |
| **随机访问** | 支持，O(1) | 不支持，O(n) |
| **头部插入/删除** | O(n)，需要移动所有元素 | O(1)，修改指针即可 |
| **尾部插入** | O(1)（动态数组均摊） | O(1)（有尾指针时）/ O(n)（无尾指针） |
| **中间插入/删除** | O(n)，需要移动元素 | O(1)（已知位置）/ O(n)（需先查找） |
| **内存开销** | 仅存储数据 | 数据 + 指针（额外开销） |
| **缓存友好性** | 高（局部性原理） | 低（内存不连续） |
| **适用场景** | 频繁随机访问、已知数据量 | 频繁插入/删除、数据量不确定 |

---

## 什么时候使用链表？

根据上述对比分析，以下场景适合优先选择链表：

1. **频繁在头部或中间插入/删除**：如实现 LRU 缓存淘汰算法（配合哈希表使用）。
2. **数据量无法预知**：链表可以动态增长，不需要像数组那样考虑扩容和内存浪费。
3. **不需要随机访问**：如果业务场景主要是顺序遍历，链表是很好的选择。
4. **实现其他数据结构的基础**：栈、队列、哈希表的链地址法等都可以基于链表实现。

以下场景则更适合使用数组：

1. **需要频繁随机访问**：如二分查找、通过下标直接获取元素。
2. **数据量已知且固定**：数组的内存效率更高。
3. **对缓存性能有要求**：数组的连续内存布局对 CPU 缓存更加友好。

---

## 练习题

为了加深对链表的理解，建议完成以下练习：

### 基础练习

1. **实现链表的基本操作**：用你熟悉的编程语言实现一个完整的单向链表类，包含插入、删除、查找、反转和打印功能。

2. **计算链表长度**：编写一个函数，递归和迭代两种方式分别计算链表的节点个数。

3. **查找链表中间节点**：使用快慢指针法（`slow` 和 `fast`，`slow` 每次走一步，`fast` 每次走两步），找到链表的中间节点。

### 进阶练习

4. **检测环形链表**：给定一个链表，判断其中是否存在环（即某个节点的 `next` 指针指向了之前的某个节点）。提示：使用 Floyd 判圈算法（快慢指针法）。

5. **合并两个有序链表**：将两个已排序的链表合并为一个新的有序链表，要求不创建新节点，直接调整指针。

6. **删除链表的倒数第 N 个节点**：只遍历一次链表完成操作。提示：使用双指针法，让两个指针保持 n 的间距。

7. **回文链表判断**：判断一个链表是否是回文结构（正读和反读相同）。

### 挑战练习

8. **LRU 缓存实现**：使用双向链表 + 哈希表实现一个 LRU（Least Recently Used）缓存，要求 `get` 和 `put` 操作的时间复杂度均为 O(1)。

9. **约瑟夫环**：n 个人围成一圈，从第一个人开始报数，每数到 m 的人出列，求最后剩下的人的编号。用循环链表解决此问题。

10. **链表排序**：使用归并排序对链表进行排序，要求时间复杂度为 O(n log n)，空间复杂度为 O(1)。

---

## 小结

本章介绍了链表这一重要的基础数据结构。我们从现实世界的类比出发，理解了链表的本质——通过指针将分散的节点串联成线性序列。接着我们学习了链表的核心操作（插入、删除、查找、反转），并用七种编程语言给出了实现代码。最后，我们扩展介绍了双向链表和循环链表两种变体，并通过与数组的对比，帮助你理解何时应该选择链表。

链表是学习更复杂数据结构（如栈、队列、图的邻接表）的重要基础，务必通过大量练习来熟练掌握。

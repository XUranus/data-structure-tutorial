---
title: Linked List
sidebar_position: 3
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import LinkedListVisualizer from '@site/src/components/LinkedListVisualizer';

# Linked List

## What Is a Linked List?

Imagine you are taking part in a **treasure hunt**. You receive the first note, which contains a treasure clue and the location of the next note. Following the clue, you find the second note, which then directs you to the third note... Each note only knows **its own content** and **where the next note is** — this is the core idea behind a linked list.

Let's use a more visual analogy: a **train**. A train is made up of multiple carriages, each carrying cargo (data) while being connected to the next carriage via a coupling. If you want to insert a new carriage in the middle, you simply uncouple, insert the new carriage, and reconnect — no need to move the other carriages.

In computer science, a **linked list** is a fundamental and important linear data structure. Unlike arrays, the elements in a linked list (called **nodes**) do **not need to be stored contiguously** in memory. Instead, they are linked together through pointers (references) to form a "chain."

Key characteristics of linked lists include:

- **Dynamic size**: A linked list can conveniently grow or shrink at runtime without pre-allocating a fixed amount of memory.
- **Efficient insertion and deletion**: When the position of a node is known, insertion and deletion operations have a time complexity of O(1).
- **No random access**: To access the k-th element in a linked list, you must traverse from the head node, resulting in a time complexity of O(n).

---

## Node Structure

The basic building block of a linked list is a **node**. Each node contains two parts:

1. **Data field**: Stores the actual data value.
2. **Next pointer field**: Stores the address (reference) of the next node.

```mermaid
graph LR
    subgraph Single Node
        D["Data"] --> P["Next"]
    end
```

Linking multiple nodes together forms a complete linked list:

```mermaid
graph LR
    A["10 | *"] --> B["20 | *"] --> C["30 | *"] --> D["40 | NULL"]
    style A fill:#4CAF50,color:#fff
    style B fill:#2196F3,color:#fff
    style C fill:#FF9800,color:#fff
    style D fill:#9C27B0,color:#fff
```

The diagram above shows a singly linked list with four nodes. Each node stores an integer value and a pointer to the next node. The last node's pointer field is `NULL`, indicating the end of the list. We typically use a pointer called `head` to refer to the first node, which serves as the entry point to the entire linked list.

---

## Insertion Operations

### Insert at Head

Inserting at the head means adding a new node at the **very beginning** of the linked list. The steps are:

1. Create a new node.
2. Set the new node's `next` pointer to the current `head`.
3. Update `head` to point to the new node.

This is like attaching a new carriage to the front of a train — the new carriage becomes the first one.

```mermaid
graph LR
    subgraph Before Insertion
        H1["head"] --> A1["10"] --> B1["20"] --> C1["30"]
    end
```

```mermaid
graph LR
    subgraph After Insertion
        H2["head"] --> N["5"] --> A2["10"] --> B2["20"] --> C2["30"]
        style N fill:#E91E63,color:#fff
    end
```

Try observing the head insertion process through the interactive visualizer below:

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
        """Insert a new node at the head of the linked list"""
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

// Insert a new node at the head of the linked list
Node* insert_head(Node *head, int data) {
    Node *new_node = (Node *)malloc(sizeof(Node));
    new_node->data = data;
    new_node->next = head;
    return new_node; // The new node becomes the new head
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

    // Insert a new node at the head of the linked list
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

    // Insert a new node at the head of the linked list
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

    // Insert a new node at the head of the linked list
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

    // Insert a new node at the head of the linked list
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

// InsertHead inserts a new node at the head of the linked list
func (ll *LinkedList) InsertHead(data int) {
    newNode := &Node{data: data, next: ll.head}
    ll.head = newNode
}
```

</TabItem>
</Tabs>

### Insert at Tail

Inserting at the tail means appending a new node at the **very end** of the linked list. The steps are:

1. Create a new node.
2. If the list is empty, simply set `head` to point to the new node.
3. Otherwise, traverse the list to find the last node and set its `next` pointer to the new node.

Inserting at the tail is like attaching a new carriage to the end of a train.

<LinkedListVisualizer operation="insertTail" />

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
def insert_tail(self, data):
    """Insert a new node at the tail of the linked list"""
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
// Insert a new node at the tail of the linked list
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
// Insert a new node at the tail of the linked list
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
// Insert a new node at the tail of the linked list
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
// Insert a new node at the tail of the linked list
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
// Insert a new node at the tail of the linked list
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
// InsertTail inserts a new node at the tail of the linked list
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

## Deletion Operation

Deletion requires finding the **predecessor** of the node to be deleted, then modifying the predecessor's `next` pointer to skip over the target node and point directly to its successor. This is like uncoupling two sections of a train, removing the middle carriage, and reconnecting the front and back sections.

Special case: if the node to delete is the head node, simply set `head` to point to the second node.

<LinkedListVisualizer operation="delete" />

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
def delete(self, data):
    """Delete the first node with the given data value"""
    if self.head is None:
        return

    # If the head node is the one to delete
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
// Delete the first node with the given data value
Node* delete(Node *head, int data) {
    if (head == NULL) return NULL;

    // If the head node is the one to delete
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
// Delete the first node with the given data value
void remove(int data) {
    if (head == nullptr) return;

    // If the head node is the one to delete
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
// Delete the first node with the given data value
pub fn delete(&mut self, data: i32) {
    // If the head node is the one to delete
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
// Delete the first node with the given data value
public void delete(int data) {
    if (head == null) return;

    // If the head node is the one to delete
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
// Delete the first node with the given data value
fun delete(data: Int) {
    if (head == null) return

    // If the head node is the one to delete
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
// Delete deletes the first node with the given data value
func (ll *LinkedList) Delete(data int) {
    if ll.head == nil {
        return
    }

    // If the head node is the one to delete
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

## Search Operation

The search operation starts from the head node and visits each node along the `next` pointers, checking whether each node's data matches the target value. If found, it returns the node (or its position); if the end of the list is reached without finding a match, it returns null.

This is like going through notes one by one in a treasure hunt until you find the one with the target clue.

<LinkedListVisualizer operation="search" value={9} />

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
def search(self, data):
    """Search for the first node with the given data value, return index or -1 if not found"""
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
// Search for the first node with the given data value, return index or -1 if not found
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
// Search for the first node with the given data value, return index or -1 if not found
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
// Search for the first node with the given data value, return index or None if not found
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
// Search for the first node with the given data value, return index or -1 if not found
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
// Search for the first node with the given data value, return index or -1 if not found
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
// Search searches for the first node with the given data value, returns index or -1 if not found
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

## Reversing a Linked List

Reversing a linked list is a classic interview problem and an important exercise for understanding linked list operations. The goal is to reverse the direction of the list so that the original tail node becomes the new head node.

For example: `1 -> 2 -> 3 -> 4` becomes `4 -> 3 -> 2 -> 1` after reversal.

The core idea is to use three pointers (`prev`, `current`, `next`) to reverse the `next` pointer direction of each node one by one:

1. Use `prev` to track the previous node (initially `null`).
2. Use `current` to traverse the current node.
3. Temporarily store the current node's successor in `next`.
4. Point `current.next` to `prev`, completing one reversal step.
5. Advance `prev` and `current`, then continue processing the next node.

<LinkedListVisualizer operation="reverse" />

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
def reverse(self):
    """Reverse the entire linked list"""
    prev = None
    current = self.head
    while current is not None:
        next_node = current.next  # Temporarily store the successor
        current.next = prev       # Reverse the pointer direction
        prev = current            # Advance prev
        current = next_node       # Advance current
    self.head = prev              # Update the head node
```

</TabItem>
<TabItem value="c" label="C">

```c
// Reverse the entire linked list
Node* reverse(Node *head) {
    Node *prev = NULL;
    Node *current = head;
    Node *next = NULL;

    while (current != NULL) {
        next = current->next;  // Temporarily store the successor
        current->next = prev;  // Reverse the pointer direction
        prev = current;        // Advance prev
        current = next;        // Advance current
    }
    return prev; // prev becomes the new head node
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
// Reverse the entire linked list
void reverse() {
    Node *prev = nullptr;
    Node *current = head;
    Node *next = nullptr;

    while (current != nullptr) {
        next = current->next;  // Temporarily store the successor
        current->next = prev;  // Reverse the pointer direction
        prev = current;        // Advance prev
        current = next;        // Advance current
    }
    head = prev; // Update the head node
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
// Reverse the entire linked list
pub fn reverse(&mut self) {
    let mut prev: Option<Box<Node>> = None;
    let mut current = self.head.take();

    while let Some(mut node) = current {
        let next = node.next.take(); // Temporarily store the successor
        node.next = prev;            // Reverse the pointer direction
        prev = Some(node);           // Advance prev
        current = next;              // Advance current
    }
    self.head = prev; // Update the head node
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
// Reverse the entire linked list
public void reverse() {
    Node prev = null;
    Node current = head;
    Node next = null;

    while (current != null) {
        next = current.next;   // Temporarily store the successor
        current.next = prev;   // Reverse the pointer direction
        prev = current;        // Advance prev
        current = next;        // Advance current
    }
    head = prev; // Update the head node
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
// Reverse the entire linked list
fun reverse() {
    var prev: Node? = null
    var current = head
    var next: Node?

    while (current != null) {
        next = current.next    // Temporarily store the successor
        current.next = prev    // Reverse the pointer direction
        prev = current         // Advance prev
        current = next         // Advance current
    }
    head = prev // Update the head node
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
// Reverse reverses the entire linked list
func (ll *LinkedList) Reverse() {
    var prev *Node
    current := ll.head

    for current != nil {
        next := current.next // Temporarily store the successor
        current.next = prev  // Reverse the pointer direction
        prev = current       // Advance prev
        current = next       // Advance current
    }
    ll.head = prev // Update the head node
}
```

</TabItem>
</Tabs>

---

## Doubly Linked List

In a singly linked list, each node has only a `next` pointer to its successor, so traversal can only go in one direction. A **doubly linked list** adds a `prev` pointer to each node that points to its predecessor, enabling **bidirectional traversal**.

Each node in a doubly linked list contains three parts:

| Field | Description |
|-------|-------------|
| `prev` | Pointer to the previous node |
| `data` | The stored data |
| `next` | Pointer to the next node |

```mermaid
graph LR
    subgraph Doubly Linked List Structure
        A["prev | 10 | next"] <--> B["prev | 20 | next"]
        B <--> C["prev | 30 | next"]
        C <--> D["prev | 40 | next"]
    end
    style A fill:#4CAF50,color:#fff
    style B fill:#2196F3,color:#fff
    style C fill:#FF9800,color:#fff
    style D fill:#9C27B0,color:#fff
```

Advantages of doubly linked lists:

- Can traverse forward or backward from any node.
- Deleting a known node does not require finding its predecessor, keeping the time complexity at O(1).

Disadvantages of doubly linked lists:

- Each node uses extra memory for an additional pointer.
- Insertion and deletion operations must maintain both `prev` and `next` pointers, making the code more complex.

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
        """Insert a new node at the head of the doubly linked list"""
        new_node = DNode(data)
        if self.head is None:
            self.head = self.tail = new_node
        else:
            new_node.next = self.head
            self.head.prev = new_node
            self.head = new_node

    def delete(self, node):
        """Delete a specified node from the doubly linked list (given a node reference)"""
        if node.prev is not None:
            node.prev.next = node.next
        else:
            self.head = node.next  # Deleting the head node

        if node.next is not None:
            node.next.prev = node.prev
        else:
            self.tail = node.prev  # Deleting the tail node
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

// Insert a new node at the head of the doubly linked list
void dll_insert_head(DoublyLinkedList *dll, int data) {
    DNode *new_node = (DNode *)malloc(sizeof(DNode));
    new_node->data = data;
    new_node->prev = NULL;
    new_node->next = dll->head;

    if (dll->head != NULL) {
        dll->head->prev = new_node;
    } else {
        dll->tail = new_node; // When the list is empty, the new node is also the tail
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

    // Insert a new node at the head of the doubly linked list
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

    // Delete a specified node from the doubly linked list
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

    // Insert a new node at the head of the doubly linked list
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

    // Insert a new node at the head of the doubly linked list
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

    // Delete a specified node from the doubly linked list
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

    // Insert a new node at the head of the doubly linked list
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

    // Delete a specified node from the doubly linked list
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

// InsertHead inserts a new node at the head of the doubly linked list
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

// Remove deletes a specified node from the doubly linked list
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

## Circular Linked List

A **circular linked list** is a special linked list structure where **the last node's `next` pointer does not point to `null` but instead points back to the head node**, forming a loop.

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

Characteristics of circular linked lists:

- **No explicit endpoint**: During traversal, you cannot use `next == null` as the termination condition; instead, you must detect when you have returned to the head node.
- **Suitable for round-robin scenarios**: Operating system **round-robin scheduling**, the Josephus problem, and similar problems are naturally modeled using circular linked lists.
- **Doubly circular linked list**: Combines the features of doubly linked lists and circular linked lists, where the tail node's `next` points to the head node and the head node's `prev` points to the tail node.

---

## Array vs. Linked List

Arrays and linked lists are the two most fundamental linear data structures, each with its own strengths and weaknesses. The table below provides a detailed comparison:

| Comparison Item | Array | Linked List |
|----------------|-------|-------------|
| **Memory allocation** | Contiguous memory space | Scattered memory space |
| **Size** | Fixed size (static array) or requires resizing (dynamic array) | Dynamic size, allocated as needed |
| **Random access** | Supported, O(1) | Not supported, O(n) |
| **Head insertion/deletion** | O(n), requires shifting all elements | O(1), just modify pointers |
| **Tail insertion** | O(1) (amortized for dynamic arrays) | O(1) (with tail pointer) / O(n) (without tail pointer) |
| **Middle insertion/deletion** | O(n), requires shifting elements | O(1) (if position is known) / O(n) (if search is needed first) |
| **Memory overhead** | Data only | Data + pointers (extra overhead) |
| **Cache friendliness** | High (locality of reference) | Low (non-contiguous memory) |
| **Best suited for** | Frequent random access, known data size | Frequent insertion/deletion, unknown data size |

---

## When to Use a Linked List?

Based on the comparison above, the following scenarios are well-suited for linked lists:

1. **Frequent insertion/deletion at the head or middle**: Such as implementing an LRU cache eviction algorithm (used together with a hash table).
2. **Unknown data volume**: Linked lists can grow dynamically without needing to worry about resizing or memory waste like arrays.
3. **No need for random access**: If the use case primarily involves sequential traversal, a linked list is an excellent choice.
4. **Foundation for implementing other data structures**: Stacks, queues, hash table chaining, and more can all be built on top of linked lists.

The following scenarios are better suited for arrays:

1. **Frequent random access needed**: Such as binary search or directly accessing elements by index.
2. **Known and fixed data volume**: Arrays are more memory-efficient.
3. **Cache performance matters**: Arrays' contiguous memory layout is more CPU cache-friendly.

---

## Exercises

To deepen your understanding of linked lists, it is recommended to complete the following exercises:

### Basic Exercises

1. **Implement basic linked list operations**: Implement a complete singly linked list class in your preferred programming language, including insertion, deletion, search, reversal, and printing.

2. **Calculate the length of a linked list**: Write a function that counts the number of nodes in a linked list using both recursive and iterative approaches.

3. **Find the middle node of a linked list**: Use the fast and slow pointer technique (`slow` and `fast`, where `slow` moves one step at a time and `fast` moves two steps at a time) to find the middle node.

### Intermediate Exercises

4. **Detect a cycle in a linked list**: Given a linked list, determine whether it contains a cycle (i.e., some node's `next` pointer points back to a previous node). Hint: Use Floyd's cycle detection algorithm (the fast and slow pointer technique).

5. **Merge two sorted linked lists**: Merge two sorted linked lists into a single sorted linked list. The requirement is to do this without creating new nodes — only adjust pointers.

6. **Remove the N-th node from the end**: Complete the operation by traversing the linked list only once. Hint: Use the two-pointer technique, keeping a gap of n between the two pointers.

7. **Check if a linked list is a palindrome**: Determine whether a linked list reads the same forwards and backwards.

### Challenge Exercises

8. **Implement an LRU cache**: Use a doubly linked list + hash table to implement an LRU (Least Recently Used) cache, where both `get` and `put` operations must have O(1) time complexity.

9. **Josephus problem**: n people stand in a circle, counting starts from the first person, and every m-th person is eliminated. Find the position of the last remaining person. Solve this problem using a circular linked list.

10. **Sort a linked list**: Use merge sort to sort a linked list with O(n log n) time complexity and O(1) space complexity.

---

## Summary

This chapter introduced the linked list, an important fundamental data structure. Starting from real-world analogies, we understood the essence of a linked list — linking scattered nodes into a linear sequence through pointers. We then learned the core operations of linked lists (insertion, deletion, search, reversal) and provided implementation code in seven programming languages. Finally, we extended the discussion to two variants — doubly linked lists and circular linked lists — and helped you understand when to choose a linked list through comparison with arrays.

Linked lists are an important foundation for learning more complex data structures (such as stacks, queues, and adjacency lists for graphs). Be sure to practice extensively to master them thoroughly.

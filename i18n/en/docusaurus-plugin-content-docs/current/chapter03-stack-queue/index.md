---
title: Stack & Queue
sidebar_position: 4
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Stack & Queue

## What are Stacks and Queues?

In everyday life, we often encounter situations where the **order of operations** matters:

- You stack plates one on top of another -- to take a plate, you always remove the **topmost** one (last in, first out).
- People line up at a checkout counter -- the person who arrives first gets served first (first in, first out).

These two scenarios correspond exactly to two fundamental data structures:

| Data Structure | Principle | Analogy | Core Operations |
|---------------|-----------|---------|-----------------|
| **Stack** | Last In, First Out (LIFO) | Stack of plates | `push` (add to top), `pop` (remove from top) |
| **Queue** | First In, First Out (FIFO) | Checkout line | `enqueue` (add to back), `dequeue` (remove from front) |

Both are **linear structures** that restrict how elements are inserted and removed. This restriction may seem limiting, but it is exactly what makes them powerful for many real-world algorithms.

```mermaid
graph LR
    subgraph Stack - LIFO
        direction TB
        S1["push(A)"]
        S2["push(B)"]
        S3["push(C)"]
        S4["pop() => C"]
        S5["pop() => B"]
    end
    subgraph Queue - FIFO
        direction TB
        Q1["enqueue(A)"]
        Q2["enqueue(B)"]
        Q3["enqueue(C)"]
        Q4["dequeue() => A"]
        Q5["dequeue() => B"]
    end
    style S1 fill:#8b5cf6,color:#fff
    style S4 fill:#ef4444,color:#fff
    style Q1 fill:#3b82f6,color:#fff
    style Q4 fill:#ef4444,color:#fff
```

## Stack

### What is a Stack?

A **Stack** is a linear data structure that follows the **Last In, First Out (LIFO)** principle. Imagine a narrow tube that can only hold one marble at a time: you drop marbles in from the top, and when you want to take one out, you can only grab the one that was placed last.

The core operations of a stack:

- **push**: Add an element to the top of the stack
- **pop**: Remove and return the top element from the stack
- **peek / top**: View the top element without removing it
- **isEmpty**: Check whether the stack is empty

```mermaid
graph TD
    subgraph Stack Operations
        direction TB
        A["Empty Stack"] -->|"push(1)"| B["[1]"]
        B -->|"push(2)"| C["[1, 2]"]
        C -->|"push(3)"| D["[1, 2, 3]"]
        D -->|"pop() => 3"| E["[1, 2]"]
        E -->|"peek() => 2"| F["[1, 2]"]
    end
    style A fill:#6b7280,color:#fff
    style D fill:#3b82f6,color:#fff
    style E fill:#ef4444,color:#fff
    style F fill:#f59e0b,color:#fff
```

### Time Complexity

| Operation | Time Complexity | Explanation |
|-----------|----------------|-------------|
| push | O(1) | Add to the top of the stack directly |
| pop | O(1) | Remove from the top of the stack directly |
| peek | O(1) | Access the top element directly |
| isEmpty | O(1) | Check the size or top pointer |
| search | O(n) | Must scan from top to bottom |

### Stack Implementation

There are two common ways to implement a stack:

1. **Array-based**: Use a dynamic array, with `push` and `pop` operating on the end of the array.
2. **Linked-list-based**: Use a singly linked list, with `push` and `pop` operating on the head of the list.

```mermaid
graph LR
    subgraph "Array-based Stack"
        direction TB
        A1["[0]"] --- A2["[1]"] --- A3["[2]"] --- A4["[3] TOP"]
    end
    subgraph "Linked-list-based Stack"
        direction TB
        L1["TOP -> 3"] --> L2["2"] --> L3["1"] --> L4["null"]
    end
    style A4 fill:#3b82f6,color:#fff
    style L1 fill:#3b82f6,color:#fff
```

Below is an implementation using an array:

<Tabs>
<TabItem value="python" label="Python">

```python
class Stack:
    def __init__(self):
        self.items = []

    def push(self, item):
        self.items.append(item)

    def pop(self):
        if self.is_empty():
            raise IndexError("Pop from empty stack")
        return self.items.pop()

    def peek(self):
        if self.is_empty():
            raise IndexError("Peek from empty stack")
        return self.items[-1]

    def is_empty(self):
        return len(self.items) == 0

    def size(self):
        return len(self.items)


# Usage example
stack = Stack()
stack.push(1)
stack.push(2)
stack.push(3)
print(stack.pop())   # 3
print(stack.peek())   # 2
print(stack.size())   # 2
```

</TabItem>
<TabItem value="c" label="C">

```c
#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

#define MAX_SIZE 100

typedef struct {
    int items[MAX_SIZE];
    int top;
} Stack;

void init(Stack *s) {
    s->top = -1;
}

bool is_empty(Stack *s) {
    return s->top == -1;
}

bool is_full(Stack *s) {
    return s->top == MAX_SIZE - 1;
}

void push(Stack *s, int item) {
    if (is_full(s)) {
        printf("Stack overflow!\n");
        return;
    }
    s->items[++(s->top)] = item;
}

int pop(Stack *s) {
    if (is_empty(s)) {
        printf("Stack underflow!\n");
        exit(1);
    }
    return s->items[(s->top)--];
}

int peek(Stack *s) {
    if (is_empty(s)) {
        printf("Stack is empty!\n");
        exit(1);
    }
    return s->items[s->top];
}

int main() {
    Stack s;
    init(&s);
    push(&s, 1);
    push(&s, 2);
    push(&s, 3);
    printf("%d\n", pop(&s));   // 3
    printf("%d\n", peek(&s));  // 2
    return 0;
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
#include <iostream>
#include <vector>
#include <stdexcept>

class Stack {
private:
    std::vector<int> items;

public:
    void push(int item) {
        items.push_back(item);
    }

    int pop() {
        if (is_empty()) {
            throw std::runtime_error("Pop from empty stack");
        }
        int val = items.back();
        items.pop_back();
        return val;
    }

    int peek() const {
        if (is_empty()) {
            throw std::runtime_error("Peek from empty stack");
        }
        return items.back();
    }

    bool is_empty() const {
        return items.empty();
    }

    int size() const {
        return items.size();
    }
};

int main() {
    Stack s;
    s.push(1);
    s.push(2);
    s.push(3);
    std::cout << s.pop() << std::endl;   // 3
    std::cout << s.peek() << std::endl;  // 2
    std::cout << s.size() << std::endl;  // 2
    return 0;
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
struct Stack {
    items: Vec<i32>,
}

impl Stack {
    fn new() -> Self {
        Stack { items: Vec::new() }
    }

    fn push(&mut self, item: i32) {
        self.items.push(item);
    }

    fn pop(&mut self) -> Option<i32> {
        self.items.pop()
    }

    fn peek(&self) -> Option<i32> {
        self.items.last().copied()
    }

    fn is_empty(&self) -> bool {
        self.items.is_empty()
    }

    fn size(&self) -> usize {
        self.items.len()
    }
}

fn main() {
    let mut s = Stack::new();
    s.push(1);
    s.push(2);
    s.push(3);
    println!("{:?}", s.pop());   // Some(3)
    println!("{:?}", s.peek());  // Some(2)
    println!("{}", s.size());    // 2
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
import java.util.ArrayList;
import java.util.EmptyStackException;

public class Stack {
    private ArrayList<Integer> items = new ArrayList<>();

    public void push(int item) {
        items.add(item);
    }

    public int pop() {
        if (isEmpty()) {
            throw new EmptyStackException();
        }
        return items.remove(items.size() - 1);
    }

    public int peek() {
        if (isEmpty()) {
            throw new EmptyStackException();
        }
        return items.get(items.size() - 1);
    }

    public boolean isEmpty() {
        return items.isEmpty();
    }

    public int size() {
        return items.size();
    }

    public static void main(String[] args) {
        Stack s = new Stack();
        s.push(1);
        s.push(2);
        s.push(3);
        System.out.println(s.pop());   // 3
        System.out.println(s.peek());  // 2
        System.out.println(s.size());  // 2
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
class Stack {
    private val items = mutableListOf<Int>()

    fun push(item: Int) {
        items.add(item)
    }

    fun pop(): Int {
        if (isEmpty()) throw NoSuchElementException("Pop from empty stack")
        return items.removeAt(items.size - 1)
    }

    fun peek(): Int {
        if (isEmpty()) throw NoSuchElementException("Peek from empty stack")
        return items.last()
    }

    fun isEmpty(): Boolean = items.isEmpty()

    fun size(): Int = items.size
}

fun main() {
    val s = Stack()
    s.push(1)
    s.push(2)
    s.push(3)
    println(s.pop())   // 3
    println(s.peek())  // 2
    println(s.size())  // 2
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
package main

import (
	"errors"
	"fmt"
)

type Stack struct {
	items []int
}

func (s *Stack) Push(item int) {
	s.items = append(s.items, item)
}

func (s *Stack) Pop() (int, error) {
	if s.IsEmpty() {
		return 0, errors.New("pop from empty stack")
	}
	n := len(s.items)
	val := s.items[n-1]
	s.items = s.items[:n-1]
	return val, nil
}

func (s *Stack) Peek() (int, error) {
	if s.IsEmpty() {
		return 0, errors.New("peek from empty stack")
	}
	return s.items[len(s.items)-1], nil
}

func (s *Stack) IsEmpty() bool {
	return len(s.items) == 0
}

func (s *Stack) Size() int {
	return len(s.items)
}

func main() {
	s := &Stack{}
	s.Push(1)
	s.Push(2)
	s.Push(3)
	val, _ := s.Pop()
	fmt.Println(val) // 3
	top, _ := s.Peek()
	fmt.Println(top) // 2
	fmt.Println(s.Size()) // 2
}
```

</TabItem>
</Tabs>

## Queue

### What is a Queue?

A **Queue** is a linear data structure that follows the **First In, First Out (FIFO)** principle. Think of a line of people waiting at a ticket counter: the person who arrives first gets their ticket first and leaves the line.

The core operations of a queue:

- **enqueue**: Add an element to the back of the queue
- **dequeue**: Remove and return the front element from the queue
- **front / peek**: View the front element without removing it
- **isEmpty**: Check whether the queue is empty

```mermaid
graph LR
    subgraph Queue Operations
        direction LR
        A["enqueue(A)"] --> B["enqueue(B)"]
        B --> C["enqueue(C)"]
        C --> D["dequeue() => A"]
        D --> E["dequeue() => B"]
    end
    style A fill:#3b82f6,color:#fff
    style B fill:#3b82f6,color:#fff
    style C fill:#3b82f6,color:#fff
    style D fill:#ef4444,color:#fff
    style E fill:#ef4444,color:#fff
```

### Time Complexity

| Operation | Time Complexity | Explanation |
|-----------|----------------|-------------|
| enqueue | O(1) | Add to the back of the queue |
| dequeue | O(1)* | Remove from the front of the queue |
| front / peek | O(1) | Access the front element |
| isEmpty | O(1) | Check the size or pointers |

> *Note: Dequeue is O(1) when using a linked list or circular buffer. Some array-based implementations may require O(n) to shift elements.

### Queue Implementation

There are several common ways to implement a queue:

1. **Linked-list-based**: Use a singly linked list with head and tail pointers.
2. **Circular buffer**: Use a fixed-size array with front and rear pointers that wrap around.
3. **Two-stack-based**: Build a queue using two stacks (a classic interview question).

```mermaid
graph LR
    subgraph "Linked-list-based Queue"
        direction LR
        F1["HEAD/front"] --> N1["A"] --> N2["B"] --> N3["C"] --> N4["null"]
        T1["rear -> C"]
    end
    subgraph "Circular Buffer"
        direction LR
        C1["[A]"] --> C2["[B]"] --> C3["[C]"] --> C4["[ ]"] --> C5["[ ]"]
        C5 --> C1
        FP["front -> 0"]
        RP["rear -> 3"]
    end
    style F1 fill:#10b981,color:#fff
    style T1 fill:#3b82f6,color:#fff
    style FP fill:#10b981,color:#fff
    style RP fill:#3b82f6,color:#fff
```

Below is a linked-list-based implementation:

<Tabs>
<TabItem value="python" label="Python">

```python
from collections import deque

# Using Python's built-in deque for efficient queue operations
queue = deque()
queue.append(1)       # enqueue
queue.append(2)
queue.append(3)
print(queue.popleft()) # dequeue => 1
print(queue[0])        # peek => 2
print(len(queue))      # size => 2


# Manual implementation using a list (less efficient for dequeue)
class Queue:
    def __init__(self):
        self.items = []

    def enqueue(self, item):
        self.items.append(item)

    def dequeue(self):
        if self.is_empty():
            raise IndexError("Dequeue from empty queue")
        return self.items.pop(0)  # O(n) due to shifting

    def front(self):
        if self.is_empty():
            raise IndexError("Front from empty queue")
        return self.items[0]

    def is_empty(self):
        return len(self.items) == 0

    def size(self):
        return len(self.items)
```

</TabItem>
<TabItem value="c" label="C">

```c
#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

#define MAX_SIZE 100

typedef struct {
    int items[MAX_SIZE];
    int front;
    int rear;
    int count;
} Queue;

void init(Queue *q) {
    q->front = 0;
    q->rear = -1;
    q->count = 0;
}

bool is_empty(Queue *q) {
    return q->count == 0;
}

bool is_full(Queue *q) {
    return q->count == MAX_SIZE;
}

void enqueue(Queue *q, int item) {
    if (is_full(q)) {
        printf("Queue overflow!\n");
        return;
    }
    q->rear = (q->rear + 1) % MAX_SIZE;
    q->items[q->rear] = item;
    q->count++;
}

int dequeue(Queue *q) {
    if (is_empty(q)) {
        printf("Queue underflow!\n");
        exit(1);
    }
    int val = q->items[q->front];
    q->front = (q->front + 1) % MAX_SIZE;
    q->count--;
    return val;
}

int front(Queue *q) {
    if (is_empty(q)) {
        printf("Queue is empty!\n");
        exit(1);
    }
    return q->items[q->front];
}

int main() {
    Queue q;
    init(&q);
    enqueue(&q, 1);
    enqueue(&q, 2);
    enqueue(&q, 3);
    printf("%d\n", dequeue(&q)); // 1
    printf("%d\n", front(&q));   // 2
    return 0;
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
#include <iostream>
#include <queue>

int main() {
    std::queue<int> q;
    q.push(1);     // enqueue
    q.push(2);
    q.push(3);
    std::cout << q.front() << std::endl; // 1
    q.pop();                              // dequeue
    std::cout << q.front() << std::endl; // 2
    std::cout << q.size() << std::endl;  // 2
    return 0;
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
use std::collections::VecDeque;

fn main() {
    let mut q: VecDeque<i32> = VecDeque::new();
    q.push_back(1);   // enqueue
    q.push_back(2);
    q.push_back(3);
    println!("{:?}", q.pop_front()); // Some(1) - dequeue
    println!("{:?}", q.front());     // Some(2) - peek
    println!("{}", q.len());         // 2
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
import java.util.LinkedList;
import java.util.Queue;

public class Main {
    public static void main(String[] args) {
        Queue<Integer> q = new LinkedList<>();
        q.offer(1);   // enqueue
        q.offer(2);
        q.offer(3);
        System.out.println(q.poll());   // dequeue => 1
        System.out.println(q.peek());   // front => 2
        System.out.println(q.size());   // 2
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import java.util.LinkedList

fun main() {
    val q = LinkedList<Int>()
    q.offer(1)   // enqueue
    q.offer(2)
    q.offer(3)
    println(q.poll())   // dequeue => 1
    println(q.peek())   // front => 2
    println(q.size)     // 2
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
package main

import "fmt"

type Queue struct {
	items []int
}

func (q *Queue) Enqueue(item int) {
	q.items = append(q.items, item)
}

func (q *Queue) Dequeue() (int, bool) {
	if q.IsEmpty() {
		return 0, false
	}
	val := q.items[0]
	q.items = q.items[1:]
	return val, true
}

func (q *Queue) Front() (int, bool) {
	if q.IsEmpty() {
		return 0, false
	}
	return q.items[0], true
}

func (q *Queue) IsEmpty() bool {
	return len(q.items) == 0
}

func (q *Queue) Size() int {
	return len(q.items)
}

func main() {
	q := &Queue{}
	q.Enqueue(1)
	q.Enqueue(2)
	q.Enqueue(3)
	val, _ := q.Dequeue()
	fmt.Println(val) // 1
	front, _ := q.Front()
	fmt.Println(front) // 2
	fmt.Println(q.Size()) // 2
}
```

</TabItem>
</Tabs>

## Deque

### What is a Deque?

A **Deque** (Double-Ended Queue) is a generalized version of both stacks and queues. It allows insertion and removal of elements from **both ends** -- the front and the rear.

```mermaid
graph LR
    subgraph Deque Operations
        direction LR
        A["push_front(A)"] --> B["push_back(B)"]
        B --> C["push_front(C)"]
        C --> D["pop_front() => C"]
        D --> E["pop_back() => B"]
    end
    style A fill:#8b5cf6,color:#fff
    style B fill:#3b82f6,color:#fff
    style C fill:#8b5cf6,color:#fff
    style D fill:#ef4444,color:#fff
    style E fill:#ef4444,color:#fff
```

A deque supports the following operations:

| Operation | Description | Time Complexity |
|-----------|-------------|-----------------|
| push_front | Add an element to the front | O(1) |
| push_back | Add an element to the back | O(1) |
| pop_front | Remove the front element | O(1) |
| pop_back | Remove the back element | O(1) |
| peek_front | View the front element | O(1) |
| peek_back | View the back element | O(1) |

Because a deque supports operations at both ends, it can behave as **both a stack and a queue**:

- Use `push_back` + `pop_back` as a stack
- Use `push_back` + `pop_front` as a queue

### Deque Implementation

<Tabs>
<TabItem value="python" label="Python">

```python
from collections import deque

# Python's built-in deque is a double-ended queue
dq = deque()

# Use as a stack
dq.append(1)      # push
dq.append(2)
print(dq.pop())   # pop => 2

# Use as a queue
dq.append(3)           # enqueue
dq.append(4)
print(dq.popleft())    # dequeue => 3

# Deque-specific operations
dq.appendleft(0)       # push_front
print(dq)              # deque([0, 4])
print(dq[-1])          # peek_back => 4
```

</TabItem>
<TabItem value="c" label="C">

```c
#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

#define MAX_SIZE 100

typedef struct {
    int items[MAX_SIZE];
    int front;
    int rear;
    int count;
} Deque;

void init(Deque *dq) {
    dq->front = 0;
    dq->rear = -1;
    dq->count = 0;
}

bool is_empty(Deque *dq) { return dq->count == 0; }
bool is_full(Deque *dq) { return dq->count == MAX_SIZE; }

void push_front(Deque *dq, int item) {
    if (is_full(dq)) { printf("Deque overflow!\n"); return; }
    dq->front = (dq->front - 1 + MAX_SIZE) % MAX_SIZE;
    dq->items[dq->front] = item;
    dq->count++;
}

void push_back(Deque *dq, int item) {
    if (is_full(dq)) { printf("Deque overflow!\n"); return; }
    dq->rear = (dq->rear + 1) % MAX_SIZE;
    dq->items[dq->rear] = item;
    dq->count++;
}

int pop_front(Deque *dq) {
    if (is_empty(dq)) { printf("Deque underflow!\n"); exit(1); }
    int val = dq->items[dq->front];
    dq->front = (dq->front + 1) % MAX_SIZE;
    dq->count--;
    return val;
}

int pop_back(Deque *dq) {
    if (is_empty(dq)) { printf("Deque underflow!\n"); exit(1); }
    int val = dq->items[dq->rear];
    dq->rear = (dq->rear - 1 + MAX_SIZE) % MAX_SIZE;
    dq->count--;
    return val;
}

int main() {
    Deque dq;
    init(&dq);
    push_back(&dq, 1);
    push_back(&dq, 2);
    push_front(&dq, 0);
    printf("%d\n", pop_front(&dq)); // 0
    printf("%d\n", pop_back(&dq));  // 2
    return 0;
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
#include <iostream>
#include <deque>

int main() {
    std::deque<int> dq;

    // Push elements
    dq.push_back(1);
    dq.push_back(2);
    dq.push_front(0);

    std::cout << dq.front() << std::endl; // 0
    std::cout << dq.back() << std::endl;  // 2

    dq.pop_front();
    std::cout << dq.front() << std::endl; // 1

    dq.pop_back();
    std::cout << dq.size() << std::endl;  // 1

    return 0;
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
use std::collections::VecDeque;

fn main() {
    let mut dq: VecDeque<i32> = VecDeque::new();

    // Push elements
    dq.push_back(1);
    dq.push_back(2);
    dq.push_front(0);

    println!("{:?}", dq.front()); // Some(0)
    println!("{:?}", dq.back());  // Some(2)

    dq.pop_front();
    println!("{:?}", dq.front()); // Some(1)

    dq.pop_back();
    println!("{}", dq.len());     // 1
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
import java.util.ArrayDeque;
import java.util.Deque;

public class Main {
    public static void main(String[] args) {
        Deque<Integer> dq = new ArrayDeque<>();

        // Push elements
        dq.offerFirst(0);
        dq.offerLast(1);
        dq.offerLast(2);

        System.out.println(dq.peekFirst()); // 0
        System.out.println(dq.peekLast());  // 2

        dq.pollFirst();
        System.out.println(dq.peekFirst()); // 1

        dq.pollLast();
        System.out.println(dq.size());      // 1
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import java.util.ArrayDeque

fun main() {
    val dq = ArrayDeque<Int>()

    // Push elements
    dq.offerFirst(0)
    dq.offerLast(1)
    dq.offerLast(2)

    println(dq.peekFirst()) // 0
    println(dq.peekLast())  // 2

    dq.pollFirst()
    println(dq.peekFirst()) // 1

    dq.pollLast()
    println(dq.size)        // 1
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
package main

import "fmt"

type Deque struct {
	items []int
}

func (d *Deque) PushFront(item int) {
	d.items = append([]int{item}, d.items...)
}

func (d *Deque) PushBack(item int) {
	d.items = append(d.items, item)
}

func (d *Deque) PopFront() (int, bool) {
	if d.IsEmpty() {
		return 0, false
	}
	val := d.items[0]
	d.items = d.items[1:]
	return val, true
}

func (d *Deque) PopBack() (int, bool) {
	if d.IsEmpty() {
		return 0, false
	}
	n := len(d.items)
	val := d.items[n-1]
	d.items = d.items[:n-1]
	return val, true
}

func (d *Deque) PeekFront() (int, bool) {
	if d.IsEmpty() {
		return 0, false
	}
	return d.items[0], true
}

func (d *Deque) PeekBack() (int, bool) {
	if d.IsEmpty() {
		return 0, false
	}
	return d.items[len(d.items)-1], true
}

func (d *Deque) IsEmpty() bool {
	return len(d.items) == 0
}

func main() {
	dq := &Deque{}
	dq.PushBack(1)
	dq.PushBack(2)
	dq.PushFront(0)
	front, _ := dq.PeekFront()
	fmt.Println(front) // 0
	back, _ := dq.PeekBack()
	fmt.Println(back)  // 2
	dq.PopFront()
	front, _ = dq.PeekFront()
	fmt.Println(front) // 1
	dq.PopBack()
	fmt.Println(len(dq.items)) // 1
}
```

</TabItem>
</Tabs>

## Comparison of Stack, Queue, and Deque

Here is a side-by-side comparison of the three data structures:

| Feature | Stack | Queue | Deque |
|---------|-------|-------|-------|
| Principle | LIFO | FIFO | Both ends |
| Insert at front | No | No | Yes |
| Insert at back | Yes (push) | Yes (enqueue) | Yes |
| Remove from front | No | Yes (dequeue) | Yes |
| Remove from back | Yes (pop) | No | Yes |
| Use as stack | Yes | No | Yes |
| Use as queue | No | Yes | Yes |
| Typical use case | Undo, recursion, DFS | Scheduling, BFS | Sliding window, work stealing |

## Applications

### Application 1: Parentheses Matching (Stack)

One of the most classic stack applications is checking whether parentheses in an expression are balanced. The algorithm is simple: push every opening bracket onto the stack; when you encounter a closing bracket, pop the stack and check whether the two brackets match.

```mermaid
graph TD
    A["Input: &#123; &#91; &#40; &#41; &#93; &#125;"] --> B["Read '&#123;': push"]
    B --> C["Read '&#91;': push"]
    C --> D["Read '&#40;': push"]
    D --> E["Read '&#41;': pop '&#40;' -> Match!"]
    E --> F["Read '&#93;': pop '&#91;' -> Match!"]
    F --> G["Read '&#125;': pop '&#123;' -> Match!"]
    G --> H["Stack empty: Valid!"]
    style H fill:#10b981,color:#fff
```

<Tabs>
<TabItem value="python" label="Python">

```python
def is_balanced(expression):
    stack = []
    pairs = {')': '(', ']': '[', '}': '{'}

    for char in expression:
        if char in '([{':
            stack.append(char)
        elif char in ')]}':
            if not stack or stack[-1] != pairs[char]:
                return False
            stack.pop()

    return len(stack) == 0

# Test
print(is_balanced("{[()]}"))   # True
print(is_balanced("{[(])}"))   # False
print(is_balanced("((()))"))   # True
```

</TabItem>
<TabItem value="java" label="Java">

```java
import java.util.Stack;

public class Parentheses {
    public static boolean isBalanced(String expression) {
        Stack<Character> stack = new Stack<>();
        for (char c : expression.toCharArray()) {
            if (c == '(' || c == '[' || c == '{') {
                stack.push(c);
            } else if (c == ')' || c == ']' || c == '}') {
                if (stack.isEmpty()) return false;
                char top = stack.pop();
                if (c == ')' && top != '(') return false;
                if (c == ']' && top != '[') return false;
                if (c == '}' && top != '{') return false;
            }
        }
        return stack.isEmpty();
    }

    public static void main(String[] args) {
        System.out.println(isBalanced("{[()]}")); // true
        System.out.println(isBalanced("{[(])}")); // false
    }
}
```

</TabItem>
</Tabs>

### Application 2: BFS Traversal (Queue)

Breadth-First Search (BFS) is a graph traversal algorithm that uses a queue to explore nodes level by level. Starting from a source node, enqueue all unvisited neighbors, then dequeue one node at a time and repeat.

```mermaid
graph TD
    A["Start: enqueue source node"] --> B["Dequeue node"]
    B --> C{"Queue empty?"}
    C -->|No| D["Visit all unvisited neighbors, enqueue them"]
    D --> B
    C -->|Yes| E["Traversal complete"]
    style A fill:#3b82f6,color:#fff
    style E fill:#10b981,color:#fff
```

<Tabs>
<TabItem value="python" label="Python">

```python
from collections import deque

def bfs(graph, start):
    visited = set()
    queue = deque([start])
    visited.add(start)
    result = []

    while queue:
        node = queue.popleft()
        result.append(node)
        for neighbor in graph[node]:
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)

    return result

# Example graph as adjacency list
graph = {
    0: [1, 2],
    1: [0, 3, 4],
    2: [0, 5],
    3: [1],
    4: [1, 5],
    5: [2, 4]
}

print(bfs(graph, 0))  # [0, 1, 2, 3, 4, 5]
```

</TabItem>
</Tabs>

### Application 3: Sliding Window Maximum (Deque)

A classic problem: given an array and a window of size k, find the maximum value in each sliding window position. A deque efficiently maintains the candidates for the maximum.

<Tabs>
<TabItem value="python" label="Python">

```python
from collections import deque

def max_sliding_window(nums, k):
    dq = deque()  # Store indices
    result = []

    for i, num in enumerate(nums):
        # Remove indices that are out of the current window
        while dq and dq[0] < i - k + 1:
            dq.popleft()

        # Remove indices whose corresponding values are smaller than num
        while dq and nums[dq[-1]] < num:
            dq.pop()

        dq.append(i)

        # Start recording results once the first window is full
        if i >= k - 1:
            result.append(nums[dq[0]])

    return result

print(max_sliding_window([1, 3, -1, -3, 5, 3, 6, 7], 3))
# Output: [3, 3, 5, 5, 6, 7]
```

</TabItem>
</Tabs>

### Application 4: Function Call Stack and Recursion

When a program calls a function, the system uses a **call stack** to manage the execution context. Each function call creates a new **stack frame** containing local variables, parameters, and the return address. When the function returns, its stack frame is popped off.

```mermaid
graph TD
    subgraph "Call Stack for factorial(3)"
        direction TB
        F1["factorial(3)"] --> F2["factorial(2)"]
        F2 --> F3["factorial(1)"]
        F3 --> F4["return 1"]
        F4 --> F5["return 1 * 2 = 2"]
        F5 --> F6["return 2 * 3 = 6"]
    end
    style F1 fill:#8b5cf6,color:#fff
    style F4 fill:#10b981,color:#fff
    style F6 fill:#10b981,color:#fff
```

## Summary

```mermaid
mindmap
  root((Stack &amp; Queue))
    Stack
      LIFO principle
      push / pop / peek
      Applications: parentheses, DFS, call stack
    Queue
      FIFO principle
      enqueue / dequeue / front
      Applications: BFS, scheduling, buffering
    Deque
      Both-end operations
      Generalization of stack and queue
      Applications: sliding window, work stealing
```

## Practice Exercises

:::tip Try These
1. **Implement a stack using two queues** -- Can you make push O(1) and pop O(n), or vice versa?
2. **Implement a queue using two stacks** -- Analyze the amortized time complexity.
3. **Evaluate a postfix expression** using a stack, e.g., `3 4 + 5 *` = `(3 + 4) * 5` = 35.
4. **Implement a min stack** that supports `push`, `pop`, `top`, and `getMin` in O(1) time.
5. **Use a deque to implement a palindrome checker** -- Read characters from both ends and compare.
6. **Simulate a printer queue** with priority levels -- use two queues, one for high priority and one for low priority.
:::

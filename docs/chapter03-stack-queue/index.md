---
title: 栈与队列
sidebar_position: 4
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# 栈与队列

栈（Stack）和队列（Queue）是计算机科学中最基础、最重要的两种线性数据结构。它们在算法设计、系统架构和日常编程中无处不在。虽然它们都基于线性表，但对数据的插入和删除操作施加了不同的约束，从而产生了截然不同的行为模式。

理解栈和队列不仅是学习更复杂数据结构（如树、图）的基础，也是掌握递归、搜索算法、表达式求值等核心算法思想的前提。

## 一、栈（Stack）

### 1.1 什么是栈

栈是一种遵循**后进先出**（Last In, First Out，简称 **LIFO**）原则的线性数据结构。它只允许在一端（称为**栈顶**）进行插入和删除操作。

**生活中的类比：**

- **一摞盘子**：你在洗碗机旁叠放盘子，最后放上去的盘子最先被取走。你不能从中间抽出一个盘子，否则整摞盘子会倒塌。
- **浏览器的后退按钮**：每访问一个新页面，该页面就被压入浏览历史栈中。按下"后退"按钮时，最近访问的页面最先弹出，带你回到上一个页面。
- **撤销操作（Undo）**：文字处理软件中的撤销功能也是基于栈实现的，最近的操作最先被撤销。

### 1.2 栈的基本操作

栈的核心操作有三个：

| 操作 | 说明 | 时间复杂度 |
|------|------|-----------|
| `push` | 将元素压入栈顶 | O(1) |
| `pop` | 弹出栈顶元素 | O(1) |
| `peek` / `top` | 查看栈顶元素（不弹出） | O(1) |

### 1.3 push 与 pop 操作图解

以下是栈的压入（push）和弹出（pop）操作的 Mermaid 流程图：

**压入操作（push）：**

```mermaid
graph TD
    subgraph "Push 操作过程"
        A["初始栈: [1, 2, 3]"] -->|push 4| B["新栈: [1, 2, 3, 4]"]
    end

    subgraph "栈的状态变化"
        direction LR
        S1["栈底 → [1] → [2] → [3] → 栈顶"] --> S2["栈底 → [1] → [2] → [3] → [4] → 栈顶"]
    end
```

**弹出操作（pop）：**

```mermaid
graph TD
    subgraph "Pop 操作过程"
        A["初始栈: [1, 2, 3, 4]"] -->|pop| B["弹出元素: 4"]
        B --> C["新栈: [1, 2, 3]"]
    end

    subgraph "栈的状态变化"
        direction LR
        S1["栈底 → [1] → [2] → [3] → [4] → 栈顶"] --> S2["栈底 → [1] → [2] → [3] → 栈顶"]
    end
```

### 1.4 push / pop / peek 代码实现

下面展示如何在七种编程语言中实现栈的基本操作。

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
# 使用 Python 列表模拟栈
stack = []

# push：压入元素
stack.append(1)
stack.append(2)
stack.append(3)
print(stack)  # [1, 2, 3]

# peek：查看栈顶元素
top = stack[-1]
print(top)  # 3

# pop：弹出栈顶元素
val = stack.pop()
print(val)      # 3
print(stack)    # [1, 2]

# 检查栈是否为空
is_empty = len(stack) == 0
print(is_empty)  # False
```

</TabItem>
<TabItem value="c" label="C">

```c
#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

#define MAX_SIZE 100

typedef struct {
    int data[MAX_SIZE];
    int top;  // 栈顶指针，-1 表示空栈
} Stack;

// 初始化栈
void initStack(Stack *s) {
    s->top = -1;
}

// 判断栈是否为空
bool isEmpty(Stack *s) {
    return s->top == -1;
}

// 判断栈是否已满
bool isFull(Stack *s) {
    return s->top == MAX_SIZE - 1;
}

// push：压入元素
bool push(Stack *s, int val) {
    if (isFull(s)) {
        printf("栈已满，无法压入\n");
        return false;
    }
    s->data[++(s->top)] = val;
    return true;
}

// pop：弹出栈顶元素
int pop(Stack *s) {
    if (isEmpty(s)) {
        printf("栈为空，无法弹出\n");
        return -1;
    }
    return s->data[(s->top)--];
}

// peek：查看栈顶元素
int peek(Stack *s) {
    if (isEmpty(s)) {
        printf("栈为空\n");
        return -1;
    }
    return s->data[s->top];
}

int main() {
    Stack s;
    initStack(&s);

    push(&s, 1);
    push(&s, 2);
    push(&s, 3);

    printf("栈顶元素: %d\n", peek(&s));  // 3
    printf("弹出元素: %d\n", pop(&s));   // 3
    printf("弹出元素: %d\n", pop(&s));   // 2

    return 0;
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
#include <iostream>
#include <stack>

int main() {
    // C++ STL 提供了 stack 容器
    std::stack<int> s;

    // push：压入元素
    s.push(1);
    s.push(2);
    s.push(3);

    // peek：查看栈顶元素
    std::cout << "栈顶元素: " << s.top() << std::endl;  // 3

    // pop：弹出栈顶元素
    s.pop();
    std::cout << "弹出后栈顶: " << s.top() << std::endl;  // 2

    // 获取栈大小
    std::cout << "栈大小: " << s.size() << std::endl;  // 2

    // 判断是否为空
    std::cout << "栈是否为空: " << (s.empty() ? "是" : "否") << std::endl;

    return 0;
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
fn main() {
    // 使用 Vec 模拟栈
    let mut stack: Vec<i32> = Vec::new();

    // push：压入元素
    stack.push(1);
    stack.push(2);
    stack.push(3);
    println!("{:?}", stack);  // [1, 2, 3]

    // peek：查看栈顶元素
    if let Some(top) = stack.last() {
        println!("栈顶元素: {}", top);  // 3
    }

    // pop：弹出栈顶元素
    if let Some(val) = stack.pop() {
        println!("弹出元素: {}", val);  // 3
    }
    println!("{:?}", stack);  // [1, 2]

    // 判断是否为空
    println!("栈是否为空: {}", stack.is_empty());  // false
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
import java.util.Stack;

public class StackDemo {
    public static void main(String[] args) {
        // Java 集合框架提供了 Stack 类
        Stack<Integer> stack = new Stack<>();

        // push：压入元素
        stack.push(1);
        stack.push(2);
        stack.push(3);
        System.out.println(stack);  // [1, 2, 3]

        // peek：查看栈顶元素
        int top = stack.peek();
        System.out.println("栈顶元素: " + top);  // 3

        // pop：弹出栈顶元素
        int val = stack.pop();
        System.out.println("弹出元素: " + val);  // 3
        System.out.println(stack);  // [1, 2]

        // 判断是否为空
        System.out.println("栈是否为空: " + stack.empty());
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
fun main() {
    // 使用 ArrayDeque 作为栈（推荐方式）
    val stack = ArrayDeque<Int>()

    // push：压入元素
    stack.addLast(1)
    stack.addLast(2)
    stack.addLast(3)
    println(stack)  // [1, 2, 3]

    // peek：查看栈顶元素
    val top = stack.last()
    println("栈顶元素: $top")  // 3

    // pop：弹出栈顶元素
    val val1 = stack.removeLast()
    println("弹出元素: $val1")  // 3
    println(stack)  // [1, 2]

    // 判断是否为空
    println("栈是否为空: ${stack.isEmpty()}")
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
package main

import "fmt"

// 使用切片模拟栈
type Stack struct {
    items []int
}

// push：压入元素
func (s *Stack) Push(val int) {
    s.items = append(s.items, val)
}

// pop：弹出栈顶元素
func (s *Stack) Pop() (int, bool) {
    if len(s.items) == 0 {
        return 0, false
    }
    last := s.items[len(s.items)-1]
    s.items = s.items[:len(s.items)-1]
    return last, true
}

// peek：查看栈顶元素
func (s *Stack) Peek() (int, bool) {
    if len(s.items) == 0 {
        return 0, false
    }
    return s.items[len(s.items)-1], true
}

// 判断栈是否为空
func (s *Stack) IsEmpty() bool {
    return len(s.items) == 0
}

func main() {
    s := &Stack{}

    s.Push(1)
    s.Push(2)
    s.Push(3)
    fmt.Println(s.items)  // [1 2 3]

    top, _ := s.Peek()
    fmt.Println("栈顶元素:", top)  // 3

    val, _ := s.Pop()
    fmt.Println("弹出元素:", val)  // 3
    fmt.Println(s.items)           // [1 2]
}
```

</TabItem>
</Tabs>

### 1.5 基于数组的栈实现

使用固定大小的数组来实现栈是最简单直观的方式。数组实现的栈有容量上限，但访问速度快，缓存友好。

```mermaid
graph LR
    subgraph "基于数组的栈"
        direction LR
        A["data[0]"] --- B["data[1]"] --- C["data[2]"] --- D["data[3]"] --- E["..."]
    end
    F["top 指针 → data[2]"]
    style F fill:#f9f,stroke:#333,stroke-width:2px
```

**关键实现要点：**

- 使用一个 `top` 指针（索引）追踪栈顶位置
- 栈为空时 `top = -1`
- `push` 时先 `top++` 再赋值
- `pop` 时先取值再 `top--`
- 空间复杂度为 O(n)，n 为数组容量

以上 C 语言的示例就是基于数组的栈实现。数组实现的优势在于简单、内存连续、缓存命中率高；劣势在于容量固定，可能浪费或不足。

### 1.6 基于链表的栈实现

使用链表实现栈可以动态扩展容量，不受固定大小的限制。

```mermaid
graph LR
    subgraph "基于链表的栈"
        A["top → [3|next]"] --> B["[2|next]"] --> C["[1|next]"] --> D["NULL"]
    end
    style A fill:#bbf,stroke:#333,stroke-width:2px
```

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
class Node:
    def __init__(self, val):
        self.val = val
        self.next = None

class LinkedStack:
    def __init__(self):
        self.top = None
        self._size = 0

    def push(self, val):
        new_node = Node(val)
        new_node.next = self.top
        self.top = new_node
        self._size += 1

    def pop(self):
        if self.top is None:
            raise IndexError("栈为空")
        val = self.top.val
        self.top = self.top.next
        self._size -= 1
        return val

    def peek(self):
        if self.top is None:
            raise IndexError("栈为空")
        return self.top.val

    def is_empty(self):
        return self.top is None

    def size(self):
        return self._size

# 测试
s = LinkedStack()
s.push(1)
s.push(2)
s.push(3)
print(s.pop())    # 3
print(s.peek())   # 2
```

</TabItem>
<TabItem value="c" label="C">

```c
#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

typedef struct Node {
    int val;
    struct Node *next;
} Node;

typedef struct {
    Node *top;
    int size;
} LinkedStack;

void initStack(LinkedStack *s) {
    s->top = NULL;
    s->size = 0;
}

void push(LinkedStack *s, int val) {
    Node *newNode = (Node *)malloc(sizeof(Node));
    newNode->val = val;
    newNode->next = s->top;
    s->top = newNode;
    s->size++;
}

int pop(LinkedStack *s) {
    if (s->top == NULL) {
        printf("栈为空\n");
        return -1;
    }
    Node *temp = s->top;
    int val = temp->val;
    s->top = s->top->next;
    free(temp);
    s->size--;
    return val;
}

int peek(LinkedStack *s) {
    if (s->top == NULL) {
        printf("栈为空\n");
        return -1;
    }
    return s->top->val;
}

bool isEmpty(LinkedStack *s) {
    return s->top == NULL;
}

int main() {
    LinkedStack s;
    initStack(&s);

    push(&s, 1);
    push(&s, 2);
    push(&s, 3);

    printf("栈顶: %d\n", peek(&s));  // 3
    printf("弹出: %d\n", pop(&s));   // 3
    printf("弹出: %d\n", pop(&s));   // 2

    return 0;
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
#include <iostream>

template <typename T>
class LinkedStack {
private:
    struct Node {
        T val;
        Node* next;
        Node(T v, Node* n = nullptr) : val(v), next(n) {}
    };
    Node* topNode;
    int sz;

public:
    LinkedStack() : topNode(nullptr), sz(0) {}

    ~LinkedStack() {
        while (topNode) {
            Node* temp = topNode;
            topNode = topNode->next;
            delete temp;
        }
    }

    void push(T val) {
        topNode = new Node(val, topNode);
        sz++;
    }

    T pop() {
        if (!topNode) throw std::runtime_error("栈为空");
        Node* temp = topNode;
        T val = temp->val;
        topNode = topNode->next;
        delete temp;
        sz--;
        return val;
    }

    T peek() const {
        if (!topNode) throw std::runtime_error("栈为空");
        return topNode->val;
    }

    bool empty() const { return topNode == nullptr; }
    int size() const { return sz; }
};

int main() {
    LinkedStack<int> s;
    s.push(1);
    s.push(2);
    s.push(3);

    std::cout << "栈顶: " << s.peek() << std::endl;  // 3
    std::cout << "弹出: " << s.pop() << std::endl;    // 3
    std::cout << "弹出: " << s.pop() << std::endl;    // 2

    return 0;
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
struct Node {
    val: i32,
    next: Option<Box<Node>>,
}

struct LinkedStack {
    top: Option<Box<Node>>,
    size: usize,
}

impl LinkedStack {
    fn new() -> Self {
        LinkedStack { top: None, size: 0 }
    }

    fn push(&mut self, val: i32) {
        let new_node = Box::new(Node {
            val,
            next: self.top.take(),
        });
        self.top = Some(new_node);
        self.size += 1;
    }

    fn pop(&mut self) -> Option<i32> {
        self.top.take().map(|node| {
            self.top = node.next;
            self.size -= 1;
            node.val
        })
    }

    fn peek(&self) -> Option<i32> {
        self.top.as_ref().map(|node| node.val)
    }

    fn is_empty(&self) -> bool {
        self.top.is_none()
    }
}

fn main() {
    let mut s = LinkedStack::new();
    s.push(1);
    s.push(2);
    s.push(3);

    println!("栈顶: {:?}", s.peek());  // Some(3)
    println!("弹出: {:?}", s.pop());   // Some(3)
    println!("弹出: {:?}", s.pop());   // Some(2)
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
public class LinkedStack<T> {
    private static class Node<T> {
        T val;
        Node<T> next;
        Node(T val, Node<T> next) {
            this.val = val;
            this.next = next;
        }
    }

    private Node<T> top;
    private int size;

    public LinkedStack() {
        this.top = null;
        this.size = 0;
    }

    public void push(T val) {
        top = new Node<>(val, top);
        size++;
    }

    public T pop() {
        if (top == null) throw new RuntimeException("栈为空");
        T val = top.val;
        top = top.next;
        size--;
        return val;
    }

    public T peek() {
        if (top == null) throw new RuntimeException("栈为空");
        return top.val;
    }

    public boolean isEmpty() {
        return top == null;
    }

    public int size() {
        return size;
    }

    public static void main(String[] args) {
        LinkedStack<Integer> s = new LinkedStack<>();
        s.push(1);
        s.push(2);
        s.push(3);

        System.out.println("栈顶: " + s.peek());  // 3
        System.out.println("弹出: " + s.pop());   // 3
        System.out.println("弹出: " + s.pop());   // 2
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
class LinkedStack<T> {
    private class Node<T>(val value: T, var next: Node<T>? = null)

    private var top: Node<T>? = null
    var size: Int = 0
        private set

    fun push(value: T) {
        top = Node(value, top)
        size++
    }

    fun pop(): T {
        val node = top ?: throw NoSuchElementException("栈为空")
        top = node.next
        size--
        return node.value
    }

    fun peek(): T {
        return top?.value ?: throw NoSuchElementException("栈为空")
    }

    fun isEmpty(): Boolean = top == null
}

fun main() {
    val s = LinkedStack<Int>()
    s.push(1)
    s.push(2)
    s.push(3)

    println("栈顶: ${s.peek()}")  // 3
    println("弹出: ${s.pop()}")   // 3
    println("弹出: ${s.pop()}")   // 2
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

type Node struct {
    val  int
    next *Node
}

type LinkedStack struct {
    top  *Node
    size int
}

func (s *LinkedStack) Push(val int) {
    s.top = &Node{val: val, next: s.top}
    s.size++
}

func (s *LinkedStack) Pop() (int, error) {
    if s.top == nil {
        return 0, errors.New("栈为空")
    }
    val := s.top.val
    s.top = s.top.next
    s.size--
    return val, nil
}

func (s *LinkedStack) Peek() (int, error) {
    if s.top == nil {
        return 0, errors.New("栈为空")
    }
    return s.top.val, nil
}

func (s *LinkedStack) IsEmpty() bool {
    return s.top == nil
}

func main() {
    s := &LinkedStack{}
    s.Push(1)
    s.Push(2)
    s.Push(3)

    top, _ := s.Peek()
    fmt.Println("栈顶:", top)  // 3

    val, _ := s.Pop()
    fmt.Println("弹出:", val)  // 3

    val, _ = s.Pop()
    fmt.Println("弹出:", val)  // 2
}
```

</TabItem>
</Tabs>

---

## 二、队列（Queue）

### 2.1 什么是队列

队列是一种遵循**先进先出**（First In, First Out，简称 **FIFO**）原则的线性数据结构。它允许在一端（称为**队尾**）插入元素，在另一端（称为**队头**）删除元素。

**生活中的类比：**

- **超市收银台排队**：先排队的顾客先结账离开，后到的顾客排在队尾等待。没有人可以插队直接从队头离开。
- **打印机任务队列**：多个打印任务按提交顺序排列，先提交的文档先打印，后提交的排在后面等待。
- **餐厅等位**：先到的食客先获得座位，后到的食客需要在队尾等候。

### 2.2 队列的基本操作

| 操作 | 说明 | 时间复杂度 |
|------|------|-----------|
| `enqueue` | 将元素加入队尾 | O(1) |
| `dequeue` | 从队头移除元素 | O(1) |
| `peek` / `front` | 查看队头元素（不移除） | O(1) |

### 2.3 enqueue 与 dequeue 操作图解

**入队操作（enqueue）：**

```mermaid
graph LR
    subgraph "Enqueue 操作过程"
        direction LR
        A["队列: front → [1] → [2] → [3] ← rear"] -->|enqueue 4| B["队列: front → [1] → [2] → [3] → [4] ← rear"]
    end
```

**出队操作（dequeue）：**

```mermaid
graph LR
    subgraph "Dequeue 操作过程"
        direction LR
        A["队列: front → [1] → [2] → [3] → [4] ← rear"] -->|dequeue| B["弹出元素: 1"]
        B --> C["队列: front → [2] → [3] → [4] ← rear"]
    end
```

### 2.4 enqueue / dequeue / peek 代码实现

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
from collections import deque

# 使用 deque 实现队列（高效）
queue = deque()

# enqueue：入队
queue.append(1)
queue.append(2)
queue.append(3)
print(list(queue))  # [1, 2, 3]

# peek：查看队头元素
front = queue[0]
print(front)  # 1

# dequeue：出队
val = queue.popleft()
print(val)                # 1
print(list(queue))        # [2, 3]

# 判断是否为空
is_empty = len(queue) == 0
print(is_empty)  # False
```

</TabItem>
<TabItem value="c" label="C">

```c
#include <stdio.h>
#include <stdbool.h>

#define MAX_SIZE 100

typedef struct {
    int data[MAX_SIZE];
    int front;  // 队头索引
    int rear;   // 队尾索引
    int size;   // 当前元素个数
} Queue;

void initQueue(Queue *q) {
    q->front = 0;
    q->rear = -1;
    q->size = 0;
}

bool isEmpty(Queue *q) {
    return q->size == 0;
}

bool isFull(Queue *q) {
    return q->size == MAX_SIZE;
}

// enqueue：入队
bool enqueue(Queue *q, int val) {
    if (isFull(q)) {
        printf("队列已满\n");
        return false;
    }
    q->rear = (q->rear + 1) % MAX_SIZE;
    q->data[q->rear] = val;
    q->size++;
    return true;
}

// dequeue：出队
int dequeue(Queue *q) {
    if (isEmpty(q)) {
        printf("队列为空\n");
        return -1;
    }
    int val = q->data[q->front];
    q->front = (q->front + 1) % MAX_SIZE;
    q->size--;
    return val;
}

// peek：查看队头元素
int peek(Queue *q) {
    if (isEmpty(q)) {
        printf("队列为空\n");
        return -1;
    }
    return q->data[q->front];
}

int main() {
    Queue q;
    initQueue(&q);

    enqueue(&q, 1);
    enqueue(&q, 2);
    enqueue(&q, 3);

    printf("队头: %d\n", peek(&q));     // 1
    printf("出队: %d\n", dequeue(&q));  // 1
    printf("出队: %d\n", dequeue(&q));  // 2

    return 0;
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
#include <iostream>
#include <queue>

int main() {
    // C++ STL 提供了 queue 容器
    std::queue<int> q;

    // enqueue：入队
    q.push(1);
    q.push(2);
    q.push(3);

    // peek：查看队头元素
    std::cout << "队头: " << q.front() << std::endl;  // 1

    // dequeue：出队
    q.pop();
    std::cout << "出队后队头: " << q.front() << std::endl;  // 2

    // 获取队列大小
    std::cout << "队列大小: " << q.size() << std::endl;  // 2

    // 判断是否为空
    std::cout << "队列是否为空: " << (q.empty() ? "是" : "否") << std::endl;

    return 0;
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
use std::collections::VecDeque;

fn main() {
    // 使用 VecDeque 实现队列
    let mut queue: VecDeque<i32> = VecDeque::new();

    // enqueue：入队
    queue.push_back(1);
    queue.push_back(2);
    queue.push_back(3);
    println!("{:?}", queue);  // [1, 2, 3]

    // peek：查看队头元素
    if let Some(front) = queue.front() {
        println!("队头元素: {}", front);  // 1
    }

    // dequeue：出队
    if let Some(val) = queue.pop_front() {
        println!("出队元素: {}", val);  // 1
    }
    println!("{:?}", queue);  // [2, 3]

    // 判断是否为空
    println!("队列是否为空: {}", queue.is_empty());  // false
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
import java.util.LinkedList;
import java.util.Queue;

public class QueueDemo {
    public static void main(String[] args) {
        // 使用 LinkedList 实现队列接口
        Queue<Integer> queue = new LinkedList<>();

        // enqueue：入队
        queue.offer(1);
        queue.offer(2);
        queue.offer(3);
        System.out.println(queue);  // [1, 2, 3]

        // peek：查看队头元素
        int front = queue.peek();
        System.out.println("队头元素: " + front);  // 1

        // dequeue：出队
        int val = queue.poll();
        System.out.println("出队元素: " + val);  // 1
        System.out.println(queue);  // [2, 3]

        // 判断是否为空
        System.out.println("队列是否为空: " + queue.isEmpty());
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
import java.util.LinkedList

fun main() {
    // 使用 LinkedList 作为队列
    val queue = LinkedList<Int>()

    // enqueue：入队
    queue.offer(1)
    queue.offer(2)
    queue.offer(3)
    println(queue)  // [1, 2, 3]

    // peek：查看队头元素
    val front = queue.peek()
    println("队头元素: $front")  // 1

    // dequeue：出队
    val val1 = queue.poll()
    println("出队元素: $val1")  // 1
    println(queue)  // [2, 3]

    // 判断是否为空
    println("队列是否为空: ${queue.isEmpty()}")
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
package main

import "fmt"

// 使用切片模拟队列
type Queue struct {
    items []int
}

// enqueue：入队
func (q *Queue) Enqueue(val int) {
    q.items = append(q.items, val)
}

// dequeue：出队
func (q *Queue) Dequeue() (int, bool) {
    if len(q.items) == 0 {
        return 0, false
    }
    val := q.items[0]
    q.items = q.items[1:]
    return val, true
}

// peek：查看队头元素
func (q *Queue) Peek() (int, bool) {
    if len(q.items) == 0 {
        return 0, false
    }
    return q.items[0], true
}

func (q *Queue) IsEmpty() bool {
    return len(q.items) == 0
}

func main() {
    q := &Queue{}

    q.Enqueue(1)
    q.Enqueue(2)
    q.Enqueue(3)
    fmt.Println(q.items)  // [1 2 3]

    front, _ := q.Peek()
    fmt.Println("队头:", front)  // 1

    val, _ := q.Dequeue()
    fmt.Println("出队:", val)  // 1
    fmt.Println(q.items)      // [2 3]
}
```

</TabItem>
</Tabs>

### 2.5 循环队列（Circular Queue）

普通的基于数组的队列存在一个问题：随着不断出队，队头前面的空间无法被复用，导致"假溢出"。循环队列通过将数组首尾相连来解决这个问题。

```mermaid
graph TD
    subgraph "循环队列示意"
        A["位置 0"] --- B["位置 1"] --- C["位置 2"] --- D["位置 3"] --- E["位置 4"]
        E -.->|"逻辑环绕"| A
    end
    F["front → 位置 1"]
    G["rear → 位置 4"]
    style F fill:#fbb,stroke:#333,stroke-width:2px
    style G fill:#bfb,stroke:#333,stroke-width:2px
```

**循环队列的核心公式：**

- **入队**：`rear = (rear + 1) % capacity`
- **出队**：`front = (front + 1) % capacity`
- **判断队满**：`(rear + 1) % capacity == front`
- **判断队空**：`front == rear`
- **元素个数**：`(rear - front + capacity) % capacity`

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
class CircularQueue:
    def __init__(self, capacity):
        self.capacity = capacity
        self.data = [None] * capacity
        self.front = 0
        self.rear = 0

    def enqueue(self, val):
        if self.is_full():
            raise OverflowError("队列已满")
        self.data[self.rear] = val
        self.rear = (self.rear + 1) % self.capacity

    def dequeue(self):
        if self.is_empty():
            raise IndexError("队列为空")
        val = self.data[self.front]
        self.front = (self.front + 1) % self.capacity
        return val

    def peek(self):
        if self.is_empty():
            raise IndexError("队列为空")
        return self.data[self.front]

    def is_empty(self):
        return self.front == self.rear

    def is_full(self):
        return (self.rear + 1) % self.capacity == self.front

    def size(self):
        return (self.rear - self.front + self.capacity) % self.capacity

# 测试
cq = CircularQueue(5)
cq.enqueue(1)
cq.enqueue(2)
cq.enqueue(3)
print(cq.dequeue())  # 1
print(cq.peek())     # 2
```

</TabItem>
<TabItem value="c" label="C">

```c
#include <stdio.h>
#include <stdbool.h>

#define CAPACITY 5

typedef struct {
    int data[CAPACITY];
    int front;
    int rear;
} CircularQueue;

void initQueue(CircularQueue *q) {
    q->front = 0;
    q->rear = 0;
}

bool isEmpty(CircularQueue *q) {
    return q->front == q->rear;
}

bool isFull(CircularQueue *q) {
    return (q->rear + 1) % CAPACITY == q->front;
}

bool enqueue(CircularQueue *q, int val) {
    if (isFull(q)) return false;
    q->data[q->rear] = val;
    q->rear = (q->rear + 1) % CAPACITY;
    return true;
}

int dequeue(CircularQueue *q) {
    if (isEmpty(q)) return -1;
    int val = q->data[q->front];
    q->front = (q->front + 1) % CAPACITY;
    return val;
}

int peek(CircularQueue *q) {
    if (isEmpty(q)) return -1;
    return q->data[q->front];
}

int main() {
    CircularQueue q;
    initQueue(&q);

    enqueue(&q, 1);
    enqueue(&q, 2);
    enqueue(&q, 3);

    printf("队头: %d\n", peek(&q));     // 1
    printf("出队: %d\n", dequeue(&q));  // 1
    printf("出队: %d\n", dequeue(&q));  // 2

    return 0;
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
#include <iostream>
#include <vector>
#include <stdexcept>

template <typename T>
class CircularQueue {
private:
    std::vector<T> data;
    int frontIdx, rearIdx, cap;

public:
    CircularQueue(int capacity)
        : data(capacity), frontIdx(0), rearIdx(0), cap(capacity) {}

    void enqueue(T val) {
        if (isFull()) throw std::overflow_error("队列已满");
        data[rearIdx] = val;
        rearIdx = (rearIdx + 1) % cap;
    }

    T dequeue() {
        if (isEmpty()) throw std::underflow_error("队列为空");
        T val = data[frontIdx];
        frontIdx = (frontIdx + 1) % cap;
        return val;
    }

    T peek() const {
        if (isEmpty()) throw std::underflow_error("队列为空");
        return data[frontIdx];
    }

    bool isEmpty() const { return frontIdx == rearIdx; }
    bool isFull() const { return (rearIdx + 1) % cap == frontIdx; }
    int size() const { return (rearIdx - frontIdx + cap) % cap; }
};

int main() {
    CircularQueue<int> cq(5);
    cq.enqueue(1);
    cq.enqueue(2);
    cq.enqueue(3);

    std::cout << "队头: " << cq.peek() << std::endl;     // 1
    std::cout << "出队: " << cq.dequeue() << std::endl;  // 1
    std::cout << "出队: " << cq.dequeue() << std::endl;  // 2

    return 0;
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
struct CircularQueue {
    data: Vec<i32>,
    front: usize,
    rear: usize,
    capacity: usize,
}

impl CircularQueue {
    fn new(capacity: usize) -> Self {
        CircularQueue {
            data: vec![0; capacity],
            front: 0,
            rear: 0,
            capacity,
        }
    }

    fn enqueue(&mut self, val: i32) {
        if self.is_full() {
            panic!("队列已满");
        }
        self.data[self.rear] = val;
        self.rear = (self.rear + 1) % self.capacity;
    }

    fn dequeue(&mut self) -> Option<i32> {
        if self.is_empty() {
            return None;
        }
        let val = self.data[self.front];
        self.front = (self.front + 1) % self.capacity;
        Some(val)
    }

    fn peek(&self) -> Option<i32> {
        if self.is_empty() {
            return None;
        }
        Some(self.data[self.front])
    }

    fn is_empty(&self) -> bool {
        self.front == self.rear
    }

    fn is_full(&self) -> bool {
        (self.rear + 1) % self.capacity == self.front
    }

    fn size(&self) -> usize {
        (self.rear - self.front + self.capacity) % self.capacity
    }
}

fn main() {
    let mut cq = CircularQueue::new(5);
    cq.enqueue(1);
    cq.enqueue(2);
    cq.enqueue(3);

    println!("队头: {:?}", cq.peek());     // Some(1)
    println!("出队: {:?}", cq.dequeue());  // Some(1)
    println!("出队: {:?}", cq.dequeue());  // Some(2)
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
public class CircularQueue {
    private int[] data;
    private int front, rear, capacity;

    public CircularQueue(int capacity) {
        this.capacity = capacity;
        this.data = new int[capacity];
        this.front = 0;
        this.rear = 0;
    }

    public void enqueue(int val) {
        if (isFull()) throw new RuntimeException("队列已满");
        data[rear] = val;
        rear = (rear + 1) % capacity;
    }

    public int dequeue() {
        if (isEmpty()) throw new RuntimeException("队列为空");
        int val = data[front];
        front = (front + 1) % capacity;
        return val;
    }

    public int peek() {
        if (isEmpty()) throw new RuntimeException("队列为空");
        return data[front];
    }

    public boolean isEmpty() { return front == rear; }
    public boolean isFull() { return (rear + 1) % capacity == front; }
    public int size() { return (rear - front + capacity) % capacity; }

    public static void main(String[] args) {
        CircularQueue cq = new CircularQueue(5);
        cq.enqueue(1);
        cq.enqueue(2);
        cq.enqueue(3);

        System.out.println("队头: " + cq.peek());     // 1
        System.out.println("出队: " + cq.dequeue());  // 1
        System.out.println("出队: " + cq.dequeue());  // 2
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
class CircularQueue(private val capacity: Int) {
    private val data = IntArray(capacity)
    private var front = 0
    private var rear = 0

    fun enqueue(value: Int) {
        if (isFull()) throw IllegalStateException("队列已满")
        data[rear] = value
        rear = (rear + 1) % capacity
    }

    fun dequeue(): Int {
        if (isEmpty()) throw NoSuchElementException("队列为空")
        val value = data[front]
        front = (front + 1) % capacity
        return value
    }

    fun peek(): Int {
        if (isEmpty()) throw NoSuchElementException("队列为空")
        return data[front]
    }

    fun isEmpty(): Boolean = front == rear
    fun isFull(): Boolean = (rear + 1) % capacity == front
    fun size(): Int = (rear - front + capacity) % capacity
}

fun main() {
    val cq = CircularQueue(5)
    cq.enqueue(1)
    cq.enqueue(2)
    cq.enqueue(3)

    println("队头: ${cq.peek()}")     // 1
    println("出队: ${cq.dequeue()}")  // 1
    println("出队: ${cq.dequeue()}")  // 2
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

type CircularQueue struct {
    data     []int
    front    int
    rear     int
    capacity int
}

func NewCircularQueue(cap int) *CircularQueue {
    return &CircularQueue{
        data:     make([]int, cap),
        front:    0,
        rear:     0,
        capacity: cap,
    }
}

func (q *CircularQueue) Enqueue(val int) error {
    if q.IsFull() {
        return errors.New("队列已满")
    }
    q.data[q.rear] = val
    q.rear = (q.rear + 1) % q.capacity
    return nil
}

func (q *CircularQueue) Dequeue() (int, error) {
    if q.IsEmpty() {
        return 0, errors.New("队列为空")
    }
    val := q.data[q.front]
    q.front = (q.front + 1) % q.capacity
    return val, nil
}

func (q *CircularQueue) Peek() (int, error) {
    if q.IsEmpty() {
        return 0, errors.New("队列为空")
    }
    return q.data[q.front], nil
}

func (q *CircularQueue) IsEmpty() bool { return q.front == q.rear }
func (q *CircularQueue) IsFull() bool {
    return (q.rear+1)%q.capacity == q.front
}
func (q *CircularQueue) Size() int {
    return (q.rear - q.front + q.capacity) % q.capacity
}

func main() {
    cq := NewCircularQueue(5)
    cq.Enqueue(1)
    cq.Enqueue(2)
    cq.Enqueue(3)

    front, _ := cq.Peek()
    fmt.Println("队头:", front)  // 1

    val, _ := cq.Dequeue()
    fmt.Println("出队:", val)  // 1
    val, _ = cq.Dequeue()
    fmt.Println("出队:", val)  // 2
}
```

</TabItem>
</Tabs>

---

## 三、双端队列（Deque）简介

双端队列（Double-Ended Queue，简称 **Deque**）是一种允许在两端都进行插入和删除操作的线性数据结构。它结合了栈和队列的特性，是一种更加灵活的数据结构。

```mermaid
graph LR
    subgraph "双端队列（Deque）"
        direction LR
        A["前端"] <--> B["[1]"] <--> C["[2]"] <--> D["[3]"] <--> E["后端"]
    end
```

**Deque 的四种核心操作：**

| 操作 | 说明 |
|------|------|
| `push_front` | 在前端插入元素 |
| `push_back` | 在后端插入元素 |
| `pop_front` | 从前端移除元素 |
| `pop_back` | 从后端移除元素 |

**Deque 与 Stack/Queue 的关系：**

- 当只使用 `push_back` 和 `pop_back` 时，Deque 就是一个 **Stack**
- 当只使用 `push_back` 和 `pop_front` 时，Deque 就是一个 **Queue**

大多数语言的标准库都提供了高效的 Deque 实现：Python 的 `collections.deque`、C++ 的 `std::deque`、Rust 的 `VecDeque`、Java 的 `ArrayDeque`、Go 中可用切片模拟。

---

## 四、栈与队列的实际应用

### 4.1 函数调用栈（Call Stack）

程序运行时，操作系统使用**调用栈**来管理函数调用。每次调用一个函数，该函数的栈帧（包含局部变量、返回地址等信息）就被压入调用栈；函数返回时，栈帧弹出，控制权回到调用者。

```mermaid
graph TD
    subgraph "函数调用栈示例"
        direction TB
        A["main()"] -->|调用 funcA| B["funcA() 栈帧"]
        B -->|调用 funcB| C["funcB() 栈帧"]
        C -->|返回| B
        B -->|返回| A
    end
```

这就是为什么递归深度过大时会出现**栈溢出（Stack Overflow）**错误 -- 每一次递归调用都会在调用栈上增加一个栈帧，当栈空间用尽时，程序就会崩溃。

### 4.2 表达式求值

栈在编译器和计算器的表达式求值中发挥着关键作用：

- **中缀转后缀（逆波兰表达式）**：使用操作符栈
- **后缀表达式求值**：使用操作数栈
- **括号匹配**：遇到左括号压栈，遇到右括号弹栈匹配

例如，表达式 `(1 + 2) * 3` 的求值过程：

```mermaid
graph TD
    subgraph "表达式求值过程"
        A["扫描 &#40;"] -->|压入| B["操作符栈: [&#40;]"]
        B --> C["扫描 1, 2, +"]
        C -->|计算| D["操作数栈: [3]"]
        D --> E["扫描 &#41;, *"]
        E --> F["扫描 3"]
        F -->|计算| G["结果: 9"]
    end
```

### 4.3 广度优先搜索（BFS）与深度优先搜索（DFS）

**队列是 BFS 的核心，栈是 DFS 的核心：**

- **BFS（广度优先搜索）**：使用**队列**。将起始节点入队，然后每次从队头取出一个节点，将其所有未访问的邻居入队。这确保了按层级顺序遍历图或树。

- **DFS（深度优先搜索）**：使用**栈**（或递归调用栈）。将起始节点压栈，然后每次从栈顶弹出一个节点，将其未访问的邻居压栈。这确保了沿着一条路径尽可能深入。

```mermaid
graph TD
    subgraph "BFS 使用队列"
        A["队列: [A]"] -->|出队 A| B["队列: [B, C]"]
        B -->|出队 B| C["队列: [C, D, E]"]
        C -->|出队 C| D["队列: [D, E, F]"]
    end

    subgraph "DFS 使用栈"
        E["栈: [A]"] -->|弹出 A| F["栈: [B, C]"]
        F -->|弹出 C| G["栈: [B, F]"]
        G -->|弹出 F| H["栈: [B]"]
    end
```

---

## 五、栈与队列对比总结

| 特性 | 栈（Stack） | 队列（Queue） |
|------|------------|--------------|
| **原则** | 后进先出（LIFO） | 先进先出（FIFO） |
| **插入位置** | 栈顶（一端） | 队尾（一端） |
| **删除位置** | 栈顶（同一端） | 队头（另一端） |
| **核心操作** | push, pop, peek | enqueue, dequeue, peek |
| **生活类比** | 一摞盘子、浏览器后退 | 超市排队、打印机队列 |
| **典型应用** | 函数调用栈、括号匹配、表达式求值、DFS | 任务调度、消息队列、BFS、缓冲区 |
| **时间复杂度** | 所有操作 O(1) | 所有操作 O(1) |
| **遍历顺序** | 后进先出 | 先进先出 |
| **底层实现** | 数组或链表 | 数组（循环）或链表 |
| **溢出条件** | 栈满（数组实现） | 队满（数组实现） |
| **对应 STL** | `std::stack` / `ArrayDeque` | `std::queue` / `LinkedList` |

---

## 六、练习题

### 基础题

1. **有效的括号**（LeetCode 20）：给定一个只包含 `()`、`[]`、`{}` 的字符串，判断字符串是否有效。利用栈来匹配括号。

2. **用两个栈实现队列**：使用两个栈来模拟队列的 `enqueue` 和 `dequeue` 操作。

3. **用两个队列实现栈**：使用两个队列来模拟栈的 `push` 和 `pop` 操作。

4. **最小栈**（LeetCode 155）：设计一个支持 `push`、`pop`、`top` 和 `getMin` 的栈，且 `getMin` 操作的时间复杂度为 O(1)。

### 进阶题

5. **每日温度**（LeetCode 739）：给定每天的温度数组，计算需要等多少天才能等到更暖和的温度。使用单调栈解决。

6. **滑动窗口最大值**（LeetCode 239）：给定数组和窗口大小 k，返回每个滑动窗口中的最大值。使用单调队列解决。

7. **用栈实现波兰表达式求值**：实现一个函数，计算逆波兰表达式（后缀表达式）的值。

8. **二叉树的层序遍历**（LeetCode 102）：使用队列实现二叉树的层次遍历（BFS）。

### 思考题

9. 栈的 push 和 pop 序列判断：给定一个入栈序列 `[1, 2, 3, 4, 5]` 和一个出栈序列 `[4, 5, 3, 2, 1]`，判断该出栈序列是否合法。

10. 设计一个支持获取最大值的队列，要求 `enqueue`、`dequeue` 和 `getMax` 操作的均摊时间复杂度均为 O(1)。

---

栈和队列虽然结构简单，但它们是构建复杂算法和系统的基础。掌握好这两种数据结构，将为后续学习树、图、动态规划等高级主题打下坚实的基础。建议读者在理解原理的基础上，多动手实现代码，并通过练习题加深理解。

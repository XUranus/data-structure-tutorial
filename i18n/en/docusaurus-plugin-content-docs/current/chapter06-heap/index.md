---
title: Heap
sidebar_position: 7
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Heap

## What Is a Heap?

Imagine you go to a hospital emergency room. It is not first-come, first-served; instead, **the most critically ill patient is treated first**. The nurse continuously moves the most urgent patient to the front of the line -- this is the idea behind a **Heap**.

A **Heap** is a special kind of **complete binary tree** that satisfies the following properties:

- **Max-Heap**: Every node's value is greater than or equal to its children's values. The root node holds the maximum value.
- **Min-Heap**: Every node's value is less than or equal to its children's values. The root node holds the minimum value.

```mermaid
graph TD
    A["100"] --> B["50"]
    A --> C["80"]
    B --> D["30"]
    B --> E["40"]
    C --> F["60"]
    C --> G["70"]
    style A fill:#ef4444,color:#fff
    style B fill:#f59e0b,color:#fff
    style C fill:#f59e0b,color:#fff
```

> The diagram above shows a **Max-Heap**: every parent node is larger than its children, and the root node 100 is the maximum value.

## Array Representation of a Heap

A heap is a complete binary tree and can be stored compactly in an **array** without any pointers:

| Index i | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---------|---|---|---|---|---|---|---|
| Value   | 100 | 50 | 80 | 30 | 40 | 60 | 70 |

Index relationships (0-based):

| Relationship | Formula |
|-------------|---------|
| Parent      | `parent(i) = (i - 1) / 2` |
| Left child  | `left(i) = 2 * i + 1` |
| Right child | `right(i) = 2 * i + 2` |

:::tip Why use an array?
A complete binary tree has no "gaps," so the array stores it compactly without wasting space on pointers. Accessing parent and child nodes is O(1).
:::

## Insertion (Sift-Up)

When inserting a new element, first place it at the end of the array, then **continuously compare and swap with the parent** until the heap property is restored.

**Example: Insert 90 into a max-heap**

```mermaid
graph TD
    subgraph "Step 1: Place at the end"
        A1["100"] --> B1["50"]
        A1 --> C1["80"]
        B1 --> D1["30"]
        B1 --> E1["40"]
        C1 --> F1["60"]
        C1 --> G1["70"]
        G1 --> H1["90 new"]
    end
    style H1 fill:#3b82f6,color:#fff
```

1. 90 is inserted at the end -- larger than parent 70 -- swap
2. 90 moves to position 6 -- larger than parent 80 -- swap
3. 90 moves to position 2 -- smaller than parent 100 -- stop

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
class MaxHeap:
    def __init__(self):
        self.heap = []

    def insert(self, val):
        self.heap.append(val)
        self._sift_up(len(self.heap) - 1)

    def _sift_up(self, i):
        while i > 0:
            parent = (i - 1) // 2
            if self.heap[i] > self.heap[parent]:
                self.heap[i], self.heap[parent] = self.heap[parent], self.heap[i]
                i = parent
            else:
                break

    def peek(self):
        return self.heap[0] if self.heap else None
```

</TabItem>
<TabItem value="c" label="C">

```c
#include <stdio.h>

typedef struct {
    int data[1000];
    int size;
} MaxHeap;

void sift_up(MaxHeap *h, int i) {
    while (i > 0) {
        int parent = (i - 1) / 2;
        if (h->data[i] > h->data[parent]) {
            int tmp = h->data[i];
            h->data[i] = h->data[parent];
            h->data[parent] = tmp;
            i = parent;
        } else break;
    }
}

void insert(MaxHeap *h, int val) {
    h->data[h->size] = val;
    sift_up(h, h->size);
    h->size++;
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
#include <vector>
#include <algorithm>

class MaxHeap {
    std::vector<int> data;
public:
    void insert(int val) {
        data.push_back(val);
        sift_up(data.size() - 1);
    }
    int peek() const { return data.empty() ? -1 : data[0]; }
private:
    void sift_up(int i) {
        while (i > 0) {
            int parent = (i - 1) / 2;
            if (data[i] > data[parent]) {
                std::swap(data[i], data[parent]);
                i = parent;
            } else break;
        }
    }
};
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
struct MaxHeap {
    data: Vec<i32>,
}

impl MaxHeap {
    fn new() -> Self { MaxHeap { data: vec![] } }

    fn insert(&mut self, val: i32) {
        self.data.push(val);
        self.sift_up(self.data.len() - 1);
    }

    fn sift_up(&mut self, mut i: usize) {
        while i > 0 {
            let parent = (i - 1) / 2;
            if self.data[i] > self.data[parent] {
                self.data.swap(i, parent);
                i = parent;
            } else { break; }
        }
    }

    fn peek(&self) -> Option<i32> { self.data.first().copied() }
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
import java.util.*;

class MaxHeap {
    private List<Integer> data = new ArrayList<>();

    public void insert(int val) {
        data.add(val);
        siftUp(data.size() - 1);
    }

    private void siftUp(int i) {
        while (i > 0) {
            int parent = (i - 1) / 2;
            if (data.get(i) > data.get(parent)) {
                Collections.swap(data, i, parent);
                i = parent;
            } else break;
        }
    }

    public int peek() { return data.get(0); }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
class MaxHeap {
    private val data = mutableListOf<Int>()

    fun insert(value: Int) {
        data.add(value)
        siftUp(data.size - 1)
    }

    private fun siftUp(i: Int) {
        var idx = i
        while (idx > 0) {
            val parent = (idx - 1) / 2
            if (data[idx] > data[parent]) {
                data[idx] = data[parent].also { data[parent] = data[idx] }
                idx = parent
            } else break
        }
    }

    fun peek(): Int = data[0]
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
type MaxHeap struct {
    data []int
}

func (h *MaxHeap) Insert(val int) {
    h.data = append(h.data, val)
    h.siftUp(len(h.data) - 1)
}

func (h *MaxHeap) siftUp(i int) {
    for i > 0 {
        parent := (i - 1) / 2
        if h.data[i] > h.data[parent] {
            h.data[i], h.data[parent] = h.data[parent], h.data[i]
            i = parent
        } else {
            break
        }
    }
}

func (h *MaxHeap) Peek() int { return h.data[0] }
```

</TabItem>
</Tabs>

## Extract Maximum (Sift-Down)

Steps to extract the root node (maximum value):
1. Swap the root node with the last element
2. Remove the last element (the original root)
3. **Continuously swap the new root with the larger child** until the heap property is restored

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
def extract_max(self):
    if not self.heap:
        return None
    max_val = self.heap[0]
    last = self.heap.pop()
    if self.heap:
        self.heap[0] = last
        self._sift_down(0)
    return max_val

def _sift_down(self, i):
    size = len(self.heap)
    while True:
        largest = i
        left = 2 * i + 1
        right = 2 * i + 2
        if left < size and self.heap[left] > self.heap[largest]:
            largest = left
        if right < size and self.heap[right] > self.heap[largest]:
            largest = right
        if largest != i:
            self.heap[i], self.heap[largest] = self.heap[largest], self.heap[i]
            i = largest
        else:
            break
```

</TabItem>
<TabItem value="c" label="C">

```c
int extract_max(MaxHeap *h) {
    if (h->size == 0) return -1;
    int max_val = h->data[0];
    h->size--;
    h->data[0] = h->data[h->size];
    // sift down
    int i = 0;
    while (1) {
        int largest = i, l = 2*i+1, r = 2*i+2;
        if (l < h->size && h->data[l] > h->data[largest]) largest = l;
        if (r < h->size && h->data[r] > h->data[largest]) largest = r;
        if (largest != i) {
            int tmp = h->data[i]; h->data[i] = h->data[largest]; h->data[largest] = tmp;
            i = largest;
        } else break;
    }
    return max_val;
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
int extract_max() {
    if (data.empty()) return -1;
    int max_val = data[0];
    data[0] = data.back();
    data.pop_back();
    sift_down(0);
    return max_val;
}

void sift_down(int i) {
    int size = data.size();
    while (true) {
        int largest = i, l = 2*i+1, r = 2*i+2;
        if (l < size && data[l] > data[largest]) largest = l;
        if (r < size && data[r] > data[largest]) largest = r;
        if (largest != i) { std::swap(data[i], data[largest]); i = largest; }
        else break;
    }
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
fn extract_max(&mut self) -> Option<i32> {
    if self.data.is_empty() { return None; }
    let max_val = self.data[0];
    let last = self.data.pop().unwrap();
    if !self.data.is_empty() {
        self.data[0] = last;
        self.sift_down(0);
    }
    Some(max_val)
}

fn sift_down(&mut self, mut i: usize) {
    let size = self.data.len();
    loop {
        let (mut largest, l, r) = (i, 2*i+1, 2*i+2);
        if l < size && self.data[l] > self.data[largest] { largest = l; }
        if r < size && self.data[r] > self.data[largest] { largest = r; }
        if largest != i { self.data.swap(i, largest); i = largest; }
        else { break; }
    }
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
public int extractMax() {
    int maxVal = data.get(0);
    int last = data.remove(data.size() - 1);
    if (!data.isEmpty()) {
        data.set(0, last);
        siftDown(0);
    }
    return maxVal;
}

private void siftDown(int i) {
    int size = data.size();
    while (true) {
        int largest = i, l = 2*i+1, r = 2*i+2;
        if (l < size && data.get(l) > data.get(largest)) largest = l;
        if (r < size && data.get(r) > data.get(largest)) largest = r;
        if (largest != i) { Collections.swap(data, i, largest); i = largest; }
        else break;
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
fun extractMax(): Int {
    val maxVal = data[0]
    val last = data.removeAt(data.size - 1)
    if (data.isNotEmpty()) {
        data[0] = last
        siftDown(0)
    }
    return maxVal
}

private fun siftDown(i: Int) {
    var idx = i
    while (true) {
        var largest = idx
        val l = 2 * idx + 1
        val r = 2 * idx + 2
        if (l < data.size && data[l] > data[largest]) { largest = l }
        if (r < data.size && data[r] > data[largest]) { largest = r }
        if (largest != idx) { data[idx] = data[largest].also { data[largest] = data[idx] }; idx = largest }
        else break
    }
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
func (h *MaxHeap) ExtractMax() int {
    maxVal := h.data[0]
    h.data[0] = h.data[len(h.data)-1]
    h.data = h.data[:len(h.data)-1]
    h.siftDown(0)
    return maxVal
}

func (h *MaxHeap) siftDown(i int) {
    size := len(h.data)
    for {
        largest, l, r := i, 2*i+1, 2*i+2
        if l < size && h.data[l] > h.data[largest] { largest = l }
        if r < size && h.data[r] > h.data[largest] { largest = r }
        if largest != i { h.data[i], h.data[largest] = h.data[largest], h.data[i]; i = largest }
        else { break }
    }
}
```

</TabItem>
</Tabs>

## Build Heap (Heapify)

To convert an unordered array into a heap, start from the last non-leaf node and perform a **sift-down** operation on each node.

**Time complexity: O(n)**, which is faster than inserting one by one at O(n log n)!

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
def build_heap(arr):
    heap = MaxHeap()
    heap.heap = arr[:]
    # 从最后一个非叶子节点开始下沉
    for i in range(len(arr) // 2 - 1, -1, -1):
        heap._sift_down(i)
    return heap
```

</TabItem>
<TabItem value="c" label="C">

```c
void build_heap(MaxHeap *h, int arr[], int n) {
    h->size = n;
    for (int i = 0; i < n; i++) h->data[i] = arr[i];
    for (int i = n / 2 - 1; i >= 0; i--) {
        // sift_down(h, i);
    }
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
void build_heap(std::vector<int>& arr) {
    data = arr;
    for (int i = data.size() / 2 - 1; i >= 0; i--)
        sift_down(i);
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
fn build_heap(arr: &[i32]) -> Self {
    let mut heap = MaxHeap { data: arr.to_vec() };
    for i in (0..arr.len() / 2).rev() {
        heap.sift_down(i);
    }
    heap
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
public void buildHeap(int[] arr) {
    data = new ArrayList<>();
    for (int v : arr) data.add(v);
    for (int i = data.size() / 2 - 1; i >= 0; i--)
        siftDown(i);
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
fun buildHeap(arr: IntArray) {
    data = arr.toMutableList()
    for (i in data.size / 2 - 1 downTo 0) siftDown(i)
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
func BuildHeap(arr []int) *MaxHeap {
    h := &MaxHeap{data: append([]int{}, arr...)}
    for i := len(arr)/2 - 1; i >= 0; i-- {
        h.siftDown(i)
    }
    return h
}
```

</TabItem>
</Tabs>

## Heap Sort

The idea behind heap sort:
1. Build the array into a max-heap
2. Swap the heap top (maximum value) with the last element, and decrease the heap size by 1
3. Perform a sift-down on the new heap top
4. Repeat until the heap size is 1

```mermaid
graph LR
    A["Build heap O(n)"] --> B["Swap top with last"]
    B --> C["Heap size -1"]
    C --> D["Sift-down O(log n)"]
    D --> B
    B --> E["Sorting complete"]
```

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
def heap_sort(arr):
    n = len(arr)
    # 建堆
    for i in range(n // 2 - 1, -1, -1):
        sift_down(arr, n, i)
    # 排序
    for i in range(n - 1, 0, -1):
        arr[0], arr[i] = arr[i], arr[0]
        sift_down(arr, i, 0)

def sift_down(arr, size, i):
    while True:
        largest, l, r = i, 2*i+1, 2*i+2
        if l < size and arr[l] > arr[largest]: largest = l
        if r < size and arr[r] > arr[largest]: largest = r
        if largest != i:
            arr[i], arr[largest] = arr[largest], arr[i]
            i = largest
        else: break
```

</TabItem>
<TabItem value="c" label="C">

```c
void sift_down(int arr[], int size, int i) {
    while (1) {
        int largest = i, l = 2*i+1, r = 2*i+2;
        if (l < size && arr[l] > arr[largest]) largest = l;
        if (r < size && arr[r] > arr[largest]) largest = r;
        if (largest != i) {
            int tmp = arr[i]; arr[i] = arr[largest]; arr[largest] = tmp;
            i = largest;
        } else break;
    }
}

void heap_sort(int arr[], int n) {
    for (int i = n/2-1; i >= 0; i--) sift_down(arr, n, i);
    for (int i = n-1; i > 0; i--) {
        int tmp = arr[0]; arr[0] = arr[i]; arr[i] = tmp;
        sift_down(arr, i, 0);
    }
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
void heap_sort(std::vector<int>& arr) {
    int n = arr.size();
    auto sift_down = [&](int size, int i) {
        while (true) {
            int largest = i, l = 2*i+1, r = 2*i+2;
            if (l < size && arr[l] > arr[largest]) largest = l;
            if (r < size && arr[r] > arr[largest]) largest = r;
            if (largest != i) { std::swap(arr[i], arr[largest]); i = largest; }
            else break;
        }
    };
    for (int i = n/2-1; i >= 0; i--) sift_down(n, i);
    for (int i = n-1; i > 0; i--) { std::swap(arr[0], arr[i]); sift_down(i, 0); }
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
fn heap_sort(arr: &mut [i32]) {
    let n = arr.len();
    fn sd(a: &mut [i32], size: usize, mut i: usize) {
        loop {
            let (mut big, l, r) = (i, 2*i+1, 2*i+2);
            if l < size && a[l] > a[big] { big = l; }
            if r < size && a[r] > a[big] { big = r; }
            if big != i { a.swap(i, big); i = big; } else { break; }
        }
    }
    for i in (0..n/2).rev() { sd(arr, n, i); }
    for i in (1..n).rev() { arr.swap(0, i); sd(arr, i, 0); }
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
public static void heapSort(int[] arr) {
    int n = arr.length;
    for (int i = n/2-1; i >= 0; i--) siftDown(arr, n, i);
    for (int i = n-1; i > 0; i--) {
        int tmp = arr[0]; arr[0] = arr[i]; arr[i] = tmp;
        siftDown(arr, i, 0);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
fun heapSort(arr: IntArray) {
    val n = arr.size
    for (i in n / 2 - 1 downTo 0) siftDown(arr, n, i)
    for (i in n - 1 downTo 1) {
        arr[0] = arr[i].also { arr[i] = arr[0] }
        siftDown(arr, i, 0)
    }
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
func HeapSort(arr []int) {
    n := len(arr)
    for i := n/2 - 1; i >= 0; i-- { siftDown(arr, n, i) }
    for i := n - 1; i > 0; i-- {
        arr[0], arr[i] = arr[i], arr[0]
        siftDown(arr, i, 0)
    }
}
```

</TabItem>
</Tabs>

## Priority Queue

A priority queue is the most common application of a heap. Unlike a regular queue, in a priority queue the **element with the highest priority is dequeued first**.

| Operation          | Regular Queue | Priority Queue (Heap) |
|--------------------|--------------|----------------------|
| Enqueue            | O(1)         | O(log n)             |
| Dequeue            | O(1) -- first in, first out | O(log n) -- highest priority first |
| Peek at front      | O(1)         | O(1)                 |

**Real-world applications**:
- Operating system process scheduling
- Dijkstra's shortest path algorithm
- Huffman encoding
- Task scheduling systems

## Complexity Summary

| Operation           | Time Complexity | Description           |
|---------------------|----------------|-----------------------|
| Insert              | O(log n)       | Sift-up operation     |
| Extract max/min     | O(log n)       | Sift-down operation   |
| Peek at max/min     | O(1)           | Direct access to root |
| Build heap          | O(n)           | Floyd's algorithm     |
| Heap sort           | O(n log n)     | n extractions x O(log n) |

| Data Structure       | Insert    | Find max/min | Delete max/min |
|----------------------|-----------|-------------|---------------|
| Unsorted array       | O(1)      | O(n)        | O(n)          |
| Sorted array         | O(n)      | O(1)        | O(1)          |
| BST (balanced)       | O(log n)  | O(log n)    | O(log n)      |
| **Heap**             | **O(log n)** | **O(1)**  | **O(log n)**  |

## Exercises

1. **Implement a min-heap**: Modify the code above to implement a min-heap.
2. **Merge K sorted linked lists**: Use a min-heap to efficiently merge K sorted linked lists.
3. **Kth largest element**: Use a min-heap to find the Kth largest element in an unsorted array.
4. **Median maintenance**: Use a max-heap and a min-heap to maintain the median of a data stream in real time.
5. **Think about it**: Why is the time complexity of building a heap O(n) and not O(n log n)?

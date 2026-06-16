---
title: 堆
sidebar_position: 7
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# 堆（Heap）

## 什么是堆？

想象你去医院急诊室。并不是先来的人先看病，而是**病情最严重的人优先治疗**。护士会不断地把最紧急的病人排到最前面——这就是**堆（Heap）** 的思想。

**堆**是一种特殊的**完全二叉树**，它满足以下性质：

- **最大堆（Max-Heap）**：每个节点的值都 **≥** 其子节点的值。根节点是最大值。
- **最小堆（Min-Heap）**：每个节点的值都 **≤** 其子节点的值。根节点是最小值。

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

> 上图是一个**最大堆**：每个父节点都比它的子节点大，根节点 100 是最大值。

## 堆的数组表示

堆是完全二叉树，可以用**数组**紧凑存储，不需要指针：

| 索引 i | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|--------|---|---|---|---|---|---|---|
| 值 | 100 | 50 | 80 | 30 | 40 | 60 | 70 |

索引关系（从 0 开始）：

| 关系 | 公式 |
|------|------|
| 父节点 | `parent(i) = (i - 1) / 2` |
| 左子节点 | `left(i) = 2 * i + 1` |
| 右子节点 | `right(i) = 2 * i + 2` |

:::tip 💡 为什么用数组？
完全二叉树没有"空洞"，所以数组可以紧凑存储，不需要浪费空间存指针。访问父节点和子节点都是 O(1)。
:::

## 插入操作（上浮 / Sift-Up）

插入新元素时，先放到数组末尾，然后**不断与父节点比较交换**，直到满足堆性质。

**示例：在最大堆中插入 90**

```mermaid
graph TD
    subgraph "步骤1：放到末尾"
        A1["100"] --> B1["50"]
        A1 --> C1["80"]
        B1 --> D1["30"]
        B1 --> E1["40"]
        C1 --> F1["60"]
        C1 --> G1["70"]
        G1 --> H1["90 新"]
    end
    style H1 fill:#3b82f6,color:#fff
```

1. 90 插入末尾 → 比父节点 70 大 → 交换
2. 90 到了位置 6 → 比父节点 80 大 → 交换
3. 90 到了位置 2 → 比父节点 100 小 → 停止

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

## 提取最大值（下沉 / Sift-Down）

提取根节点（最大值）的步骤：
1. 将根节点与末尾元素交换
2. 删除末尾（即原根节点）
3. 将新的根节点**不断与较大的子节点交换**，直到满足堆性质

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

## 建堆（Heapify）

将一个无序数组转换成堆，从最后一个非叶子节点开始，依次对每个节点执行**下沉**操作。

**时间复杂度：O(n)**，比逐个插入 O(n log n) 更快！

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

## 堆排序（Heap Sort）

堆排序的思路：
1. 将数组建为最大堆
2. 每次将堆顶（最大值）与末尾交换，堆大小减 1
3. 对新的堆顶执行下沉操作
4. 重复直到堆大小为 1

```mermaid
graph LR
    A["建堆 O(n)"] --> B["交换堆顶与末尾"]
    B --> C["堆大小 -1"]
    C --> D["下沉 O(log n)"]
    D --> B
    B --> E["排序完成"]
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

## 优先队列（Priority Queue）

优先队列是堆最常见的应用。与普通队列不同，优先队列中**优先级最高的元素先出队**。

| 操作 | 普通队列 | 优先队列（堆） |
|------|---------|--------------|
| 入队 | O(1) | O(log n) |
| 出队 | O(1) — 先进先出 | O(log n) — 最高优先级先出 |
| 查看队首 | O(1) | O(1) |

**实际应用**：
- 操作系统进程调度
- Dijkstra 最短路径算法
- Huffman 编码
- 任务调度系统

## 复杂度总结

| 操作 | 时间复杂度 | 说明 |
|------|-----------|------|
| 插入 | O(log n) | 上浮操作 |
| 提取最大/最小值 | O(log n) | 下沉操作 |
| 查看最大/最小值 | O(1) | 直接访问根节点 |
| 建堆 | O(n) | Floyd 算法 |
| 堆排序 | O(n log n) | n 次提取 × O(log n) |

| 数据结构 | 插入 | 查找最大/最小 | 删除最大/最小 |
|---------|------|-------------|-------------|
| 无序数组 | O(1) | O(n) | O(n) |
| 有序数组 | O(n) | O(1) | O(1) |
| BST（平衡） | O(log n) | O(log n) | O(log n) |
| **堆** | **O(log n)** | **O(1)** | **O(log n)** |

## 练习题

1. **实现最小堆**：修改上面的代码，实现一个最小堆。
2. **合并 K 个有序链表**：使用最小堆，高效合并 K 个已排序的链表。
3. **第 K 大元素**：使用最小堆，在未排序数组中找到第 K 大的元素。
4. **中位数维护**：使用一个最大堆和一个最小堆，实时维护数据流的中位数。
5. **思考**：为什么建堆的时间复杂度是 O(n) 而不是 O(n log n)？

---
title: 数组
sidebar_position: 2
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import ArrayVisualizer from '@site/src/components/ArrayVisualizer';

# 数组（Array）

## 什么是数组？

想象你走进一个大型停车场。停车场里有上百个车位，每个车位都有一个固定的编号——0 号、1 号、2 号……当你需要取车时，你不需要从第一个车位开始逐个寻找，只要记住车位编号，就能**直接**走到对应位置把车开走。

**数组（Array）** 就是计算机世界中的"停车场"。它是一种**线性数据结构**，用于在内存中存储**相同类型**的多个元素，每个元素都有一个唯一的**索引（下标）**，通过索引可以在 O(1) 时间内直接访问任意元素。

再来看另一个类比：你家里的**书架**。书架有 5 层格子，从上到下编号为 0 到 4。每层格子里放一本书。如果你想看第 3 层的书，直接伸手拿就行——不需要从第 0 层开始一本一本翻。这就是数组"随机访问"的本质。

```mermaid
graph LR
    subgraph parking ["停车场 = 数组"]
        P0["0号车位<br/>🚗 红车"]
        P1["1号车位<br/>🚙 蓝车"]
        P2["2号车位<br/>🚕 绿车"]
        P3["3号车位<br/>🚐 白车"]
        P4["4号车位<br/>🏎️ 黑车"]
    end
    style P0 fill:#ef4444,color:#fff
    style P1 fill:#3b82f6,color:#fff
    style P2 fill:#10b981,color:#fff
    style P3 fill:#f59e0b,color:#fff
    style P4 fill:#6366f1,color:#fff
```

### 数组的核心特征

| 特征 | 说明 |
|------|------|
| **连续内存** | 元素在内存中紧密排列，中间没有空隙 |
| **相同类型** | 所有元素必须是同一数据类型（如全部是 `int`） |
| **固定大小（静态数组）** | 创建时必须指定大小，运行时不能改变 |
| **索引从 0 开始** | 第一个元素的索引为 0，第二个为 1，以此类推 |
| **随机访问** | 通过索引可在 O(1) 时间内访问任意元素 |

### 数组的基本信息

| 属性 | 值 |
|------|-----|
| 英文名 | Array |
| 类型 | 线性数据结构 |
| 存储方式 | 连续内存空间 |
| 访问方式 | 通过索引（下标） |
| 下标范围 | 0 到 n-1（n 为数组长度） |

---

## 内存布局

数组最大的特点是**元素在内存中连续存放**。理解这一点对于掌握数组的性能特性至关重要。

假设我们有一个包含 5 个整数的数组 `arr = [10, 20, 30, 40, 50]`，每个整数占 4 字节。如果数组起始地址为 1000，那么内存布局如下：

```mermaid
block-beta
    columns 5
    block:arr:5
        A["arr[0]<br/>10<br/>地址: 1000"] B["arr[1]<br/>20<br/>地址: 1004"] C["arr[2]<br/>30<br/>地址: 1008"] D["arr[3]<br/>40<br/>地址: 1012"] E["arr[4]<br/>50<br/>地址: 1016"]
    end
    style A fill:#3b82f6,color:#fff
    style B fill:#3b82f6,color:#fff
    style C fill:#3b82f6,color:#fff
    style D fill:#3b82f6,color:#fff
    style E fill:#3b82f6,color:#fff
```

### 地址计算公式

数组支持 O(1) 随机访问的秘密就在于连续内存。任意元素的地址可以通过一个简单公式计算：

> **地址(arr[i]) = 基地址 + i × 元素大小**

例如：`地址(arr[3]) = 1000 + 3 × 4 = 1012`

这意味着无论数组有多大，访问任何一个元素都只需要**一次计算**，时间复杂度为 **O(1)**。这也是数组与链表最本质的区别——链表要访问第 n 个元素，必须从头节点开始逐个遍历。

### 数组 vs 链表的内存对比

| 对比项 | 数组 | 链表 |
|--------|------|------|
| 内存布局 | 连续 | 分散（通过指针连接） |
| 随机访问 | O(1) | O(n) |
| 内存开销 | 仅存储数据 | 数据 + 指针（额外空间） |
| 缓存友好性 | 高（空间局部性好） | 低（跳跃访问） |
| 插入/删除 | O(n)（需移动元素） | O(1)（修改指针即可） |

---

## 访问操作 — O(1)

数组最强大的能力就是**随机访问**。给定一个索引，直接取出对应元素，时间复杂度为 O(1)。

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
# Python 中的列表（list）底层就是动态数组
arr = [10, 20, 30, 40, 50]

# 通过索引访问元素 — O(1)
print(arr[0])   # 输出: 10
print(arr[3])   # 输出: 40
print(arr[-1])  # 输出: 50（Python 支持负索引，-1 表示最后一个元素）

# 修改元素 — O(1)
arr[2] = 99
print(arr)  # 输出: [10, 20, 99, 40, 50]
```

</TabItem>
<TabItem value="c" label="C">

```c
#include <stdio.h>

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    int n = sizeof(arr) / sizeof(arr[0]);

    // 通过索引访问元素 — O(1)
    printf("arr[0] = %d\n", arr[0]);  // 输出: 10
    printf("arr[3] = %d\n", arr[3]);  // 输出: 40

    // 修改元素 — O(1)
    arr[2] = 99;
    printf("arr[2] = %d\n", arr[2]);  // 输出: 99

    return 0;
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> arr = {10, 20, 30, 40, 50};

    // 通过索引访问元素 — O(1)
    cout << "arr[0] = " << arr[0] << endl;  // 输出: 10
    cout << "arr[3] = " << arr[3] << endl;  // 输出: 40
    cout << "arr.back() = " << arr.back() << endl;  // 输出: 50

    // 修改元素 — O(1)
    arr[2] = 99;
    cout << "arr[2] = " << arr[2] << endl;  // 输出: 99

    return 0;
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
fn main() {
    let mut arr = [10, 20, 30, 40, 50];

    // 通过索引访问元素 — O(1)
    println!("arr[0] = {}", arr[0]);  // 输出: 10
    println!("arr[3] = {}", arr[3]);  // 输出: 40

    // 使用 get() 安全访问（返回 Option，避免越界 panic）
    match arr.get(10) {
        Some(val) => println!("arr[10] = {}", val),
        None => println!("索引 10 越界！"),
    }

    // 修改元素 — O(1（需要 mut）
    arr[2] = 99;
    println!("arr[2] = {}", arr[2]);  // 输出: 99
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
public class ArrayAccess {
    public static void main(String[] args) {
        int[] arr = {10, 20, 30, 40, 50};

        // 通过索引访问元素 — O(1)
        System.out.println("arr[0] = " + arr[0]);  // 输出: 10
        System.out.println("arr[3] = " + arr[3]);  // 输出: 40

        // 修改元素 — O(1)
        arr[2] = 99;
        System.out.println("arr[2] = " + arr[2]);  // 输出: 99

        // 获取数组长度
        System.out.println("数组长度: " + arr.length);  // 输出: 5
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
fun main() {
    val arr = intArrayOf(10, 20, 30, 40, 50)

    // 通过索引访问元素 — O(1)
    println("arr[0] = ${arr[0]}")   // 输出: 10
    println("arr[3] = ${arr[3]}")   // 输出: 40

    // 安全访问（返回 null 而非抛异常）
    val value = arr.getOrNull(10)
    println("arr[10] = ${value ?: "索引越界"}")

    // 修改元素 — O(1)
    arr[2] = 99
    println("arr[2] = ${arr[2]}")   // 输出: 99

    println("数组长度: ${arr.size}")  // 输出: 5
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
package main

import "fmt"

func main() {
    arr := [5]int{10, 20, 30, 40, 50}

    // 通过索引访问元素 — O(1)
    fmt.Println("arr[0] =", arr[0])  // 输出: 10
    fmt.Println("arr[3] =", arr[3])  // 输出: 40

    // 修改元素 — O(1)
    arr[2] = 99
    fmt.Println("arr[2] =", arr[2])  // 输出: 99

    // 获取数组长度
    fmt.Println("数组长度:", len(arr))  // 输出: 5
}
```

</TabItem>
</Tabs>

---

## 搜索操作 — O(n)

当你不知道目标值在数组中的位置时，就需要进行**搜索**。最简单的方法是**线性搜索（Linear Search）**——从头到尾逐个检查每个元素。

```mermaid
flowchart LR
    A["从索引 0 开始"] --> B{"arr[i] == 目标值?"}
    B -->|是| C["找到！返回 i"]
    B -->|否| D["i++"]
    D --> E{"i < n?"}
    E -->|是| B
    E -->|否| F["未找到，返回 -1"]
    style C fill:#10b981,color:#fff
    style F fill:#ef4444,color:#fff
```

:::info 最好与最坏情况
- **最好情况**：目标值在第一个位置，O(1)
- **最坏情况**：目标值在最后或不存在，O(n)
- **平均情况**：O(n/2) = O(n)
:::

下面的可视化展示了线性搜索值 4 的完整过程：

<ArrayVisualizer operation="search" targetValue={4} />

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
def linear_search(arr, target):
    """线性搜索：逐个检查每个元素"""
    for i in range(len(arr)):
        if arr[i] == target:
            return i  # 找到目标，返回索引
    return -1  # 未找到

# 示例
arr = [3, 7, 1, 9, 4, 6, 2, 8, 5]
print(linear_search(arr, 4))   # 输出: 4
print(linear_search(arr, 10))  # 输出: -1
```

</TabItem>
<TabItem value="c" label="C">

```c
#include <stdio.h>

/* 线性搜索：逐个检查每个元素 */
int linear_search(int arr[], int n, int target) {
    for (int i = 0; i < n; i++) {
        if (arr[i] == target) {
            return i;  /* 找到目标，返回索引 */
        }
    }
    return -1;  /* 未找到 */
}

int main() {
    int arr[] = {3, 7, 1, 9, 4, 6, 2, 8, 5};
    int n = sizeof(arr) / sizeof(arr[0]);

    printf("%d\n", linear_search(arr, n, 4));   // 输出: 4
    printf("%d\n", linear_search(arr, n, 10));  // 输出: -1
    return 0;
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
#include <iostream>
#include <vector>
using namespace std;

/* 线性搜索：逐个检查每个元素 */
int linear_search(const vector<int>& arr, int target) {
    for (int i = 0; i < (int)arr.size(); i++) {
        if (arr[i] == target) {
            return i;  // 找到目标，返回索引
        }
    }
    return -1;  // 未找到
}

int main() {
    vector<int> arr = {3, 7, 1, 9, 4, 6, 2, 8, 5};

    cout << linear_search(arr, 4) << endl;   // 输出: 4
    cout << linear_search(arr, 10) << endl;  // 输出: -1
    return 0;
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
/// 线性搜索：逐个检查每个元素
fn linear_search(arr: &[i32], target: i32) -> Option<usize> {
    for (i, &val) in arr.iter().enumerate() {
        if val == target {
            return Some(i);  // 找到目标，返回索引
        }
    }
    None  // 未找到
}

fn main() {
    let arr = [3, 7, 1, 9, 4, 6, 2, 8, 5];

    match linear_search(&arr, 4) {
        Some(idx) => println!("找到，索引: {}", idx),  // 输出: 找到，索引: 4
        None => println!("未找到"),
    }

    match linear_search(&arr, 10) {
        Some(idx) => println!("找到，索引: {}", idx),
        None => println!("未找到"),  // 输出: 未找到
    }
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
public class LinearSearch {
    /* 线性搜索：逐个检查每个元素 */
    static int linearSearch(int[] arr, int target) {
        for (int i = 0; i < arr.length; i++) {
            if (arr[i] == target) {
                return i;  // 找到目标，返回索引
            }
        }
        return -1;  // 未找到
    }

    public static void main(String[] args) {
        int[] arr = {3, 7, 1, 9, 4, 6, 2, 8, 5};

        System.out.println(linearSearch(arr, 4));   // 输出: 4
        System.out.println(linearSearch(arr, 10));  // 输出: -1
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
fun linearSearch(arr: IntArray, target: Int): Int {
    for (i in arr.indices) {
        if (arr[i] == target) {
            return i  // 找到目标，返回索引
        }
    }
    return -1  // 未找到
}

fun main() {
    val arr = intArrayOf(3, 7, 1, 9, 4, 6, 2, 8, 5)

    println(linearSearch(arr, 4))   // 输出: 4
    println(linearSearch(arr, 10))  // 输出: -1
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
package main

import "fmt"

// linearSearch 线性搜索：逐个检查每个元素
func linearSearch(arr []int, target int) int {
    for i, val := range arr {
        if val == target {
            return i // 找到目标，返回索引
        }
    }
    return -1 // 未找到
}

func main() {
    arr := []int{3, 7, 1, 9, 4, 6, 2, 8, 5}

    fmt.Println(linearSearch(arr, 4))   // 输出: 4
    fmt.Println(linearSearch(arr, 10))  // 输出: -1
}
```

</TabItem>
</Tabs>

:::tip 有序数组的二分搜索
如果数组是**有序的**，可以使用**二分搜索（Binary Search）**将搜索时间从 O(n) 降低到 **O(log n)**。二分搜索将在"搜索算法"章节详细讲解。
:::

---

## 插入操作 — O(n)

在数组的**指定位置**插入一个元素，需要将该位置及之后的所有元素**向右移动**一位，腾出空位。

假设我们要在索引 3 的位置插入值 99：

```mermaid
flowchart TD
    A["原数组: [3, 7, 1, 9, 4, 6, 2, 8, 5]"] --> B["在索引 3 处插入 99"]
    B --> C["步骤1: 将索引 3~8 的元素全部右移一位"]
    C --> D["[3, 7, 1, _, 9, 4, 6, 2, 8, 5]"]
    D --> E["步骤2: 将 99 放入索引 3"]
    E --> F["[3, 7, 1, 99, 9, 4, 6, 2, 8, 5]"]
    style B fill:#3b82f6,color:#fff
    style F fill:#10b981,color:#fff
```

下面的可视化展示了在索引 3 处插入值 99 的完整过程：

<ArrayVisualizer operation="insert" insertIndex={3} />

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
def insert_at(arr, index, value):
    """在指定索引处插入元素"""
    # Python 列表的 insert 方法内部就是这个逻辑
    arr.append(0)           # 先在末尾扩展一个位置
    for i in range(len(arr) - 1, index, -1):
        arr[i] = arr[i - 1] # 从后向前，逐个右移
    arr[index] = value      # 将新值放入目标位置

# 示例
arr = [3, 7, 1, 9, 4, 6, 2, 8, 5]
insert_at(arr, 3, 99)
print(arr)  # 输出: [3, 7, 1, 99, 9, 4, 6, 2, 8, 5]

# 当然，Python 中更简洁的写法是：
arr.insert(3, 99)
```

</TabItem>
<TabItem value="c" label="C">

```c
#include <stdio.h>

/* 在指定索引处插入元素，返回新长度 */
int insert_at(int arr[], int n, int capacity, int index, int value) {
    if (n >= capacity) {
        printf("数组已满，无法插入！\n");
        return n;
    }
    /* 从后向前，逐个右移 */
    for (int i = n; i > index; i--) {
        arr[i] = arr[i - 1];
    }
    arr[index] = value;
    return n + 1;
}

int main() {
    int arr[10] = {3, 7, 1, 9, 4, 6, 2, 8, 5};
    int n = 9;

    n = insert_at(arr, n, 10, 3, 99);
    for (int i = 0; i < n; i++) {
        printf("%d ", arr[i]);
    }
    // 输出: 3 7 1 99 9 4 6 2 8 5
    return 0;
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
#include <iostream>
#include <vector>
using namespace std;

/* 在指定索引处插入元素 */
void insert_at(vector<int>& arr, int index, int value) {
    // vector 的 insert 方法内部完成移动和插入
    arr.insert(arr.begin() + index, value);
}

int main() {
    vector<int> arr = {3, 7, 1, 9, 4, 6, 2, 8, 5};

    insert_at(arr, 3, 99);
    for (int val : arr) {
        cout << val << " ";
    }
    // 输出: 3 7 1 99 9 4 6 2 8 5
    return 0;
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
/// 在指定索引处插入元素
fn insert_at(arr: &mut Vec<i32>, index: usize, value: i32) {
    // Vec 的 insert 方法内部完成移动和插入
    arr.insert(index, value);
}

fn main() {
    let mut arr = vec![3, 7, 1, 9, 4, 6, 2, 8, 5];

    insert_at(&mut arr, 3, 99);
    println!("{:?}", arr);
    // 输出: [3, 7, 1, 99, 9, 4, 6, 2, 8, 5]
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
import java.util.Arrays;

public class ArrayInsert {
    /* 在指定索引处插入元素（使用辅助数组） */
    static int[] insertAt(int[] arr, int index, int value) {
        int[] newArr = new int[arr.length + 1];
        // 复制 index 之前的元素
        for (int i = 0; i < index; i++) {
            newArr[i] = arr[i];
        }
        newArr[index] = value;
        // 复制 index 之后的元素
        for (int i = index; i < arr.length; i++) {
            newArr[i + 1] = arr[i];
        }
        return newArr;
    }

    public static void main(String[] args) {
        int[] arr = {3, 7, 1, 9, 4, 6, 2, 8, 5};
        arr = insertAt(arr, 3, 99);
        System.out.println(Arrays.toString(arr));
        // 输出: [3, 7, 1, 99, 9, 4, 6, 2, 8, 5]
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
fun insertAt(arr: MutableList<Int>, index: Int, value: Int) {
    // MutableList 的 add 方法内部完成移动和插入
    arr.add(index, value)
}

fun main() {
    val arr = mutableListOf(3, 7, 1, 9, 4, 6, 2, 8, 5)

    insertAt(arr, 3, 99)
    println(arr)
    // 输出: [3, 7, 1, 99, 9, 4, 6, 2, 8, 5]
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
package main

import "fmt"

// insertAt 在指定索引处插入元素
func insertAt(arr []int, index int, value int) []int {
    // 在 index 处切开，中间插入 value
    result := make([]int, 0, len(arr)+1)
    result = append(result, arr[:index]...)
    result = append(result, value)
    result = append(result, arr[index:]...)
    return result
}

func main() {
    arr := []int{3, 7, 1, 9, 4, 6, 2, 8, 5}

    arr = insertAt(arr, 3, 99)
    fmt.Println(arr)
    // 输出: [3 7 1 99 9 4 6 2 8 5]
}
```

</TabItem>
</Tabs>

:::warning 为什么插入是 O(n)？
在最坏情况下（在数组头部插入），需要移动所有 n 个元素，因此时间复杂度为 **O(n)**。在最好情况下（在数组末尾插入），无需移动，时间复杂度为 **O(1)**。平均而言，需要移动 n/2 个元素，仍然是 **O(n)**。
:::

---

## 删除操作 — O(n)

删除数组中指定位置的元素，需要将该位置之后的所有元素**向左移动**一位，填补空缺。

假设我们要删除索引 2 处的元素（值为 1）：

```mermaid
flowchart TD
    A["原数组: [3, 7, 1, 9, 4, 6, 2, 8, 5]"] --> B["删除索引 2 的元素（值为 1）"]
    B --> C["步骤1: 将索引 3~8 的元素全部左移一位"]
    C --> D["[3, 7, 9, 4, 6, 2, 8, 5, 5]"]
    D --> E["步骤2: 移除末尾多余元素"]
    E --> F["[3, 7, 9, 4, 6, 2, 8, 5]"]
    style B fill:#ef4444,color:#fff
    style F fill:#10b981,color:#fff
```

下面的可视化展示了删除索引 2 处元素的完整过程：

<ArrayVisualizer operation="delete" insertIndex={2} />

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
def delete_at(arr, index):
    """删除指定索引处的元素"""
    for i in range(index, len(arr) - 1):
        arr[i] = arr[i + 1]  # 从前往后，逐个左移
    arr.pop()  # 移除末尾多余元素

# 示例
arr = [3, 7, 1, 9, 4, 6, 2, 8, 5]
delete_at(arr, 2)
print(arr)  # 输出: [3, 7, 9, 4, 6, 2, 8, 5]

# 当然，Python 中更简洁的写法是：
del arr[2]
```

</TabItem>
<TabItem value="c" label="C">

```c
#include <stdio.h>

/* 删除指定索引处的元素，返回新长度 */
int delete_at(int arr[], int n, int index) {
    for (int i = index; i < n - 1; i++) {
        arr[i] = arr[i + 1];  /* 从前往后，逐个左移 */
    }
    return n - 1;
}

int main() {
    int arr[] = {3, 7, 1, 9, 4, 6, 2, 8, 5};
    int n = 9;

    n = delete_at(arr, n, 2);
    for (int i = 0; i < n; i++) {
        printf("%d ", arr[i]);
    }
    // 输出: 3 7 9 4 6 2 8 5
    return 0;
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
#include <iostream>
#include <vector>
using namespace std;

/* 删除指定索引处的元素 */
void delete_at(vector<int>& arr, int index) {
    arr.erase(arr.begin() + index);
}

int main() {
    vector<int> arr = {3, 7, 1, 9, 4, 6, 2, 8, 5};

    delete_at(arr, 2);
    for (int val : arr) {
        cout << val << " ";
    }
    // 输出: 3 7 9 4 6 2 8 5
    return 0;
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
/// 删除指定索引处的元素
fn delete_at(arr: &mut Vec<i32>, index: usize) {
    arr.remove(index);
}

fn main() {
    let mut arr = vec![3, 7, 1, 9, 4, 6, 2, 8, 5];

    delete_at(&mut arr, 2);
    println!("{:?}", arr);
    // 输出: [3, 7, 9, 4, 6, 2, 8, 5]
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
import java.util.Arrays;

public class ArrayDelete {
    /* 删除指定索引处的元素 */
    static int[] deleteAt(int[] arr, int index) {
        int[] newArr = new int[arr.length - 1];
        for (int i = 0, j = 0; i < arr.length; i++) {
            if (i != index) {
                newArr[j++] = arr[i];
            }
        }
        return newArr;
    }

    public static void main(String[] args) {
        int[] arr = {3, 7, 1, 9, 4, 6, 2, 8, 5};
        arr = deleteAt(arr, 2);
        System.out.println(Arrays.toString(arr));
        // 输出: [3, 7, 9, 4, 6, 2, 8, 5]
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
fun deleteAt(arr: MutableList<Int>, index: Int) {
    arr.removeAt(index)
}

fun main() {
    val arr = mutableListOf(3, 7, 1, 9, 4, 6, 2, 8, 5)

    deleteAt(arr, 2)
    println(arr)
    // 输出: [3, 7, 9, 4, 6, 2, 8, 5]
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
package main

import "fmt"

// deleteAt 删除指定索引处的元素
func deleteAt(arr []int, index int) []int {
    return append(arr[:index], arr[index+1:]...)
}

func main() {
    arr := []int{3, 7, 1, 9, 4, 6, 2, 8, 5}

    arr = deleteAt(arr, 2)
    fmt.Println(arr)
    // 输出: [3 7 9 4 6 2 8 5]
}
```

</TabItem>
</Tabs>

---

## 反转操作 — O(n)

数组反转是一个经典操作——将数组中所有元素的顺序颠倒。最常用的方法是**双指针法**：一个指针从头部出发，另一个从尾部出发，两个指针同时向中间移动，每一步交换两个指针所指的元素。

```mermaid
flowchart TD
    A["原始: [3, 7, 1, 9, 4, 6, 2, 8, 5]"] --> B["左指针 L=0, 右指针 R=8"]
    B --> C["交换 arr[0] 和 arr[8]: [5, 7, 1, 9, 4, 6, 2, 8, 3]"]
    C --> D["L=1, R=7: 交换 arr[1] 和 arr[7]"]
    D --> E["继续交换直到 L >= R"]
    E --> F["结果: [5, 8, 2, 6, 4, 9, 1, 7, 3]"]
    style A fill:#3b82f6,color:#fff
    style F fill:#10b981,color:#fff
```

下面的可视化展示了双指针反转的完整过程：

<ArrayVisualizer operation="reverse" />

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
def reverse_array(arr):
    """双指针法反转数组"""
    left, right = 0, len(arr) - 1
    while left < right:
        arr[left], arr[right] = arr[right], arr[left]  # 交换
        left += 1
        right -= 1

# 示例
arr = [3, 7, 1, 9, 4, 6, 2, 8, 5]
reverse_array(arr)
print(arr)  # 输出: [5, 8, 2, 6, 4, 9, 1, 7, 3]

# Python 中更简洁的写法：
arr.reverse()       # 原地反转
arr = arr[::-1]     # 切片反转（创建新数组）
```

</TabItem>
<TabItem value="c" label="C">

```c
#include <stdio.h>

/* 双指针法反转数组 */
void reverse_array(int arr[], int n) {
    int left = 0, right = n - 1;
    while (left < right) {
        int temp = arr[left];
        arr[left] = arr[right];
        arr[right] = temp;
        left++;
        right--;
    }
}

int main() {
    int arr[] = {3, 7, 1, 9, 4, 6, 2, 8, 5};
    int n = sizeof(arr) / sizeof(arr[0]);

    reverse_array(arr, n);
    for (int i = 0; i < n; i++) {
        printf("%d ", arr[i]);
    }
    // 输出: 5 8 2 6 4 9 1 7 3
    return 0;
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

/* 双指针法反转数组 */
void reverse_array(vector<int>& arr) {
    int left = 0, right = arr.size() - 1;
    while (left < right) {
        swap(arr[left], arr[right]);
        left++;
        right--;
    }
}

int main() {
    vector<int> arr = {3, 7, 1, 9, 4, 6, 2, 8, 5};

    reverse_array(arr);
    // 或者使用标准库: reverse(arr.begin(), arr.end());

    for (int val : arr) {
        cout << val << " ";
    }
    // 输出: 5 8 2 6 4 9 1 7 3
    return 0;
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
/// 双指针法反转数组
fn reverse_array(arr: &mut Vec<i32>) {
    let mut left: usize = 0;
    let mut right = arr.len() - 1;
    while left < right {
        arr.swap(left, right);
        left += 1;
        right -= 1;
    }
}

fn main() {
    let mut arr = vec![3, 7, 1, 9, 4, 6, 2, 8, 5];

    reverse_array(&mut arr);
    // 或者使用标准库: arr.reverse();

    println!("{:?}", arr);
    // 输出: [5, 8, 2, 6, 4, 9, 1, 7, 3]
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
import java.util.Arrays;

public class ArrayReverse {
    /* 双指针法反转数组 */
    static void reverseArray(int[] arr) {
        int left = 0, right = arr.length - 1;
        while (left < right) {
            int temp = arr[left];
            arr[left] = arr[right];
            arr[right] = temp;
            left++;
            right--;
        }
    }

    public static void main(String[] args) {
        int[] arr = {3, 7, 1, 9, 4, 6, 2, 8, 5};

        reverseArray(arr);
        System.out.println(Arrays.toString(arr));
        // 输出: [5, 8, 2, 6, 4, 9, 1, 7, 3]
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
fun reverseArray(arr: IntArray) {
    var left = 0
    var right = arr.size - 1
    while (left < right) {
        val temp = arr[left]
        arr[left] = arr[right]
        arr[right] = temp
        left++
        right--
    }
}

fun main() {
    val arr = intArrayOf(3, 7, 1, 9, 4, 6, 2, 8, 5)

    reverseArray(arr)
    // 或者使用标准库: arr.reverse()

    println(arr.toList())
    // 输出: [5, 8, 2, 6, 4, 9, 1, 7, 3]
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
package main

import "fmt"

// reverseArray 双指针法反转数组
func reverseArray(arr []int) {
    left, right := 0, len(arr)-1
    for left < right {
        arr[left], arr[right] = arr[right], arr[left]
        left++
        right--
    }
}

func main() {
    arr := []int{3, 7, 1, 9, 4, 6, 2, 8, 5}

    reverseArray(arr)
    fmt.Println(arr)
    // 输出: [5 8 2 6 4 9 1 7 3]
}
```

</TabItem>
</Tabs>

---

## 动态数组

前面我们提到，静态数组的大小在创建时就固定了，无法改变。这在实际开发中非常不方便——你可能一开始不知道需要存储多少数据。**动态数组**就是为了解决这个问题而诞生的。

### 静态数组 vs 动态数组

| 特性 | 静态数组 | 动态数组 |
|------|---------|---------|
| **大小** | 固定，编译时确定 | 可变，运行时自动调整 |
| **内存分配** | 栈上分配 | 堆上分配 |
| **扩容** | 不支持 | 自动扩容（通常翻倍） |
| **缩容** | 不支持 | 部分支持 |
| **代表** | C 语言原生数组 | C++ `vector`、Java `ArrayList`、Python `list`、Go `slice` |
| **访问** | O(1) | O(1) |
| **尾部插入** | O(1) | 均摊 O(1) |
| **中间插入** | O(n) | O(n) |
| **内存开销** | 低 | 略高（需存储容量等元信息） |

### 动态数组的扩容机制

当动态数组的元素数量达到当前容量时，它会进行**扩容**——分配一块更大的内存空间，将旧数据复制过去，然后释放旧内存。

常见的扩容策略是**倍增**：每次容量不足时，将容量扩大为原来的 2 倍。

```mermaid
flowchart TD
    A["容量 4，已存 4 个元素"] --> B{"需要插入第 5 个元素"}
    B --> C["容量不足！"]
    C --> D["分配新容量: 4 × 2 = 8"]
    D --> E["复制旧数据到新空间"]
    E --> F["释放旧内存"]
    F --> G["在新空间中插入元素"]
    style C fill:#ef4444,color:#fff
    style D fill:#3b82f6,color:#fff
    style G fill:#10b981,color:#fff
```

### 均摊时间复杂度

虽然单次扩容的代价是 O(n)，但如果我们**均摊**来看，每次插入的平均代价仍然是 O(1)。

假设有 n 次插入操作，其中触发了若干次扩容：

| 操作次数 | 本次代价 | 累计代价 |
|---------|---------|---------|
| 第 1 次插入 | 1（正常插入） | 1 |
| 第 2 次插入 | 1 | 2 |
| 第 3 次插入 | 1 | 3 |
| 第 4 次插入 | 1 + 4（触发扩容） | 8 |
| 第 5~8 次插入 | 各 1 | 12 |
| 第 9 次插入 | 1 + 8（触发扩容） | 21 |
| 第 10~16 次插入 | 各 1 | 28 |

n 次插入的总代价约为 3n，因此均摊每次插入的代价为 **O(1)**。

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
# Python 的 list 就是动态数组，底层自动扩容
arr = []

# 不断追加元素，Python 自动管理内存
for i in range(100):
    arr.append(i)

print(f"长度: {len(arr)}")       # 输出: 100
print(f"容量: {arr.__sizeof__()}")  # 实际分配的内存（字节数）
```

</TabItem>
<TabItem value="c" label="C">

```c
#include <stdio.h>
#include <stdlib.h>

/* 简易动态数组实现 */
typedef struct {
    int *data;      /* 数据指针 */
    int size;       /* 当前元素个数 */
    int capacity;   /* 当前容量 */
} DynamicArray;

DynamicArray* create_array(int capacity) {
    DynamicArray *arr = malloc(sizeof(DynamicArray));
    arr->data = malloc(sizeof(int) * capacity);
    arr->size = 0;
    arr->capacity = capacity;
    return arr;
}

void push_back(DynamicArray *arr, int value) {
    if (arr->size >= arr->capacity) {
        /* 容量翻倍 */
        arr->capacity *= 2;
        arr->data = realloc(arr->data, sizeof(int) * arr->capacity);
    }
    arr->data[arr->size++] = value;
}

void free_array(DynamicArray *arr) {
    free(arr->data);
    free(arr);
}

int main() {
    DynamicArray *arr = create_array(4);

    for (int i = 0; i < 20; i++) {
        push_back(arr, i);
    }
    printf("size=%d, capacity=%d\n", arr->size, arr->capacity);
    // 输出: size=20, capacity=32

    free_array(arr);
    return 0;
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> arr;

    // 不断追加元素，vector 自动管理内存
    for (int i = 0; i < 100; i++) {
        arr.push_back(i);
    }

    cout << "size: " << arr.size() << endl;       // 输出: 100
    cout << "capacity: " << arr.capacity() << endl; // 实际分配的容量

    return 0;
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
fn main() {
    let mut arr: Vec<i32> = Vec::new();

    // 不断追加元素，Vec 自动管理内存
    for i in 0..100 {
        arr.push(i);
    }

    println!("len: {}", arr.len());       // 输出: 100
    println!("capacity: {}", arr.capacity()); // 实际分配的容量
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
import java.util.ArrayList;

public class DynamicArrayDemo {
    public static void main(String[] args) {
        ArrayList<Integer> arr = new ArrayList<>();

        // 不断追加元素，ArrayList 自动管理内存
        for (int i = 0; i < 100; i++) {
            arr.add(i);
        }

        System.out.println("size: " + arr.size());  // 输出: 100

        // ArrayList 默认初始容量为 10，每次扩容为原来的 1.5 倍
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
fun main() {
    val arr = mutableListOf<Int>()

    // 不断追加元素，底层 ArrayList 自动管理内存
    for (i in 0 until 100) {
        arr.add(i)
    }

    println("size: ${arr.size}")  // 输出: 100
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
package main

import "fmt"

func main() {
    var arr []int

    // 不断追加元素，slice 自动扩容
    for i := 0; i < 100; i++ {
        arr = append(arr, i)
    }

    fmt.Println("len:", len(arr))    // 输出: 100
    fmt.Println("cap:", cap(arr))    // 实际分配的容量
}
```

</TabItem>
</Tabs>

---

## 复杂度总结

下表总结了数组各种操作的时间和空间复杂度：

### 时间复杂度

| 操作 | 平均 | 最坏 | 说明 |
|------|------|------|------|
| **按索引访问** | O(1) | O(1) | 通过地址公式直接计算 |
| **线性搜索** | O(n) | O(n) | 最好情况 O(1) |
| **二分搜索**（有序数组） | O(log n) | O(log n) | 仅适用于有序数组 |
| **尾部插入** | O(1) | O(n) | 动态数组扩容时最坏为 O(n)，均摊 O(1) |
| **中间/头部插入** | O(n) | O(n) | 需要移动后续所有元素 |
| **尾部删除** | O(1) | O(1) | 无需移动元素 |
| **中间/头部删除** | O(n) | O(n) | 需要移动后续所有元素 |
| **反转** | O(n) | O(n) | 双指针遍历一半数组 |

### 空间复杂度

| 场景 | 空间复杂度 | 说明 |
|------|-----------|------|
| 存储 n 个元素 | O(n) | 数组本身占用的内存 |
| 原地操作（如反转） | O(1) | 不需要额外空间 |
| 创建副本 | O(n) | 如切片反转创建新数组 |

---

## 什么时候使用数组？

### 数组适合的场景

- **频繁随机访问**：需要经常通过索引读取或修改元素（如缓存、查找表）
- **数据量已知**：提前知道要存储多少数据
- **尾部操作为主**：主要在数组末尾添加或删除元素
- **需要缓存友好**：连续内存对 CPU 缓存非常友好，遍历速度快
- **实现其他数据结构**：栈、队列、哈希表、堆等底层都可以用数组实现

### 数组不适合的场景

- **频繁在中间插入/删除**：每次操作都是 O(n)，此时链表更合适
- **数据量变化大且不可预知**：静态数组无法扩容，动态数组扩容有额外开销
- **需要存储不同类型的数据**：数组要求所有元素类型相同

### 常见编程语言中的数组/动态数组

| 语言 | 静态数组 | 动态数组 |
|------|---------|---------|
| Python | — | `list`（底层动态数组） |
| C | `int arr[10]` | 需手动实现（`malloc` + `realloc`） |
| C++ | `int arr[10]` | `std::vector` |
| Rust | `[i32; 10]` | `Vec<i32>` |
| Java | `int[] arr` | `ArrayList` |
| Kotlin | `IntArray(10)` | `MutableList` |
| Go | `[10]int` | `[]int`（slice） |

---

## 练习题

:::tip 动手实践
数据结构的学习不能只看不练！请尝试完成以下练习题，巩固对数组的理解。
:::

### 练习 1：两数之和（Easy）

> 给定一个整数数组 `nums` 和一个目标值 `target`，找出数组中和为目标值的两个数的索引。

**提示**：可以使用暴力双重循环 O(n^2)，也可以用哈希表优化到 O(n)。

```
输入: nums = [2, 7, 11, 15], target = 9
输出: [0, 1]  （因为 nums[0] + nums[1] = 2 + 7 = 9）
```

### 练习 2：移除元素（Easy）

> 给定一个数组 `nums` 和一个值 `val`，**原地**移除所有等于 `val` 的元素，返回新数组的长度。要求不使用额外的数组空间。

**提示**：使用双指针法——一个慢指针记录写入位置，一个快指针遍历数组。

```
输入: nums = [3, 2, 2, 3], val = 3
输出: 2, nums 的前两个元素变为 [2, 2]
```

### 练习 3：合并两个有序数组（Easy）

> 给定两个有序数组 `nums1` 和 `nums2`，将 `nums2` 合并到 `nums1` 中，使合并后的数组仍然有序。`nums1` 有足够的空间存放 `nums2` 的元素。

**提示**：从后往前填充，避免覆盖未处理的元素。

```
输入: nums1 = [1,2,3,0,0,0], m=3, nums2 = [2,5,6], n=3
输出: [1,2,2,3,5,6]
```

### 练习 4：最大子数组和（Medium）

> 给定一个整数数组 `nums`，找到一个具有最大和的连续子数组（至少包含一个元素），返回其最大和。

**提示**：使用 Kadane 算法——维护一个当前和，如果当前和小于 0 则重新开始。

```
输入: nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]
输出: 6  （子数组 [4, -1, 2, 1] 的和最大）
```

### 练习 5：旋转数组（Medium）

> 将数组中的元素向右移动 `k` 步。要求使用 O(1) 额外空间。

**提示**：三次翻转法——先整体翻转，再分别翻转前 k 个和后 n-k 个。

```
输入: nums = [1,2,3,4,5,6,7], k = 3
输出: [5,6,7,1,2,3,4]
```

---

:::info 下一章预告
数组是最基础的数据结构，理解了数组的内存模型和操作复杂度后，我们将进入**链表**的学习。链表与数组互补——它在插入和删除操作上更高效，但在随机访问上较慢。理解两者的优缺点，是选择合适数据结构的关键。
:::

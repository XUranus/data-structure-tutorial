---
title: 搜索算法
sidebar_position: 9
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# 第九章：搜索算法

搜索是计算机科学中最基本的操作之一。无论是从通讯录中查找联系人、在数据库中检索记录，还是在互联网上搜索信息，搜索无处不在。本章将介绍 5 种经典的搜索算法，从最简单的线性搜索到高效的哈希搜索，帮助你理解不同场景下应该选择哪种搜索策略。

## 搜索算法全景图

```mermaid
graph TD
    A[搜索算法] --> B[顺序查找]
    A --> C[范围缩小查找]
    A --> D[哈希查找]
    B --> E["线性搜索 O(n)"]
    C --> F["二分搜索 O(log n)"]
    C --> G["插值搜索 O(log log n)"]
    C --> H["指数搜索 O(log n)"]
    D --> I["哈希搜索 O(1)"]
```

---

## 线性搜索（Linear Search）

线性搜索是最简单、最直观的搜索算法。它的核心思想是：**从数组的第一个元素开始，逐个检查每个元素，直到找到目标值或遍历完整个数组**。

想象你在图书馆的书架上找一本书，你从第一本书开始一本一本地看，直到找到你要的那本——这就是线性搜索。

### 算法原理

线性搜索的工作流程非常简单：

1. 从数组的第一个元素开始，将其与目标值比较
2. 如果当前元素等于目标值，返回该元素的索引
3. 如果当前元素不等于目标值，移动到下一个元素
4. 如果遍历完整个数组仍未找到目标值，返回 -1（表示未找到）

```mermaid
flowchart TD
    A[开始] --> B[设置索引 i = 0]
    B --> C{i < 数组长度?}
    C -->|是| D{"arr[i] == 目标值?"}
    D -->|是| E[返回 i，找到目标]
    D -->|否| F[i = i + 1]
    F --> C
    C -->|否| G[返回 -1，未找到]
```

线性搜索的最大优点是**不需要数组有序**，适用于任何数据结构（数组、链表等）。但它的缺点也很明显：在最坏情况下需要遍历整个数组，时间复杂度为 O(n)。

### 复杂度分析

| 指标 | 复杂度 | 说明 |
|------|--------|------|
| 最佳时间复杂度 | O(1) | 目标值恰好是第一个元素 |
| 平均时间复杂度 | O(n) | 平均需要检查 n/2 个元素 |
| 最坏时间复杂度 | O(n) | 目标值在最后一个位置或不存在 |
| 空间复杂度 | O(1) | 不需要额外空间 |

### 代码实现

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
def linear_search(arr, target):
    for i in range(len(arr)):
        if arr[i] == target:
            return i
    return -1

# 测试
data = [10, 23, 45, 70, 11, 15]
target = 70
result = linear_search(data, target)
if result != -1:
    print(f"在索引 {result} 找到元素 {target}")
else:
    print(f"未找到元素 {target}")
```

</TabItem>
<TabItem value="c" label="C">

```c
#include <stdio.h>

int linearSearch(int arr[], int n, int target) {
    for (int i = 0; i < n; i++) {
        if (arr[i] == target) {
            return i;
        }
    }
    return -1;
}

int main() {
    int arr[] = {10, 23, 45, 70, 11, 15};
    int n = sizeof(arr) / sizeof(arr[0]);
    int target = 70;
    int result = linearSearch(arr, n, target);
    if (result != -1) {
        printf("在索引 %d 找到元素 %d\n", result, target);
    } else {
        printf("未找到元素 %d\n", target);
    }
    return 0;
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
#include <iostream>
#include <vector>
using namespace std;

int linearSearch(const vector<int>& arr, int target) {
    for (int i = 0; i < arr.size(); i++) {
        if (arr[i] == target) {
            return i;
        }
    }
    return -1;
}

int main() {
    vector<int> data = {10, 23, 45, 70, 11, 15};
    int target = 70;
    int result = linearSearch(data, target);
    if (result != -1) {
        cout << "在索引 " << result << " 找到元素 " << target << endl;
    } else {
        cout << "未找到元素 " << target << endl;
    }
    return 0;
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
fn linear_search(arr: &[i32], target: i32) -> Option<usize> {
    for (i, &val) in arr.iter().enumerate() {
        if val == target {
            return Some(i);
        }
    }
    None
}

fn main() {
    let data = [10, 23, 45, 70, 11, 15];
    let target = 70;
    match linear_search(&data, target) {
        Some(i) => println!("在索引 {} 找到元素 {}", i, target),
        None => println!("未找到元素 {}", target),
    }
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
public class LinearSearch {
    public static int linearSearch(int[] arr, int target) {
        for (int i = 0; i < arr.length; i++) {
            if (arr[i] == target) {
                return i;
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] data = {10, 23, 45, 70, 11, 15};
        int target = 70;
        int result = linearSearch(data, target);
        if (result != -1) {
            System.out.println("在索引 " + result + " 找到元素 " + target);
        } else {
            System.out.println("未找到元素 " + target);
        }
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
fun linearSearch(arr: IntArray, target: Int): Int {
    for (i in arr.indices) {
        if (arr[i] == target) {
            return i
        }
    }
    return -1
}

fun main() {
    val data = intArrayOf(10, 23, 45, 70, 11, 15)
    val target = 70
    val result = linearSearch(data, target)
    if (result != -1) {
        println("在索引 $result 找到元素 $target")
    } else {
        println("未找到元素 $target")
    }
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
package main

import "fmt"

func linearSearch(arr []int, target int) int {
    for i, v := range arr {
        if v == target {
            return i
        }
    }
    return -1
}

func main() {
    data := []int{10, 23, 45, 70, 11, 15}
    target := 70
    result := linearSearch(data, target)
    if result != -1 {
        fmt.Printf("在索引 %d 找到元素 %d\n", result, target)
    } else {
        fmt.Printf("未找到元素 %d\n", target)
    }
}
```

</TabItem>
</Tabs>

### 适用场景

- **数据量小**：当数组元素数量较少时，线性搜索的简单性是优势
- **无序数据**：数据未排序时，线性搜索是唯一的选择
- **单次查找**：如果只需要查找一次，排序后再二分搜索反而更慢
- **链表搜索**：链表不支持随机访问，只能使用线性搜索

---

## 二分搜索（Binary Search）

二分搜索（又称折半搜索）是一种高效的搜索算法，要求数组**已经排序**。它的核心思想是：**每次比较中间元素，将搜索范围缩小一半**，直到找到目标值或搜索范围为空。

### 算法原理

二分搜索利用了"有序"这个关键特性。想象你在猜一个 1 到 100 之间的数字，每次猜中间值，对方告诉你大了还是小了——这就是二分搜索的思路。

```mermaid
flowchart TD
    A[开始: left=0, right=n-1] --> B{left <= right?}
    B -->|否| C[返回 -1，未找到]
    B -->|是| D[计算 mid = left + right-left / 2]
    D --> E{"arr[mid] == target?"}
    E -->|是| F[返回 mid，找到目标]
    E -->|否| G{"arr[mid] < target?"}
    G -->|是| H[left = mid + 1，搜索右半]
    G -->|否| I[right = mid - 1，搜索左半]
    H --> B
    I --> B
```

以在 `[2, 5, 8, 12, 16, 23, 38, 56, 72, 91]` 中搜索 `23` 为例：

| 步骤 | left | right | mid | arr[mid] | 比较结果 |
|------|------|-------|-----|----------|---------|
| 1 | 0 | 9 | 4 | 16 | 16 < 23，搜索右半 |
| 2 | 5 | 9 | 7 | 56 | 56 > 23，搜索左半 |
| 3 | 5 | 6 | 5 | 23 | 找到目标！ |

只需 3 步就找到了目标值，而线性搜索需要 6 步。

### 复杂度分析

| 指标 | 复杂度 | 说明 |
|------|--------|------|
| 最佳时间复杂度 | O(1) | 目标值恰好在中间 |
| 平均时间复杂度 | O(log n) | 每次将搜索范围减半 |
| 最坏时间复杂度 | O(log n) | 搜索到只剩一个元素 |
| 空间复杂度 | O(1) | 迭代版本只使用常数空间 |

### 代码实现——迭代版本

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
def binary_search(arr, target):
    left, right = 0, len(arr) - 1
    while left <= right:
        mid = left + (right - left) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1

# 测试
data = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]
target = 23
result = binary_search(data, target)
if result != -1:
    print(f"在索引 {result} 找到元素 {target}")
else:
    print(f"未找到元素 {target}")
```

</TabItem>
<TabItem value="c" label="C">

```c
#include <stdio.h>

int binarySearch(int arr[], int n, int target) {
    int left = 0, right = n - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (arr[mid] == target) return mid;
        else if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}

int main() {
    int arr[] = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};
    int n = sizeof(arr) / sizeof(arr[0]);
    int target = 23;
    int result = binarySearch(arr, n, target);
    if (result != -1) {
        printf("在索引 %d 找到元素 %d\n", result, target);
    } else {
        printf("未找到元素 %d\n", target);
    }
    return 0;
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
#include <iostream>
#include <vector>
using namespace std;

int binarySearch(const vector<int>& arr, int target) {
    int left = 0, right = arr.size() - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (arr[mid] == target) return mid;
        else if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}

int main() {
    vector<int> data = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};
    int target = 23;
    int result = binarySearch(data, target);
    if (result != -1) {
        cout << "在索引 " << result << " 找到元素 " << target << endl;
    } else {
        cout << "未找到元素 " << target << endl;
    }
    return 0;
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
fn binary_search(arr: &[i32], target: i32) -> Option<usize> {
    let (mut left, mut right) = (0, arr.len() as i32 - 1);
    while left <= right {
        let mid = left + (right - left) / 2;
        let mid_idx = mid as usize;
        if arr[mid_idx] == target {
            return Some(mid_idx);
        } else if arr[mid_idx] < target {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    None
}

fn main() {
    let data = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91];
    let target = 23;
    match binary_search(&data, target) {
        Some(i) => println!("在索引 {} 找到元素 {}", i, target),
        None => println!("未找到元素 {}", target),
    }
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
public class BinarySearch {
    public static int binarySearch(int[] arr, int target) {
        int left = 0, right = arr.length - 1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (arr[mid] == target) return mid;
            else if (arr[mid] < target) left = mid + 1;
            else right = mid - 1;
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] data = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};
        int target = 23;
        int result = binarySearch(data, target);
        if (result != -1) {
            System.out.println("在索引 " + result + " 找到元素 " + target);
        } else {
            System.out.println("未找到元素 " + target);
        }
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
fun binarySearch(arr: IntArray, target: Int): Int {
    var left = 0
    var right = arr.size - 1
    while (left <= right) {
        val mid = left + (right - left) / 2
        when {
            arr[mid] == target -> return mid
            arr[mid] < target -> left = mid + 1
            else -> right = mid - 1
        }
    }
    return -1
}

fun main() {
    val data = intArrayOf(2, 5, 8, 12, 16, 23, 38, 56, 72, 91)
    val target = 23
    val result = binarySearch(data, target)
    if (result != -1) {
        println("在索引 $result 找到元素 $target")
    } else {
        println("未找到元素 $target")
    }
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
package main

import "fmt"

func binarySearch(arr []int, target int) int {
    left, right := 0, len(arr)-1
    for left <= right {
        mid := left + (right-left)/2
        if arr[mid] == target {
            return mid
        } else if arr[mid] < target {
            left = mid + 1
        } else {
            right = mid - 1
        }
    }
    return -1
}

func main() {
    data := []int{2, 5, 8, 12, 16, 23, 38, 56, 72, 91}
    target := 23
    result := binarySearch(data, target)
    if result != -1 {
        fmt.Printf("在索引 %d 找到元素 %d\n", result, target)
    } else {
        fmt.Printf("未找到元素 %d\n", target)
    }
}
```

</TabItem>
</Tabs>

### 代码实现——递归版本

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
def binary_search_recursive(arr, target, left, right):
    if left > right:
        return -1
    mid = left + (right - left) // 2
    if arr[mid] == target:
        return mid
    elif arr[mid] < target:
        return binary_search_recursive(arr, target, mid + 1, right)
    else:
        return binary_search_recursive(arr, target, left, mid - 1)

data = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]
result = binary_search_recursive(data, 23, 0, len(data) - 1)
print(f"递归二分搜索结果: 索引 {result}")
```

</TabItem>
<TabItem value="c" label="C">

```c
#include <stdio.h>

int binarySearchRecursive(int arr[], int target, int left, int right) {
    if (left > right) return -1;
    int mid = left + (right - left) / 2;
    if (arr[mid] == target) return mid;
    if (arr[mid] < target) return binarySearchRecursive(arr, target, mid + 1, right);
    return binarySearchRecursive(arr, target, left, mid - 1);
}

int main() {
    int arr[] = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};
    int n = sizeof(arr) / sizeof(arr[0]);
    int result = binarySearchRecursive(arr, 23, 0, n - 1);
    printf("递归二分搜索结果: 索引 %d\n", result);
    return 0;
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
#include <iostream>
#include <vector>
using namespace std;

int binarySearchRecursive(const vector<int>& arr, int target, int left, int right) {
    if (left > right) return -1;
    int mid = left + (right - left) / 2;
    if (arr[mid] == target) return mid;
    if (arr[mid] < target) return binarySearchRecursive(arr, target, mid + 1, right);
    return binarySearchRecursive(arr, target, left, mid - 1);
}

int main() {
    vector<int> data = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};
    int result = binarySearchRecursive(data, 23, 0, data.size() - 1);
    cout << "递归二分搜索结果: 索引 " << result << endl;
    return 0;
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
fn binary_search_recursive(arr: &[i32], target: i32, left: i32, right: i32) -> i32 {
    if left > right { return -1; }
    let mid = left + (right - left) / 2;
    let mid_idx = mid as usize;
    if arr[mid_idx] == target { return mid; }
    if arr[mid_idx] < target {
        binary_search_recursive(arr, target, mid + 1, right)
    } else {
        binary_search_recursive(arr, target, left, mid - 1)
    }
}

fn main() {
    let data = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91];
    let result = binary_search_recursive(&data, 23, 0, 9);
    println!("递归二分搜索结果: 索引 {}", result);
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
public class BinarySearchRecursive {
    public static int binarySearch(int[] arr, int target, int left, int right) {
        if (left > right) return -1;
        int mid = left + (right - left) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) return binarySearch(arr, target, mid + 1, right);
        return binarySearch(arr, target, left, mid - 1);
    }

    public static void main(String[] args) {
        int[] data = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};
        int result = binarySearch(data, 23, 0, data.length - 1);
        System.out.println("递归二分搜索结果: 索引 " + result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
fun binarySearchRecursive(arr: IntArray, target: Int, left: Int, right: Int): Int {
    if (left > right) return -1
    val mid = left + (right - left) / 2
    return when {
        arr[mid] == target -> mid
        arr[mid] < target -> binarySearchRecursive(arr, target, mid + 1, right)
        else -> binarySearchRecursive(arr, target, left, mid - 1)
    }
}

fun main() {
    val data = intArrayOf(2, 5, 8, 12, 16, 23, 38, 56, 72, 91)
    val result = binarySearchRecursive(data, 23, 0, data.size - 1)
    println("递归二分搜索结果: 索引 $result")
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
package main

import "fmt"

func binarySearchRecursive(arr []int, target, left, right int) int {
    if left > right {
        return -1
    }
    mid := left + (right-left)/2
    if arr[mid] == target {
        return mid
    } else if arr[mid] < target {
        return binarySearchRecursive(arr, target, mid+1, right)
    }
    return binarySearchRecursive(arr, target, left, mid-1)
}

func main() {
    data := []int{2, 5, 8, 12, 16, 23, 38, 56, 72, 91}
    result := binarySearchRecursive(data, 23, 0, len(data)-1)
    fmt.Printf("递归二分搜索结果: 索引 %d\n", result)
}
```

</TabItem>
</Tabs>

### 适用场景

- **有序数组**：二分搜索的前提条件是数组已排序
- **频繁搜索**：如果需要多次搜索同一份数据，先排序再二分搜索比多次线性搜索更快
- **大规模数据**：当数据量很大时，O(log n) 的优势非常明显——10 亿个元素只需约 30 次比较

---

## 插值搜索（Interpolation Search）

插值搜索是二分搜索的改进版本。它不是简单地取中间位置，而是根据目标值与数组边界值的关系，**估算目标值可能所在的位置**。

### 算法原理

想象你在查字典。如果要查 "apple"，你不会从字典中间开始翻，而是直接翻到前面 "a" 开头的部分。插值搜索就是这个思路：根据目标值的大小估算它在数组中的大致位置。

估算公式为：

```
pos = left + (target - arr[left]) * (right - left) / (arr[right] - arr[left])
```

这个公式本质上是**线性插值**：假设数据均匀分布，根据目标值在最小值和最大值之间的比例来估算位置。

```mermaid
flowchart TD
    A[开始: left=0, right=n-1] --> B{数据有效且目标在范围内?}
    B -->|否| C[返回 -1]
    B -->|是| D["计算插值位置 pos"]
    D --> E{"arr[pos] == target?"}
    E -->|是| F[返回 pos]
    E -->|否| G{"arr[pos] < target?"}
    G -->|是| H[left = pos + 1]
    G -->|否| I[right = pos - 1]
    H --> B
    I --> B
```

### 复杂度分析

| 指标 | 复杂度 | 说明 |
|------|--------|------|
| 最佳时间复杂度 | O(1) | 目标值恰好在估算位置 |
| 平均时间复杂度 | O(log log n) | 数据均匀分布时 |
| 最坏时间复杂度 | O(n) | 数据分布极不均匀时退化为线性搜索 |
| 空间复杂度 | O(1) | 只使用常数空间 |

### 代码实现

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
def interpolation_search(arr, target):
    left, right = 0, len(arr) - 1
    while left <= right and arr[left] <= target <= arr[right]:
        if arr[left] == arr[right]:
            if arr[left] == target:
                return left
            break
        pos = left + (target - arr[left]) * (right - left) // (arr[right] - arr[left])
        if arr[pos] == target:
            return pos
        elif arr[pos] < target:
            left = pos + 1
        else:
            right = pos - 1
    return -1

# 测试：均匀分布的数据
data = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
target = 70
result = interpolation_search(data, target)
if result != -1:
    print(f"在索引 {result} 找到元素 {target}")
else:
    print(f"未找到元素 {target}")
```

</TabItem>
<TabItem value="c" label="C">

```c
#include <stdio.h>

int interpolationSearch(int arr[], int n, int target) {
    int left = 0, right = n - 1;
    while (left <= right && arr[left] <= target && target <= arr[right]) {
        if (arr[left] == arr[right]) {
            if (arr[left] == target) return left;
            break;
        }
        int pos = left + (double)(target - arr[left]) * (right - left) / (arr[right] - arr[left]);
        if (arr[pos] == target) return pos;
        if (arr[pos] < target) left = pos + 1;
        else right = pos - 1;
    }
    return -1;
}

int main() {
    int arr[] = {10, 20, 30, 40, 50, 60, 70, 80, 90, 100};
    int n = sizeof(arr) / sizeof(arr[0]);
    int target = 70;
    int result = interpolationSearch(arr, n, target);
    if (result != -1) printf("在索引 %d 找到元素 %d\n", result, target);
    else printf("未找到元素 %d\n", target);
    return 0;
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
#include <iostream>
#include <vector>
using namespace std;

int interpolationSearch(const vector<int>& arr, int target) {
    int left = 0, right = arr.size() - 1;
    while (left <= right && arr[left] <= target && target <= arr[right]) {
        if (arr[left] == arr[right]) {
            if (arr[left] == target) return left;
            break;
        }
        int pos = left + (double)(target - arr[left]) * (right - left) / (arr[right] - arr[left]);
        if (arr[pos] == target) return pos;
        if (arr[pos] < target) left = pos + 1;
        else right = pos - 1;
    }
    return -1;
}

int main() {
    vector<int> data = {10, 20, 30, 40, 50, 60, 70, 80, 90, 100};
    int target = 70;
    int result = interpolationSearch(data, target);
    if (result != -1) cout << "在索引 " << result << " 找到元素 " << target << endl;
    else cout << "未找到元素 " << target << endl;
    return 0;
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
fn interpolation_search(arr: &[i32], target: i32) -> Option<usize> {
    let (mut left, mut right) = (0, arr.len() as i32 - 1);
    while left <= right && arr[left as usize] <= target && target <= arr[right as usize] {
        if arr[left as usize] == arr[right as usize] {
            if arr[left as usize] == target { return Some(left as usize); }
            break;
        }
        let pos = left + (target - arr[left as usize]) as i32 * (right - left) / (arr[right as usize] - arr[left as usize]);
        let pos_idx = pos as usize;
        if arr[pos_idx] == target { return Some(pos_idx); }
        if arr[pos_idx] < target { left = pos + 1; }
        else { right = pos - 1; }
    }
    None
}

fn main() {
    let data = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
    let target = 70;
    match interpolation_search(&data, target) {
        Some(i) => println!("在索引 {} 找到元素 {}", i, target),
        None => println!("未找到元素 {}", target),
    }
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
public class InterpolationSearch {
    public static int interpolationSearch(int[] arr, int target) {
        int left = 0, right = arr.length - 1;
        while (left <= right && arr[left] <= target && target <= arr[right]) {
            if (arr[left] == arr[right]) {
                if (arr[left] == target) return left;
                break;
            }
            int pos = left + (target - arr[left]) * (right - left) / (arr[right] - arr[left]);
            if (arr[pos] == target) return pos;
            if (arr[pos] < target) left = pos + 1;
            else right = pos - 1;
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] data = {10, 20, 30, 40, 50, 60, 70, 80, 90, 100};
        int target = 70;
        int result = interpolationSearch(data, target);
        if (result != -1) System.out.println("在索引 " + result + " 找到元素 " + target);
        else System.out.println("未找到元素 " + target);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
fun interpolationSearch(arr: IntArray, target: Int): Int {
    var left = 0
    var right = arr.size - 1
    while (left <= right && arr[left] <= target && target <= arr[right]) {
        if (arr[left] == arr[right]) {
            if (arr[left] == target) return left
            break
        }
        val pos = left + (target - arr[left]) * (right - left) / (arr[right] - arr[left])
        when {
            arr[pos] == target -> return pos
            arr[pos] < target -> left = pos + 1
            else -> right = pos - 1
        }
    }
    return -1
}

fun main() {
    val data = intArrayOf(10, 20, 30, 40, 50, 60, 70, 80, 90, 100)
    val target = 70
    val result = interpolationSearch(data, target)
    if (result != -1) println("在索引 $result 找到元素 $target")
    else println("未找到元素 $target")
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
package main

import "fmt"

func interpolationSearch(arr []int, target int) int {
    left, right := 0, len(arr)-1
    for left <= right && arr[left] <= target && target <= arr[right] {
        if arr[left] == arr[right] {
            if arr[left] == target { return left }
            break
        }
        pos := left + (target-arr[left])*(right-left)/(arr[right]-arr[left])
        if arr[pos] == target { return pos }
        if arr[pos] < target { left = pos + 1 } else { right = pos - 1 }
    }
    return -1
}

func main() {
    data := []int{10, 20, 30, 40, 50, 60, 70, 80, 90, 100}
    target := 70
    result := interpolationSearch(data, target)
    if result != -1 { fmt.Printf("在索引 %d 找到元素 %d\n", result, target) }
    else { fmt.Printf("未找到元素 %d\n", target) }
}
```

</TabItem>
</Tabs>

### 适用场景

- **均匀分布数据**：数据分布越均匀，插值搜索的效率越高
- **大规模均匀数据**：对于均匀分布的大规模数据，插值搜索比二分搜索更快
- **不适用于**：数据分布极不均匀时，性能可能退化为 O(n)

---

## 指数搜索（Exponential Search）

指数搜索结合了线性搜索和二分搜索的优点。它先用指数级的步长找到目标值所在的范围，然后在该范围内进行二分搜索。

### 算法原理

指数搜索的步骤：

1. 从索引 1 开始，每次将范围翻倍（1, 2, 4, 8, 16, ...）
2. 找到第一个大于目标值的位置 `bound`
3. 在区间 `[bound/2, min(bound, n-1)]` 内进行二分搜索

```mermaid
flowchart TD
    A[开始] --> B[设置 bound = 1]
    B --> C{"bound < n 且 arr[bound] < target?"}
    C -->|是| D[bound = bound * 2]
    D --> C
    C -->|否| E["在 [bound/2, min(bound, n-1)] 内二分搜索"]
    E --> F[返回结果]
```

这种策略特别适合**不知道数组大小**或者**目标值靠近数组开头**的场景。

### 复杂度分析

| 指标 | 复杂度 | 说明 |
|------|--------|------|
| 最佳时间复杂度 | O(1) | 目标值在第一个位置 |
| 平均时间复杂度 | O(log n) | 找到范围后二分搜索 |
| 最坏时间复杂度 | O(log n) | 最多 2*log n 次比较 |
| 空间复杂度 | O(1) | 只使用常数空间 |

### 代码实现

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
def exponential_search(arr, target):
    n = len(arr)
    if arr[0] == target:
        return 0
    bound = 1
    while bound < n and arr[bound] <= target:
        bound *= 2
    # 在 [bound//2, min(bound, n-1)] 内二分搜索
    left = bound // 2
    right = min(bound, n - 1)
    while left <= right:
        mid = left + (right - left) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1

data = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]
target = 23
result = exponential_search(data, target)
print(f"指数搜索结果: 索引 {result}")
```

</TabItem>
<TabItem value="c" label="C">

```c
#include <stdio.h>

int exponentialSearch(int arr[], int n, int target) {
    if (arr[0] == target) return 0;
    int bound = 1;
    while (bound < n && arr[bound] <= target) bound *= 2;
    int left = bound / 2;
    int right = bound < n ? bound : n - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}

int main() {
    int arr[] = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};
    int n = sizeof(arr) / sizeof(arr[0]);
    int result = exponentialSearch(arr, n, 23);
    printf("指数搜索结果: 索引 %d\n", result);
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

int exponentialSearch(const vector<int>& arr, int target) {
    int n = arr.size();
    if (arr[0] == target) return 0;
    int bound = 1;
    while (bound < n && arr[bound] <= target) bound *= 2;
    int left = bound / 2;
    int right = min(bound, n - 1);
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}

int main() {
    vector<int> data = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};
    int result = exponentialSearch(data, 23);
    cout << "指数搜索结果: 索引 " << result << endl;
    return 0;
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
fn exponential_search(arr: &[i32], target: i32) -> Option<usize> {
    let n = arr.len();
    if arr[0] == target { return Some(0); }
    let mut bound = 1;
    while bound < n && arr[bound] <= target { bound *= 2; }
    let left = bound / 2;
    let right = if bound < n { bound } else { n - 1 };
    let (mut l, mut r) = (left as i32, right as i32);
    while l <= r {
        let mid = l + (r - l) / 2;
        let mid_idx = mid as usize;
        if arr[mid_idx] == target { return Some(mid_idx); }
        if arr[mid_idx] < target { l = mid + 1; } else { r = mid - 1; }
    }
    None
}

fn main() {
    let data = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91];
    match exponential_search(&data, 23) {
        Some(i) => println!("指数搜索结果: 索引 {}", i),
        None => println!("未找到"),
    }
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
public class ExponentialSearch {
    public static int exponentialSearch(int[] arr, int target) {
        if (arr[0] == target) return 0;
        int bound = 1;
        while (bound < arr.length && arr[bound] <= target) bound *= 2;
        int left = bound / 2;
        int right = Math.min(bound, arr.length - 1);
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (arr[mid] == target) return mid;
            if (arr[mid] < target) left = mid + 1;
            else right = mid - 1;
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] data = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};
        int result = exponentialSearch(data, 23);
        System.out.println("指数搜索结果: 索引 " + result);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
fun exponentialSearch(arr: IntArray, target: Int): Int {
    if (arr[0] == target) return 0
    var bound = 1
    while (bound < arr.size && arr[bound] <= target) bound *= 2
    val left = bound / 2
    val right = minOf(bound, arr.size - 1)
    var l = left
    var r = right
    while (l <= r) {
        val mid = l + (r - l) / 2
        when {
            arr[mid] == target -> return mid
            arr[mid] < target -> l = mid + 1
            else -> r = mid - 1
        }
    }
    return -1
}

fun main() {
    val data = intArrayOf(2, 5, 8, 12, 16, 23, 38, 56, 72, 91)
    val result = exponentialSearch(data, 23)
    println("指数搜索结果: 索引 $result")
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
package main

import "fmt"

func exponentialSearch(arr []int, target int) int {
    if arr[0] == target { return 0 }
    bound := 1
    for bound < len(arr) && arr[bound] <= target { bound *= 2 }
    left := bound / 2
    right := bound
    if right >= len(arr) { right = len(arr) - 1 }
    for left <= right {
        mid := left + (right-left)/2
        if arr[mid] == target { return mid }
        if arr[mid] < target { left = mid + 1 } else { right = mid - 1 }
    }
    return -1
}

func main() {
    data := []int{2, 5, 8, 12, 16, 23, 38, 56, 72, 91}
    result := exponentialSearch(data, 23)
    fmt.Printf("指数搜索结果: 索引 %d\n", result)
}
```

</TabItem>
</Tabs>

### 适用场景

- **无界搜索**：当不知道数据的范围时，指数搜索可以自适应地找到范围
- **目标值靠前**：如果目标值在数组前半部分，指数搜索比二分搜索更快
- **流式数据**：适用于数据不断到来的场景

---

## 哈希搜索（Hash Search）

哈希搜索是目前最快的搜索方式之一，平均时间复杂度为 O(1)。它利用**哈希函数**将键值映射到数组的特定位置，从而实现常数时间的查找。

### 算法原理

哈希搜索的核心是**哈希函数**——它将任意大小的输入数据映射为固定大小的值（哈希值），作为数组的索引。

```mermaid
graph LR
    A["键 Key"] -->|哈希函数 H| B["哈希值 H(Key)"]
    B --> C["数组索引"]
    C --> D["存储桶 Bucket"]
```

例如，一个简单的哈希函数：`H(key) = key % 数组大小`

如果数组大小为 10：
- `H(25) = 25 % 10 = 5` → 存入索引 5
- `H(35) = 35 % 10 = 5` → 冲突！索引 5 已被占用

### 哈希冲突

不同的键可能产生相同的哈希值，这称为**哈希冲突**。解决冲突的常见方法有：

1. **链地址法（Chaining）**：每个位置维护一个链表，冲突的元素链在一起
2. **开放地址法（Open Addressing）**：冲突时按某种规则探测下一个空位

```mermaid
graph TD
    subgraph 链地址法
        A1[索引0] --> B1[空]
        A2[索引1] --> B2[25 → 35]
        A3[索引2] --> B3[空]
        A4[索引3] --> B4[13]
    end
    subgraph 开放地址法
        C1[索引0] --> D1[空]
        C2[索引1] --> D2[25]
        C3[索引2] --> D3[35]
        C4[索引3] --> D4[13]
    end
```

### 复杂度分析

| 指标 | 复杂度 | 说明 |
|------|--------|------|
| 最佳时间复杂度 | O(1) | 无冲突时直接访问 |
| 平均时间复杂度 | O(1) | 负载因子较小时接近常数 |
| 最坏时间复杂度 | O(n) | 所有元素都冲突，退化为链表搜索 |
| 空间复杂度 | O(n) | 需要额外的哈希表空间 |

### 代码实现

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
class HashTable:
    def __init__(self, size=10):
        self.size = size
        self.table = [[] for _ in range(size)]

    def _hash(self, key):
        return key % self.size

    def insert(self, key, value):
        index = self._hash(key)
        for i, (k, v) in enumerate(self.table[index]):
            if k == key:
                self.table[index][i] = (key, value)
                return
        self.table[index].append((key, value))

    def search(self, key):
        index = self._hash(key)
        for k, v in self.table[index]:
            if k == key:
                return v
        return None

# 测试
ht = HashTable()
ht.insert(25, "Alice")
ht.insert(35, "Bob")
ht.insert(13, "Charlie")
ht.insert(55, "David")

result = ht.search(35)
if result:
    print(f"找到: 键 35 对应值 {result}")
else:
    print("未找到键 35")
```

</TabItem>
<TabItem value="c" label="C">

```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define SIZE 10

typedef struct Node {
    int key;
    char value[50];
    struct Node* next;
} Node;

typedef struct {
    Node* buckets[SIZE];
} HashTable;

int hash(int key) { return key % SIZE; }

void insert(HashTable* ht, int key, const char* value) {
    int idx = hash(key);
    Node* curr = ht->buckets[idx];
    while (curr) {
        if (curr->key == key) { strcpy(curr->value, value); return; }
        curr = curr->next;
    }
    Node* node = malloc(sizeof(Node));
    node->key = key;
    strcpy(node->value, value);
    node->next = ht->buckets[idx];
    ht->buckets[idx] = node;
}

const char* search(HashTable* ht, int key) {
    Node* curr = ht->buckets[hash(key)];
    while (curr) {
        if (curr->key == key) return curr->value;
        curr = curr->next;
    }
    return NULL;
}

int main() {
    HashTable ht = {0};
    insert(&ht, 25, "Alice");
    insert(&ht, 35, "Bob");
    insert(&ht, 13, "Charlie");
    const char* result = search(&ht, 35);
    if (result) printf("找到: 键 35 对应值 %s\n", result);
    else printf("未找到键 35\n");
    return 0;
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
#include <iostream>
#include <vector>
#include <list>
#include <string>
using namespace std;

class HashTable {
    static const int SIZE = 10;
    vector<list<pair<int, string>>> table;
public:
    HashTable() : table(SIZE) {}
    int hash(int key) const { return key % SIZE; }
    void insert(int key, const string& value) {
        int idx = hash(key);
        for (auto& [k, v] : table[idx]) {
            if (k == key) { v = value; return; }
        }
        table[idx].push_back({key, value});
    }
    string search(int key) const {
        int idx = hash(key);
        for (const auto& [k, v] : table[idx]) {
            if (k == key) return v;
        }
        return "";
    }
};

int main() {
    HashTable ht;
    ht.insert(25, "Alice");
    ht.insert(35, "Bob");
    ht.insert(13, "Charlie");
    string result = ht.search(35);
    if (!result.empty()) cout << "找到: 键 35 对应值 " << result << endl;
    else cout << "未找到键 35" << endl;
    return 0;
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
use std::collections::HashMap;

fn main() {
    let mut ht = HashMap::new();
    ht.insert(25, "Alice");
    ht.insert(35, "Bob");
    ht.insert(13, "Charlie");

    match ht.get(&35) {
        Some(val) => println!("找到: 键 35 对应值 {}", val),
        None => println!("未找到键 35"),
    }
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
import java.util.*;

public class HashSearch {
    public static void main(String[] args) {
        HashMap<Integer, String> ht = new HashMap<>();
        ht.put(25, "Alice");
        ht.put(35, "Bob");
        ht.put(13, "Charlie");

        String result = ht.get(35);
        if (result != null) {
            System.out.println("找到: 键 35 对应值 " + result);
        } else {
            System.out.println("未找到键 35");
        }
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
fun main() {
    val ht = HashMap<Int, String>()
    ht[25] = "Alice"
    ht[35] = "Bob"
    ht[13] = "Charlie"

    val result = ht[35]
    if (result != null) {
        println("找到: 键 35 对应值 $result")
    } else {
        println("未找到键 35")
    }
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
package main

import "fmt"

func main() {
    ht := make(map[int]string)
    ht[25] = "Alice"
    ht[35] = "Bob"
    ht[13] = "Charlie"

    result, ok := ht[35]
    if ok {
        fmt.Printf("找到: 键 35 对应值 %s\n", result)
    } else {
        fmt.Println("未找到键 35")
    }
}
```

</TabItem>
</Tabs>

### 适用场景

- **频繁查找**：需要大量查找操作时，哈希搜索的 O(1) 平均时间非常高效
- **键值对存储**：数据库索引、缓存系统、字典等
- **去重操作**：快速判断一个元素是否已存在
- **不适用于**：需要有序遍历的场景（此时应使用二叉搜索树）

---

## 搜索算法对比

| 算法 | 平均时间复杂度 | 最坏时间复杂度 | 空间复杂度 | 是否需要有序 | 适用场景 |
|------|--------------|--------------|-----------|------------|---------|
| 线性搜索 | O(n) | O(n) | O(1) | 否 | 小数据/无序数据 |
| 二分搜索 | O(log n) | O(log n) | O(1) | 是 | 有序数组 |
| 插值搜索 | O(log log n) | O(n) | O(1) | 是 | 均匀分布数据 |
| 指数搜索 | O(log n) | O(log n) | O(1) | 是 | 无界数据/目标靠前 |
| 哈希搜索 | O(1) | O(n) | O(n) | 否 | 频繁查找/键值对 |

---

## 本章小结

通过本章的学习，你应该掌握了以下搜索算法：

1. **线性搜索**——最简单，适用于任何数据，但效率最低
2. **二分搜索**——有序数组的首选，O(log n) 效率极高
3. **插值搜索**——均匀分布数据的优化版本，可达到 O(log log n)
4. **指数搜索**——自适应范围查找，适合无界或目标靠前的场景
5. **哈希搜索**——平均 O(1) 的极致效率，现代编程中最常用的搜索方式

> 💡 **选择原则**：数据无序且小用线性搜索；数据有序用二分搜索；数据均匀分布用插值搜索；需要 O(1) 查找用哈希搜索。

## 练习题

1. 实现一个函数，在一个**旋转有序数组**（如 [4, 5, 6, 7, 0, 1, 2]）中使用二分搜索查找目标值
2. 给定两个已排序数组，找出它们的**中位数**（要求时间复杂度 O(log n)）
3. 实现一个简单的哈希表，支持**链地址法**解决冲突，并测试负载因子对性能的影响
4. 比较线性搜索和二分搜索在不同数据规模（100, 10000, 1000000）下的实际运行时间
5. 实现一个**跳表（Skip List）**，理解它如何用概率的方式实现 O(log n) 的搜索效率

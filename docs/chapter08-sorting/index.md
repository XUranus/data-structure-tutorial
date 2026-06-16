---
title: 排序算法
sidebar_position: 8
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import SortVisualizer from '@site/src/components/SortVisualizer';
import ComplexityTable from '@site/src/components/ComplexityTable';

# 第八章：排序算法

排序是计算机科学中最基础、最重要的操作之一。几乎所有的软件系统都离不开排序——从数据库查询优化、搜索引擎结果排列，到日常生活中电商网站按价格排序商品。理解不同排序算法的原理和适用场景，是成为优秀程序员的必经之路。

本章将带你从最简单的冒泡排序开始，逐步学习 **9 种经典排序算法**，涵盖比较排序和非比较排序两大类。每种算法都配有可视化演示、7 种编程语言实现和详细的时间复杂度分析。

## 为什么需要学习这么多排序算法？

你可能会问：既然快速排序平均最快，为什么还要学其他排序？原因有三：

1. **没有万能的排序算法**——不同场景下最优选择不同
2. **面试高频考点**——排序算法的思想可以迁移到其他问题
3. **理解算法设计思想**——分治、贪心、递归等核心思想的绝佳载体

## 排序算法全景图

```mermaid
graph TD
    A[排序算法] --> B[比较排序]
    A --> C[非比较排序]
    B --> D["简单排序 O(n²)"]
    B --> E["高效排序 O(n log n)"]
    D --> F[冒泡排序]
    D --> G[选择排序]
    D --> H[插入排序]
    D --> I[希尔排序]
    E --> J[归并排序]
    E --> K[快速排序]
    E --> L[堆排序]
    C --> M["计数排序 O(n+k)"]
    C --> N["基数排序 O(d·n)"]
```

## 先来体验一下

在开始学习之前，先用下面的交互式可视化工具感受一下不同排序算法的工作方式：

<SortVisualizer />

下面是本章所有排序算法的综合对比：

<ComplexityTable data={[
  { name: '冒泡排序', best: 'O(n)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)', stable: true },
  { name: '选择排序', best: 'O(n²)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)', stable: false },
  { name: '插入排序', best: 'O(n)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)', stable: true },
  { name: '希尔排序', best: 'O(n log n)', average: 'O(n√n)', worst: 'O(n²)', space: 'O(1)', stable: false },
  { name: '归并排序', best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)', space: 'O(n)', stable: true },
  { name: '快速排序', best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n²)', space: 'O(log n)', stable: false },
  { name: '堆排序', best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)', space: 'O(1)', stable: false },
  { name: '计数排序', best: 'O(n+k)', average: 'O(n+k)', worst: 'O(n+k)', space: 'O(k)', stable: true },
  { name: '基数排序', best: 'O(d·(n+k))', average: 'O(d·(n+k))', worst: 'O(d·(n+k))', space: 'O(n+k)', stable: true },
]} />

---

## 冒泡排序（Bubble Sort）

冒泡排序是最基础、最直观的排序算法之一。它的核心思想是：**重复遍历待排序的数组，每次比较相邻的两个元素，如果它们的顺序错误就交换它们**。经过多轮遍历，较大的元素会像气泡一样逐步"浮"到数组的末尾，因此得名"冒泡排序"。

### 算法原理

冒泡排序的工作流程如下：

1. 从数组的第一个元素开始，依次比较相邻的两个元素 `arr[j]` 和 `arr[j+1]`。
2. 如果 `arr[j] > arr[j+1]`（升序排序时），则交换这两个元素。
3. 每一轮遍历结束后，当前未排序部分中最大的元素会被移动到正确的位置。
4. 重复以上过程，直到整个数组有序。

### 流程图

```mermaid
flowchart TD
    A[开始] --> B[设置 swapped = false, i = 0]
    B --> C{i < n - 1 ?}
    C -- 是 --> D[设置 j = 0]
    D --> E{j < n - 1 - i ?}
    E -- 是 --> F{"arr[j] > arr[j+1] ?"}
    F -- 是 --> G["交换 arr[j] 和 arr[j+1], swapped = true"]
    F -- 否 --> H[j++]
    G --> H
    H --> E
    E -- 否 --> I{swapped == false ?}
    I -- 是 --> J[数组已有序, 提前结束]
    I -- 否 --> K[i++]
    K --> C
    C -- 否 --> L[排序完成, 结束]
    J --> L
```

### 优化：提前终止

标准冒泡排序即使数组已经有序，仍然会执行所有轮次的遍历，效率较低。我们可以引入一个 `swapped` 标志位来优化：如果在某一轮遍历中没有发生任何交换，说明数组已经有序，可以提前终止算法。这一优化使得冒泡排序在**最佳情况**下的时间复杂度从 O(n²) 降低到 O(n)。

### 执行示例

以数组 `[5, 3, 8, 1, 2]` 为例，演示冒泡排序的完整过程：

| 轮次 | 比较与交换操作 | 本轮结束后的数组 |
|------|--------------|----------------|
| 第1轮 | 5→3 交换；5←8 不换；8→1 交换；8→2 交换 | [3, 5, 1, 2, 8] |
| 第2轮 | 3←5 不换；5→1 交换；5→2 交换 | [3, 1, 2, 5, 8] |
| 第3轮 | 3→1 交换；3→2 交换 | [1, 2, 3, 5, 8] |
| 第4轮 | 无交换发生，提前终止 | [1, 2, 3, 5, 8] |

经过4轮遍历（比理论最多少1轮），数组完成排序。第4轮没有发生任何交换，触发提前终止优化。

### 复杂度分析

| 指标 | 复杂度 | 说明 |
|------|--------|------|
| 最佳时间复杂度 | O(n) | 数组已经有序，使用提前终止优化后只需遍历一轮 |
| 平均时间复杂度 | O(n²) | 需要进行 n(n-1)/2 次比较 |
| 最坏时间复杂度 | O(n²) | 数组完全逆序，需要最大次数的比较和交换 |
| 空间复杂度 | O(1) | 只需要常数级别的额外空间（原地排序） |
| 稳定性 | **稳定** | 相等元素不会交换位置，相对顺序保持不变 |

### 代码实现

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
def bubble_sort(arr: list) -> list:
    """冒泡排序（带提前终止优化）"""
    n = len(arr)
    for i in range(n - 1):
        swapped = False
        for j in range(n - 1 - i):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True
        # 本轮无交换，数组已有序，提前终止
        if not swapped:
            break
    return arr


# 测试
if __name__ == "__main__":
    data = [5, 3, 8, 1, 2]
    print("排序前:", data)
    print("排序后:", bubble_sort(data))
```

</TabItem>
<TabItem value="c" label="C">

```c
#include <stdio.h>
#include <stdbool.h>

/**
 * 冒泡排序（带提前终止优化）
 */
void bubble_sort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        bool swapped = false;
        for (int j = 0; j < n - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
                swapped = true;
            }
        }
        /* 本轮无交换，数组已有序，提前终止 */
        if (!swapped) {
            break;
        }
    }
}

int main() {
    int data[] = {5, 3, 8, 1, 2};
    int n = sizeof(data) / sizeof(data[0]);

    printf("排序前: ");
    for (int i = 0; i < n; i++) printf("%d ", data[i]);
    printf("\n");

    bubble_sort(data, n);

    printf("排序后: ");
    for (int i = 0; i < n; i++) printf("%d ", data[i]);
    printf("\n");

    return 0;
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
#include <iostream>
#include <vector>
using namespace std;

/**
 * 冒泡排序（带提前终止优化）
 */
void bubbleSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n - 1; i++) {
        bool swapped = false;
        for (int j = 0; j < n - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                swap(arr[j], arr[j + 1]);
                swapped = true;
            }
        }
        // 本轮无交换，数组已有序，提前终止
        if (!swapped) {
            break;
        }
    }
}

int main() {
    vector<int> data = {5, 3, 8, 1, 2};

    cout << "排序前: ";
    for (int x : data) cout << x << " ";
    cout << endl;

    bubbleSort(data);

    cout << "排序后: ";
    for (int x : data) cout << x << " ";
    cout << endl;

    return 0;
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
/// 冒泡排序（带提前终止优化）
fn bubble_sort(arr: &mut Vec<i32>) {
    let n = arr.len();
    for i in 0..n - 1 {
        let mut swapped = false;
        for j in 0..n - 1 - i {
            if arr[j] > arr[j + 1] {
                arr.swap(j, j + 1);
                swapped = true;
            }
        }
        // 本轮无交换，数组已有序，提前终止
        if !swapped {
            break;
        }
    }
}

fn main() {
    let mut data = vec![5, 3, 8, 1, 2];
    println!("排序前: {:?}", data);
    bubble_sort(&mut data);
    println!("排序后: {:?}", data);
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
public class BubbleSort {

    /**
     * 冒泡排序（带提前终止优化）
     */
    public static void bubbleSort(int[] arr) {
        int n = arr.length;
        for (int i = 0; i < n - 1; i++) {
            boolean swapped = false;
            for (int j = 0; j < n - 1 - i; j++) {
                if (arr[j] > arr[j + 1]) {
                    int temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                    swapped = true;
                }
            }
            // 本轮无交换，数组已有序，提前终止
            if (!swapped) {
                break;
            }
        }
    }

    public static void main(String[] args) {
        int[] data = {5, 3, 8, 1, 2};

        System.out.print("排序前: ");
        for (int x : data) System.out.print(x + " ");
        System.out.println();

        bubbleSort(data);

        System.out.print("排序后: ");
        for (int x : data) System.out.print(x + " ");
        System.out.println();
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
/**
 * 冒泡排序（带提前终止优化）
 */
fun bubbleSort(arr: MutableList<Int>) {
    val n = arr.size
    for (i in 0 until n - 1) {
        var swapped = false
        for (j in 0 until n - 1 - i) {
            if (arr[j] > arr[j + 1]) {
                val temp = arr[j]
                arr[j] = arr[j + 1]
                arr[j + 1] = temp
                swapped = true
            }
        }
        // 本轮无交换，数组已有序，提前终止
        if (!swapped) {
            break
        }
    }
}

fun main() {
    val data = mutableListOf(5, 3, 8, 1, 2)
    println("排序前: $data")
    bubbleSort(data)
    println("排序后: $data")
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
package main

import "fmt"

// BubbleSort 冒泡排序（带提前终止优化）
func BubbleSort(arr []int) {
	n := len(arr)
	for i := 0; i < n-1; i++ {
		swapped := false
		for j := 0; j < n-1-i; j++ {
			if arr[j] > arr[j+1] {
				arr[j], arr[j+1] = arr[j+1], arr[j]
				swapped = true
			}
		}
		// 本轮无交换，数组已有序，提前终止
		if !swapped {
			break
		}
	}
}

func main() {
	data := []int{5, 3, 8, 1, 2}
	fmt.Println("排序前:", data)
	BubbleSort(data)
	fmt.Println("排序后:", data)
}
```

</TabItem>
</Tabs>

### 适用场景与局限性

**适合使用的场景：**

- **教学与学习**：冒泡排序逻辑简单、代码直观，是学习排序算法思想的最佳入门选择。
- **小规模数据**：当数据量很小（例如 n < 50）时，冒泡排序的常数因子较小，实际运行效率尚可。
- **近乎有序的数据**：借助提前终止优化，当数据已经基本有序时，冒泡排序可以在接近 O(n) 的时间内完成。
- **需要稳定排序且实现简单时**：冒泡排序是稳定排序，实现门槛极低。

**不建议使用的场景：**

- **大规模数据**：O(n²) 的时间复杂度在数据量较大时性能极差，应选择快速排序、归并排序或堆排序等 O(n log n) 算法。
- **性能敏感的生产环境**：即使数据量不大，插入排序在实际运行中通常也比冒泡排序更快（更少的赋值操作）。
- **链表排序**：冒泡排序依赖随机访问（通过索引），对链表结构并不友好。

总结来说，冒泡排序虽然在实际工程中很少直接使用，但它作为排序算法的入门范例，帮助初学者理解比较与交换的基本思想，是每一位程序员都应当掌握的基础知识。
## 选择排序（Selection Sort）

### 算法思想

选择排序是一种简单直观的排序算法。它的基本思想是：每一次从未排序的元素中选出最小（或最大）的元素，将其放到已排序序列的末尾，直到所有元素排序完毕。

具体来说，选择排序的工作过程如下：

1. 在未排序序列中找到最小的元素，将其与未排序序列的第一个元素交换位置。
2. 将已排序序列的边界向后移动一位，未排序序列缩小一个元素。
3. 重复上述步骤，直到未排序序列只剩一个元素，此时整个数组排序完成。

选择排序的核心操作可以分为两步：**查找最小值** 和 **交换位置**。在每一轮遍历中，算法维护一个指针指向当前未排序部分的起始位置，然后扫描整个未排序部分找到最小值的索引，最后将该最小值与起始位置的元素进行交换。这个过程类似于我们在一堆数字卡片中反复挑选最小的一张放到最前面。

选择排序的一个重要特性是：它的交换次数最多为 **n-1** 次（**n** 为元素个数），这使得它在交换操作代价较高的场景中（例如当元素是非常大的对象时）具有一定优势。然而，它的比较次数始终是 **O(n²)**，无论输入数据是否已经有序，因此在大规模数据排序时效率较低。

选择排序是**不稳定**的排序算法。例如，对于序列 `[5a, 3, 5b, 2]`，第一轮会将 `2` 与 `5a` 交换，得到 `[2, 3, 5b, 5a]`，此时 `5a` 和 `5b` 的相对顺序发生了改变。

### 流程图

```mermaid
flowchart TD
    A([开始]) --> B["将 i 指向未排序部分起始位置（初始为 0）"]
    B --> C{"i < n - 1 ?"}
    C -- 否 --> K([排序完成，结束])
    C -- 是 --> D["令 min_index = i"]
    D --> E["从 i+1 到 n-1 找到最小元素的索引，存入 min_index"]
    E --> F{"min_index != i ?"}
    F -- 是 --> G["交换 arr[i] 与 arr[min_index]"]
    F -- 否 --> H["i = i + 1"]
    G --> H
    H --> C
```

### 举例说明

以数组 `[64, 25, 12, 22, 11]` 为例，逐步演示选择排序的过程：

| 轮次 | 未排序部分 | 找到最小值 | 交换操作 | 排序结果 |
|:----:|:----------|:---------:|:--------|:--------|
| 第1轮 | [64, 25, 12, 22, 11] | 11 | 交换 64 和 11 | **[11]**, 25, 12, 22, 64 |
| 第2轮 | [25, 12, 22, 64] | 12 | 交换 25 和 12 | **[11, 12]**, 25, 22, 64 |
| 第3轮 | [25, 22, 64] | 22 | 交换 25 和 22 | **[11, 12, 22]**, 25, 64 |
| 第4轮 | [25, 64] | 25 | 无需交换 | **[11, 12, 22, 25]**, 64 |
| 第5轮 | [64] | 64 | 无需交换（仅剩一个元素） | **[11, 12, 22, 25, 64]** |

最终排序结果为 `[11, 12, 22, 25, 64]`。

### 复杂度分析

| 指标 | 复杂度 |
|:-----|:------|
| 最好时间复杂度 | **O(n²)** |
| 平均时间复杂度 | **O(n²)** |
| 最坏时间复杂度 | **O(n²)** |
| 空间复杂度 | **O(1)** |
| 稳定性 | 不稳定 |

- **时间复杂度**：无论输入数据的初始状态如何，选择排序都需要进行 **n-1** 轮遍历，每轮遍历的比较次数分别为 n-1, n-2, ..., 1，总比较次数为 n(n-1)/2，因此时间复杂度始终为 O(n²)。
- **空间复杂度**：选择排序是原地排序算法，仅需要常数级别的额外空间用于交换操作。
- **稳定性**：由于交换操作可能改变相等元素的相对顺序，选择排序是不稳定的。

### 代码实现

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
def selection_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        min_index = i
        # 在未排序部分中查找最小元素
        for j in range(i + 1, n):
            if arr[j] < arr[min_index]:
                min_index = j
        # 将最小元素交换到已排序部分的末尾
        if min_index != i:
            arr[i], arr[min_index] = arr[min_index], arr[i]
    return arr


# 测试
arr = [64, 25, 12, 22, 11]
print("排序前:", arr)
selection_sort(arr)
print("排序后:", arr)
```

</TabItem>
<TabItem value="c" label="C">

```c
#include <stdio.h>

void selection_sort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int min_index = i;
        // 在未排序部分中查找最小元素
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[min_index]) {
                min_index = j;
            }
        }
        // 将最小元素交换到已排序部分的末尾
        if (min_index != i) {
            int temp = arr[i];
            arr[i] = arr[min_index];
            arr[min_index] = temp;
        }
    }
}

int main() {
    int arr[] = {64, 25, 12, 22, 11};
    int n = sizeof(arr) / sizeof(arr[0]);

    printf("排序前: ");
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    printf("\n");

    selection_sort(arr, n);

    printf("排序后: ");
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    printf("\n");

    return 0;
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
#include <iostream>
#include <vector>
using namespace std;

void selection_sort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n - 1; i++) {
        int min_index = i;
        // 在未排序部分中查找最小元素
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[min_index]) {
                min_index = j;
            }
        }
        // 将最小元素交换到已排序部分的末尾
        if (min_index != i) {
            swap(arr[i], arr[min_index]);
        }
    }
}

int main() {
    vector<int> arr = {64, 25, 12, 22, 11};

    cout << "排序前: ";
    for (int x : arr) cout << x << " ";
    cout << endl;

    selection_sort(arr);

    cout << "排序后: ";
    for (int x : arr) cout << x << " ";
    cout << endl;

    return 0;
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
fn selection_sort(arr: &mut Vec<i32>) {
    let n = arr.len();
    for i in 0..n - 1 {
        let mut min_index = i;
        // 在未排序部分中查找最小元素
        for j in i + 1..n {
            if arr[j] < arr[min_index] {
                min_index = j;
            }
        }
        // 将最小元素交换到已排序部分的末尾
        if min_index != i {
            arr.swap(i, min_index);
        }
    }
}

fn main() {
    let mut arr = vec![64, 25, 12, 22, 11];

    println!("排序前: {:?}", arr);
    selection_sort(&mut arr);
    println!("排序后: {:?}", arr);
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
public class SelectionSort {

    public static void selectionSort(int[] arr) {
        int n = arr.length;
        for (int i = 0; i < n - 1; i++) {
            int minIndex = i;
            // 在未排序部分中查找最小元素
            for (int j = i + 1; j < n; j++) {
                if (arr[j] < arr[minIndex]) {
                    minIndex = j;
                }
            }
            // 将最小元素交换到已排序部分的末尾
            if (minIndex != i) {
                int temp = arr[i];
                arr[i] = arr[minIndex];
                arr[minIndex] = temp;
            }
        }
    }

    public static void main(String[] args) {
        int[] arr = {64, 25, 12, 22, 11};

        System.out.print("排序前: ");
        for (int x : arr) System.out.print(x + " ");
        System.out.println();

        selectionSort(arr);

        System.out.print("排序后: ");
        for (int x : arr) System.out.print(x + " ");
        System.out.println();
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
fun selectionSort(arr: IntArray) {
    val n = arr.size
    for (i in 0 until n - 1) {
        var minIndex = i
        // 在未排序部分中查找最小元素
        for (j in i + 1 until n) {
            if (arr[j] < arr[minIndex]) {
                minIndex = j
            }
        }
        // 将最小元素交换到已排序部分的末尾
        if (minIndex != i) {
            val temp = arr[i]
            arr[i] = arr[minIndex]
            arr[minIndex] = temp
        }
    }
}

fun main() {
    val arr = intArrayOf(64, 25, 12, 22, 11)

    println("排序前: ${arr.joinToString(" ")}")
    selectionSort(arr)
    println("排序后: ${arr.joinToString(" ")}")
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
package main

import "fmt"

func selectionSort(arr []int) {
	n := len(arr)
	for i := 0; i < n-1; i++ {
		minIndex := i
		// 在未排序部分中查找最小元素
		for j := i + 1; j < n; j++ {
			if arr[j] < arr[minIndex] {
				minIndex = j
			}
		}
		// 将最小元素交换到已排序部分的末尾
		if minIndex != i {
			arr[i], arr[minIndex] = arr[minIndex], arr[i]
		}
	}
}

func main() {
	arr := []int{64, 25, 12, 22, 11}

	fmt.Println("排序前:", arr)
	selectionSort(arr)
	fmt.Println("排序后:", arr)
}
```

</TabItem>
</Tabs>

### 实际应用场景

选择排序虽然在大规模数据排序中效率不高，但在以下场景中仍有其应用价值：

1. **小规模数据排序**：当数据量很小（例如 **n \leq 20**）时，选择排序的简单实现和低常数因子使其性能可以接受，甚至可能优于更复杂的算法。
2. **交换代价高昂的场景**：选择排序每轮最多进行一次交换操作，总交换次数不超过 **n-1** 次。当交换操作代价很高（例如排序大型对象、数据库记录等）时，选择排序的低交换次数特性可以减少整体开销。
3. **嵌入式系统**：在内存极度受限的嵌入式设备上，选择排序的 **O(1)** 空间复杂度和简单的代码实现使其成为实用的选择。
4. **教学用途**：选择排序是最容易理解和实现的排序算法之一，非常适合用于算法教学中帮助初学者理解排序的基本概念。
5. **寻找前 **k** 个最小元素**：如果只需要找出数组中最小的 **k** 个元素，选择排序只需执行 **k** 轮即可完成，无需对整个数组排序。
## 插入排序（Insertion Sort）

### 算法思想

插入排序是一种简单直观的排序算法，其工作原理类似于我们整理扑克牌的方式。当我们拿到一手乱序的扑克牌时，通常会从左到右逐张扫描，将每张牌插入到左侧已排好序的牌组中的正确位置。插入排序的核心思想正是如此：将数组分为两个部分——左侧为已排序区间，右侧为未排序区间。初始时，已排序区间仅包含第一个元素。随后，算法从未排序区间依次取出元素，在已排序区间中从右向左扫描，找到合适的插入位置并将该元素插入。重复这一过程，直到未排序区间为空，整个数组便有序了。

插入排序的关键特点在于它是**原地排序**（in-place），即不需要额外的辅助空间，空间复杂度仅为 **O(1)**。同时，它是一种**稳定排序**算法，相等元素的相对顺序在排序前后保持不变。在实现时，我们通常使用内层循环的"交换"操作来代替真正的插入——即不断将较大的元素向右移动，为新元素腾出位置，直到找到正确的插入点。

插入排序对于**小规模数据**或者**近乎有序的数据**表现尤为出色。在数据量较小的情况下，其常数因子较小，实际运行速度往往优于归并排序、快速排序等高级算法。许多高级排序算法（如快速排序）在实现时，当子数组规模缩减到一定阈值时，会切换到插入排序以获得更好的实际性能。此外，对于已经接近有序的数组，插入排序的时间复杂度接近 **O(n)**，效率极高。

### 执行过程示例

以数组 `[12, 11, 13, 5, 6]` 为例，逐步演示插入排序的执行过程：

| 步骤 | 当前元素 | 操作 | 数组状态 |
|------|---------|------|---------|
| 初始 | — | 取第一个元素 12 作为已排序区间 | **[12]**, 11, 13, 5, 6 |
| 第 1 轮 | 11 | 11 &lt; 12，将 12 右移，11 插入到位置 0 | **[11, 12]**, 13, 5, 6 |
| 第 2 轮 | 13 | 13 &gt; 12，无需移动，13 保持在位置 2 | **[11, 12, 13]**, 5, 6 |
| 第 3 轮 | 5 | 5 &lt; 13、5 &lt; 12、5 &lt; 11，依次右移，5 插入到位置 0 | **[5, 11, 12, 13]**, 6 |
| 第 4 轮 | 6 | 6 &lt; 13、6 &lt; 12、6 &lt; 11，依次右移，6 插入到位置 1 | **[5, 6, 11, 12, 13]** |

### 流程图

```mermaid
graph LR
    subgraph "第 1 轮: 插入 11"
        A1["12 | 11, 13, 5, 6"] --> A2["11, 12 | 13, 5, 6"]
    end
    subgraph "第 2 轮: 插入 13"
        B1["11, 12 | 13, 5, 6"] --> B2["11, 12, 13 | 5, 6"]
    end
    subgraph "第 3 轮: 插入 5"
        C1["11, 12, 13 | 5, 6"] --> C2["5, 11, 12, 13 | 6"]
    end
    subgraph "第 4 轮: 插入 6"
        D1["5, 11, 12, 13 | 6"] --> D2["5, 6, 11, 12, 13"]
    end
    A2 --> B1
    B2 --> C1
    C2 --> D1
```

> 图中竖线 `|` 左侧为已排序区间，右侧为未排序区间。

### 复杂度分析

| 指标 | 复杂度 |
|------|--------|
| 最佳时间复杂度 | **O(n)**（数组已经有序） |
| 平均时间复杂度 | **O(n²)** |
| 最坏时间复杂度 | **O(n²)**（数组逆序） |
| 空间复杂度 | **O(1)**（原地排序） |
| 稳定性 | 稳定 |

### 代码实现

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
def insertion_sort(arr: list[int]) -> list[int]:
    """插入排序"""
    n = len(arr)
    for i in range(1, n):
        key = arr[i]
        j = i - 1
        # 将比 key 大的元素向右移动
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = key
    return arr


if __name__ == "__main__":
    nums = [12, 11, 13, 5, 6]
    print("排序前:", nums)
    insertion_sort(nums)
    print("排序后:", nums)
```

</TabItem>
<TabItem value="c" label="C">

```c
#include <stdio.h>

/* 插入排序 */
void insertion_sort(int arr[], int n) {
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;
        /* 将比 key 大的元素向右移动 */
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}

int main(void) {
    int nums[] = {12, 11, 13, 5, 6};
    int n = sizeof(nums) / sizeof(nums[0]);

    printf("排序前: ");
    for (int i = 0; i < n; i++) printf("%d ", nums[i]);
    printf("\n");

    insertion_sort(nums, n);

    printf("排序后: ");
    for (int i = 0; i < n; i++) printf("%d ", nums[i]);
    printf("\n");

    return 0;
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
#include <iostream>
#include <vector>

/* 插入排序 */
void insertion_sort(std::vector<int>& arr) {
    int n = static_cast<int>(arr.size());
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;
        // 将比 key 大的元素向右移动
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}

int main() {
    std::vector<int> nums = {12, 11, 13, 5, 6};

    std::cout << "排序前: ";
    for (int x : nums) std::cout << x << " ";
    std::cout << std::endl;

    insertion_sort(nums);

    std::cout << "排序后: ";
    for (int x : nums) std::cout << x << " ";
    std::cout << std::endl;

    return 0;
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
/// 插入排序
fn insertion_sort(arr: &mut [i32]) {
    let n = arr.len();
    for i in 1..n {
        let key = arr[i];
        let mut j = i;
        // 将比 key 大的元素向右移动
        while j > 0 && arr[j - 1] > key {
            arr[j] = arr[j - 1];
            j -= 1;
        }
        arr[j] = key;
    }
}

fn main() {
    let mut nums = vec![12, 11, 13, 5, 6];
    println!("排序前: {:?}", nums);
    insertion_sort(&mut nums);
    println!("排序后: {:?}", nums);
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
public class InsertionSort {

    /** 插入排序 */
    public static void insertionSort(int[] arr) {
        int n = arr.length;
        for (int i = 1; i < n; i++) {
            int key = arr[i];
            int j = i - 1;
            // 将比 key 大的元素向右移动
            while (j >= 0 && arr[j] > key) {
                arr[j + 1] = arr[j];
                j--;
            }
            arr[j + 1] = key;
        }
    }

    public static void main(String[] args) {
        int[] nums = {12, 11, 13, 5, 6};

        System.out.print("排序前: ");
        for (int x : nums) System.out.print(x + " ");
        System.out.println();

        insertionSort(nums);

        System.out.print("排序后: ");
        for (int x : nums) System.out.print(x + " ");
        System.out.println();
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
/** 插入排序 */
fun insertionSort(arr: IntArray) {
    val n = arr.size
    for (i in 1 until n) {
        val key = arr[i]
        var j = i - 1
        // 将比 key 大的元素向右移动
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j]
            j--
        }
        arr[j + 1] = key
    }
}

fun main() {
    val nums = intArrayOf(12, 11, 13, 5, 6)
    println("排序前: ${nums.joinToString(" ")}")
    insertionSort(nums)
    println("排序后: ${nums.joinToString(" ")}")
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
package main

import "fmt"

// insertionSort 插入排序
func insertionSort(arr []int) {
	n := len(arr)
	for i := 1; i < n; i++ {
		key := arr[i]
		j := i - 1
		// 将比 key 大的元素向右移动
		for j >= 0 && arr[j] > key {
			arr[j+1] = arr[j]
			j--
		}
		arr[j+1] = key
	}
}

func main() {
	nums := []int{12, 11, 13, 5, 6}
	fmt.Println("排序前:", nums)
	insertionSort(nums)
	fmt.Println("排序后:", nums)
}
```

</TabItem>
</Tabs>

### 小结

插入排序虽然在最坏和平均情况下时间复杂度为 **O(n²)**，但由于其实现简单、无需额外空间、具有稳定性，以及在小规模或近乎有序数据上的优异表现，仍然是实际工程中不可或缺的基础排序算法。许多标准库的排序实现（如 Python 的 `sorted()`、Java 的 `Arrays.sort()`）在底层都会在子数组规模较小时切换到插入排序，以利用其低常数因子的优势。
## 希尔排序（Shell Sort）

### 算法简介

希尔排序（Shell Sort）由 Donald Shell 于 1959 年提出，是**插入排序的一种高效改进版本**，也称为"缩小增量排序"（Diminishing Increment Sort）。它的核心思想是：先将整个待排序序列分割成若干个子序列，分别进行直接插入排序；随着增量（gap）逐渐缩小，整个序列逐渐变得"基本有序"；当增量缩减为 1 时，再对整个序列做一次标准的插入排序，此时由于序列已经基本有序，插入排序的效率非常高。

为什么需要希尔排序？我们知道，普通插入排序在序列基本有序时的时间复杂度接近 O(n)，但对于大规模乱序数组，每次只移动一个位置，效率较低。希尔排序通过"**先粗后细**"的策略，让元素能够大跨度地移动，从而快速接近最终位置。当最后进行 gap=1 的插入排序时，需要移动的元素已经很少了。

**增量序列（Gap Sequence）** 是希尔排序的关键。最经典的增量序列是 Shell 本人提出的 **n/2 序列**：从数组长度的一半开始，每次除以 2，直到 gap 为 1。例如，对于长度为 10 的数组，增量序列为 5 → 2 → 1。

然而，n/2 序列的最坏时间复杂度为 O(n²)。后来，人们发现**不同的增量序列对性能影响巨大**。其中最著名的是 **Knuth 增量序列**：1, 4, 13, 40, 121, 364, ...，即 gap = gap * 3 + 1（从小到大生成，使用时从大到小使用）。使用 Knuth 序列的希尔排序时间复杂度可降至 O(n√n)，在实践中表现优异。

**算法步骤（以 n/2 增量序列为例）：**

1. 计算初始增量 gap = n / 2（n 为数组长度）
2. 将所有相距 gap 的元素分组，对每组分别进行直接插入排序
3. 缩小增量：gap = gap / 2
4. 重复步骤 2-3，直到 gap = 1
5. 当 gap = 1 时，退化为标准插入排序，此时序列已基本有序，排序很快完成

### 具体示例演示

以数组 `[8, 9, 1, 7, 2, 3, 5, 4, 6, 0]` 为例，使用 n/2 增量序列进行希尔排序：

**第一轮：gap = 5**

将数组分为 5 组，每组 2 个元素：
- 第 0 组（下标 0, 5）：[8, 3] → 插入排序 → [3, 8]
- 第 1 组（下标 1, 6）：[9, 5] → 插入排序 → [5, 9]
- 第 2 组（下标 2, 7）：[1, 4] → 插入排序 → [1, 4]
- 第 3 组（下标 3, 8）：[7, 6] → 插入排序 → [6, 7]
- 第 4 组（下标 4, 9）：[2, 0] → 插入排序 → [0, 2]

排序后数组：`[3, 5, 1, 6, 0, 8, 9, 4, 7, 2]`

**第二轮：gap = 2**

将数组分为 2 组，每组 5 个元素：
- 第 0 组（下标 0, 2, 4, 6, 8）：[3, 1, 0, 9, 7] → 插入排序 → [0, 1, 3, 7, 9]
- 第 1 组（下标 1, 3, 5, 7, 9）：[5, 6, 8, 4, 2] → 插入排序 → [2, 4, 5, 6, 8]

排序后数组：`[0, 2, 1, 4, 3, 5, 7, 6, 9, 8]`

**第三轮：gap = 1**

此时退化为标准插入排序，对基本有序的数组进行排序，最终得到：
`[0, 1, 2, 3, 4, 5, 6, 7, 8, 9]`

### 间隔缩小过程图示

```mermaid
graph TD
    A["初始数组 (n=10)"] --> B["gap = 10/2 = 5"]
    B --> C["将相距 5 的元素分组<br/>每组 2 个元素，分别插入排序"]
    C --> D["gap = 5/2 = 2"]
    D --> E["将相距 2 的元素分组<br/>每组 5 个元素，分别插入排序"]
    E --> F["gap = 2/2 = 1"]
    F --> G["退化为标准插入排序<br/>序列已基本有序，排序高效"]
    G --> H["排序完成 ✅"]

    style A fill:#e1f5fe,stroke:#0288d1
    style B fill:#fff3e0,stroke:#ef6c00
    style D fill:#fff3e0,stroke:#ef6c00
    style F fill:#fce4ec,stroke:#c62828
    style H fill:#e8f5e9,stroke:#2e7d32
```

### 时间复杂度与性能分析

希尔排序的时间复杂度**依赖于所选的增量序列**，这是一个非常重要的特点。以下是使用不同增量序列时的复杂度对比：

| 增量序列 | 最好时间 | 平均时间 | 最坏时间 | 空间复杂度 | 稳定性 |
|---------|---------|---------|---------|-----------|-------|
| Shell (n/2) | O(n log n) | O(n√n) | O(n²) | O(1) | 不稳定 |
| Knuth (1,4,13,40,...) | O(n log n) | O(n√n) | O(n√n) | O(1) | 不稳定 |
| Sedgewick | O(n log n) | O(n⁴ᐟ³) | O(n⁴ᐟ³) | O(1) | 不稳定 |
| Hibbard (1,3,7,15,...) | O(n log n) | O(n√n) | O(n√n) | O(1) | 不稳定 |

**关键特性：**

- **原地排序**：只需要常数级别的额外空间，空间复杂度为 O(1)
- **不稳定排序**：由于相同的元素在不同的 gap 轮次中可能被分到不同组，相对顺序可能改变。例如 `[3, 3, 1]` 中两个 3 的相对位置在排序后可能颠倒
- **适合中等规模数据**：在元素数量不是特别大（几千到几万）时，希尔排序的性能往往优于 O(n log n) 的排序算法（如归并排序、快速排序），因为其常数因子较小
- **不适合链表**：算法依赖于随机访问（通过下标跳转 gap 个位置），因此不适合链表结构

### 代码实现

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
def shell_sort(arr: list) -> list:
    """希尔排序（Shell 增量序列: n/2, n/4, ..., 1）"""
    n = len(arr)
    gap = n // 2

    while gap > 0:
        # 对每组进行插入排序
        for i in range(gap, n):
            temp = arr[i]
            j = i
            # 对距离为 gap 的元素进行插入排序
            while j >= gap and arr[j - gap] > temp:
                arr[j] = arr[j - gap]
                j -= gap
            arr[j] = temp
        gap //= 2

    return arr


def shell_sort_knuth(arr: list) -> list:
    """希尔排序（Knuth 增量序列: 1, 4, 13, 40, ...）"""
    n = len(arr)

    # 计算最大的 Knuth 间隔
    gap = 1
    while gap < n // 3:
        gap = gap * 3 + 1

    while gap > 0:
        for i in range(gap, n):
            temp = arr[i]
            j = i
            while j >= gap and arr[j - gap] > temp:
                arr[j] = arr[j - gap]
                j -= gap
            arr[j] = temp
        gap //= 3

    return arr


# 测试
if __name__ == "__main__":
    data = [8, 9, 1, 7, 2, 3, 5, 4, 6, 0]
    print("原始数组:", data)
    print("Shell 排序:", shell_sort(data.copy()))
    print("Knuth 排序:", shell_sort_knuth(data.copy()))
```

</TabItem>
<TabItem value="c" label="C">

```c
#include <stdio.h>

/* 希尔排序（Shell 增量序列: n/2, n/4, ..., 1） */
void shell_sort(int arr[], int n) {
    for (int gap = n / 2; gap > 0; gap /= 2) {
        for (int i = gap; i < n; i++) {
            int temp = arr[i];
            int j = i;
            while (j >= gap && arr[j - gap] > temp) {
                arr[j] = arr[j - gap];
                j -= gap;
            }
            arr[j] = temp;
        }
    }
}

/* 希尔排序（Knuth 增量序列: 1, 4, 13, 40, ...） */
void shell_sort_knuth(int arr[], int n) {
    int gap = 1;
    while (gap < n / 3) {
        gap = gap * 3 + 1;
    }

    while (gap > 0) {
        for (int i = gap; i < n; i++) {
            int temp = arr[i];
            int j = i;
            while (j >= gap && arr[j - gap] > temp) {
                arr[j] = arr[j - gap];
                j -= gap;
            }
            arr[j] = temp;
        }
        gap /= 3;
    }
}

/* 打印数组 */
void print_array(int arr[], int n) {
    for (int i = 0; i < n; i++) {
        printf("%d ", arr[i]);
    }
    printf("\n");
}

int main() {
    int data[] = {8, 9, 1, 7, 2, 3, 5, 4, 6, 0};
    int n = sizeof(data) / sizeof(data[0]);

    printf("原始数组: ");
    print_array(data, n);

    int copy1[10], copy2[10];
    for (int i = 0; i < n; i++) {
        copy1[i] = data[i];
        copy2[i] = data[i];
    }

    shell_sort(copy1, n);
    printf("Shell 排序: ");
    print_array(copy1, n);

    shell_sort_knuth(copy2, n);
    printf("Knuth 排序: ");
    print_array(copy2, n);

    return 0;
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
#include <iostream>
#include <vector>

/// 希尔排序（Shell 增量序列: n/2, n/4, ..., 1）
void shellSort(std::vector<int>& arr) {
    int n = static_cast<int>(arr.size());
    for (int gap = n / 2; gap > 0; gap /= 2) {
        for (int i = gap; i < n; i++) {
            int temp = arr[i];
            int j = i;
            while (j >= gap && arr[j - gap] > temp) {
                arr[j] = arr[j - gap];
                j -= gap;
            }
            arr[j] = temp;
        }
    }
}

/// 希尔排序（Knuth 增量序列: 1, 4, 13, 40, ...）
void shellSortKnuth(std::vector<int>& arr) {
    int n = static_cast<int>(arr.size());

    // 计算最大的 Knuth 间隔
    int gap = 1;
    while (gap < n / 3) {
        gap = gap * 3 + 1;
    }

    while (gap > 0) {
        for (int i = gap; i < n; i++) {
            int temp = arr[i];
            int j = i;
            while (j >= gap && arr[j - gap] > temp) {
                arr[j] = arr[j - gap];
                j -= gap;
            }
            arr[j] = temp;
        }
        gap /= 3;
    }
}

int main() {
    std::vector<int> data = {8, 9, 1, 7, 2, 3, 5, 4, 6, 0};

    std::cout << "原始数组: ";
    for (int x : data) std::cout << x << " ";
    std::cout << std::endl;

    auto copy1 = data;
    shellSort(copy1);
    std::cout << "Shell 排序: ";
    for (int x : copy1) std::cout << x << " ";
    std::cout << std::endl;

    auto copy2 = data;
    shellSortKnuth(copy2);
    std::cout << "Knuth 排序: ";
    for (int x : copy2) std::cout << x << " ";
    std::cout << std::endl;

    return 0;
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
/// 希尔排序（Shell 增量序列: n/2, n/4, ..., 1）
fn shell_sort(arr: &mut [i32]) {
    let n = arr.len();
    let mut gap = n / 2;

    while gap > 0 {
        for i in gap..n {
            let temp = arr[i];
            let mut j = i;
            while j >= gap && arr[j - gap] > temp {
                arr[j] = arr[j - gap];
                j -= gap;
            }
            arr[j] = temp;
        }
        gap /= 2;
    }
}

/// 希尔排序（Knuth 增量序列: 1, 4, 13, 40, ...）
fn shell_sort_knuth(arr: &mut [i32]) {
    let n = arr.len();

    // 计算最大的 Knuth 间隔
    let mut gap: usize = 1;
    while gap < n / 3 {
        gap = gap * 3 + 1;
    }

    while gap > 0 {
        for i in gap..n {
            let temp = arr[i];
            let mut j = i;
            while j >= gap && arr[j - gap] > temp {
                arr[j] = arr[j - gap];
                j -= gap;
            }
            arr[j] = temp;
        }
        gap /= 3;
    }
}

fn main() {
    let data = vec![8, 9, 1, 7, 2, 3, 5, 4, 6, 0];
    println!("原始数组: {:?}", data);

    let mut copy1 = data.clone();
    shell_sort(&mut copy1);
    println!("Shell 排序: {:?}", copy1);

    let mut copy2 = data.clone();
    shell_sort_knuth(&mut copy2);
    println!("Knuth 排序: {:?}", copy2);
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
public class ShellSort {

    /**
     * 希尔排序（Shell 增量序列: n/2, n/4, ..., 1）
     */
    public static void shellSort(int[] arr) {
        int n = arr.length;
        for (int gap = n / 2; gap > 0; gap /= 2) {
            for (int i = gap; i < n; i++) {
                int temp = arr[i];
                int j = i;
                while (j >= gap && arr[j - gap] > temp) {
                    arr[j] = arr[j - gap];
                    j -= gap;
                }
                arr[j] = temp;
            }
        }
    }

    /**
     * 希尔排序（Knuth 增量序列: 1, 4, 13, 40, ...）
     */
    public static void shellSortKnuth(int[] arr) {
        int n = arr.length;

        // 计算最大的 Knuth 间隔
        int gap = 1;
        while (gap < n / 3) {
            gap = gap * 3 + 1;
        }

        while (gap > 0) {
            for (int i = gap; i < n; i++) {
                int temp = arr[i];
                int j = i;
                while (j >= gap && arr[j - gap] > temp) {
                    arr[j] = arr[j - gap];
                    j -= gap;
                }
                arr[j] = temp;
            }
            gap /= 3;
        }
    }

    public static void main(String[] args) {
        int[] data = {8, 9, 1, 7, 2, 3, 5, 4, 6, 0};

        System.out.print("原始数组: ");
        for (int x : data) System.out.print(x + " ");
        System.out.println();

        int[] copy1 = data.clone();
        shellSort(copy1);
        System.out.print("Shell 排序: ");
        for (int x : copy1) System.out.print(x + " ");
        System.out.println();

        int[] copy2 = data.clone();
        shellSortKnuth(copy2);
        System.out.print("Knuth 排序: ");
        for (int x : copy2) System.out.print(x + " ");
        System.out.println();
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
/**
 * 希尔排序（Shell 增量序列: n/2, n/4, ..., 1）
 */
fun shellSort(arr: IntArray) {
    val n = arr.size
    var gap = n / 2

    while (gap > 0) {
        for (i in gap until n) {
            val temp = arr[i]
            var j = i
            while (j >= gap && arr[j - gap] > temp) {
                arr[j] = arr[j - gap]
                j -= gap
            }
            arr[j] = temp
        }
        gap /= 2
    }
}

/**
 * 希尔排序（Knuth 增量序列: 1, 4, 13, 40, ...）
 */
fun shellSortKnuth(arr: IntArray) {
    val n = arr.size

    // 计算最大的 Knuth 间隔
    var gap = 1
    while (gap < n / 3) {
        gap = gap * 3 + 1
    }

    while (gap > 0) {
        for (i in gap until n) {
            val temp = arr[i]
            var j = i
            while (j >= gap && arr[j - gap] > temp) {
                arr[j] = arr[j - gap]
                j -= gap
            }
            arr[j] = temp
        }
        gap /= 3
    }
}

fun main() {
    val data = intArrayOf(8, 9, 1, 7, 2, 3, 5, 4, 6, 0)
    println("原始数组: ${data.joinToString(" ")}")

    val copy1 = data.copyOf()
    shellSort(copy1)
    println("Shell 排序: ${copy1.joinToString(" ")}")

    val copy2 = data.copyOf()
    shellSortKnuth(copy2)
    println("Knuth 排序: ${copy2.joinToString(" ")}")
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
package main

import "fmt"

// shellSort 希尔排序（Shell 增量序列: n/2, n/4, ..., 1）
func shellSort(arr []int) {
	n := len(arr)
	for gap := n / 2; gap > 0; gap /= 2 {
		for i := gap; i < n; i++ {
			temp := arr[i]
			j := i
			for j >= gap && arr[j-gap] > temp {
				arr[j] = arr[j-gap]
				j -= gap
			}
			arr[j] = temp
		}
	}
}

// shellSortKnuth 希尔排序（Knuth 增量序列: 1, 4, 13, 40, ...）
func shellSortKnuth(arr []int) {
	n := len(arr)

	// 计算最大的 Knuth 间隔
	gap := 1
	for gap < n/3 {
		gap = gap*3 + 1
	}

	for gap > 0 {
		for i := gap; i < n; i++ {
			temp := arr[i]
			j := i
			for j >= gap && arr[j-gap] > temp {
				arr[j] = arr[j-gap]
				j -= gap
			}
			arr[j] = temp
		}
		gap /= 3
	}
}

func main() {
	data := []int{8, 9, 1, 7, 2, 3, 5, 4, 6, 0}
	fmt.Println("原始数组:", data)

	copy1 := make([]int, len(data))
	copy(copy1, data)
	shellSort(copy1)
	fmt.Println("Shell 排序:", copy1)

	copy2 := make([]int, len(data))
	copy(copy2, data)
	shellSortKnuth(copy2)
	fmt.Println("Knuth 排序:", copy2)
}
```

</TabItem>
</Tabs>

### 算法特点与适用场景

**优点：**

1. **简单高效**：实现代码简洁，仅需在插入排序的基础上增加一层增量循环
2. **原地排序**：不需要额外的存储空间，空间复杂度为 O(1)
3. **自适应**：对部分有序的数组，效率更高
4. **小规模数据表现优异**：对于中等规模（几百到几万个元素），常数因子小，实际运行速度快于许多 O(n log n) 算法

**缺点：**

1. **不稳定**：排序过程中可能改变相同元素的相对顺序
2. **时间复杂度依赖增量序列**：不同增量序列的性能差异较大，选择好的增量序列是关键
3. **不适合大规模数据**：当数据量非常大时，O(n√n) 仍不如 O(n log n) 算法

**与其他排序算法的比较：**

- 相比**插入排序**：希尔排序通过多轮不同间隔的分组排序，有效解决了插入排序在大规模乱序数据上效率低的问题
- 相比**快速排序**：希尔排序的最坏情况性能更可预测，不会出现快排的 O(n²) 退化问题（尽管快排平均更快）
- 相比**归并排序**：希尔排序不需要额外空间，是真正的原地排序
- 实际工程中，希尔排序常被用作**混合排序策略的一部分**，例如在小规模子数组上使用希尔排序代替插入排序

**适用场景：**

- 数据规模中等（n 在几百到几万之间）
- 内存空间有限，需要原地排序
- 实现简单性要求高，且对最坏情况有基本保证
- 作为其他算法（如 IntroSort）的辅助排序手段
## 归并排序（Merge Sort）

归并排序（Merge Sort）是一种基于**分治思想**（Divide and Conquer）的经典排序算法。其核心思想可以概括为三个步骤：**分解、排序、合并**。具体来说，归并排序将一个数组不断地从中间一分为二，直到每个子数组只包含一个元素（此时自然有序），然后将相邻的两个有序子数组两两合并，逐步还原为一个完整的有序数组。

归并排序由数学家约翰·冯·诺伊曼（John von Neumann）于 1945 年提出，是最早被严格分析时间复杂度的排序算法之一。它在理论和实践中都具有重要地位，广泛应用于外部排序、链表排序以及各类需要**稳定排序**的场景。

### 算法原理

归并排序的工作流程如下：

1. **分解（Divide）**：将当前数组从中间位置分成左右两个子数组。
2. **递归排序（Conquer）**：对左右两个子数组分别递归执行归并排序。
3. **合并（Merge）**：将两个已排序的子数组合并为一个有序数组。合并时使用双指针 technique，依次比较两个子数组的头部元素，将较小者放入结果数组。

由于每次都将数组一分为二，递归深度为 O(log n)；而每一层的合并操作总共需要 O(n) 的时间，因此总时间复杂度为 O(n log n)，且**最好、最坏、平均情况均相同**，非常稳定。

### 分治过程图示

以下 Mermaid 图展示了对数组 [38, 27, 43, 3, 9, 82, 10] 进行归并排序的完整分治过程：

```mermaid
graph TD
    A["[38, 27, 43, 3, 9, 82, 10]"] --> B["[38, 27, 43]"]
    A --> C["[3, 9, 82, 10]"]

    B --> D["[38]"]
    B --> E["[27, 43]"]

    E --> F["[27]"]
    E --> G["[43]"]

    C --> H["[3, 9]"]
    C --> I["[82, 10]"]

    H --> J["[3]"]
    H --> K["[9]"]

    I --> L["[82]"]
    I --> M["[10]"]

    F -->|"merge"| N["[27, 43]"]
    G -->|"merge"| N
    D -->|"merge"| O["[27, 38, 43]"]
    N -->|"merge"| O

    J -->|"merge"| P["[3, 9]"]
    K -->|"merge"| P
    L -->|"merge"| Q["[10, 82]"]
    M -->|"merge"| Q
    P -->|"merge"| R["[3, 9, 10, 82]"]
    Q -->|"merge"| R

    O -->|"merge"| S["[3, 9, 10, 27, 38, 43, 82]"]
    R -->|"merge"| S

    style A fill:#f9f,stroke:#333,stroke-width:2px
    style S fill:#9f9,stroke:#333,stroke-width:2px
```

### 具体示例

以数组 `[38, 27, 43, 3, 9, 82, 10]` 为例，详细演示归并排序的执行过程：

**第一轮：分解**

将数组从中间（索引 3）分为两半：
- 左半部分：`[38, 27, 43]`
- 右半部分：`[3, 9, 82, 10]`

**第二轮：继续分解**

- `[38, 27, 43]` → `[38]` 和 `[27, 43]`
- `[3, 9, 82, 10]` → `[3, 9]` 和 `[82, 10]`

**第三轮：分解到单个元素**

- `[27, 43]` → `[27]` 和 `[43]`
- `[3, 9]` → `[3]` 和 `[9]`
- `[82, 10]` → `[82]` 和 `[10]`

至此，所有子数组都只包含一个元素，分解阶段完成。

**第四轮：开始合并**

- `[27]` 和 `[43]` 合并 → `[27, 43]`
- `[38]` 和 `[27, 43]` 合并 → `[27, 38, 43]`
- `[3]` 和 `[9]` 合并 → `[3, 9]`
- `[82]` 和 `[10]` 合并 → `[10, 82]`
- `[3, 9]` 和 `[10, 82]` 合并 → `[3, 9, 10, 82]`

**第五轮：最终合并**

- `[27, 38, 43]` 和 `[3, 9, 10, 82]` 合并

合并过程（双指针）：
  - 比较 27 和 3 → 取 3 → 结果：`[3]`
  - 比较 27 和 9 → 取 9 → 结果：`[3, 9]`
  - 比较 27 和 10 → 取 10 → 结果：`[3, 9, 10]`
  - 比较 27 和 82 → 取 27 → 结果：`[3, 9, 10, 27]`
  - 比较 38 和 82 → 取 38 → 结果：`[3, 9, 10, 27, 38]`
  - 比较 43 和 82 → 取 43 → 结果：`[3, 9, 10, 27, 38, 43]`
  - 右半部分剩余 82 → 结果：`[3, 9, 10, 27, 38, 43, 82]`

排序完成！

### 复杂度分析

| 指标 | 复杂度 |
|------|--------|
| 最好时间复杂度 | O(n log n) |
| 平均时间复杂度 | O(n log n) |
| 最坏时间复杂度 | O(n log n) |
| 空间复杂度 | O(n) |
| 是否稳定 | **稳定** |

**关键特性：**
- **时间复杂度稳定**：无论输入数据的初始排列如何，归并排序始终执行 O(n log n) 次比较操作，不存在最坏情况退化的问题。
- **需要额外空间**：合并过程需要一个与原数组等大的临时数组来存放中间结果，因此空间复杂度为 O(n)。这是归并排序相较于原地排序算法（如堆排序）的主要劣势。
- **稳定排序**：在合并过程中，当两个元素相等时，优先取左边子数组的元素，从而保证了相等元素的相对顺序不变。
- **适合链表排序**：归并排序在链表上实现时可以做到 O(1) 的额外空间（只需重新调整指针），因此是链表排序的首选算法。

### 代码实现

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
def merge_sort(arr: list) -> list:
    """归并排序"""
    if len(arr) <= 1:
        return arr

    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])

    return merge(left, right)


def merge(left: list, right: list) -> list:
    """合并两个有序数组"""
    result = []
    i, j = 0, 0

    while i < len(left) and j < len(right):
        if left[i] <= right[j]:  # 使用 <= 保证稳定性
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1

    result.extend(left[i:])
    result.extend(right[j:])
    return result


# 示例
if __name__ == "__main__":
    arr = [38, 27, 43, 3, 9, 82, 10]
    print(f"排序前: {arr}")
    sorted_arr = merge_sort(arr)
    print(f"排序后: {sorted_arr}")
```

</TabItem>
<TabItem value="c" label="C">

```c
#include <stdio.h>
#include <stdlib.h>

/* 合并两个有序子数组 arr[left..mid] 和 arr[mid+1..right] */
void merge(int arr[], int left, int mid, int right) {
    int n1 = mid - left + 1;
    int n2 = right - mid;

    int *L = (int *)malloc(n1 * sizeof(int));
    int *R = (int *)malloc(n2 * sizeof(int));

    for (int i = 0; i < n1; i++)
        L[i] = arr[left + i];
    for (int j = 0; j < n2; j++)
        R[j] = arr[mid + 1 + j];

    int i = 0, j = 0, k = left;
    while (i < n1 && j < n2) {
        if (L[i] <= R[j]) {  /* 使用 <= 保证稳定性 */
            arr[k++] = L[i++];
        } else {
            arr[k++] = R[j++];
        }
    }

    while (i < n1) arr[k++] = L[i++];
    while (j < n2) arr[k++] = R[j++];

    free(L);
    free(R);
}

/* 归并排序 */
void merge_sort(int arr[], int left, int right) {
    if (left < right) {
        int mid = left + (right - left) / 2;
        merge_sort(arr, left, mid);
        merge_sort(arr, mid + 1, right);
        merge(arr, left, mid, right);
    }
}

/* 打印数组 */
void print_array(int arr[], int n) {
    for (int i = 0; i < n; i++)
        printf("%d ", arr[i]);
    printf("\n");
}

int main() {
    int arr[] = {38, 27, 43, 3, 9, 82, 10};
    int n = sizeof(arr) / sizeof(arr[0]);

    printf("排序前: ");
    print_array(arr, n);

    merge_sort(arr, 0, n - 1);

    printf("排序后: ");
    print_array(arr, n);

    return 0;
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
#include <iostream>
#include <vector>

// 合并两个有序子数组
void merge(std::vector<int>& arr, int left, int mid, int right) {
    std::vector<int> temp(right - left + 1);
    int i = left, j = mid + 1, k = 0;

    while (i <= mid && j <= right) {
        if (arr[i] <= arr[j]) {  // 使用 <= 保证稳定性
            temp[k++] = arr[i++];
        } else {
            temp[k++] = arr[j++];
        }
    }

    while (i <= mid) temp[k++] = arr[i++];
    while (j <= right) temp[k++] = arr[j++];

    for (int p = 0; p < k; p++) {
        arr[left + p] = temp[p];
    }
}

// 归并排序
void merge_sort(std::vector<int>& arr, int left, int right) {
    if (left < right) {
        int mid = left + (right - left) / 2;
        merge_sort(arr, left, mid);
        merge_sort(arr, mid + 1, right);
        merge(arr, left, mid, right);
    }
}

// 打印数组
void print_array(const std::vector<int>& arr) {
    for (int val : arr)
        std::cout << val << " ";
    std::cout << std::endl;
}

int main() {
    std::vector<int> arr = {38, 27, 43, 3, 9, 82, 10};

    std::cout << "排序前: ";
    print_array(arr);

    merge_sort(arr, 0, arr.size() - 1);

    std::cout << "排序后: ";
    print_array(arr);

    return 0;
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
/// 合并两个有序子数组
fn merge(arr: &mut [i32], left: usize, mid: usize, right: usize) {
    let mut temp = Vec::with_capacity(right - left + 1);
    let mut i = left;
    let mut j = mid + 1;

    while i <= mid && j <= right {
        if arr[i] <= arr[j] {
            // 使用 <= 保证稳定性
            temp.push(arr[i]);
            i += 1;
        } else {
            temp.push(arr[j]);
            j += 1;
        }
    }

    while i <= mid {
        temp.push(arr[i]);
        i += 1;
    }

    while j <= right {
        temp.push(arr[j]);
        j += 1;
    }

    for (idx, &val) in temp.iter().enumerate() {
        arr[left + idx] = val;
    }
}

/// 归并排序
fn merge_sort(arr: &mut [i32], left: usize, right: usize) {
    if left < right {
        let mid = left + (right - left) / 2;
        merge_sort(arr, left, mid);
        merge_sort(arr, mid + 1, right);
        merge(arr, left, mid, right);
    }
}

fn main() {
    let mut arr = vec![38, 27, 43, 3, 9, 82, 10];

    println!("排序前: {:?}", arr);

    let len = arr.len();
    merge_sort(&mut arr, 0, len - 1);

    println!("排序后: {:?}", arr);
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
public class MergeSort {

    // 合并两个有序子数组
    private static void merge(int[] arr, int left, int mid, int right) {
        int[] temp = new int[right - left + 1];
        int i = left, j = mid + 1, k = 0;

        while (i <= mid && j <= right) {
            if (arr[i] <= arr[j]) {  // 使用 <= 保证稳定性
                temp[k++] = arr[i++];
            } else {
                temp[k++] = arr[j++];
            }
        }

        while (i <= mid) temp[k++] = arr[i++];
        while (j <= right) temp[k++] = arr[j++];

        for (int p = 0; p < k; p++) {
            arr[left + p] = temp[p];
        }
    }

    // 归并排序
    public static void mergeSort(int[] arr, int left, int right) {
        if (left < right) {
            int mid = left + (right - left) / 2;
            mergeSort(arr, left, mid);
            mergeSort(arr, mid + 1, right);
            merge(arr, left, mid, right);
        }
    }

    // 打印数组
    private static void printArray(int[] arr) {
        for (int val : arr)
            System.out.print(val + " ");
        System.out.println();
    }

    public static void main(String[] args) {
        int[] arr = {38, 27, 43, 3, 9, 82, 10};

        System.out.print("排序前: ");
        printArray(arr);

        mergeSort(arr, 0, arr.length - 1);

        System.out.print("排序后: ");
        printArray(arr);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
fun merge(arr: IntArray, left: Int, mid: Int, right: Int) {
    val temp = IntArray(right - left + 1)
    var i = left
    var j = mid + 1
    var k = 0

    while (i <= mid && j <= right) {
        if (arr[i] <= arr[j]) {  // 使用 <= 保证稳定性
            temp[k++] = arr[i++]
        } else {
            temp[k++] = arr[j++]
        }
    }

    while (i <= mid) temp[k++] = arr[i++]
    while (j <= right) temp[k++] = arr[j++]

    for (p in 0 until k) {
        arr[left + p] = temp[p]
    }
}

fun mergeSort(arr: IntArray, left: Int, right: Int) {
    if (left < right) {
        val mid = left + (right - left) / 2
        mergeSort(arr, left, mid)
        mergeSort(arr, mid + 1, right)
        merge(arr, left, mid, right)
    }
}

fun main() {
    val arr = intArrayOf(38, 27, 43, 3, 9, 82, 10)

    println("排序前: ${arr.joinToString(", ")}")

    mergeSort(arr, 0, arr.size - 1)

    println("排序后: ${arr.joinToString(", ")}")
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
package main

import "fmt"

// merge 合并两个有序子数组
func merge(arr []int, left, mid, right int) {
	temp := make([]int, right-left+1)
	i, j, k := left, mid+1, 0

	for i <= mid && j <= right {
		if arr[i] <= arr[j] { // 使用 <= 保证稳定性
			temp[k] = arr[i]
			i++
		} else {
			temp[k] = arr[j]
			j++
		}
		k++
	}

	for i <= mid {
		temp[k] = arr[i]
		i++
		k++
	}

	for j <= right {
		temp[k] = arr[j]
		j++
		k++
	}

	for p := 0; p < k; p++ {
		arr[left+p] = temp[p]
	}
}

// mergeSort 归并排序
func mergeSort(arr []int, left, right int) {
	if left < right {
		mid := left + (right-left)/2
		mergeSort(arr, left, mid)
		mergeSort(arr, mid+1, right)
		merge(arr, left, mid, right)
	}
}

func main() {
	arr := []int{38, 27, 43, 3, 9, 82, 10}

	fmt.Printf("排序前: %v\n", arr)

	mergeSort(arr, 0, len(arr)-1)

	fmt.Printf("排序后: %v\n", arr)
}
```

</TabItem>
</Tabs>

### 算法特性总结

| 特性 | 说明 |
|------|------|
| **稳定性** | 稳定排序，相等元素的相对顺序在排序后保持不变 |
| **时间复杂度** | O(n log n)，最好、平均、最坏情况均相同 |
| **空间复杂度** | O(n)，需要与原数组等大的额外空间 |
| **适用场景** | 链表排序、外部排序、需要稳定排序的场景 |
| **劣势** | 空间开销较大，不如原地排序算法节省内存 |
## 快速排序（Quick Sort）

快速排序（Quick Sort）是由 Tony Hoare 于 1960 年提出的一种高效排序算法，广泛应用于各种编程语言的标准库中。它采用**分治法（Divide and Conquer）**策略，核心思想是：从数组中选取一个**基准元素（pivot）**，然后通过一趟**分区（partition）**操作，将数组划分为两部分——左边部分的所有元素均不大于基准，右边部分的所有元素均不小于基准，最后对左右两个子数组分别递归执行相同的操作，直到整个数组有序。

### 算法步骤

1. **选择基准（Pick a pivot）**：从当前待排序区间中选取一个元素作为基准值。常见的选法有选取第一个元素、最后一个元素、中间元素或随机选取。
2. **分区（Partition）**：对区间进行扫描和交换，使得最终基准元素被放置到其正确的位置上，左侧元素均不大于基准，右侧元素均不小于基准。
3. **递归排序（Recursive sort）**：对基准左侧和右侧的子区间分别递归调用快速排序。
4. **终止条件（Base case）**：当子区间的长度为 0 或 1 时，无需排序，直接返回。

本文代码统一采用 **Lomuto 分区方案**：选取区间最右侧元素作为基准，维护指针 `i` 标记小于等于基准区域的边界，遍历区间并将小于等于基准的元素交换到左侧，最后将基准放到正确位置。

### 执行过程图示

以下 Mermaid 图展示了对数组 `[10, 80, 30, 90, 40, 50, 70]` 进行快速排序时，分区与递归调用的完整过程：

```mermaid
graph TD
    A["QuickSort([10, 80, 30, 90, 40, 50, 70])\n选取 pivot = 70（最右元素）"]
    A --> B["分区完成后:\n[10, 30, 40, 50, **70**, 90, 80]\n70 已在正确位置 (index=4)"]
    B --> C["QuickSort(左: [10, 30, 40, 50])\npivot = 50"]
    B --> D["QuickSort(右: [90, 80])\npivot = 80"]

    C --> E["分区完成:\n[10, 30, 40, **50**]\n50 已就位 (index=3)"]
    E --> F["QuickSort([10, 30, 40])\npivot = 40"]
    E --> G["右子区间为空，无需排序"]

    D --> H["分区完成:\n[**80**, 90]\n80 已就位 (index=5)"]
    H --> I["左子区间为空"]
    H --> J["QuickSort([90])\n仅一个元素，直接返回"]

    F --> K["分区完成:\n[10, 30, **40**]\n40 已就位 (index=2)"]
    K --> L["QuickSort([10, 30])\npivot = 30"]
    K --> M["右子区间为空"]

    L --> N["分区完成:\n[10, **30**]\n30 已就位"]
    N --> O["QuickSort([10])\n直接返回"]
    N --> P["右子区间为空"]

    style A fill:#4a9eff,color:#fff
    style B fill:#4a9eff,color:#fff
    style E fill:#4ecdc4,color:#fff
    style H fill:#4ecdc4,color:#fff
    style K fill:#ff6b6b,color:#fff
    style N fill:#ff6b6b,color:#fff
```

最终排序结果：`[10, 30, 40, 50, 70, 80, 90]`

### 具体示例详解

以数组 `[10, 80, 30, 90, 40, 50, 70]` 为例，使用 Lomuto 分区方案（选最右元素 70 为基准），完整执行过程如下：

**第一趟分区（pivot = 70）：**

| 步骤 | 当前操作 | 数组状态 | 指针 i |
|------|---------|---------|--------|
| 初始 | 选取 pivot = 70 | [10, 80, 30, 90, 40, 50, **70**] | i = -1 |
| j=0 | arr[0]=10 &lt;= 70, 交换 arr[0] 与 arr[i+1], i++ | [**10**, 80, 30, 90, 40, 50, 70] | i = 0 |
| j=1 | arr[1]=80 &gt; 70, 跳过 | [10, 80, 30, 90, 40, 50, 70] | i = 0 |
| j=2 | arr[2]=30 &lt;= 70, 交换 arr[2] 与 arr[i+1], i++ | [10, **30**, 80, 90, 40, 50, 70] | i = 1 |
| j=3 | arr[3]=90 &gt; 70, 跳过 | [10, 30, 80, 90, 40, 50, 70] | i = 1 |
| j=4 | arr[4]=40 &lt;= 70, 交换 arr[4] 与 arr[i+1], i++ | [10, 30, **40**, 90, 80, 50, 70] | i = 2 |
| j=5 | arr[5]=50 &lt;= 70, 交换 arr[5] 与 arr[i+1], i++ | [10, 30, 40, **50**, 80, 90, 70] | i = 3 |
| 结束 | 交换 pivot(arr[6]) 与 arr[i+1] | [10, 30, 40, 50, **70**, 90, 80] | pivot 在 index=4 |

分区完成后，70 已经处于正确位置，左侧 `[10, 30, 40, 50]` 均不大于 70，右侧 `[90, 80]` 均不小于 70。接下来对左右子数组递归执行相同操作，最终得到有序数组 `[10, 30, 40, 50, 70, 80, 90]`。

### 复杂度分析

| 指标 | 复杂度 | 说明 |
|------|--------|------|
| 最优时间复杂度 | **O(n log n)** | 每次分区都能均匀地将数组一分为二 |
| 平均时间复杂度 | **O(n log n)** | 随机数据下分区大致均匀，期望递归深度为 log n |
| 最坏时间复杂度 | **O(n²)** | 每次选取的基准恰好是最大或最小值（如已排序数组取首/尾元素为基准） |
| 空间复杂度 | **O(log n)** 平均 / **O(n)** 最坏 | 递归调用栈的深度取决于递归树的高度 |
| 稳定性 | **不稳定** | 分区过程中的交换操作可能改变相等元素的相对顺序 |

> **平均 O(n log n) 与最坏 O(n²) 的说明：** 快速排序的性能高度依赖于基准的选择。在平均情况下，基准能将数组大致均分，递归树高度约为 log n，每层分区的总工作量为 n，因此总体为 O(n log n)。但在最坏情况下（例如数组已有序且每次选取首/尾元素为基准），每次分区只能减少一个元素，递归深度退化为 n，总体变为 O(n²)。

### 如何避免最坏情况

1. **随机选取基准（Randomized pivot）**：在分区前随机选择一个元素与最右元素交换，使得最坏情况在概率上极难出现。
2. **三数取中法（Median-of-three）**：取首、中、尾三个元素的中位数作为基准，有效避免已排序数据的退化。
3. **切换到插入排序（Introsort）**：当递归深度超过阈值时，切换到堆排序，保证最坏 O(n log n)；当子数组很小时切换到插入排序提升常数性能。C++ STL 中的 `std::sort` 就采用了这种策略。

### 代码实现

以下代码统一采用 **Lomuto 分区方案**，选取最右元素为基准：

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
def partition(arr, low, high):
    """Lomuto 分区：选取 arr[high] 为基准"""
    pivot = arr[high]
    i = low - 1  # i 指向小于等于 pivot 区域的末尾
    for j in range(low, high):
        if arr[j] <= pivot:
            i += 1
            arr[i], arr[j] = arr[j], arr[i]
    arr[i + 1], arr[high] = arr[high], arr[i + 1]
    return i + 1


def quick_sort(arr, low, high):
    """快速排序主函数"""
    if low < high:
        pi = partition(arr, low, high)
        quick_sort(arr, low, pi - 1)   # 递归排序左半部分
        quick_sort(arr, pi + 1, high)   # 递归排序右半部分


# 使用示例
data = [10, 80, 30, 90, 40, 50, 70]
quick_sort(data, 0, len(data) - 1)
print(data)  # [10, 30, 40, 50, 70, 80, 90]
```

</TabItem>
<TabItem value="c" label="C">

```c
#include <stdio.h>

/* Lomuto 分区：选取 arr[high] 为基准 */
int partition(int arr[], int low, int high) {
    int pivot = arr[high];
    int i = low - 1;
    int temp;
    for (int j = low; j < high; j++) {
        if (arr[j] <= pivot) {
            i++;
            temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
        }
    }
    temp = arr[i + 1];
    arr[i + 1] = arr[high];
    arr[high] = temp;
    return i + 1;
}

/* 快速排序 */
void quick_sort(int arr[], int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quick_sort(arr, low, pi - 1);
        quick_sort(arr, pi + 1, high);
    }
}

int main(void) {
    int data[] = {10, 80, 30, 90, 40, 50, 70};
    int n = sizeof(data) / sizeof(data[0]);
    quick_sort(data, 0, n - 1);
    for (int i = 0; i < n; i++) {
        printf("%d ", data[i]);  // 10 30 40 50 70 80 90
    }
    printf("\n");
    return 0;
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
#include <iostream>
#include <vector>

// Lomuto 分区：选取 arr[high] 为基准
int partition(std::vector<int>& arr, int low, int high) {
    int pivot = arr[high];
    int i = low - 1;
    for (int j = low; j < high; j++) {
        if (arr[j] <= pivot) {
            i++;
            std::swap(arr[i], arr[j]);
        }
    }
    std::swap(arr[i + 1], arr[high]);
    return i + 1;
}

// 快速排序
void quick_sort(std::vector<int>& arr, int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quick_sort(arr, low, pi - 1);
        quick_sort(arr, pi + 1, high);
    }
}

int main() {
    std::vector<int> data = {10, 80, 30, 90, 40, 50, 70};
    quick_sort(data, 0, static_cast<int>(data.size()) - 1);
    for (int x : data) {
        std::cout << x << " ";  // 10 30 40 50 70 80 90
    }
    std::cout << std::endl;
    return 0;
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
/// Lomuto 分区：选取 arr[high] 为基准
fn partition(arr: &mut [i32], low: usize, high: usize) -> usize {
    let pivot = arr[high];
    let mut i = low; // i 指向小于等于 pivot 区域的末尾的下一个位置
    for j in low..high {
        if arr[j] <= pivot {
            arr.swap(i, j);
            i += 1;
        }
    }
    arr.swap(i, high);
    i
}

/// 快速排序
fn quick_sort(arr: &mut [i32], low: usize, high: usize) {
    if low < high {
        let pi = partition(arr, low, high);
        if pi > 0 {
            quick_sort(arr, low, pi - 1);
        }
        quick_sort(arr, pi + 1, high);
    }
}

fn main() {
    let mut data = vec![10, 80, 30, 90, 40, 50, 70];
    let len = data.len();
    quick_sort(&mut data, 0, len - 1);
    println!("{:?}", data); // [10, 30, 40, 50, 70, 80, 90]
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
public class QuickSort {

    // Lomuto 分区：选取 arr[high] 为基准
    private static int partition(int[] arr, int low, int high) {
        int pivot = arr[high];
        int i = low - 1;
        for (int j = low; j < high; j++) {
            if (arr[j] <= pivot) {
                i++;
                int temp = arr[i];
                arr[i] = arr[j];
                arr[j] = temp;
            }
        }
        int temp = arr[i + 1];
        arr[i + 1] = arr[high];
        arr[high] = temp;
        return i + 1;
    }

    // 快速排序
    public static void quickSort(int[] arr, int low, int high) {
        if (low < high) {
            int pi = partition(arr, low, high);
            quickSort(arr, low, pi - 1);
            quickSort(arr, pi + 1, high);
        }
    }

    public static void main(String[] args) {
        int[] data = {10, 80, 30, 90, 40, 50, 70};
        quickSort(data, 0, data.length - 1);
        for (int x : data) {
            System.out.print(x + " ");  // 10 30 40 50 70 80 90
        }
        System.out.println();
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
fun partition(arr: IntArray, low: Int, high: Int): Int {
    // Lomuto 分区：选取 arr[high] 为基准
    val pivot = arr[high]
    var i = low - 1
    for (j in low until high) {
        if (arr[j] <= pivot) {
            i++
            val temp = arr[i]
            arr[i] = arr[j]
            arr[j] = temp
        }
    }
    val temp = arr[i + 1]
    arr[i + 1] = arr[high]
    arr[high] = temp
    return i + 1
}

fun quickSort(arr: IntArray, low: Int, high: Int) {
    if (low < high) {
        val pi = partition(arr, low, high)
        quickSort(arr, low, pi - 1)
        quickSort(arr, pi + 1, high)
    }
}

fun main() {
    val data = intArrayOf(10, 80, 30, 90, 40, 50, 70)
    quickSort(data, 0, data.size - 1)
    println(data.joinToString(" "))  // 10 30 40 50 70 80 90
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
package main

import "fmt"

// Lomuto 分区：选取 arr[high] 为基准
func partition(arr []int, low, high int) int {
	pivot := arr[high]
	i := low - 1
	for j := low; j < high; j++ {
		if arr[j] <= pivot {
			i++
			arr[i], arr[j] = arr[j], arr[i]
		}
	}
	arr[i+1], arr[high] = arr[high], arr[i+1]
	return i + 1
}

// 快速排序
func quickSort(arr []int, low, high int) {
	if low < high {
		pi := partition(arr, low, high)
		quickSort(arr, low, pi-1)
		quickSort(arr, pi+1, high)
	}
}

func main() {
	data := []int{10, 80, 30, 90, 40, 50, 70}
	quickSort(data, 0, len(data)-1)
	fmt.Println(data) // [10 30 40 50 70 80 90]
}
```

</TabItem>
</Tabs>
## 堆排序（Heap Sort）

堆排序是一种基于**二叉堆**数据结构的比较排序算法。它的核心思想是利用堆的性质来高效地找到当前未排序部分中的最大（或最小）元素，然后将其放到正确的位置。堆排序具有**O(n log n) 的最坏时间复杂度保证**，是一种**原地排序**算法（空间复杂度 O(1)），但它是**不稳定**的排序算法。

### 算法原理

堆排序主要分为两个阶段：

1. **建堆（Build Heap）**：将无序数组构建成一个最大堆（Max Heap）。最大堆要求每个节点的值都大于或等于其子节点的值。从最后一个非叶子节点开始，自底向上调用堆化操作，即可在线性时间内将数组转换为最大堆。
2. **排序（Sort）**：反复执行以下操作：将堆顶（最大值）与堆的最后一个元素交换，缩小堆的大小，然后对新的堆顶进行向下堆化（Heapify Down），以恢复最大堆性质。重复此过程直到堆中只剩一个元素。

### 过程演示

以数组 `[4, 10, 3, 5, 1]` 为例，演示堆排序的完整过程。

**第一步：建堆**

从最后一个非叶子节点（索引 1，值为 10）开始，自底向上进行堆化：

```
初始数组: [4, 10, 3, 5, 1]
索引:      0   1  2  3  4

树形结构:
        4
       / \
      10   3
     / \
    5   1
```

对索引 1（值 10）进行堆化：10 > 5 且 10 > 1，无需调整。
对索引 0（值 4）进行堆化：4 < 10，交换 4 和 10，然后对新位置的 4 继续堆化：4 < 5，交换 4 和 5。

```
建堆后: [10, 5, 3, 4, 1]

树形结构:
        10
       / \
      5    3
     / \
    4   1
```

**第二步：排序**

- **第 1 轮**：交换堆顶 10 和末尾 1，数组变为 `[1, 5, 3, 4, | 10]`，堆大小减为 4。对堆顶 1 堆化：1 < 5，交换；1 < 4，交换。堆变为 `[5, 4, 3, 1]`。
- **第 2 轮**：交换堆顶 5 和末尾 1，数组变为 `[1, 4, 3, | 5, 10]`，堆大小减为 3。对堆顶 1 堆化：1 < 4，交换。堆变为 `[4, 1, 3]`。
- **第 3 轮**：交换堆顶 4 和末尾 3，数组变为 `[3, 1, | 4, 5, 10]`，堆大小减为 2。对堆顶 3 堆化：3 > 1，无需调整。
- **第 4 轮**：交换堆顶 3 和末尾 1，数组变为 `[1, | 3, 4, 5, 10]`，堆大小减为 1。

最终排序结果：`[1, 3, 4, 5, 10]`

### Mermaid 流程图

```mermaid
graph TD
    subgraph 建堆阶段
        A["[4, 10, 3, 5, 1]"] -->|堆化| B["[10, 5, 3, 4, 1]"]
    end
    subgraph 排序阶段
        B -->|交换堆顶与末尾| C["[1, 5, 3, 4 | 10]"]
        C -->|堆化| D["[5, 4, 3, 1 | 10]"]
        D -->|交换堆顶与末尾| E["[1, 4, 3 | 5, 10]"]
        E -->|堆化| F["[4, 1, 3 | 5, 10]"]
        F -->|交换堆顶与末尾| G["[3, 1 | 4, 5, 10]"]
        G -->|堆化| H["[3, 1 | 4, 5, 10]"]
        H -->|交换堆顶与末尾| I["[1 | 3, 4, 5, 10]"]
    end
    I --> J["排序完成: [1, 3, 4, 5, 10]"]
```

### 复杂度分析

| 指标 | 复杂度 |
|------|--------|
| 最好时间复杂度 | O(n log n) |
| 平均时间复杂度 | O(n log n) |
| 最坏时间复杂度 | O(n log n) |
| 空间复杂度 | O(1) |
| 稳定性 | 不稳定 |

**说明**：
- 建堆的时间复杂度为 O(n)，排序阶段需要进行 n-1 次堆化操作，每次 O(log n)，因此总时间复杂度为 **O(n log n)**。
- 堆排序是**原地排序**，只需要常数级别的额外空间。
- 堆排序是**不稳定**的，因为在交换堆顶元素和末尾元素时，可能改变相等元素的相对顺序。

### 代码实现

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
def heapify(arr, n, i):
    """对以 i 为根的子树进行向下堆化"""
    largest = i
    left = 2 * i + 1
    right = 2 * i + 2

    if left < n and arr[left] > arr[largest]:
        largest = left

    if right < n and arr[right] > arr[largest]:
        largest = right

    if largest != i:
        arr[i], arr[largest] = arr[largest], arr[i]
        heapify(arr, n, largest)


def heap_sort(arr):
    n = len(arr)

    # 建堆：从最后一个非叶子节点开始
    for i in range(n // 2 - 1, -1, -1):
        heapify(arr, n, i)

    # 排序：逐个提取最大值
    for i in range(n - 1, 0, -1):
        arr[0], arr[i] = arr[i], arr[0]
        heapify(arr, i, 0)

    return arr


# 测试
arr = [4, 10, 3, 5, 1]
print("排序前:", arr)
print("排序后:", heap_sort(arr))
```

</TabItem>
<TabItem value="c" label="C">

```c
#include <stdio.h>

void swap(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

void heapify(int arr[], int n, int i) {
    int largest = i;
    int left = 2 * i + 1;
    int right = 2 * i + 2;

    if (left < n && arr[left] > arr[largest])
        largest = left;

    if (right < n && arr[right] > arr[largest])
        largest = right;

    if (largest != i) {
        swap(&arr[i], &arr[largest]);
        heapify(arr, n, largest);
    }
}

void heapSort(int arr[], int n) {
    // 建堆
    for (int i = n / 2 - 1; i >= 0; i--)
        heapify(arr, n, i);

    // 排序
    for (int i = n - 1; i > 0; i--) {
        swap(&arr[0], &arr[i]);
        heapify(arr, i, 0);
    }
}

int main() {
    int arr[] = {4, 10, 3, 5, 1};
    int n = sizeof(arr) / sizeof(arr[0]);

    printf("排序前: ");
    for (int i = 0; i < n; i++)
        printf("%d ", arr[i]);
    printf("\n");

    heapSort(arr, n);

    printf("排序后: ");
    for (int i = 0; i < n; i++)
        printf("%d ", arr[i]);
    printf("\n");

    return 0;
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
#include <iostream>
#include <vector>
using namespace std;

void heapify(vector<int>& arr, int n, int i) {
    int largest = i;
    int left = 2 * i + 1;
    int right = 2 * i + 2;

    if (left < n && arr[left] > arr[largest])
        largest = left;

    if (right < n && arr[right] > arr[largest])
        largest = right;

    if (largest != i) {
        swap(arr[i], arr[largest]);
        heapify(arr, n, largest);
    }
}

void heapSort(vector<int>& arr) {
    int n = arr.size();

    // 建堆
    for (int i = n / 2 - 1; i >= 0; i--)
        heapify(arr, n, i);

    // 排序
    for (int i = n - 1; i > 0; i--) {
        swap(arr[0], arr[i]);
        heapify(arr, i, 0);
    }
}

int main() {
    vector<int> arr = {4, 10, 3, 5, 1};

    cout << "排序前: ";
    for (int x : arr) cout << x << " ";
    cout << endl;

    heapSort(arr);

    cout << "排序后: ";
    for (int x : arr) cout << x << " ";
    cout << endl;

    return 0;
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
fn heapify(arr: &mut Vec<i32>, n: usize, i: usize) {
    let mut largest = i;
    let left = 2 * i + 1;
    let right = 2 * i + 2;

    if left < n && arr[left] > arr[largest] {
        largest = left;
    }

    if right < n && arr[right] > arr[largest] {
        largest = right;
    }

    if largest != i {
        arr.swap(i, largest);
        heapify(arr, n, largest);
    }
}

fn heap_sort(arr: &mut Vec<i32>) {
    let n = arr.len();

    // 建堆
    for i in (0..n / 2).rev() {
        heapify(arr, n, i);
    }

    // 排序
    for i in (1..n).rev() {
        arr.swap(0, i);
        heapify(arr, i, 0);
    }
}

fn main() {
    let mut arr = vec![4, 10, 3, 5, 1];

    println!("排序前: {:?}", arr);
    heap_sort(&mut arr);
    println!("排序后: {:?}", arr);
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
public class HeapSort {

    private static void heapify(int[] arr, int n, int i) {
        int largest = i;
        int left = 2 * i + 1;
        int right = 2 * i + 2;

        if (left < n && arr[left] > arr[largest])
            largest = left;

        if (right < n && arr[right] > arr[largest])
            largest = right;

        if (largest != i) {
            int temp = arr[i];
            arr[i] = arr[largest];
            arr[largest] = temp;
            heapify(arr, n, largest);
        }
    }

    public static void heapSort(int[] arr) {
        int n = arr.length;

        // 建堆
        for (int i = n / 2 - 1; i >= 0; i--)
            heapify(arr, n, i);

        // 排序
        for (int i = n - 1; i > 0; i--) {
            int temp = arr[0];
            arr[0] = arr[i];
            arr[i] = temp;
            heapify(arr, i, 0);
        }
    }

    public static void main(String[] args) {
        int[] arr = {4, 10, 3, 5, 1};

        System.out.print("排序前: ");
        for (int x : arr) System.out.print(x + " ");
        System.out.println();

        heapSort(arr);

        System.out.print("排序后: ");
        for (int x : arr) System.out.print(x + " ");
        System.out.println();
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
fun heapify(arr: IntArray, n: Int, i: Int) {
    var largest = i
    val left = 2 * i + 1
    val right = 2 * i + 2

    if (left < n && arr[left] > arr[largest])
        largest = left

    if (right < n && arr[right] > arr[largest])
        largest = right

    if (largest != i) {
        val temp = arr[i]
        arr[i] = arr[largest]
        arr[largest] = temp
        heapify(arr, n, largest)
    }
}

fun heapSort(arr: IntArray) {
    val n = arr.size

    // 建堆
    for (i in n / 2 - 1 downTo 0)
        heapify(arr, n, i)

    // 排序
    for (i in n - 1 downTo 1) {
        val temp = arr[0]
        arr[0] = arr[i]
        arr[i] = temp
        heapify(arr, i, 0)
    }
}

fun main() {
    val arr = intArrayOf(4, 10, 3, 5, 1)

    println("排序前: ${arr.joinToString(" ")}")
    heapSort(arr)
    println("排序后: ${arr.joinToString(" ")}")
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
package main

import "fmt"

func heapify(arr []int, n, i int) {
    largest := i
    left := 2*i + 1
    right := 2*i + 2

    if left < n && arr[left] > arr[largest] {
        largest = left
    }

    if right < n && arr[right] > arr[largest] {
        largest = right
    }

    if largest != i {
        arr[i], arr[largest] = arr[largest], arr[i]
        heapify(arr, n, largest)
    }
}

func heapSort(arr []int) {
    n := len(arr)

    // 建堆
    for i := n/2 - 1; i >= 0; i-- {
        heapify(arr, n, i)
    }

    // 排序
    for i := n - 1; i > 0; i-- {
        arr[0], arr[i] = arr[i], arr[0]
        heapify(arr, i, 0)
    }
}

func main() {
    arr := []int{4, 10, 3, 5, 1}

    fmt.Println("排序前:", arr)
    heapSort(arr)
    fmt.Println("排序后:", arr)
}
```

</TabItem>
</Tabs>

### 总结

堆排序是一种高效且稳定的排序算法选择，特别适合以下场景：

- **需要最坏情况保证**：堆排序的最坏时间复杂度始终为 O(n log n)，不像快速排序在最坏情况下会退化到 O(n²)。
- **内存受限**：堆排序是原地排序，只需 O(1) 的额外空间。
- **不适合**：如果需要稳定排序（保持相等元素的相对顺序），应选择归并排序等稳定算法。
## 计数排序（Counting Sort）

计数排序是一种**非比较排序**算法，其核心思想是统计每个值出现的次数，然后根据统计结果将元素放回正确的位置。与基于比较的排序算法不同，计数排序通过额外的计数数组来确定元素的最终位置，从而突破了 `O(n log n)` 的下界，实现了线性时间复杂度。

### 算法原理

计数排序的执行过程分为以下几个步骤：

1. **统计频次**：遍历输入数组，统计每个值出现的次数，存入计数数组 `count[]`。
2. **计算前缀和**：对计数数组进行累加，使得 `count[i]` 表示值 `i` 在最终排序数组中的结束位置。
3. **反向填充**：从后往前遍历原始数组（保证稳定性），根据计数数组将每个元素放到输出数组的正确位置，并将对应计数减一。

### 图解示例

以输入数组 `[4, 2, 2, 8, 3, 3, 1]` 为例，排序过程如下：

```mermaid
graph TD
    A["输入数组: [4, 2, 2, 8, 3, 3, 1]"] --> B["步骤1: 统计频次"]
    B --> C["count[1]=1, count[2]=2, count[3]=2, count[4]=1, count[8]=1"]
    C --> D["步骤2: 计算前缀和"]
    D --> E["count[1]=1, count[2]=3, count[3]=5, count[4]=6, count[8]=7"]
    E --> F["步骤3: 反向填充输出数组"]
    F --> G["输出数组: [1, 2, 2, 3, 3, 4, 8]"]
```

详细过程：

**步骤 1 —— 统计频次**：遍历数组，统计每个值出现的次数。

| 索引 (值) | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|-----------|---|---|---|---|---|---|---|---|---|
| count     | 0 | 1 | 2 | 2 | 1 | 0 | 0 | 0 | 1 |

- 值 `1` 出现 1 次，值 `2` 出现 2 次，值 `3` 出现 2 次，值 `4` 出现 1 次，值 `8` 出现 1 次。

**步骤 2 —— 计算前缀和**：`count[i] += count[i-1]`，使 `count[i]` 表示值 `i` 在输出数组中最后一个位置的下一个索引。

| 索引 (值) | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|-----------|---|---|---|---|---|---|---|---|---|
| count     | 0 | 1 | 3 | 5 | 6 | 6 | 6 | 6 | 7 |

**步骤 3 —— 反向填充**：从后往前遍历原始数组，将每个元素放入输出数组的正确位置。

- 从右往左依次取元素：`1, 3, 3, 8, 2, 2, 4`
- `1`：`count[1]=1`，放入 `output[0]`，`count[1]--`
- `3`：`count[3]=5`，放入 `output[4]`，`count[3]--`
- `3`：`count[3]=4`，放入 `output[3]`，`count[3]--`
- `8`：`count[8]=7`，放入 `output[6]`，`count[8]--`
- `2`：`count[2]=3`，放入 `output[2]`，`count[2]--`
- `2`：`count[2]=2`，放入 `output[1]`，`count[2]--`
- `4`：`count[4]=6`，放入 `output[5]`，`count[4]--`

最终输出数组为 `[1, 2, 2, 3, 3, 4, 8]`，排序完成。

### 复杂度分析

| 指标     | 复杂度    |
|----------|-----------|
| 最佳时间 | O(n + k)  |
| 平均时间 | O(n + k)  |
| 最差时间 | O(n + k)  |
| 空间复杂度 | O(k)    |
| 稳定性   | ✅ 稳定   |

其中 `n` 为元素个数，`k` 为数据的值域大小（最大值与最小值之差加一）。

### 适用场景与局限性

计数排序具有线性时间复杂度，但它有明显的适用限制：

- **仅适用于非负整数**（或可通过偏移转换为非负整数的数据）。
- **值域 `k` 不能过大**，否则计数数组会占用过多空间。例如对 `[1, 100000000]` 排序时，需要分配长度为一亿的计数数组，极不划算。
- 当 `k` 与 `n` 大小相近时，计数排序的效率最高；当 `k` 远大于 `n` 时，反而不如基于比较的排序算法。

计数排序常被用作**基数排序**的子过程，是理解非比较排序的重要基础。

### 代码实现

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
def counting_sort(arr: list[int]) -> list[int]:
    if not arr:
        return arr

    max_val = max(arr)
    # 步骤1: 统计频次
    count = [0] * (max_val + 1)
    for num in arr:
        count[num] += 1

    # 步骤2: 计算前缀和
    for i in range(1, len(count)):
        count[i] += count[i - 1]

    # 步骤3: 反向填充输出数组
    output = [0] * len(arr)
    for i in range(len(arr) - 1, -1, -1):
        num = arr[i]
        count[num] -= 1
        output[count[num]] = num

    return output


# 示例
arr = [4, 2, 2, 8, 3, 3, 1]
print(counting_sort(arr))  # [1, 2, 2, 3, 3, 4, 8]
```

</TabItem>
<TabItem value="c" label="C">

```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

void counting_sort(int arr[], int n) {
    if (n <= 1) return;

    // 找到最大值
    int max_val = arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i] > max_val) max_val = arr[i];
    }

    // 步骤1: 统计频次
    int *count = (int *)calloc(max_val + 1, sizeof(int));
    for (int i = 0; i < n; i++) {
        count[arr[i]]++;
    }

    // 步骤2: 计算前缀和
    for (int i = 1; i <= max_val; i++) {
        count[i] += count[i - 1];
    }

    // 步骤3: 反向填充输出数组
    int *output = (int *)malloc(n * sizeof(int));
    for (int i = n - 1; i >= 0; i--) {
        count[arr[i]]--;
        output[count[arr[i]]] = arr[i];
    }

    // 拷贝回原数组
    memcpy(arr, output, n * sizeof(int));
    free(count);
    free(output);
}

int main() {
    int arr[] = {4, 2, 2, 8, 3, 3, 1};
    int n = sizeof(arr) / sizeof(arr[0]);

    counting_sort(arr, n);

    for (int i = 0; i < n; i++) {
        printf("%d ", arr[i]);
    }
    // 输出: 1 2 2 3 3 4 8
    printf("\n");
    return 0;
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
#include <iostream>
#include <vector>
#include <algorithm>

std::vector<int> counting_sort(std::vector<int>& arr) {
    if (arr.empty()) return arr;

    int max_val = *std::max_element(arr.begin(), arr.end());

    // 步骤1: 统计频次
    std::vector<int> count(max_val + 1, 0);
    for (int num : arr) {
        count[num]++;
    }

    // 步骤2: 计算前缀和
    for (int i = 1; i <= max_val; i++) {
        count[i] += count[i - 1];
    }

    // 步骤3: 反向填充输出数组
    std::vector<int> output(arr.size());
    for (int i = arr.size() - 1; i >= 0; i--) {
        count[arr[i]]--;
        output[count[arr[i]]] = arr[i];
    }

    return output;
}

int main() {
    std::vector<int> arr = {4, 2, 2, 8, 3, 3, 1};
    std::vector<int> sorted = counting_sort(arr);

    for (int num : sorted) {
        std::cout << num << " ";
    }
    // 输出: 1 2 2 3 3 4 8
    std::cout << std::endl;
    return 0;
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
fn counting_sort(arr: &[usize]) -> Vec<usize> {
    if arr.is_empty() {
        return vec![];
    }

    let max_val = *arr.iter().max().unwrap();

    // 步骤1: 统计频次
    let mut count = vec![0usize; max_val + 1];
    for &num in arr {
        count[num] += 1;
    }

    // 步骤2: 计算前缀和
    for i in 1..=max_val {
        count[i] += count[i - 1];
    }

    // 步骤3: 反向填充输出数组
    let mut output = vec![0usize; arr.len()];
    for &num in arr.iter().rev() {
        count[num] -= 1;
        output[count[num]] = num;
    }

    output
}

fn main() {
    let arr = vec![4, 2, 2, 8, 3, 3, 1];
    let sorted = counting_sort(&arr);
    println!("{:?}", sorted);
    // 输出: [1, 2, 2, 3, 3, 4, 8]
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
import java.util.Arrays;

public class CountingSort {

    public static int[] countingSort(int[] arr) {
        if (arr.length == 0) return arr;

        int maxVal = Arrays.stream(arr).max().getAsInt();

        // 步骤1: 统计频次
        int[] count = new int[maxVal + 1];
        for (int num : arr) {
            count[num]++;
        }

        // 步骤2: 计算前缀和
        for (int i = 1; i <= maxVal; i++) {
            count[i] += count[i - 1];
        }

        // 步骤3: 反向填充输出数组
        int[] output = new int[arr.length];
        for (int i = arr.length - 1; i >= 0; i--) {
            count[arr[i]]--;
            output[count[arr[i]]] = arr[i];
        }

        return output;
    }

    public static void main(String[] args) {
        int[] arr = {4, 2, 2, 8, 3, 3, 1};
        int[] sorted = countingSort(arr);
        System.out.println(Arrays.toString(sorted));
        // 输出: [1, 2, 2, 3, 3, 4, 8]
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
fun countingSort(arr: IntArray): IntArray {
    if (arr.isEmpty()) return arr

    val maxVal = arr.max()

    // 步骤1: 统计频次
    val count = IntArray(maxVal + 1)
    for (num in arr) {
        count[num]++
    }

    // 步骤2: 计算前缀和
    for (i in 1..maxVal) {
        count[i] += count[i - 1]
    }

    // 步骤3: 反向填充输出数组
    val output = IntArray(arr.size)
    for (i in arr.indices.reversed()) {
        count[arr[i]]--
        output[count[arr[i]]] = arr[i]
    }

    return output
}

fun main() {
    val arr = intArrayOf(4, 2, 2, 8, 3, 3, 1)
    val sorted = countingSort(arr)
    println(sorted.joinToString(", "))
    // 输出: 1, 2, 2, 3, 3, 4, 8
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
package main

import "fmt"

func countingSort(arr []int) []int {
    if len(arr) == 0 {
        return arr
    }

    // 找到最大值
    maxVal := arr[0]
    for _, num := range arr {
        if num > maxVal {
            maxVal = num
        }
    }

    // 步骤1: 统计频次
    count := make([]int, maxVal+1)
    for _, num := range arr {
        count[num]++
    }

    // 步骤2: 计算前缀和
    for i := 1; i <= maxVal; i++ {
        count[i] += count[i-1]
    }

    // 步骤3: 反向填充输出数组
    output := make([]int, len(arr))
    for i := len(arr) - 1; i >= 0; i-- {
        count[arr[i]]--
        output[count[arr[i]]] = arr[i]
    }

    return output
}

func main() {
    arr := []int{4, 2, 2, 8, 3, 3, 1}
    sorted := countingSort(arr)
    fmt.Println(sorted)
    // 输出: [1 2 2 3 3 4 8]
}
```

</TabItem>
</Tabs>
## 基数排序（Radix Sort）

### 算法简介

基数排序（Radix Sort）是一种非比较型排序算法，它不通过比较元素之间的大小关系来排序，而是按照数字的每一位逐步将元素分配到不同的桶中，最终完成排序。基数排序的核心思想是：**按位排序，逐位递进**。由于整数的低位差异通常比高位差异更频繁，因此通常采用 **最低位优先（LSD, Least Significant Digit）** 策略，即从最低有效位（个位）开始，依次向高位（十位、百位……）进行排序。

基数排序本身并不直接对元素排序，而是借助一个**稳定**的子排序算法来完成每一位上的排序。最常用的子排序算法是**计数排序（Counting Sort）**，因为它在每一位的取值范围较小时（例如十进制数字 0-9，共 k=10 个取值）能够在 O(n+k) 时间内完成排序。基数排序反复调用计数排序 d 次（d 为最大元素的位数），因此总时间复杂度为 **O(d * (n + k))**。

基数排序的一个重要前提是：**子排序算法必须是稳定的**。因为在处理高位时，必须保证高位相同的元素之间的相对顺序与低位排序后的顺序一致，否则前面各位的排序结果就会被破坏。计数排序天然满足稳定性要求，因此非常适合作为基数排序的子程序。

基数排序特别适用于以下场景：
- 元素的位数 d 相对较小且固定（例如固定长度的整数、字符串）。
- 元素的数量 n 很大，但值域范围不大。
- 不希望使用基于比较的排序（比较排序的下界为 O(n log n)）。

需要注意的是，当元素的位数 d 与 log n 相当时，基数排序的时间复杂度退化为 O(n log n)，此时相比快速排序等比较排序并没有明显优势。

### 排序过程演示

以下以数组 `[170, 45, 75, 90, 802, 24, 2, 66]` 为例，演示 LSD 基数排序的完整过程：

**初始数组：** `[170, 45, 75, 90, 802, 24, 2, 66]`

**第 1 趟 — 按个位（最低位）排序：**
将所有元素按个位数字 0~9 分配到桶中，然后依次收集：

| 桶 | 元素 |
|---|------|
| 0 | 170, 90 |
| 1 | |
| 2 | 802, 2 |
| 3 | |
| 4 | 24 |
| 5 | 45, 75 |
| 6 | 66 |
| 7 | |
| 8 | |
| 9 | |

收集后：`[170, 90, 802, 2, 24, 45, 75, 66]`

**第 2 趟 — 按十位排序：**

| 桶 | 元素 |
|---|------|
| 0 | 802, 2 |
| 1 | |
| 2 | 24 |
| 3 | |
| 4 | 45 |
| 5 | |
| 6 | 66 |
| 7 | 170, 75 |
| 8 | |
| 9 | 90 |

收集后：`[802, 2, 24, 45, 66, 170, 75, 90]`

**第 3 趟 — 按百位排序：**

| 桶 | 元素 |
|---|------|
| 0 | 2, 24, 45, 66, 75, 90 |
| 1 | 170 |
| 2 | |
| ... | |
| 8 | 802 |

收集后：`[2, 24, 45, 66, 75, 90, 170, 802]`

排序完成！

### 流程图

```mermaid
flowchart TD
    A[原始数组: 170, 45, 75, 90, 802, 24, 2, 66] --> B[第1趟: 按个位排序]
    B --> C[结果: 170, 90, 802, 2, 24, 45, 75, 66]
    C --> D[第2趟: 按十位排序]
    D --> E[结果: 802, 2, 24, 45, 66, 170, 75, 90]
    E --> F[第3趟: 按百位排序]
    F --> G[结果: 2, 24, 45, 66, 75, 90, 170, 802]
    G --> H[排序完成!]
```

### 复杂度分析

| 指标 | 复杂度 |
|------|--------|
| 最好时间复杂度 | O(d * (n + k)) |
| 平均时间复杂度 | O(d * (n + k)) |
| 最坏时间复杂度 | O(d * (n + k)) |
| 空间复杂度 | O(n + k) |
| 稳定性 | **稳定** |

其中 n 为元素个数，d 为最大元素的位数，k 为基数（十进制时 k=10）。

### 代码实现

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
def counting_sort_for_radix(arr, exp):
    """对数组按照第 exp 位进行计数排序"""
    n = len(arr)
    output = [0] * n
    count = [0] * 10  # 十进制，0~9

    # 统计每个数字出现的次数
    for num in arr:
        digit = (num // exp) % 10
        count[digit] += 1

    # 累加，使 count[i] 表示 <= i 的元素个数
    for i in range(1, 10):
        count[i] += count[i - 1]

    # 从后往前遍历，保证稳定性
    for i in range(n - 1, -1, -1):
        digit = (arr[i] // exp) % 10
        output[count[digit] - 1] = arr[i]
        count[digit] -= 1

    for i in range(n):
        arr[i] = output[i]


def radix_sort(arr):
    """LSD 基数排序"""
    if not arr:
        return

    max_val = max(arr)
    exp = 1
    while max_val // exp > 0:
        counting_sort_for_radix(arr, exp)
        exp *= 10


# 测试
data = [170, 45, 75, 90, 802, 24, 2, 66]
radix_sort(data)
print(data)  # [2, 24, 45, 66, 75, 90, 170, 802]
```

</TabItem>
<TabItem value="c" label="C">

```c
#include <stdio.h>
#include <stdlib.h>

/* 获取数组中的最大值 */
int getMax(int arr[], int n) {
    int max = arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i] > max)
            max = arr[i];
    }
    return max;
}

/* 对数组按照第 exp 位进行计数排序 */
void countingSortForRadix(int arr[], int n, int exp) {
    int *output = (int *)malloc(n * sizeof(int));
    int count[10] = {0};

    /* 统计每个数字出现的次数 */
    for (int i = 0; i < n; i++)
        count[(arr[i] / exp) % 10]++;

    /* 累加 */
    for (int i = 1; i < 10; i++)
        count[i] += count[i - 1];

    /* 从后往前遍历，保证稳定性 */
    for (int i = n - 1; i >= 0; i--) {
        int digit = (arr[i] / exp) % 10;
        output[count[digit] - 1] = arr[i];
        count[digit]--;
    }

    for (int i = 0; i < n; i++)
        arr[i] = output[i];

    free(output);
}

/* LSD 基数排序 */
void radixSort(int arr[], int n) {
    int max = getMax(arr, n);
    for (int exp = 1; max / exp > 0; exp *= 10)
        countingSortForRadix(arr, n, exp);
}

int main() {
    int data[] = {170, 45, 75, 90, 802, 24, 2, 66};
    int n = sizeof(data) / sizeof(data[0]);

    radixSort(data, n);

    for (int i = 0; i < n; i++)
        printf("%d ", data[i]);
    /* 输出: 2 24 45 66 75 90 170 802 */
    printf("\n");
    return 0;
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
#include <iostream>
#include <vector>
#include <algorithm>

void countingSortForRadix(std::vector<int> &arr, int exp) {
    int n = arr.size();
    std::vector<int> output(n);
    int count[10] = {0};

    // 统计每个数字出现的次数
    for (int num : arr)
        count[(num / exp) % 10]++;

    // 累加
    for (int i = 1; i < 10; i++)
        count[i] += count[i - 1];

    // 从后往前遍历，保证稳定性
    for (int i = n - 1; i >= 0; i--) {
        int digit = (arr[i] / exp) % 10;
        output[count[digit] - 1] = arr[i];
        count[digit]--;
    }

    arr = output;
}

void radixSort(std::vector<int> &arr) {
    if (arr.empty()) return;

    int maxVal = *std::max_element(arr.begin(), arr.end());
    for (int exp = 1; maxVal / exp > 0; exp *= 10)
        countingSortForRadix(arr, exp);
}

int main() {
    std::vector<int> data = {170, 45, 75, 90, 802, 24, 2, 66};

    radixSort(data);

    for (int num : data)
        std::cout << num << " ";
    // 输出: 2 24 45 66 75 90 170 802
    std::cout << std::endl;

    return 0;
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
fn counting_sort_for_radix(arr: &mut [i32], exp: i32) {
    let n = arr.len();
    let mut output = vec![0i32; n];
    let mut count = [0usize; 10];

    // 统计每个数字出现的次数
    for &num in arr.iter() {
        let digit = ((num / exp) % 10) as usize;
        count[digit] += 1;
    }

    // 累加
    for i in 1..10 {
        count[i] += count[i - 1];
    }

    // 从后往前遍历，保证稳定性
    for i in (0..n).rev() {
        let digit = ((arr[i] / exp) % 10) as usize;
        output[count[digit] - 1] = arr[i];
        count[digit] -= 1;
    }

    arr.copy_from_slice(&output);
}

fn radix_sort(arr: &mut [i32]) {
    if arr.is_empty() {
        return;
    }

    let max_val = *arr.iter().max().unwrap();
    let mut exp = 1;
    while max_val / exp > 0 {
        counting_sort_for_radix(arr, exp);
        exp *= 10;
    }
}

fn main() {
    let mut data = vec![170, 45, 75, 90, 802, 24, 2, 66];

    radix_sort(&mut data);

    println!("{:?}", data);
    // 输出: [2, 24, 45, 66, 75, 90, 170, 802]
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
public class RadixSort {

    private static void countingSortForRadix(int[] arr, int exp) {
        int n = arr.length;
        int[] output = new int[n];
        int[] count = new int[10];

        // 统计每个数字出现的次数
        for (int num : arr)
            count[(num / exp) % 10]++;

        // 累加
        for (int i = 1; i < 10; i++)
            count[i] += count[i - 1];

        // 从后往前遍历，保证稳定性
        for (int i = n - 1; i >= 0; i--) {
            int digit = (arr[i] / exp) % 10;
            output[count[digit] - 1] = arr[i];
            count[digit]--;
        }

        System.arraycopy(output, 0, arr, 0, n);
    }

    public static void radixSort(int[] arr) {
        if (arr.length == 0) return;

        int maxVal = arr[0];
        for (int num : arr)
            if (num > maxVal) maxVal = num;

        for (int exp = 1; maxVal / exp > 0; exp *= 10)
            countingSortForRadix(arr, exp);
    }

    public static void main(String[] args) {
        int[] data = {170, 45, 75, 90, 802, 24, 2, 66};

        radixSort(data);

        for (int num : data)
            System.out.print(num + " ");
        // 输出: 2 24 45 66 75 90 170 802
        System.out.println();
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
fun countingSortForRadix(arr: IntArray, exp: Int) {
    val n = arr.size
    val output = IntArray(n)
    val count = IntArray(10)

    // 统计每个数字出现的次数
    for (num in arr)
        count[(num / exp) % 10]++

    // 累加
    for (i in 1 until 10)
        count[i] += count[i - 1]

    // 从后往前遍历，保证稳定性
    for (i in n - 1 downTo 0) {
        val digit = (arr[i] / exp) % 10
        output[count[digit] - 1] = arr[i]
        count[digit]--
    }

    output.copyInto(arr)
}

fun radixSort(arr: IntArray) {
    if (arr.isEmpty()) return

    val maxVal = arr.max()
    var exp = 1
    while (maxVal / exp > 0) {
        countingSortForRadix(arr, exp)
        exp *= 10
    }
}

fun main() {
    val data = intArrayOf(170, 45, 75, 90, 802, 24, 2, 66)

    radixSort(data)

    println(data.joinToString(" "))
    // 输出: 2 24 45 66 75 90 170 802
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
package main

import "fmt"

func countingSortForRadix(arr []int, exp int) {
    n := len(arr)
    output := make([]int, n)
    count := [10]int{}

    // 统计每个数字出现的次数
    for _, num := range arr {
        count[(num/exp)%10]++
    }

    // 累加
    for i := 1; i < 10; i++ {
        count[i] += count[i-1]
    }

    // 从后往前遍历，保证稳定性
    for i := n - 1; i >= 0; i-- {
        digit := (arr[i] / exp) % 10
        output[count[digit]-1] = arr[i]
        count[digit]--
    }

    copy(arr, output)
}

func radixSort(arr []int) {
    if len(arr) == 0 {
        return
    }

    maxVal := arr[0]
    for _, num := range arr {
        if num > maxVal {
            maxVal = num
        }
    }

    for exp := 1; maxVal/exp > 0; exp *= 10 {
        countingSortForRadix(arr, exp)
    }
}

func main() {
    data := []int{170, 45, 75, 90, 802, 24, 2, 66}

    radixSort(data)

    fmt.Println(data)
    // 输出: [2 24 45 66 75 90 170 802]
}
```

</TabItem>
</Tabs>

### 总结

基数排序是一种高效的非比较型排序算法，其时间复杂度为 O(d * (n + k))，在 d（最大位数）较小且固定的场景下，性能优于基于比较的排序算法。它通过从最低位到最高位逐位排序的方式完成整体排序，其中每一位的排序都依赖于一个稳定的子排序算法（通常使用计数排序）。基数排序是稳定的排序算法，适用于对整数或固定长度字符串进行排序的场景。
---

## 如何选择排序算法？

面对这么多排序算法，实际开发中应该如何选择？以下是一些实用建议：

| 场景 | 推荐算法 | 原因 |
|------|----------|------|
| 数据量小（n &lt; 50） | 插入排序 | 常数因子小，实现简单 |
| 数据基本有序 | 插入排序 | 最佳情况 O(n) |
| 需要稳定排序 | 归并排序 | O(n log n) 且稳定 |
| 内存受限 | 堆排序 | O(1) 空间，O(n log n) 时间 |
| 通用排序（平均最快） | 快速排序 | 平均性能最优，缓存友好 |
| 整数且范围不大 | 计数排序 | O(n+k) 线性时间 |
| 整数且位数固定 | 基数排序 | O(d·n) 接近线性 |
| 链表排序 | 归并排序 | 不需要随机访问 |
| 外部排序（数据在磁盘） | 归并排序 | 顺序读写，适合外部存储 |

## 本章小结

通过本章的学习，你应该掌握了以下内容：

1. **简单排序**（冒泡、选择、插入）——O(n²) 时间复杂度，适合小数据量
2. **希尔排序**——插入排序的改进版，通过间隔序列突破 O(n²)
3. **归并排序**——稳定的 O(n log n) 排序，分治思想的经典应用
4. **快速排序**——平均最快的排序算法，工程中最常用的排序
5. **堆排序**——利用堆数据结构实现 O(n log n) 原地排序
6. **非比较排序**（计数、基数）——突破 O(n log n) 下界，适用于特定场景

> 💡 **记忆口诀**：小数据用插入，求稳定选归并，要最快用快排，整数排序选计数/基数。

## 练习题

1. 实现一个泛型排序函数，自动根据数据特征选择最优排序算法
2. 修改快速排序的 pivot 选择策略（随机 / 三数取中），比较性能差异
3. 实现外部归并排序：将一个大文件排序，要求内存只能容纳 100 个元素
4. 比较不同间隔序列（Shell / Knuth / Sedgewick）对希尔排序的性能影响
5. 用堆排序实现一个 Top-K 问题：从 100 万个数中找出最大的 100 个

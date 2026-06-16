---
title: Sorting Algorithms
sidebar_position: 8
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import SortVisualizer from '@site/src/components/SortVisualizer';
import ComplexityTable from '@site/src/components/ComplexityTable';

# Chapter 8: Sorting Algorithms

Sorting is one of the most fundamental and important operations in computer science. Nearly every software system relies on sorting — from database query optimization and search engine result ranking, to everyday e-commerce websites sorting products by price. Understanding the principles and applicable scenarios of different sorting algorithms is an essential step in becoming an excellent programmer.

This chapter will guide you from the simplest Bubble Sort, gradually learning **9 classic sorting algorithms**, covering both comparison-based and non-comparison-based sorting categories. Each algorithm comes with a visual demonstration, implementations in 7 programming languages, and detailed time complexity analysis.

## Why Learn So Many Sorting Algorithms?

You might ask: since Quick Sort is on average the fastest, why bother learning others? There are three reasons:

1. **There is no universally optimal sorting algorithm** — the best choice varies depending on the scenario
2. **Frequently tested in interviews** — the ideas behind sorting algorithms can be transferred to other problems
3. **Understanding algorithm design paradigms** — an excellent vehicle for core ideas like divide and conquer, greedy algorithms, and recursion

## Sorting Algorithm Landscape

```mermaid
graph TD
    A[Sorting Algorithms] --> B[Comparison-Based Sorting]
    A --> C[Non-Comparison-Based Sorting]
    B --> D["Simple Sorting O(n squared)"]
    B --> E["Efficient Sorting O(n log n)"]
    D --> F[Bubble Sort]
    D --> G[Selection Sort]
    D --> H[Insertion Sort]
    D --> I[Shell Sort]
    E --> J[Merge Sort]
    E --> K[Quick Sort]
    E --> L[Heap Sort]
    C --> M["Counting Sort O(n+k)"]
    C --> N["Radix Sort O(d times n)"]
```

## Try It Out First

Before you start learning, use the interactive visualization tool below to get a feel for how different sorting algorithms work:

<SortVisualizer />

Below is a comprehensive comparison of all sorting algorithms covered in this chapter:

<ComplexityTable data={[
  { name: 'Bubble Sort', best: 'O(n)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)', stable: true },
  { name: 'Selection Sort', best: 'O(n²)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)', stable: false },
  { name: 'Insertion Sort', best: 'O(n)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)', stable: true },
  { name: 'Shell Sort', best: 'O(n log n)', average: 'O(n√n)', worst: 'O(n²)', space: 'O(1)', stable: false },
  { name: 'Merge Sort', best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)', space: 'O(n)', stable: true },
  { name: 'Quick Sort', best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n²)', space: 'O(log n)', stable: false },
  { name: 'Heap Sort', best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)', space: 'O(1)', stable: false },
  { name: 'Counting Sort', best: 'O(n+k)', average: 'O(n+k)', worst: 'O(n+k)', space: 'O(k)', stable: true },
  { name: 'Radix Sort', best: 'O(d·(n+k))', average: 'O(d·(n+k))', worst: 'O(d·(n+k))', space: 'O(n+k)', stable: true },
]} />

---

## Bubble Sort

Bubble Sort is one of the most basic and intuitive sorting algorithms. Its core idea is: **repeatedly traverse the array to be sorted, comparing each pair of adjacent elements, and swapping them if they are in the wrong order**. After multiple passes, larger elements gradually "bubble" to the end of the array, hence the name "Bubble Sort".

### Algorithm Principle

The workflow of Bubble Sort is as follows:

1. Starting from the first element of the array, compare each pair of adjacent elements `arr[j]` and `arr[j+1]`.
2. If `arr[j] > arr[j+1]` (for ascending order), swap these two elements.
3. After each pass, the largest element in the current unsorted portion is moved to its correct position.
4. Repeat the above process until the entire array is sorted.

### Flowchart

```mermaid
flowchart TD
    A[Start] --> B[Set swapped = false, i = 0]
    B --> C{i < n - 1 ?}
    C -- Yes --> D[Set j = 0]
    D --> E{j < n - 1 - i ?}
    E -- Yes --> F{"arr[j] > arr[j+1] ?"}
    F -- Yes --> G["Swap arr[j] and arr[j+1], swapped = true"]
    F -- No --> H[j++]
    G --> H
    H --> E
    E -- No --> I{swapped == false ?}
    I -- Yes --> J[Array is sorted, terminate early]
    I -- No --> K[i++]
    K --> C
    C -- No --> L[Sorting complete, end]
    J --> L
```

### Optimization: Early Termination

Standard Bubble Sort still executes all passes even when the array is already sorted, resulting in low efficiency. We can introduce a `swapped` flag to optimize: if no swaps occur during a pass, the array is already sorted and the algorithm can terminate early. This optimization reduces the time complexity of Bubble Sort from O(n²) to O(n) in the **best case**.

### Execution Example

Using the array `[5, 3, 8, 1, 2]` as an example, here is the complete Bubble Sort process:

| Pass | Comparison and Swap Operations | Array After This Pass |
|------|-------------------------------|----------------------|
| Pass 1 | 5→3 swap; 5←8 no swap; 8→1 swap; 8→2 swap | [3, 5, 1, 2, 8] |
| Pass 2 | 3←5 no swap; 5→1 swap; 5→2 swap | [3, 1, 2, 5, 8] |
| Pass 3 | 3→1 swap; 3→2 swap | [1, 2, 3, 5, 8] |
| Pass 4 | No swaps, early termination | [1, 2, 3, 5, 8] |

After 4 passes (one fewer than the theoretical maximum), the array is fully sorted. No swaps occurred in Pass 4, triggering the early termination optimization.

### Complexity Analysis

| Metric | Complexity | Description |
|--------|-----------|-------------|
| Best-case Time Complexity | O(n) | Array is already sorted; with early termination optimization, only one pass is needed |
| Average-case Time Complexity | O(n²) | Requires n(n-1)/2 comparisons |
| Worst-case Time Complexity | O(n²) | Array is completely reversed; requires the maximum number of comparisons and swaps |
| Space Complexity | O(1) | Only constant-level extra space is needed (in-place sorting) |
| Stability | **Stable** | Equal elements are not swapped, so their relative order is preserved |

### Code Implementation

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

### Applicable Scenarios and Limitations

**Scenarios where it is suitable:**

- **Teaching and learning**: Bubble Sort has simple logic and intuitive code, making it the best introductory choice for learning sorting algorithm concepts.
- **Small-scale data**: When the data size is small (e.g., n < 50), Bubble Sort's small constant factor makes its actual runtime acceptable.
- **Nearly sorted data**: With the early termination optimization, when data is already mostly sorted, Bubble Sort can finish in close to O(n) time.
- **When stable sorting with a simple implementation is needed**: Bubble Sort is a stable sort with a very low implementation barrier.

**Scenarios where it is not recommended:**

- **Large-scale data**: O(n²) time complexity performs very poorly on large datasets; you should use O(n log n) algorithms like Quick Sort, Merge Sort, or Heap Sort instead.
- **Performance-sensitive production environments**: Even with small data, Insertion Sort is usually faster in practice than Bubble Sort (fewer assignment operations).
- **Linked list sorting**: Bubble Sort relies on random access (via indexing), which is not friendly to linked list structures.

In summary, although Bubble Sort is rarely used directly in practical engineering, as an introductory example of sorting algorithms, it helps beginners understand the fundamental ideas of comparison and exchange, and is basic knowledge that every programmer should master.

## Selection Sort

### Algorithm Idea

Selection Sort is a simple and intuitive sorting algorithm. Its basic idea is: each time, select the smallest (or largest) element from the unsorted elements and place it at the end of the sorted sequence, until all elements are sorted.

Specifically, the workflow of Selection Sort is as follows:

1. Find the smallest element in the unsorted sequence and swap it with the first element of the unsorted sequence.
2. Move the boundary of the sorted sequence one position backward, shrinking the unsorted sequence by one element.
3. Repeat the above steps until the unsorted sequence has only one element, at which point the entire array is sorted.

The core operation of Selection Sort can be divided into two steps: **finding the minimum** and **swapping positions**. In each pass, the algorithm maintains a pointer to the beginning of the current unsorted portion, scans the entire unsorted portion to find the index of the minimum value, and finally swaps that minimum with the element at the starting position. This process is similar to repeatedly picking the smallest card from a pile of number cards and placing it at the front.

An important characteristic of Selection Sort is that its swap count is at most **n-1** (where **n** is the number of elements), giving it an advantage in scenarios where swap operations are costly (e.g., when elements are very large objects). However, its comparison count is always **O(n²)** regardless of whether the input data is already sorted, making it inefficient for large-scale data sorting.

Selection Sort is an **unstable** sorting algorithm. For example, given the sequence `[5a, 3, 5b, 2]`, the first pass swaps `2` with `5a`, resulting in `[2, 3, 5b, 5a]`, where the relative order of `5a` and `5b` has changed.

### Flowchart

```mermaid
flowchart TD
    A([Start]) --> B["Point i to the beginning of the unsorted portion (initially 0)"]
    B --> C{"i < n - 1 ?"}
    C -- No --> K([Sorting complete, end])
    C -- Yes --> D["Set min_index = i"]
    D --> E["Find the index of the smallest element from i+1 to n-1, store in min_index"]
    E --> F{"min_index != i ?"}
    F -- Yes --> G["Swap arr[i] and arr[min_index]"]
    F -- No --> H["i = i + 1"]
    G --> H
    H --> C
```

### Worked Example

Using the array `[64, 25, 12, 22, 11]` as an example, here is a step-by-step demonstration of Selection Sort:

| Pass | Unsorted Portion | Minimum Found | Swap Operation | Sort Result |
|:----:|:-----------------|:------------:|:---------------|:------------|
| Pass 1 | [64, 25, 12, 22, 11] | 11 | Swap 64 and 11 | **[11]**, 25, 12, 22, 64 |
| Pass 2 | [25, 12, 22, 64] | 12 | Swap 25 and 12 | **[11, 12]**, 25, 22, 64 |
| Pass 3 | [25, 22, 64] | 22 | Swap 25 and 22 | **[11, 12, 22]**, 25, 64 |
| Pass 4 | [25, 64] | 25 | No swap needed | **[11, 12, 22, 25]**, 64 |
| Pass 5 | [64] | 64 | No swap needed (only one element) | **[11, 12, 22, 25, 64]** |

The final sorted result is `[11, 12, 22, 25, 64]`.

### Complexity Analysis

| Metric | Complexity |
|:-------|:-----------|
| Best-case Time Complexity | **O(n²)** |
| Average-case Time Complexity | **O(n²)** |
| Worst-case Time Complexity | **O(n²)** |
| Space Complexity | **O(1)** |
| Stability | Unstable |

- **Time Complexity**: Regardless of the initial state of the input data, Selection Sort requires **n-1** passes, with comparison counts of n-1, n-2, ..., 1 for each pass, totaling n(n-1)/2 comparisons. Therefore, the time complexity is always O(n²).
- **Space Complexity**: Selection Sort is an in-place sorting algorithm that only requires constant-level extra space for swap operations.
- **Stability**: Since swap operations may change the relative order of equal elements, Selection Sort is unstable.

### Code Implementation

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

### Practical Application Scenarios

Although Selection Sort is not efficient for large-scale data sorting, it still has value in the following scenarios:

1. **Small-scale data sorting**: When the data size is small (e.g., **n at most 20**), Selection Sort's simple implementation and low constant factor make its performance acceptable, and it may even outperform more complex algorithms.
2. **Scenarios with expensive swap operations**: Selection Sort performs at most one swap per pass, with a total swap count of at most **n-1**. When swap operations are costly (e.g., sorting large objects, database records, etc.), Selection Sort's low swap count can reduce overall overhead.
3. **Embedded systems**: On embedded devices with extremely limited memory, Selection Sort's **O(1)** space complexity and simple code implementation make it a practical choice.
4. **Teaching purposes**: Selection Sort is one of the easiest sorting algorithms to understand and implement, making it very suitable for use in algorithm teaching to help beginners understand the basic concepts of sorting.
5. **Finding the first k smallest elements**: If you only need to find the **k** smallest elements in an array, Selection Sort only needs to execute **k** passes without sorting the entire array.

## Insertion Sort

### Algorithm Idea

Insertion Sort is a simple and intuitive sorting algorithm that works similarly to how we sort a hand of playing cards. When we pick up a disordered hand of cards, we typically scan from left to right and insert each card into the correct position in the already-sorted portion on the left. The core idea of Insertion Sort is exactly this: divide the array into two parts — the left portion is the sorted region and the right portion is the unsorted region. Initially, the sorted region contains only the first element. Then, the algorithm takes elements from the unsorted region one by one, scans the sorted region from right to left, finds the correct insertion position, and inserts the element. This process repeats until the unsorted region is empty, at which point the entire array is sorted.

The key characteristic of Insertion Sort is that it is an **in-place** sorting algorithm — it does not require extra auxiliary space, and its space complexity is only **O(1)**. At the same time, it is a **stable** sorting algorithm, meaning the relative order of equal elements is preserved before and after sorting. In implementation, we typically use "swap" operations in the inner loop instead of actual insertion — continuously moving larger elements to the right to make room for the new element until the correct insertion point is found.

Insertion Sort performs exceptionally well on **small-scale data** or **nearly sorted data**. When the data size is small, its constant factor is small, and its actual runtime often outperforms advanced algorithms like Merge Sort and Quick Sort. Many advanced sorting algorithms (such as Quick Sort) switch to Insertion Sort when the sub-array size shrinks below a certain threshold to achieve better practical performance. Additionally, for arrays that are already nearly sorted, Insertion Sort's time complexity approaches **O(n)**, making it extremely efficient.

### Execution Process Example

Using the array `[12, 11, 13, 5, 6]` as an example, here is a step-by-step demonstration of Insertion Sort:

| Step | Current Element | Operation | Array State |
|------|----------------|-----------|-------------|
| Initial | — | Take first element 12 as the sorted region | **[12]**, 11, 13, 5, 6 |
| Round 1 | 11 | 11 < 12, shift 12 to the right, insert 11 at position 0 | **[11, 12]**, 13, 5, 6 |
| Round 2 | 13 | 13 > 12, no shift needed, 13 stays at position 2 | **[11, 12, 13]**, 5, 6 |
| Round 3 | 5 | 5 < 13, 5 < 12, 5 < 11, shift right one by one, insert 5 at position 0 | **[5, 11, 12, 13]**, 6 |
| Round 4 | 6 | 6 < 13, 6 < 12, 6 < 11, shift right one by one, insert 6 at position 1 | **[5, 6, 11, 12, 13]** |

### Flowchart

```mermaid
graph LR
    subgraph "Round 1: Insert 11"
        A1["12 | 11, 13, 5, 6"] --> A2["11, 12 | 13, 5, 6"]
    end
    subgraph "Round 2: Insert 13"
        B1["11, 12 | 13, 5, 6"] --> B2["11, 12, 13 | 5, 6"]
    end
    subgraph "Round 3: Insert 5"
        C1["11, 12, 13 | 5, 6"] --> C2["5, 11, 12, 13 | 6"]
    end
    subgraph "Round 4: Insert 6"
        D1["5, 11, 12, 13 | 6"] --> D2["5, 6, 11, 12, 13"]
    end
    A2 --> B1
    B2 --> C1
    C2 --> D1
```

> In the diagram, the vertical bar `|` separates the sorted region (left) from the unsorted region (right).

### Complexity Analysis

| Metric | Complexity |
|--------|-----------|
| Best-case Time Complexity | **O(n)** (array is already sorted) |
| Average-case Time Complexity | **O(n²)** |
| Worst-case Time Complexity | **O(n²)** (array is in reverse order) |
| Space Complexity | **O(1)** (in-place sorting) |
| Stability | Stable |

### Code Implementation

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

### Summary

Although insertion sort has a worst-case and average-case time complexity of **O(n²)**, it remains an indispensable foundational sorting algorithm in practical engineering due to its simplicity, no extra space requirement, stability, and excellent performance on small-scale or nearly sorted data. Many standard library sort implementations (such as Python's `sorted()` and Java's `Arrays.sort()`) switch to insertion sort at the bottom level when subarray sizes are small, taking advantage of its small constant factor.
## Shell Sort

### Algorithm Introduction

Shell Sort, proposed by Donald Shell in 1959, is **an efficient improvement of insertion sort**, also known as "Diminishing Increment Sort". Its core idea is: first divide the entire sequence to be sorted into several subsequences, and perform direct insertion sort on each; as the gap gradually decreases, the entire sequence becomes "basically sorted"; when the gap shrinks to 1, a standard insertion sort is performed on the entire sequence, which is very efficient since the sequence is already basically sorted.

Why is Shell sort needed? We know that ordinary insertion sort has a time complexity close to O(n) when the sequence is basically sorted, but for large-scale disordered arrays, it only moves one position at a time, which is inefficient. Shell sort uses a "**rough first, then fine**" strategy, allowing elements to move in large strides, thus quickly approaching their final positions. When the final gap=1 insertion sort is performed, very few elements need to be moved.

**Gap Sequence** is the key to Shell sort. The most classic gap sequence is the **n/2 sequence** proposed by Shell himself: start from half the array length, divide by 2 each time, until the gap is 1. For example, for an array of length 10, the gap sequence is 5 → 2 → 1.

However, the worst-case time complexity of the n/2 sequence is O(n²). Later, people discovered that **different gap sequences have a huge impact on performance**. The most famous is the **Knuth gap sequence**: 1, 4, 13, 40, 121, 364, ..., i.e., gap = gap * 3 + 1 (generated from small to large, used from large to small). Shell sort using the Knuth sequence can reduce the time complexity to O(n√n), performing excellently in practice.

**Algorithm Steps (using the n/2 gap sequence as an example):**

1. Calculate the initial gap = n / 2 (n is the array length)
2. Group all elements that are gap positions apart, and perform direct insertion sort on each group
3. Reduce the gap: gap = gap / 2
4. Repeat steps 2-3 until gap = 1
5. When gap = 1, it degenerates to standard insertion sort; since the sequence is already basically sorted, sorting completes quickly

### Detailed Example Demonstration

Using the array `[8, 9, 1, 7, 2, 3, 5, 4, 6, 0]` as an example, performing Shell sort with the n/2 gap sequence:

**Round 1: gap = 5**

Divide the array into 5 groups, each with 2 elements:
- Group 0 (indices 0, 5): [8, 3] → insertion sort → [3, 8]
- Group 1 (indices 1, 6): [9, 5] → insertion sort → [5, 9]
- Group 2 (indices 2, 7): [1, 4] → insertion sort → [1, 4]
- Group 3 (indices 3, 8): [7, 6] → insertion sort → [6, 7]
- Group 4 (indices 4, 9): [2, 0] → insertion sort → [0, 2]

Array after sorting: `[3, 5, 1, 6, 0, 8, 9, 4, 7, 2]`

**Round 2: gap = 2**

Divide the array into 2 groups, each with 5 elements:
- Group 0 (indices 0, 2, 4, 6, 8): [3, 1, 0, 9, 7] → insertion sort → [0, 1, 3, 7, 9]
- Group 1 (indices 1, 3, 5, 7, 9): [5, 6, 8, 4, 2] → insertion sort → [2, 4, 5, 6, 8]

Array after sorting: `[0, 2, 1, 4, 3, 5, 7, 6, 9, 8]`

**Round 3: gap = 1**

At this point it degenerates to standard insertion sort, sorting the basically sorted array to get the final result:
`[0, 1, 2, 3, 4, 5, 6, 7, 8, 9]`

### Gap Reduction Process Diagram

```mermaid
graph TD
    A["Initial Array (n=10)"] --> B["gap = 10/2 = 5"]
    B --> C["Group elements 5 apart<br/>Each group has 2 elements, insertion sort each"]
    C --> D["gap = 5/2 = 2"]
    D --> E["Group elements 2 apart<br/>Each group has 5 elements, insertion sort each"]
    E --> F["gap = 2/2 = 1"]
    F --> G["Degenerates to standard insertion sort<br/>Sequence is basically sorted, efficient sorting"]
    G --> H["Sorting Complete ✅"]

    style A fill:#e1f5fe,stroke:#0288d1
    style B fill:#fff3e0,stroke:#ef6c00
    style D fill:#fff3e0,stroke:#ef6c00
    style F fill:#fce4ec,stroke:#c62828
    style H fill:#e8f5e9,stroke:#2e7d32
```

### Time Complexity and Performance Analysis

The time complexity of Shell sort **depends on the chosen gap sequence**, which is a very important characteristic. Here is a comparison of complexities when using different gap sequences:

| Gap Sequence | Best Time | Average Time | Worst Time | Space Complexity | Stability |
|---------|---------|---------|---------|-----------|-------|
| Shell (n/2) | O(n log n) | O(n√n) | O(n²) | O(1) | Unstable |
| Knuth (1,4,13,40,...) | O(n log n) | O(n√n) | O(n√n) | O(1) | Unstable |
| Sedgewick | O(n log n) | O(n⁴ᐟ³) | O(n⁴ᐟ³) | O(1) | Unstable |
| Hibbard (1,3,7,15,...) | O(n log n) | O(n√n) | O(n√n) | O(1) | Unstable |

**Key Characteristics:**

- **In-place sorting**: Only requires constant-level extra space, with a space complexity of O(1)
- **Unstable sorting**: Since identical elements may be placed in different groups during different gap rounds, their relative order may change. For example, in `[3, 3, 1]`, the relative positions of the two 3s may be reversed after sorting
- **Suitable for medium-scale data**: When the number of elements is not extremely large (a few thousand to tens of thousands), Shell sort's performance often exceeds O(n log n) sorting algorithms (such as merge sort, quicksort), because its constant factor is smaller
- **Not suitable for linked lists**: The algorithm relies on random access (jumping gap positions by index), so it is not suitable for linked list structures

### Code Implementation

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

### Algorithm Characteristics and Use Cases

**Advantages:**

1. **Simple and efficient**: The implementation code is concise, only needing an additional gap loop on top of insertion sort
2. **In-place sorting**: Does not require extra storage space, with a space complexity of O(1)
3. **Adaptive**: More efficient for partially sorted arrays
4. **Excellent performance on small-scale data**: For medium-scale data (hundreds to tens of thousands of elements), the small constant factor means actual runtime is faster than many O(n log n) algorithms

**Disadvantages:**

1. **Unstable**: May change the relative order of identical elements during sorting
2. **Time complexity depends on gap sequence**: Performance varies greatly with different gap sequences; choosing a good gap sequence is key
3. **Not suitable for large-scale data**: When the data volume is very large, O(n√n) is still inferior to O(n log n) algorithms

**Comparison with other sorting algorithms:**

- Compared to **insertion sort**: Shell sort effectively solves the problem of insertion sort's low efficiency on large-scale disordered data through multiple rounds of grouping at different intervals
- Compared to **quicksort**: Shell sort's worst-case performance is more predictable and does not suffer from quicksort's O(n²) degradation problem (although quicksort is faster on average)
- Compared to **merge sort**: Shell sort does not require extra space and is a true in-place sort
- In practice, Shell sort is often used as **part of a hybrid sorting strategy**, for example using Shell sort instead of insertion sort on small subarrays

**Use Cases:**

- Medium-scale data (n between hundreds and tens of thousands)
- Limited memory space, requiring in-place sorting
- High implementation simplicity requirements, with basic guarantees for worst-case performance
- As an auxiliary sorting method for other algorithms (such as IntroSort)
## Merge Sort

Merge Sort is a classic sorting algorithm based on the **Divide and Conquer** paradigm. Its core idea can be summarized in three steps: **Divide, Sort, and Merge**. Specifically, merge sort continuously splits an array in half from the middle until each subarray contains only one element (which is naturally sorted), then merges adjacent sorted subarrays in pairs, gradually restoring them into a complete sorted array.

Merge Sort was proposed by mathematician John von Neumann in 1945 and is one of the earliest sorting algorithms to have its time complexity rigorously analyzed. It holds an important position in both theory and practice, widely used in external sorting, linked list sorting, and various scenarios that require **stable sorting**.

### Algorithm Principle

The workflow of merge sort is as follows:

1. **Divide**: Split the current array from the middle position into left and right subarrays.
2. **Conquer**: Recursively apply merge sort to both the left and right subarrays.
3. **Merge**: Merge the two sorted subarrays into one sorted array. During merging, the two-pointer technique is used to compare the head elements of the two subarrays in sequence, placing the smaller one into the result array.

Since the array is split in half each time, the recursion depth is O(log n); and the merge operation at each level takes O(n) time in total, resulting in a total time complexity of O(n log n), with **the best, worst, and average cases all being the same**, which is very stable.

### Divide and Conquer Process Diagram

The following Mermaid diagram shows the complete divide-and-conquer process for merge sorting the array [38, 27, 43, 3, 9, 82, 10]:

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

### Detailed Example

Using the array `[38, 27, 43, 3, 9, 82, 10]` as an example, here is a detailed demonstration of the merge sort execution process:

**Round 1: Divide**

Split the array from the middle (index 3) into two halves:
- Left half: `[38, 27, 43]`
- Right half: `[3, 9, 82, 10]`

**Round 2: Continue Dividing**

- `[38, 27, 43]` → `[38]` and `[27, 43]`
- `[3, 9, 82, 10]` → `[3, 9]` and `[82, 10]`

**Round 3: Divide to Single Elements**

- `[27, 43]` → `[27]` and `[43]`
- `[3, 9]` → `[3]` and `[9]`
- `[82, 10]` → `[82]` and `[10]`

At this point, all subarrays contain only one element, and the division phase is complete.

**Round 4: Begin Merging**

- `[27]` and `[43]` merge → `[27, 43]`
- `[38]` and `[27, 43]` merge → `[27, 38, 43]`
- `[3]` and `[9]` merge → `[3, 9]`
- `[82]` and `[10]` merge → `[10, 82]`
- `[3, 9]` and `[10, 82]` merge → `[3, 9, 10, 82]`

**Round 5: Final Merge**

- `[27, 38, 43]` and `[3, 9, 10, 82]` merge

Merge process (two pointers):
  - Compare 27 and 3 → take 3 → result: `[3]`
  - Compare 27 and 9 → take 9 → result: `[3, 9]`
  - Compare 27 and 10 → take 10 → result: `[3, 9, 10]`
  - Compare 27 and 82 → take 27 → result: `[3, 9, 10, 27]`
  - Compare 38 and 82 → take 38 → result: `[3, 9, 10, 27, 38]`
  - Compare 43 and 82 → take 43 → result: `[3, 9, 10, 27, 38, 43]`
  - Remaining 82 from right half → result: `[3, 9, 10, 27, 38, 43, 82]`

Sorting complete!

### Complexity Analysis

| Metric | Complexity |
|------|--------|
| Best Time Complexity | O(n log n) |
| Average Time Complexity | O(n log n) |
| Worst Time Complexity | O(n log n) |
| Space Complexity | O(n) |
| Stable? | **Stable** |

**Key Characteristics:**
- **Stable time complexity**: Regardless of the initial arrangement of the input data, merge sort always performs O(n log n) comparison operations, with no worst-case degradation issue.
- **Requires extra space**: The merge process needs a temporary array of equal size to the original array to store intermediate results, so the space complexity is O(n). This is the main disadvantage of merge sort compared to in-place sorting algorithms (such as heap sort).
- **Stable sorting**: During the merge process, when two elements are equal, the element from the left subarray is taken first, ensuring that the relative order of equal elements is preserved.
- **Suitable for linked list sorting**: When implemented on linked lists, merge sort can achieve O(1) extra space (only needing to adjust pointers), making it the preferred algorithm for linked list sorting.

### Code Implementation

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

/* Print the array */
void print_array(int arr[], int n) {
    for (int i = 0; i < n; i++)
        printf("%d ", arr[i]);
    printf("\n");
}

int main() {
    int arr[] = {38, 27, 43, 3, 9, 82, 10};
    int n = sizeof(arr) / sizeof(arr[0]);

    printf("Before sorting: ");
    print_array(arr, n);

    merge_sort(arr, 0, n - 1);

    printf("After sorting: ");
    print_array(arr, n);

    return 0;
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
#include <iostream>
#include <vector>

// Merge two sorted subarrays
void merge(std::vector<int>& arr, int left, int mid, int right) {
    std::vector<int> temp(right - left + 1);
    int i = left, j = mid + 1, k = 0;

    while (i <= mid && j <= right) {
        if (arr[i] <= arr[j]) {  // Use <= to ensure stability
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

// Merge Sort
void merge_sort(std::vector<int>& arr, int left, int right) {
    if (left < right) {
        int mid = left + (right - left) / 2;
        merge_sort(arr, left, mid);
        merge_sort(arr, mid + 1, right);
        merge(arr, left, mid, right);
    }
}

// Print the array
void print_array(const std::vector<int>& arr) {
    for (int val : arr)
        std::cout << val << " ";
    std::cout << std::endl;
}

int main() {
    std::vector<int> arr = {38, 27, 43, 3, 9, 82, 10};

    std::cout << "Before sorting: ";
    print_array(arr);

    merge_sort(arr, 0, arr.size() - 1);

    std::cout << "After sorting: ";
    print_array(arr);

    return 0;
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
/// Merge two sorted subarrays
fn merge(arr: &mut [i32], left: usize, mid: usize, right: usize) {
    let mut temp = Vec::with_capacity(right - left + 1);
    let mut i = left;
    let mut j = mid + 1;

    while i <= mid && j <= right {
        if arr[i] <= arr[j] {
            // Use <= to ensure stability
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

/// Merge Sort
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

    println!("Before sorting: {:?}", arr);

    let len = arr.len();
    merge_sort(&mut arr, 0, len - 1);

    println!("After sorting: {:?}", arr);
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
public class MergeSort {

    // Merge two sorted subarrays
    private static void merge(int[] arr, int left, int mid, int right) {
        int[] temp = new int[right - left + 1];
        int i = left, j = mid + 1, k = 0;

        while (i <= mid && j <= right) {
            if (arr[i] <= arr[j]) {  // Use <= to ensure stability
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

    // Merge Sort
    public static void mergeSort(int[] arr, int left, int right) {
        if (left < right) {
            int mid = left + (right - left) / 2;
            mergeSort(arr, left, mid);
            mergeSort(arr, mid + 1, right);
            merge(arr, left, mid, right);
        }
    }

    // Print the array
    private static void printArray(int[] arr) {
        for (int val : arr)
            System.out.print(val + " ");
        System.out.println();
    }

    public static void main(String[] args) {
        int[] arr = {38, 27, 43, 3, 9, 82, 10};

        System.out.print("Before sorting: ");
        printArray(arr);

        mergeSort(arr, 0, arr.length - 1);

        System.out.print("After sorting: ");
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
        if (arr[i] <= arr[j]) {  // Use <= to ensure stability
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

    println("Before sorting: ${arr.joinToString(", ")}")

    mergeSort(arr, 0, arr.size - 1)

    println("After sorting: ${arr.joinToString(", ")}")
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
package main

import "fmt"

// merge merges two sorted subarrays
func merge(arr []int, left, mid, right int) {
	temp := make([]int, right-left+1)
	i, j, k := left, mid+1, 0

	for i <= mid && j <= right {
		if arr[i] <= arr[j] { // Use <= to ensure stability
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

// mergeSort performs merge sort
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

	fmt.Printf("Before sorting: %v\n", arr)

	mergeSort(arr, 0, len(arr)-1)

	fmt.Printf("After sorting: %v\n", arr)
}
```

</TabItem>
</Tabs>

### Algorithm Characteristics Summary

| Property | Description |
|------|------|
| **Stability** | Stable sort; the relative order of equal elements is preserved after sorting |
| **Time Complexity** | O(n log n), the same for best, average, and worst cases |
| **Space Complexity** | O(n), requires additional space equal in size to the original array |
| **Use Cases** | Linked list sorting, external sorting, scenarios requiring stable sorting |
| **Disadvantage** | High space overhead; not as memory-efficient as in-place sorting algorithms |
## Quick Sort

Quick Sort is an efficient sorting algorithm proposed by Tony Hoare in 1960, widely used in the standard libraries of various programming languages. It adopts the **Divide and Conquer** strategy. The core idea is: select a **pivot** element from the array, then perform a **partition** operation to divide the array into two parts -- all elements on the left are no greater than the pivot, and all elements on the right are no less than the pivot. Finally, recursively apply the same operation to the left and right sub-arrays until the entire array is sorted.

### Algorithm Steps

1. **Pick a pivot**: Select an element from the current sub-array as the pivot value. Common approaches include selecting the first element, the last element, the middle element, or a random element.
2. **Partition**: Scan and swap elements in the sub-array so that the pivot is placed in its correct position, with all elements on the left no greater than the pivot and all elements on the right no less than the pivot.
3. **Recursive sort**: Recursively apply Quick Sort to the sub-arrays on the left and right of the pivot.
4. **Base case**: When the sub-array length is 0 or 1, no sorting is needed; return directly.

The code in this article uniformly adopts the **Lomuto partition scheme**: selecting the rightmost element as the pivot, maintaining a pointer `i` to mark the boundary of the region with elements less than or equal to the pivot, traversing the sub-array and swapping elements that are less than or equal to the pivot to the left side, and finally placing the pivot in its correct position.

### Execution Process Diagram

The following Mermaid diagram illustrates the complete process of partitioning and recursive calls when performing Quick Sort on the array `[10, 80, 30, 90, 40, 50, 70]`:

```mermaid
graph TD
    A["QuickSort([10, 80, 30, 90, 40, 50, 70])\nSelect pivot = 70 (rightmost element)"]
    A --> B["After partition:\n[10, 30, 40, 50, **70**, 90, 80]\n70 is in correct position (index=4)"]
    B --> C["QuickSort(left: [10, 30, 40, 50])\npivot = 50"]
    B --> D["QuickSort(right: [90, 80])\npivot = 80"]

    C --> E["Partition complete:\n[10, 30, 40, **50**]\n50 in place (index=3)"]
    E --> F["QuickSort([10, 30, 40])\npivot = 40"]
    E --> G["Right sub-array empty, no sorting needed"]

    D --> H["Partition complete:\n[**80**, 90]\n80 in place (index=5)"]
    H --> I["Left sub-array empty"]
    H --> J["QuickSort([90])\nOnly one element, return directly"]

    F --> K["Partition complete:\n[10, 30, **40**]\n40 in place (index=2)"]
    K --> L["QuickSort([10, 30])\npivot = 30"]
    K --> M["Right sub-array empty"]

    L --> N["Partition complete:\n[10, **30**]\n30 in place"]
    N --> O["QuickSort([10])\nReturn directly"]
    N --> P["Right sub-array empty"]

    style A fill:#4a9eff,color:#fff
    style B fill:#4a9eff,color:#fff
    style E fill:#4ecdc4,color:#fff
    style H fill:#4ecdc4,color:#fff
    style K fill:#ff6b6b,color:#fff
    style N fill:#ff6b6b,color:#fff
```

Final sorted result: `[10, 30, 40, 50, 70, 80, 90]`

### Detailed Example

Taking the array `[10, 80, 30, 90, 40, 50, 70]` as an example, using the Lomuto partition scheme (selecting the rightmost element 70 as the pivot), the complete execution process is as follows:

**First partition pass (pivot = 70):**

| Step | Current Operation | Array State | Pointer i |
|------|---------|---------|--------|
| Initial | Select pivot = 70 | [10, 80, 30, 90, 40, 50, **70**] | i = -1 |
| j=0 | arr[0]=10 &lt;= 70, swap arr[0] with arr[i+1], i++ | [**10**, 80, 30, 90, 40, 50, 70] | i = 0 |
| j=1 | arr[1]=80 &gt; 70, skip | [10, 80, 30, 90, 40, 50, 70] | i = 0 |
| j=2 | arr[2]=30 &lt;= 70, swap arr[2] with arr[i+1], i++ | [10, **30**, 80, 90, 40, 50, 70] | i = 1 |
| j=3 | arr[3]=90 &gt; 70, skip | [10, 30, 80, 90, 40, 50, 70] | i = 1 |
| j=4 | arr[4]=40 &lt;= 70, swap arr[4] with arr[i+1], i++ | [10, 30, **40**, 90, 80, 50, 70] | i = 2 |
| j=5 | arr[5]=50 &lt;= 70, swap arr[5] with arr[i+1], i++ | [10, 30, 40, **50**, 80, 90, 70] | i = 3 |
| End | Swap pivot(arr[6]) with arr[i+1] | [10, 30, 40, 50, **70**, 90, 80] | pivot at index=4 |

After the partition is complete, 70 is already in its correct position. All elements on the left `[10, 30, 40, 50]` are no greater than 70, and all elements on the right `[90, 80]` are no less than 70. Next, recursively apply the same operation to the left and right sub-arrays, ultimately obtaining the sorted array `[10, 30, 40, 50, 70, 80, 90]`.

### Complexity Analysis

| Metric | Complexity | Description |
|------|--------|------|
| Best Time Complexity | **O(n log n)** | Each partition splits the array evenly in half |
| Average Time Complexity | **O(n log n)** | With random data, partitions are roughly even; expected recursion depth is log n |
| Worst Time Complexity | **O(n²)** | The selected pivot happens to be the maximum or minimum value each time (e.g., taking the first/last element as pivot in an already sorted array) |
| Space Complexity | **O(log n)** average / **O(n)** worst | The depth of the recursion call stack depends on the height of the recursion tree |
| Stability | **Unstable** | The swap operations during partitioning may change the relative order of equal elements |

> **Explanation of average O(n log n) vs. worst O(n²):** The performance of Quick Sort heavily depends on pivot selection. In the average case, the pivot roughly splits the array evenly, the recursion tree height is about log n, and the total work per level of partitioning is n, giving O(n log n) overall. However, in the worst case (e.g., the array is already sorted and the first/last element is chosen as the pivot each time), each partition only reduces one element, the recursion depth degrades to n, and the overall complexity becomes O(n²).

### How to Avoid the Worst Case

1. **Randomized pivot**: Before partitioning, randomly select an element and swap it with the rightmost element, making the worst case extremely unlikely probabilistically.
2. **Median-of-three**: Take the median of the first, middle, and last elements as the pivot, effectively avoiding degradation with already sorted data.
3. **Switch to insertion sort (Introsort)**: When the recursion depth exceeds a threshold, switch to Heap Sort to guarantee worst-case O(n log n); when the sub-array is small, switch to Insertion Sort to improve constant-factor performance. `std::sort` in the C++ STL uses this strategy.

### Code Implementation

The code below uniformly uses the **Lomuto partition scheme**, selecting the rightmost element as the pivot:

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
def partition(arr, low, high):
    """Lomuto partition: select arr[high] as pivot"""
    pivot = arr[high]
    i = low - 1  # i points to the end of the region with elements <= pivot
    for j in range(low, high):
        if arr[j] <= pivot:
            i += 1
            arr[i], arr[j] = arr[j], arr[i]
    arr[i + 1], arr[high] = arr[high], arr[i + 1]
    return i + 1


def quick_sort(arr, low, high):
    """Main Quick Sort function"""
    if low < high:
        pi = partition(arr, low, high)
        quick_sort(arr, low, pi - 1)   # Recursively sort the left half
        quick_sort(arr, pi + 1, high)   # Recursively sort the right half


# Usage example
data = [10, 80, 30, 90, 40, 50, 70]
quick_sort(data, 0, len(data) - 1)
print(data)  # [10, 30, 40, 50, 70, 80, 90]
```

</TabItem>
<TabItem value="c" label="C">

```c
#include <stdio.h>

/* Lomuto partition: select arr[high] as pivot */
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

/* Quick Sort */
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

// Lomuto partition: select arr[high] as pivot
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

// Quick Sort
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
/// Lomuto partition: select arr[high] as pivot
fn partition(arr: &mut [i32], low: usize, high: usize) -> usize {
    let pivot = arr[high];
    let mut i = low; // i points to the next position after the end of the region with elements <= pivot
    for j in low..high {
        if arr[j] <= pivot {
            arr.swap(i, j);
            i += 1;
        }
    }
    arr.swap(i, high);
    i
}

/// Quick Sort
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

    // Lomuto partition: select arr[high] as pivot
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

    // Quick Sort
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
    // Lomuto partition: select arr[high] as pivot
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

// Lomuto partition: select arr[high] as pivot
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

// Quick Sort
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
## Heap Sort

Heap Sort is a comparison-based sorting algorithm based on the **binary heap** data structure. Its core idea is to use the properties of a heap to efficiently find the maximum (or minimum) element in the unsorted portion, and then place it in the correct position. Heap Sort has an **O(n log n) worst-case time complexity guarantee**, is an **in-place sorting** algorithm (space complexity O(1)), but it is an **unstable** sorting algorithm.

### Algorithm Principles

Heap Sort mainly consists of two phases:

1. **Build Heap**: Convert the unsorted array into a Max Heap. A Max Heap requires that every node's value is greater than or equal to its children's values. Starting from the last non-leaf node and calling the heapify operation from bottom to top, the array can be converted into a Max Heap in linear time.
2. **Sort**: Repeatedly perform the following operations: swap the top of the heap (maximum value) with the last element of the heap, reduce the heap size, then perform Heapify Down on the new top of the heap to restore the Max Heap property. Repeat this process until only one element remains in the heap.

### Process Demonstration

Taking the array `[4, 10, 3, 5, 1]` as an example, here is the complete process of Heap Sort.

**Step 1: Build Heap**

Starting from the last non-leaf node (index 1, value 10), perform heapification from bottom to top:

```
Initial array: [4, 10, 3, 5, 1]
Index:          0   1  2  3  4

Tree structure:
        4
       / \
      10   3
     / \
    5   1
```

Heapify at index 1 (value 10): 10 > 5 and 10 > 1, no adjustment needed.
Heapify at index 0 (value 4): 4 < 10, swap 4 and 10, then continue heapifying 4 at its new position: 4 < 5, swap 4 and 5.

```
After building heap: [10, 5, 3, 4, 1]

Tree structure:
        10
       / \
      5    3
     / \
    4   1
```

**Step 2: Sort**

- **Round 1**: Swap heap top 10 with last element 1, array becomes `[1, 5, 3, 4, | 10]`, heap size reduces to 4. Heapify top element 1: 1 < 5, swap; 1 < 4, swap. Heap becomes `[5, 4, 3, 1]`.
- **Round 2**: Swap heap top 5 with last element 1, array becomes `[1, 4, 3, | 5, 10]`, heap size reduces to 3. Heapify top element 1: 1 < 4, swap. Heap becomes `[4, 1, 3]`.
- **Round 3**: Swap heap top 4 with last element 3, array becomes `[3, 1, | 4, 5, 10]`, heap size reduces to 2. Heapify top element 3: 3 > 1, no adjustment needed.
- **Round 4**: Swap heap top 3 with last element 1, array becomes `[1, | 3, 4, 5, 10]`, heap size reduces to 1.

Final sorted result: `[1, 3, 4, 5, 10]`

### Mermaid Flow Diagram

```mermaid
graph TD
    subgraph Build Heap Phase
        A["[4, 10, 3, 5, 1]"] -->|Heapify| B["[10, 5, 3, 4, 1]"]
    end
    subgraph Sort Phase
        B -->|Swap top with last| C["[1, 5, 3, 4 | 10]"]
        C -->|Heapify| D["[5, 4, 3, 1 | 10]"]
        D -->|Swap top with last| E["[1, 4, 3 | 5, 10]"]
        E -->|Heapify| F["[4, 1, 3 | 5, 10]"]
        F -->|Swap top with last| G["[3, 1 | 4, 5, 10]"]
        G -->|Heapify| H["[3, 1 | 4, 5, 10]"]
        H -->|Swap top with last| I["[1 | 3, 4, 5, 10]"]
    end
    I --> J["Sorting complete: [1, 3, 4, 5, 10]"]
```

### Complexity Analysis

| Metric | Complexity |
|------|--------|
| Best Time Complexity | O(n log n) |
| Average Time Complexity | O(n log n) |
| Worst Time Complexity | O(n log n) |
| Space Complexity | O(1) |
| Stability | Unstable |

**Explanation**:
- The time complexity of building the heap is O(n), and the sorting phase requires n-1 heapify operations, each taking O(log n), so the total time complexity is **O(n log n)**.
- Heap Sort is an **in-place sort**, requiring only constant-level extra space.
- Heap Sort is **unstable**, because swapping the top element with the last element may change the relative order of equal elements.

### Code Implementation

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
def heapify(arr, n, i):
    """Perform heapify down on the subtree rooted at i"""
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

    # Build heap: start from the last non-leaf node
    for i in range(n // 2 - 1, -1, -1):
        heapify(arr, n, i)

    # Sort: extract maximum one by one
    for i in range(n - 1, 0, -1):
        arr[0], arr[i] = arr[i], arr[0]
        heapify(arr, i, 0)

    return arr


# Test
arr = [4, 10, 3, 5, 1]
print("Before sorting:", arr)
print("After sorting:", heap_sort(arr))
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
    // Build heap
    for (int i = n / 2 - 1; i >= 0; i--)
        heapify(arr, n, i);

    // Sort
    for (int i = n - 1; i > 0; i--) {
        swap(&arr[0], &arr[i]);
        heapify(arr, i, 0);
    }
}

int main() {
    int arr[] = {4, 10, 3, 5, 1};
    int n = sizeof(arr) / sizeof(arr[0]);

    printf("Before sorting: ");
    for (int i = 0; i < n; i++)
        printf("%d ", arr[i]);
    printf("\n");

    heapSort(arr, n);

    printf("After sorting: ");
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

### Summary

Heap sort is an efficient and stable sorting algorithm choice, especially suitable for the following scenarios:

- **Worst-case guarantees needed**: Heap sort's worst-case time complexity is always O(n log n), unlike quick sort which can degrade to O(n²) in the worst case.
- **Memory-constrained**: Heap sort is an in-place sorting algorithm, requiring only O(1) extra space.
- **Not suitable**: If stable sorting is needed (maintaining the relative order of equal elements), a stable algorithm like merge sort should be chosen.
## Counting Sort

Counting sort is a **non-comparison sorting** algorithm. Its core idea is to count the occurrences of each value, then place elements back in their correct positions based on the counting results. Unlike comparison-based sorting algorithms, counting sort uses an additional counting array to determine the final position of elements, thus breaking through the `O(n log n)` lower bound and achieving linear time complexity.

### Algorithm Principle

The execution of counting sort is divided into the following steps:

1. **Count frequencies**: Traverse the input array and count the occurrences of each value, storing them in a counting array `count[]`.
2. **Compute prefix sums**: Accumulate the counting array so that `count[i]` represents the ending position of value `i` in the final sorted array.
3. **Reverse fill**: Traverse the original array from back to front (to ensure stability), place each element into the correct position of the output array based on the counting array, and decrement the corresponding count.

### Illustrated Example

Taking the input array `[4, 2, 2, 8, 3, 3, 1]` as an example, the sorting process is as follows:

```mermaid
graph TD
    A["Input array: [4, 2, 2, 8, 3, 3, 1]"] --> B["Step 1: Count frequencies"]
    B --> C["count[1]=1, count[2]=2, count[3]=2, count[4]=1, count[8]=1"]
    C --> D["Step 2: Compute prefix sums"]
    D --> E["count[1]=1, count[2]=3, count[3]=5, count[4]=6, count[8]=7"]
    E --> F["Step 3: Reverse fill output array"]
    F --> G["Output array: [1, 2, 2, 3, 3, 4, 8]"]
```

Detailed process:

**Step 1 — Count frequencies**: Traverse the array and count the occurrences of each value.

| Index (Value) | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|-----------|---|---|---|---|---|---|---|---|---|
| count     | 0 | 1 | 2 | 2 | 1 | 0 | 0 | 0 | 1 |

- Value `1` appears 1 time, value `2` appears 2 times, value `3` appears 2 times, value `4` appears 1 time, value `8` appears 1 time.

**Step 2 — Compute prefix sums**: `count[i] += count[i-1]`, so that `count[i]` represents the next index after the last position of value `i` in the output array.

| Index (Value) | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|-----------|---|---|---|---|---|---|---|---|---|
| count     | 0 | 1 | 3 | 5 | 6 | 6 | 6 | 6 | 7 |

**Step 3 — Reverse fill**: Traverse the original array from back to front, placing each element into the correct position of the output array.

- Take elements from right to left: `1, 3, 3, 8, 2, 2, 4`
- `1`: `count[1]=1`, placed at `output[0]`, `count[1]--`
- `3`: `count[3]=5`, placed at `output[4]`, `count[3]--`
- `3`: `count[3]=4`, placed at `output[3]`, `count[3]--`
- `8`: `count[8]=7`, placed at `output[6]`, `count[8]--`
- `2`: `count[2]=3`, placed at `output[2]`, `count[2]--`
- `2`: `count[2]=2`, placed at `output[1]`, `count[2]--`
- `4`: `count[4]=6`, placed at `output[5]`, `count[4]--`

The final output array is `[1, 2, 2, 3, 3, 4, 8]`, sorting is complete.

### Complexity Analysis

| Metric     | Complexity    |
|----------|-----------|
| Best Time Complexity | O(n + k)  |
| Average Time Complexity | O(n + k)  |
| Worst Time Complexity | O(n + k)  |
| Space Complexity | O(k)    |
| Stability   | Stable   |

Where `n` is the number of elements, and `k` is the size of the data's value range (difference between the maximum and minimum values plus one).

### Applicable Scenarios and Limitations

Counting sort has linear time complexity, but it has notable limitations:

- **Only applicable to non-negative integers** (or data that can be converted to non-negative integers via offset).
- **The value range `k` must not be too large**, otherwise the counting array will consume excessive space. For example, sorting `[1, 100000000]` requires allocating a counting array of length 100 million, which is extremely inefficient.
- Counting sort is most efficient when `k` is close to `n` in size; when `k` is much larger than `n`, it is actually less efficient than comparison-based sorting algorithms.

Counting sort is often used as a subroutine in **radix sort** and is an important foundation for understanding non-comparison sorting.

### Code Implementation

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
## Radix Sort

### Algorithm Introduction

Radix Sort is a non-comparison sorting algorithm. It does not sort by comparing the magnitude relationships between elements, but instead distributes elements into different buckets digit by digit, ultimately completing the sorting. The core idea of radix sort is: **sort by digit, progressing digit by digit**. Since lower-order digit differences in integers are typically more frequent than higher-order digit differences, the **LSD (Least Significant Digit)** strategy is usually adopted, starting from the least significant digit (ones place) and proceeding to higher digits (tens, hundreds, etc.).

Radix sort does not directly sort elements itself, but relies on a **stable** sub-sorting algorithm to complete the sorting for each digit. The most commonly used sub-sorting algorithm is **Counting Sort**, because when the value range for each digit is small (e.g., decimal digits 0-9, k=10 values), it can complete sorting in O(n+k) time. Radix sort calls counting sort d times (where d is the number of digits of the maximum element), so the total time complexity is **O(d * (n + k))**.

An important prerequisite for radix sort is: **the sub-sorting algorithm must be stable**. This is because when processing higher-order digits, the relative order of elements with the same higher-order digits must be consistent with the order after lower-order digit sorting; otherwise, the sorting results of previous digits would be destroyed. Counting sort naturally satisfies the stability requirement, making it very suitable as a subroutine for radix sort.

Radix sort is particularly suitable for the following scenarios:
- The number of digits d of elements is relatively small and fixed (e.g., fixed-length integers, strings).
- The number of elements n is large, but the value range is not wide.
- Comparison-based sorting is not desired (the lower bound of comparison sorting is O(n log n)).

Note that when the number of digits d is comparable to log n, radix sort's time complexity degrades to O(n log n), and in this case it has no clear advantage over comparison-based sorting algorithms like quick sort.

### Sorting Process Demonstration

Below, using the array `[170, 45, 75, 90, 802, 24, 2, 66]` as an example, the complete LSD radix sort process is demonstrated:

**Initial array:** `[170, 45, 75, 90, 802, 24, 2, 66]`

**Pass 1 — Sort by ones digit (least significant digit):**
Distribute all elements into buckets by their ones digit (0-9), then collect in order:

| Bucket | Elements |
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

After collection: `[170, 90, 802, 2, 24, 45, 75, 66]`

**Pass 2 — Sort by tens digit:**

| Bucket | Elements |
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

After collection: `[802, 2, 24, 45, 66, 170, 75, 90]`

**Pass 3 — Sort by hundreds digit:**

| Bucket | Elements |
|---|------|
| 0 | 2, 24, 45, 66, 75, 90 |
| 1 | 170 |
| 2 | |
| ... | |
| 8 | 802 |

After collection: `[2, 24, 45, 66, 75, 90, 170, 802]`

Sorting complete!

### Flowchart

```mermaid
flowchart TD
    A[Original array: 170, 45, 75, 90, 802, 24, 2, 66] --> B[Pass 1: Sort by ones digit]
    B --> C[Result: 170, 90, 802, 2, 24, 45, 75, 66]
    C --> D[Pass 2: Sort by tens digit]
    D --> E[Result: 802, 2, 24, 45, 66, 170, 75, 90]
    E --> F[Pass 3: Sort by hundreds digit]
    F --> G[Result: 2, 24, 45, 66, 75, 90, 170, 802]
    G --> H[Sorting complete!]
```

### Complexity Analysis

| Metric | Complexity |
|------|--------|
| Best Time Complexity | O(d * (n + k)) |
| Average Time Complexity | O(d * (n + k)) |
| Worst Time Complexity | O(d * (n + k)) |
| Space Complexity | O(n + k) |
| Stability | **Stable** |

Where n is the number of elements, d is the number of digits of the maximum element, and k is the radix (k=10 for decimal).

### Code Implementation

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

### Summary

Radix sort is an efficient non-comparison sorting algorithm with a time complexity of O(d * (n + k)). In scenarios where d (the maximum number of digits) is small and fixed, its performance is superior to comparison-based sorting algorithms. It completes the overall sorting by sorting digit by digit from the least significant to the most significant digit, where each digit's sorting relies on a stable sub-sorting algorithm (usually counting sort). Radix sort is a stable sorting algorithm, suitable for sorting integers or fixed-length strings.
---

## How to Choose a Sorting Algorithm?

With so many sorting algorithms available, how should you choose in practice? Here are some practical recommendations:

| Scenario | Recommended Algorithm | Reason |
|------|----------|------|
| Small data size (n < 50) | Insertion Sort | Small constant factor, simple implementation |
| Nearly sorted data | Insertion Sort | Best case O(n) |
| Stable sorting needed | Merge Sort | O(n log n) and stable |
| Memory-constrained | Heap Sort | O(1) space, O(n log n) time |
| General-purpose sorting (fastest on average) | Quick Sort | Best average performance, cache-friendly |
| Integers with small range | Counting Sort | O(n+k) linear time |
| Integers with fixed number of digits | Radix Sort | O(d*n) close to linear |
| Linked list sorting | Merge Sort | No random access needed |
| External sorting (data on disk) | Merge Sort | Sequential read/write, suitable for external storage |

## Chapter Summary

Through this chapter's study, you should have mastered the following:

1. **Simple Sorting** (Bubble, Selection, Insertion) — O(n²) time complexity, suitable for small data sets
2. **Shell Sort** — An improved version of insertion sort, breaking through O(n²) via gap sequences
3. **Merge Sort** — A stable O(n log n) sort, a classic application of divide-and-conquer
4. **Quick Sort** — The fastest sorting algorithm on average, the most commonly used sort in engineering
5. **Heap Sort** — Achieving O(n log n) in-place sorting using the heap data structure
6. **Non-comparison Sorting** (Counting, Radix) — Breaking through the O(n log n) lower bound, suitable for specific scenarios

> **Memory tip**: For small data, use insertion sort; for stability, choose merge sort; for speed, use quick sort; for integer sorting, choose counting/radix sort.

## Exercises

1. Implement a generic sorting function that automatically selects the optimal sorting algorithm based on data characteristics
2. Modify quick sort's pivot selection strategy (random / median-of-three) and compare performance differences
3. Implement external merge sort: sort a large file where memory can only hold 100 elements
4. Compare the performance impact of different gap sequences (Shell / Knuth / Sedgewick) on shell sort
5. Use heap sort to implement a Top-K problem: find the largest 100 numbers from 1 million numbers
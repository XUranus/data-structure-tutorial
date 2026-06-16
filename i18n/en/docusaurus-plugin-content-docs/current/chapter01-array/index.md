---
title: Array
sidebar_position: 2
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import ArrayVisualizer from '@site/src/components/ArrayVisualizer';

# Array

## What is an Array?

An **array** is the most fundamental data structure in computer science. It stores a collection of elements of the **same type** in a block of **contiguous memory**, and each element can be accessed directly by its **index** (position number).

Think of an array like a row of mailboxes in an apartment building:

- Each mailbox has a **number** (index), starting from 0
- Each mailbox holds **one item** (element)
- All mailboxes are the **same size** (same data type)
- They are lined up **side by side** in order (contiguous memory)

| Analogy | Array Equivalent |
|---------|-----------------|
| Row of numbered lockers | Array in memory |
| Locker number | Index |
| Item inside the locker | Element value |
| Total number of lockers | Array length |

## Memory Layout

Understanding how arrays are stored in memory is key to understanding their performance characteristics.

An array occupies a **contiguous block of memory**. If the array starts at address `base`, and each element takes `size` bytes, then the i-th element is located at:

**address(i) = base + i × size**

This is why array access by index is **O(1)** -- the computer can calculate the exact address in constant time.

```mermaid
graph LR
    subgraph Memory
        A["Index 0<br/>addr: 1000"] --> B["Index 1<br/>addr: 1004"]
        B --> C["Index 2<br/>addr: 1008"]
        C --> D["Index 3<br/>addr: 1012"]
        D --> E["Index 4<br/>addr: 1016"]
    end
    style A fill:#3b82f6,color:#fff
    style B fill:#3b82f6,color:#fff
    style C fill:#3b82f6,color:#fff
    style D fill:#3b82f6,color:#fff
    style E fill:#3b82f6,color:#fff
```

For an `int` array (4 bytes per element) starting at address 1000:

| Index | Address | Calculation |
|-------|---------|-------------|
| 0 | 1000 | 1000 + 0 * 4 |
| 1 | 1004 | 1000 + 1 * 4 |
| 2 | 1008 | 1000 + 2 * 4 |
| 3 | 1012 | 1000 + 3 * 4 |
| 4 | 1016 | 1000 + 4 * 4 |

:::tip Key Insight
Because elements are stored contiguously, accessing any element by index takes the same amount of time -- regardless of the array's size. This is what makes arrays so efficient for random access.
:::

## Declaring and Initializing Arrays

Different languages have different syntax for creating arrays. Here are examples in 7 languages:

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
# Python lists (dynamic arrays)
arr = [1, 2, 3, 4, 5]

# Accessing elements
print(arr[0])   # 1
print(arr[3])   # 4
print(len(arr)) # 5

# Modifying elements
arr[2] = 99
print(arr)      # [1, 2, 99, 4, 5]
```

</TabItem>
<TabItem value="c" label="C">

```c
#include <stdio.h>

int main() {
    // Static array declaration
    int arr[5] = {1, 2, 3, 4, 5};

    // Accessing elements
    printf("%d\n", arr[0]);  // 1
    printf("%d\n", arr[3]);  // 4

    // Modifying elements
    arr[2] = 99;

    // Array length
    int length = sizeof(arr) / sizeof(arr[0]);
    printf("Length: %d\n", length);  // 5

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
    // Static array
    int arr[5] = {1, 2, 3, 4, 5};

    // Dynamic array (vector)
    vector<int> vec = {1, 2, 3, 4, 5};

    // Accessing elements
    cout << arr[0] << endl;   // 1
    cout << vec[3] << endl;   // 4
    cout << vec.size() << endl; // 5

    // Modifying elements
    arr[2] = 99;
    vec[2] = 99;

    return 0;
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
fn main() {
    // Fixed-size array
    let arr: [i32; 5] = [1, 2, 3, 4, 5];

    // Dynamic array (Vec)
    let mut vec: Vec<i32> = vec![1, 2, 3, 4, 5];

    // Accessing elements
    println!("{}", arr[0]);   // 1
    println!("{}", vec[3]);   // 4
    println!("{}", vec.len()); // 5

    // Modifying elements
    vec[2] = 99;
    println!("{:?}", vec);    // [1, 2, 99, 4, 5]
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
public class Main {
    public static void main(String[] args) {
        // Static array
        int[] arr = {1, 2, 3, 4, 5};

        // Dynamic array
        ArrayList<Integer> list = new ArrayList<>(Arrays.asList(1, 2, 3, 4, 5));

        // Accessing elements
        System.out.println(arr[0]);     // 1
        System.out.println(list.get(3)); // 4
        System.out.println(arr.length); // 5

        // Modifying elements
        arr[2] = 99;
        list.set(2, 99);
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
fun main() {
    // Fixed-size array
    val arr = intArrayOf(1, 2, 3, 4, 5)

    // Dynamic array (mutable list)
    val list = mutableListOf(1, 2, 3, 4, 5)

    // Accessing elements
    println(arr[0])     // 1
    println(list[3])    // 4
    println(arr.size)   // 5

    // Modifying elements
    list[2] = 99
    println(list)       // [1, 2, 99, 4, 5]
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
package main

import "fmt"

func main() {
    // Fixed-size array
    arr := [5]int{1, 2, 3, 4, 5}

    // Dynamic array (slice)
    slice := []int{1, 2, 3, 4, 5}

    // Accessing elements
    fmt.Println(arr[0])     // 1
    fmt.Println(slice[3])   // 4
    fmt.Println(len(arr))   // 5

    // Modifying elements
    slice[2] = 99
    fmt.Println(slice)      // [1 2 99 4 5]
}
```

</TabItem>
</Tabs>

## Accessing Elements

The most powerful feature of an array is **random access** -- you can jump directly to any element by its index in **O(1)** time.

```mermaid
graph LR
    subgraph "Array: [10, 20, 30, 40, 50]"
        A["arr[0] = 10"]
        B["arr[1] = 20"]
        C["arr[2] = 30"]
        D["arr[3] = 40"]
        E["arr[4] = 50"]
    end
    F["arr[3] ?"] -->|"O(1) direct access"| D
    style D fill:#10b981,color:#fff
    style F fill:#f59e0b,color:#fff
```

### Bounds Checking

Accessing an index outside the array's valid range causes an **out-of-bounds** error:

| Language | Behavior on Out-of-Bounds Access |
|----------|--------------------------------|
| Python | Raises `IndexError` |
| C | Undefined behavior (may crash or return garbage) |
| C++ | Undefined behavior (no bounds check by default) |
| Rust | Panics at runtime (with bounds checking) |
| Java | Throws `ArrayIndexOutOfBoundsException` |
| Kotlin | Throws `ArrayIndexOutOfBoundsException` |
| Go | Panics at runtime |

:::warning Bounds Safety
Always ensure your index is within the valid range `[0, length - 1]`. In languages like C and C++, out-of-bounds access does not always crash immediately -- it may silently corrupt memory, leading to hard-to-debug issues.
:::

## Searching

Searching means finding a specific value in an array. There are two main approaches.

### Linear Search

**Linear search** checks each element one by one from the beginning. It works on any array, sorted or unsorted.

- **Time complexity**: O(n)
- **Best case**: O(1) -- the target is at the first position
- **Worst case**: O(n) -- the target is at the last position or not found

```mermaid
graph LR
    subgraph "Search for 9 in [3, 7, 1, 9, 4]"
        A["Check 3 → No"] --> B["Check 7 → No"]
        B --> C["Check 1 → No"]
        C --> D["Check 9 → Found!"]
    end
    style D fill:#10b981,color:#fff
    style A fill:#ef4444,color:#fff
    style B fill:#ef4444,color:#fff
    style C fill:#ef4444,color:#fff
```

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
def linear_search(arr, target):
    """Search for target in arr, return index or -1 if not found."""
    for i in range(len(arr)):
        if arr[i] == target:
            return i  # Found at index i
    return -1  # Not found

result = linear_search([3, 7, 1, 9, 4], 9)
print(result)  # 3
```

</TabItem>
<TabItem value="c" label="C">

```c
int linear_search(int arr[], int n, int target) {
    for (int i = 0; i < n; i++) {
        if (arr[i] == target) {
            return i;  // Found at index i
        }
    }
    return -1;  // Not found
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
int linearSearch(const vector<int>& arr, int target) {
    for (int i = 0; i < arr.size(); i++) {
        if (arr[i] == target) {
            return i;  // Found at index i
        }
    }
    return -1;  // Not found
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
fn linear_search(arr: &[i32], target: i32) -> Option<usize> {
    for (i, &val) in arr.iter().enumerate() {
        if val == target {
            return Some(i);  // Found at index i
        }
    }
    None  // Not found
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
public static int linearSearch(int[] arr, int target) {
    for (int i = 0; i < arr.length; i++) {
        if (arr[i] == target) {
            return i;  // Found at index i
        }
    }
    return -1;  // Not found
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
fun linearSearch(arr: IntArray, target: Int): Int {
    for (i in arr.indices) {
        if (arr[i] == target) {
            return i  // Found at index i
        }
    }
    return -1  // Not found
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
func linearSearch(arr []int, target int) int {
    for i, val := range arr {
        if val == target {
            return i // Found at index i
        }
    }
    return -1 // Not found
}
```

</TabItem>
</Tabs>

### Interactive Visualization: Linear Search

Try stepping through the linear search algorithm below:

<ArrayVisualizer operation="search" targetValue={9} />

## Inserting Elements

Inserting an element into an array requires **shifting** existing elements to make room. This is because arrays are stored in contiguous memory -- you cannot simply "squeeze" a new element in without moving others.

### Insert at a Specific Position

To insert a value at index `i`, all elements from index `i` onward must be shifted one position to the right.

```mermaid
graph LR
    subgraph "Before: Insert 99 at index 2"
        A1["3"] --- A2["7"] --- A3["1"] --- A4["9"] --- A5["4"]
    end
    subgraph "Step 1: Shift right"
        B1["3"] --- B2["7"] --- B3["_"] --- B4["1"] --- B5["9"] --- B6["4"]
    end
    subgraph "Step 2: Place 99"
        C1["3"] --- C2["7"] --- C3["99"] --- C4["1"] --- C5["9"] --- C6["4"]
    end
    style A3 fill:#ef4444,color:#fff
    style C3 fill:#10b981,color:#fff
```

- **Time complexity**: O(n) -- in the worst case (inserting at index 0), all elements must be shifted
- **Best case**: O(1) -- inserting at the end (no shifting needed)

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
def insert_at(arr, index, value):
    """Insert value at the given index in arr."""
    # Shift elements to the right
    arr.append(0)  # Extend the array
    for i in range(len(arr) - 1, index, -1):
        arr[i] = arr[i - 1]
    arr[index] = value

arr = [3, 7, 1, 9, 4]
insert_at(arr, 2, 99)
print(arr)  # [3, 7, 99, 1, 9, 4]
```

</TabItem>
<TabItem value="c" label="C">

```c
// Insert value at index in arr of size n. Returns new size.
int insert_at(int arr[], int n, int capacity, int index, int value) {
    if (n >= capacity) return n;  // Array is full
    // Shift elements to the right
    for (int i = n; i > index; i--) {
        arr[i] = arr[i - 1];
    }
    arr[index] = value;
    return n + 1;
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
void insertAt(vector<int>& arr, int index, int value) {
    arr.insert(arr.begin() + index, value);
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
fn insert_at(arr: &mut Vec<i32>, index: usize, value: i32) {
    arr.insert(index, value);
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
public static void insertAt(ArrayList<Integer> arr, int index, int value) {
    arr.add(index, value);
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
fun insertAt(arr: MutableList<Int>, index: Int, value: Int) {
    arr.add(index, value)
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
func insertAt(arr []int, index int, value int) []int {
    // Grow the slice by one element
    arr = append(arr, 0)
    // Shift elements to the right
    copy(arr[index+1:], arr[index:])
    arr[index] = value
    return arr
}
```

</TabItem>
</Tabs>

### Interactive Visualization: Insert

Watch how elements shift to make room for a new value:

<ArrayVisualizer operation="insert" insertIndex={2} />

## Deleting Elements

Deleting an element from an array also requires **shifting** -- this time, elements shift to the **left** to fill the gap.

### Delete at a Specific Position

To delete the element at index `i`, all elements after index `i` must be shifted one position to the left.

```mermaid
graph LR
    subgraph "Before: Delete index 2 (value 1)"
        A1["3"] --- A2["7"] --- A3["1"] --- A4["9"] --- A5["4"]
    end
    subgraph "Step 1: Shift left"
        B1["3"] --- B2["7"] --- B3["9"] --- B4["4"] --- B5["_"]
    end
    subgraph "Step 2: Shrink"
        C1["3"] --- C2["7"] --- C3["9"] --- C4["4"]
    end
    style A3 fill:#ef4444,color:#fff
    style C1 fill:#3b82f6,color:#fff
    style C2 fill:#3b82f6,color:#fff
    style C3 fill:#3b82f6,color:#fff
    style C4 fill:#3b82f6,color:#fff
```

- **Time complexity**: O(n) -- in the worst case (deleting at index 0), all remaining elements must be shifted
- **Best case**: O(1) -- deleting the last element (no shifting needed)

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
def delete_at(arr, index):
    """Delete element at the given index."""
    for i in range(index, len(arr) - 1):
        arr[i] = arr[i + 1]
    arr.pop()  # Remove the last element

arr = [3, 7, 1, 9, 4]
delete_at(arr, 2)
print(arr)  # [3, 7, 9, 4]
```

</TabItem>
<TabItem value="c" label="C">

```c
// Delete element at index from arr of size n. Returns new size.
int delete_at(int arr[], int n, int index) {
    for (int i = index; i < n - 1; i++) {
        arr[i] = arr[i + 1];
    }
    return n - 1;
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
void deleteAt(vector<int>& arr, int index) {
    arr.erase(arr.begin() + index);
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
fn delete_at(arr: &mut Vec<i32>, index: usize) {
    arr.remove(index);
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
public static void deleteAt(ArrayList<Integer> arr, int index) {
    arr.remove(index);
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
fun deleteAt(arr: MutableList<Int>, index: Int) {
    arr.removeAt(index)
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
func deleteAt(arr []int, index int) []int {
    return append(arr[:index], arr[index+1:]...)
}
```

</TabItem>
</Tabs>

### Interactive Visualization: Delete

Watch how elements shift left to fill the gap:

<ArrayVisualizer operation="delete" insertIndex={2} />

## Reversing an Array

Reversing an array swaps the first element with the last, the second with the second-to-last, and so on. The most efficient approach uses the **two-pointer technique**.

```mermaid
graph LR
    subgraph "Two-Pointer Reversal"
        A["[1, 2, 3, 4, 5]"] --> B["Swap arr[0] and arr[4]"]
        B --> C["[5, 2, 3, 4, 1]"]
        C --> D["Swap arr[1] and arr[3]"]
        D --> E["[5, 4, 3, 2, 1]"]
    end
    style A fill:#3b82f6,color:#fff
    style E fill:#10b981,color:#fff
```

The algorithm uses two pointers: `left` starts at the beginning, `right` starts at the end. They move toward each other, swapping elements along the way, until they meet in the middle.

- **Time complexity**: O(n) -- each element is visited once
- **Space complexity**: O(1) -- swaps are done in place

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
def reverse_array(arr):
    """Reverse array in-place using two pointers."""
    left, right = 0, len(arr) - 1
    while left < right:
        arr[left], arr[right] = arr[right], arr[left]
        left += 1
        right -= 1

arr = [1, 2, 3, 4, 5]
reverse_array(arr)
print(arr)  # [5, 4, 3, 2, 1]
```

</TabItem>
<TabItem value="c" label="C">

```c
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
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
void reverseArray(vector<int>& arr) {
    int left = 0, right = arr.size() - 1;
    while (left < right) {
        swap(arr[left], arr[right]);
        left++;
        right--;
    }
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
fn reverse_array(arr: &mut Vec<i32>) {
    let mut left = 0;
    let mut right = arr.len().saturating_sub(1);
    while left < right {
        arr.swap(left, right);
        left += 1;
        right -= 1;
    }
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
public static void reverseArray(int[] arr) {
    int left = 0, right = arr.length - 1;
    while (left < right) {
        int temp = arr[left];
        arr[left] = arr[right];
        arr[right] = temp;
        left++;
        right--;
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
```

</TabItem>
<TabItem value="go" label="Go">

```go
func reverseArray(arr []int) {
    left, right := 0, len(arr)-1
    for left < right {
        arr[left], arr[right] = arr[right], arr[left]
        left++
        right--
    }
}
```

</TabItem>
</Tabs>

### Interactive Visualization: Reversal

Watch the two pointers move inward, swapping elements:

<ArrayVisualizer operation="reverse" />

## Dynamic Arrays

A **static array** has a fixed size determined at creation. You cannot add more elements than its capacity. A **dynamic array** (also called a resizable array) automatically grows when it runs out of space.

### How Dynamic Arrays Work

When a dynamic array reaches capacity, it:

1. Allocates a new, larger array (typically **2x** the current capacity)
2. Copies all elements from the old array to the new one
3. Frees the old array

```mermaid
graph TD
    A["Array is full<br/>(capacity: 4, size: 4)"] --> B["Allocate new array<br/>(capacity: 8)"]
    B --> C["Copy all elements<br/>to new array"]
    C --> D["Free old array"]
    D --> E["Insert new element"]
    style A fill:#ef4444,color:#fff
    style E fill:#10b981,color:#fff
```

### Amortized Analysis

Although a single resize operation costs O(n), it happens infrequently. If we double the capacity each time, the **amortized** cost per insertion is still O(1).

| Insertion # | Capacity | Resize Needed? | Elements Copied |
|-------------|----------|---------------|-----------------|
| 1 | 1 | No | 0 |
| 2 | 2 | Yes | 1 |
| 3 | 4 | Yes | 2 |
| 4 | 4 | No | 0 |
| 5 | 8 | Yes | 4 |
| 6 | 8 | No | 0 |
| 7 | 8 | No | 0 |
| 8 | 8 | No | 0 |
| 9 | 16 | Yes | 8 |

Over many insertions, the total cost of all copies is proportional to n, making the average cost per insertion O(1).

### Dynamic Arrays in Different Languages

| Language | Static Array | Dynamic Array |
|----------|-------------|---------------|
| Python | N/A (lists are always dynamic) | `list` |
| C | `int arr[5]` | Manual `malloc`/`realloc` |
| C++ | `int arr[5]` | `std::vector<int>` |
| Rust | `[i32; 5]` | `Vec<i32>` |
| Java | `int[5]` | `ArrayList<Integer>` |
| Kotlin | `IntArray(5)` | `mutableListOf<Int>()` |
| Go | `[5]int` | `[]int` (slice) |

:::tip Dynamic vs Static
In most real-world programming, you will use dynamic arrays (Python lists, C++ vectors, Java ArrayLists, etc.) because you rarely know the exact number of elements in advance. Static arrays are mainly used in performance-critical or memory-constrained scenarios, such as embedded systems.
:::

## Time Complexity Summary

| Operation | Time Complexity | Explanation |
|-----------|----------------|-------------|
| Access by index | **O(1)** | Direct address calculation |
| Search (linear) | **O(n)** | Must check each element in the worst case |
| Search (binary, sorted) | **O(log n)** | Halves the search space each step |
| Insert at end | **O(1)** | No shifting needed |
| Insert at index | **O(n)** | Must shift elements to the right |
| Delete at end | **O(1)** | No shifting needed |
| Delete at index | **O(n)** | Must shift elements to the left |
| Reverse | **O(n)** | Each element visited once |

## Arrays vs Other Data Structures

| Feature | Array | Linked List | Hash Table |
|---------|-------|-------------|------------|
| Access by index | **O(1)** | O(n) | Not supported |
| Search by value | O(n) | O(n) | **O(1)** |
| Insert at end | O(1)* | O(1) | **O(1)** |
| Insert at position | O(n) | **O(1)** | O(1) |
| Delete | O(n) | **O(1)** | **O(1)** |
| Memory layout | Contiguous | Scattered | Array + chains |
| Cache friendly | **Yes** | No | Depends |

\* Amortized for dynamic arrays

:::tip When to Use Arrays
- You need **fast random access** by index
- The number of elements is **known in advance** or changes infrequently
- You need **cache-friendly** iteration (arrays excel at this)
- You want to **minimize memory overhead** (no pointers or hash tables needed)
:::

## Real-World Applications

Arrays are everywhere in software development:

### 1. Storing Ordered Data
Temperature readings, stock prices, sensor measurements -- any time-series data is naturally stored in arrays.

### 2. Lookup Tables
Precomputed results (e.g., trigonometric tables, character encoding tables) are stored in arrays for O(1) access.

### 3. Matrices and Images
2D arrays represent matrices in scientific computing and pixel data in image processing.

### 4. Buffers
Audio buffers, video frame buffers, and network packet buffers are all arrays that hold data temporarily during processing.

### 5. Building Blocks
Arrays are the foundation for many other data structures: stacks, queues, heaps, hash tables, and adjacency matrices for graphs.

## Practice Exercises

### Exercise 1: Find the Maximum

> Write a function that finds the maximum value in an array. What is the time complexity?

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
def find_max(arr):
    """Return the maximum value in arr."""
    if not arr:
        return None
    max_val = arr[0]
    for val in arr[1:]:
        if val > max_val:
            max_val = val
    return max_val

print(find_max([3, 7, 1, 9, 4]))  # 9
```

</TabItem>
<TabItem value="c" label="C">

```c
int find_max(int arr[], int n) {
    if (n <= 0) return -1;
    int max_val = arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i] > max_val) {
            max_val = arr[i];
        }
    }
    return max_val;
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
int findMax(const vector<int>& arr) {
    if (arr.empty()) throw runtime_error("Empty array");
    int maxVal = arr[0];
    for (int i = 1; i < arr.size(); i++) {
        if (arr[i] > maxVal) {
            maxVal = arr[i];
        }
    }
    return maxVal;
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
fn find_max(arr: &[i32]) -> Option<i32> {
    if arr.is_empty() {
        return None;
    }
    let mut max_val = arr[0];
    for &val in &arr[1..] {
        if val > max_val {
            max_val = val;
        }
    }
    Some(max_val)
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
public static int findMax(int[] arr) {
    if (arr.length == 0) throw new IllegalArgumentException("Empty array");
    int maxVal = arr[0];
    for (int i = 1; i < arr.length; i++) {
        if (arr[i] > maxVal) {
            maxVal = arr[i];
        }
    }
    return maxVal;
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
fun findMax(arr: IntArray): Int? {
    if (arr.isEmpty()) return null
    var maxVal = arr[0]
    for (i in 1 until arr.size) {
        if (arr[i] > maxVal) {
            maxVal = arr[i]
        }
    }
    return maxVal
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
func findMax(arr []int) (int, bool) {
    if len(arr) == 0 {
        return 0, false
    }
    maxVal := arr[0]
    for _, val := range arr[1:] {
        if val > maxVal {
            maxVal = val
        }
    }
    return maxVal, true
}
```

</TabItem>
</Tabs>

### Exercise 2: Rotate Array

> Given an array, rotate it to the right by `k` steps. For example, `[1, 2, 3, 4, 5]` rotated by 2 becomes `[4, 5, 1, 2, 3]`.

**Hint**: Try the three-reverse approach -- reverse the entire array, then reverse the first `k` elements, then reverse the remaining elements.

### Exercise 3: Remove Duplicates from Sorted Array

> Given a **sorted** array, remove the duplicates in-place such that each element appears only once. Return the new length.

**Hint**: Use a slow pointer and a fast pointer. The slow pointer tracks the position of the last unique element.

### Exercise 4: Two Sum (Sorted Array)

> Given a **sorted** array and a target sum, find two numbers that add up to the target. Use the two-pointer technique for an O(n) solution.

**Hint**: Start with one pointer at the beginning and one at the end. If the sum is too small, move the left pointer right. If the sum is too large, move the right pointer left.

## Summary

```mermaid
mindmap
  root((Array))
    Core Concepts
      Contiguous memory
      Fixed size (static)
      Same data type
    Operations
      Access O(1)
      Search O(n)
      Insert O(n)
      Delete O(n)
      Reverse O(n)
    Variants
      Static array
      Dynamic array
      2D array
    Strengths
      Fast random access
      Cache friendly
      Low overhead
    Weaknesses
      Fixed size (static)
      Costly insert/delete
      Same type only
```

An **array** is the simplest yet most important data structure. Its contiguous memory layout enables O(1) random access, making it the foundation of nearly every other data structure. While insertions and deletions are costly at O(n), arrays excel at scenarios that require fast lookups and sequential iteration.

:::tip Next Steps
After mastering arrays, continue with **Linked Lists** -- they solve the insert/delete problem at the cost of losing O(1) random access. Understanding the trade-off between arrays and linked lists is fundamental to choosing the right data structure for any problem.
:::

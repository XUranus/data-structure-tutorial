---
title: Searching Algorithms
sidebar_position: 9
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Chapter 9: Searching Algorithms

Searching is one of the most fundamental operations in computer science. Whether you're looking up a contact in your phone, retrieving a record from a database, or searching for information on the internet, searching is everywhere. This chapter introduces 5 classic searching algorithms, from the simplest linear search to the efficient hash search, helping you understand which search strategy to choose in different scenarios.

## Search Algorithm Overview

```mermaid
graph TD
    A[Search Algorithms] --> B[Sequential Search]
    A --> C[Range Reduction Search]
    A --> D[Hash Search]
    B --> E["Linear Search O(n)"]
    C --> F["Binary Search O(log n)"]
    C --> G["Interpolation Search O(log log n)"]
    C --> H["Exponential Search O(log n)"]
    D --> I["Hash Search O(1)"]
```

---

## Linear Search

Linear search is the simplest and most intuitive search algorithm. Its core idea is: **start from the first element, check each element one by one until the target value is found or the entire array is traversed**.

Imagine looking for a book on a library shelf — you start from the first book and look at each one until you find the one you want. That's linear search.

### Algorithm Principle

The workflow of linear search is straightforward:

1. Start from the first element, compare it with the target value
2. If the current element equals the target, return its index
3. If not, move to the next element
4. If the entire array is traversed without finding the target, return -1

```mermaid
flowchart TD
    A[Start] --> B[Set index i = 0]
    B --> C{i < array length?}
    C -->|Yes| D{"arr[i] == target?"}
    D -->|Yes| E[Return i, target found]
    D -->|No| F[i = i + 1]
    F --> C
    C -->|No| G[Return -1, not found]
```

The biggest advantage of linear search is that **it does not require the array to be sorted**, and it works on any data structure (arrays, linked lists, etc.). Its disadvantage is obvious: in the worst case, it needs to traverse the entire array with O(n) time complexity.

### Complexity Analysis

| Metric | Complexity | Description |
|--------|-----------|-------------|
| Best Time | O(1) | Target is the first element |
| Average Time | O(n) | On average, checks n/2 elements |
| Worst Time | O(n) | Target is at the last position or doesn't exist |
| Space | O(1) | No extra space needed |

### Code Implementation

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
def linear_search(arr, target):
    for i in range(len(arr)):
        if arr[i] == target:
            return i
    return -1

# Test
data = [10, 23, 45, 70, 11, 15]
target = 70
result = linear_search(data, target)
if result != -1:
    print(f"Found element {target} at index {result}")
else:
    print(f"Element {target} not found")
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
        printf("Found element %d at index %d\n", target, result);
    } else {
        printf("Element %d not found\n", target);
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
        cout << "Found element " << target << " at index " << result << endl;
    } else {
        cout << "Element " << target << " not found" << endl;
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
        Some(i) => println!("Found element {} at index {}", target, i),
        None => println!("Element {} not found", target),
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
            System.out.println("Found element " + target + " at index " + result);
        } else {
            System.out.println("Element " + target + " not found");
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
        println("Found element $target at index $result")
    } else {
        println("Element $target not found")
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
        fmt.Printf("Found element %d at index %d\n", target, result)
    } else {
        fmt.Printf("Element %d not found\n", target)
    }
}
```

</TabItem>
</Tabs>

### Use Cases

- **Small datasets**: When the array has few elements, the simplicity of linear search is an advantage
- **Unsorted data**: When data is unsorted, linear search is the only option
- **Single lookup**: If you only need to search once, sorting then binary searching would be slower
- **Linked list search**: Linked lists don't support random access, so only linear search can be used

---

## Binary Search

Binary search (also called half-interval search) is an efficient search algorithm that requires the array to be **already sorted**. Its core idea is: **compare the middle element each time, halving the search range** until the target is found or the search range is empty.

### Algorithm Principle

Binary search leverages the key property of being "sorted". Imagine guessing a number between 1 and 100 — each time you guess the middle value, and the other person tells you if it's too high or too low. That's the idea behind binary search.

```mermaid
flowchart TD
    A[Start: left=0, right=n-1] --> B{left <= right?}
    B -->|No| C[Return -1, not found]
    B -->|Yes| D[Calculate mid = left + right-left / 2]
    D --> E{"arr[mid] == target?"}
    E -->|Yes| F[Return mid, target found]
    E -->|No| G{"arr[mid] < target?"}
    G -->|Yes| H[left = mid + 1, search right half]
    G -->|No| I[right = mid - 1, search left half]
    H --> B
    I --> B
```

For example, searching for `23` in `[2, 5, 8, 12, 16, 23, 38, 56, 72, 91]`:

| Step | left | right | mid | arr[mid] | Result |
|------|------|-------|-----|----------|--------|
| 1 | 0 | 9 | 4 | 16 | 16 < 23, search right half |
| 2 | 5 | 9 | 7 | 56 | 56 > 23, search left half |
| 3 | 5 | 6 | 5 | 23 | Found! |

Only 3 steps to find the target, while linear search would need 6 steps.

### Complexity Analysis

| Metric | Complexity | Description |
|--------|-----------|-------------|
| Best Time | O(1) | Target is exactly in the middle |
| Average Time | O(log n) | Search range halved each time |
| Worst Time | O(log n) | Search until one element remains |
| Space | O(1) | Iterative version uses constant space |

### Code Implementation — Iterative Version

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

# Test
data = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]
target = 23
result = binary_search(data, target)
if result != -1:
    print(f"Found element {target} at index {result}")
else:
    print(f"Element {target} not found")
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
        printf("Found element %d at index %d\n", target, result);
    } else {
        printf("Element %d not found\n", target);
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
        cout << "Found element " << target << " at index " << result << endl;
    } else {
        cout << "Element " << target << " not found" << endl;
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
        Some(i) => println!("Found element {} at index {}", target, i),
        None => println!("Element {} not found", target),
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
            System.out.println("Found element " + target + " at index " + result);
        } else {
            System.out.println("Element " + target + " not found");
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
        println("Found element $target at index $result")
    } else {
        println("Element $target not found")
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
        fmt.Printf("Found element %d at index %d\n", target, result)
    } else {
        fmt.Printf("Element %d not found\n", target)
    }
}
```

</TabItem>
</Tabs>

### Code Implementation — Recursive Version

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
print(f"Recursive binary search result: index {result}")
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
    printf("Recursive binary search result: index %d\n", result);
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
    cout << "Recursive binary search result: index " << result << endl;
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
    println!("Recursive binary search result: index {}", result);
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
        System.out.println("Recursive binary search result: index " + result);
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
    println("Recursive binary search result: index $result")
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
    fmt.Printf("Recursive binary search result: index %d\n", result)
}
```

</TabItem>
</Tabs>

### Use Cases

- **Sorted arrays**: Binary search requires the array to be sorted
- **Frequent searches**: If you need to search the same data multiple times, sorting once then binary searching is faster than multiple linear searches
- **Large datasets**: The O(log n) advantage is very significant — 1 billion elements need only about 30 comparisons

---

## Interpolation Search

Interpolation search is an improved version of binary search. Instead of simply taking the middle position, it **estimates the probable position of the target** based on the relationship between the target value and the array boundary values.

### Algorithm Principle

Imagine looking up a word in a dictionary. If you're looking for "apple", you wouldn't start from the middle — you'd flip directly to the "a" section at the front. Interpolation search follows this idea: estimate the approximate position of the target based on its value.

The estimation formula is:

```
pos = left + (target - arr[left]) * (right - left) / (arr[right] - arr[left])
```

This formula is essentially **linear interpolation**: assuming uniformly distributed data, estimate the position based on the ratio of the target value between the minimum and maximum values.

```mermaid
flowchart TD
    A[Start: left=0, right=n-1] --> B{Data valid and target in range?}
    B -->|No| C[Return -1]
    B -->|Yes| D[Calculate interpolated position pos]
    D --> E{"arr[pos] == target?"}
    E -->|Yes| F[Return pos]
    E -->|No| G{"arr[pos] < target?"}
    G -->|Yes| H[left = pos + 1]
    G -->|No| I[right = pos - 1]
    H --> B
    I --> B
```

### Complexity Analysis

| Metric | Complexity | Description |
|--------|-----------|-------------|
| Best Time | O(1) | Target is at the estimated position |
| Average Time | O(log log n) | When data is uniformly distributed |
| Worst Time | O(n) | Degrades to linear search for non-uniform data |
| Space | O(1) | Uses constant space |

### Code Implementation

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

# Test: uniformly distributed data
data = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
target = 70
result = interpolation_search(data, target)
if result != -1:
    print(f"Found element {target} at index {result}")
else:
    print(f"Element {target} not found")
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
    if (result != -1) printf("Found element %d at index %d\n", target, result);
    else printf("Element %d not found\n", target);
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
    if (result != -1) cout << "Found element " << target << " at index " << result << endl;
    else cout << "Element " << target << " not found" << endl;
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
        Some(i) => println!("Found element {} at index {}", target, i),
        None => println!("Element {} not found", target),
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
        if (result != -1) System.out.println("Found element " + target + " at index " + result);
        else System.out.println("Element " + target + " not found");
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
    if (result != -1) println("Found element $target at index $result")
    else println("Element $target not found")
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
    if result != -1 { fmt.Printf("Found element %d at index %d\n", target, result) }
    else { fmt.Printf("Element %d not found\n", target) }
}
```

</TabItem>
</Tabs>

### Use Cases

- **Uniformly distributed data**: The more uniform the data distribution, the more efficient interpolation search is
- **Large-scale uniform data**: For uniformly distributed large datasets, interpolation search is faster than binary search
- **Not suitable for**: When data distribution is extremely uneven, performance may degrade to O(n)

---

## Exponential Search

Exponential search combines the advantages of linear search and binary search. It first uses exponential step sizes to find the range containing the target, then performs binary search within that range.

### Algorithm Principle

Steps of exponential search:

1. Start from index 1, double the range each time (1, 2, 4, 8, 16, ...)
2. Find the first position `bound` where the value is greater than the target
3. Perform binary search in the range `[bound/2, min(bound, n-1)]`

```mermaid
flowchart TD
    A[Start] --> B[Set bound = 1]
    B --> C{"bound < n and arr[bound] < target?"}
    C -->|Yes| D[bound = bound * 2]
    D --> C
    C -->|No| E[Binary search in bound/2 to min bound n-1]
    E --> F[Return result]
```

This strategy is particularly useful when **the array size is unknown** or **the target is near the beginning** of the array.

### Complexity Analysis

| Metric | Complexity | Description |
|--------|-----------|-------------|
| Best Time | O(1) | Target is at the first position |
| Average Time | O(log n) | Binary search after finding range |
| Worst Time | O(log n) | At most 2*log n comparisons |
| Space | O(1) | Uses constant space |

### Code Implementation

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
    # Binary search in [bound//2, min(bound, n-1)]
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
print(f"Exponential search result: index {result}")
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
    printf("Exponential search result: index %d\n", result);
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
    cout << "Exponential search result: index " << result << endl;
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
        Some(i) => println!("Exponential search result: index {}", i),
        None => println!("Not found"),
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
        System.out.println("Exponential search result: index " + result);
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
    println("Exponential search result: index $result")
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
    fmt.Printf("Exponential search result: index %d\n", result)
}
```

</TabItem>
</Tabs>

### Use Cases

- **Unbounded search**: When the data range is unknown, exponential search can adaptively find the range
- **Target near the front**: If the target is in the first half of the array, exponential search is faster than binary search
- **Streaming data**: Suitable for scenarios where data keeps arriving

---

## Hash Search

Hash search is one of the fastest search methods, with an average time complexity of O(1). It uses a **hash function** to map keys to specific positions in an array, achieving constant-time lookups.

### Algorithm Principle

The core of hash search is the **hash function** — it maps input data of arbitrary size to a fixed-size value (hash value), which serves as the array index.

```mermaid
graph LR
    A[Key] -->|Hash function H| B[Hash value H Key]
    B --> C[Array index]
    C --> D[Bucket]
```

For example, a simple hash function: `H(key) = key % array_size`

If the array size is 10:
- `H(25) = 25 % 10 = 5` → stored at index 5
- `H(35) = 35 % 10 = 5` → collision! Index 5 is already occupied

### Hash Collisions

Different keys may produce the same hash value, which is called a **hash collision**. Common methods to resolve collisions include:

1. **Chaining**: Each position maintains a linked list, and colliding elements are chained together
2. **Open Addressing**: When a collision occurs, probe for the next empty slot according to some rule

```mermaid
graph TD
    subgraph Chaining
        A1[Index 0] --> B1[Empty]
        A2[Index 1] --> B2[25 → 35]
        A3[Index 2] --> B3[Empty]
        A4[Index 3] --> B4[13]
    end
    subgraph Open Addressing
        C1[Index 0] --> D1[Empty]
        C2[Index 1] --> D2[25]
        C3[Index 2] --> D3[35]
        C4[Index 3] --> D4[13]
    end
```

### Complexity Analysis

| Metric | Complexity | Description |
|--------|-----------|-------------|
| Best Time | O(1) | Direct access with no collisions |
| Average Time | O(1) | Close to constant with low load factor |
| Worst Time | O(n) | All elements collide, degrades to linked list search |
| Space | O(n) | Requires extra hash table space |

### Code Implementation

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

# Test
ht = HashTable()
ht.insert(25, "Alice")
ht.insert(35, "Bob")
ht.insert(13, "Charlie")
ht.insert(55, "David")

result = ht.search(35)
if result:
    print(f"Found: key 35 maps to value {result}")
else:
    print("Key 35 not found")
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
    if (result) printf("Found: key 35 maps to value %s\n", result);
    else printf("Key 35 not found\n");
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
    if (!result.empty()) cout << "Found: key 35 maps to value " << result << endl;
    else cout << "Key 35 not found" << endl;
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
        Some(val) => println!("Found: key 35 maps to value {}", val),
        None => println!("Key 35 not found"),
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
            System.out.println("Found: key 35 maps to value " + result);
        } else {
            System.out.println("Key 35 not found");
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
        println("Found: key 35 maps to value $result")
    } else {
        println("Key 35 not found")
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
        fmt.Printf("Found: key 35 maps to value %s\n", result)
    } else {
        fmt.Println("Key 35 not found")
    }
}
```

</TabItem>
</Tabs>

### Use Cases

- **Frequent lookups**: When many lookup operations are needed, hash search's O(1) average time is highly efficient
- **Key-value storage**: Database indexes, caching systems, dictionaries, etc.
- **Deduplication**: Quickly determine if an element already exists
- **Not suitable for**: Scenarios requiring ordered traversal (use binary search trees instead)

---

## Search Algorithm Comparison

| Algorithm | Average Time | Worst Time | Space | Requires Sorted | Use Case |
|-----------|-------------|------------|-------|----------------|----------|
| Linear Search | O(n) | O(n) | O(1) | No | Small/unsorted data |
| Binary Search | O(log n) | O(log n) | O(1) | Yes | Sorted arrays |
| Interpolation Search | O(log log n) | O(n) | O(1) | Yes | Uniformly distributed |
| Exponential Search | O(log n) | O(log n) | O(1) | Yes | Unbounded/target near front |
| Hash Search | O(1) | O(n) | O(n) | No | Frequent lookups/KV pairs |

---

## Chapter Summary

Through this chapter, you should have mastered the following search algorithms:

1. **Linear Search** — The simplest, works on any data, but least efficient
2. **Binary Search** — The go-to for sorted arrays, O(log n) is highly efficient
3. **Interpolation Search** — An optimization for uniformly distributed data, can achieve O(log log n)
4. **Exponential Search** — Adaptive range finding, suitable for unbounded or front-targeted scenarios
5. **Hash Search** — The ultimate O(1) efficiency, the most commonly used search method in modern programming

> 💡 **Selection principle**: For small unsorted data, use linear search; for sorted data, use binary search; for uniformly distributed data, use interpolation search; for O(1) lookups, use hash search.

## Practice Problems

1. Implement a function that uses binary search to find a target in a **rotated sorted array** (e.g., [4, 5, 6, 7, 0, 1, 2])
2. Given two sorted arrays, find their **median** (require O(log n) time complexity)
3. Implement a simple hash table with **chaining** for collision resolution, and test how load factor affects performance
4. Compare the actual runtime of linear search and binary search at different data scales (100, 10000, 1000000)
5. Implement a **Skip List** and understand how it achieves O(log n) search efficiency using probability

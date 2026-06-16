---
title: Hash Table
sidebar_position: 5
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Hash Table

## What is a Hash Table?

Imagine you go to a library to find a specific book. If you had to start from the first shelf and check every book one by one, it would be extremely inefficient. But if the library has an **index card system** -- you tell the librarian the book title, and they immediately tell you "Floor 3, Section B, Row 5" -- you can go straight to the destination.

A **Hash Table** is the "index card system" of the computer world. It is a data structure that accesses a **Value** directly through a **Key**. The core idea is:

> Through a "conversion function" (hash function), map a key to a specific position in an array, achieving near O(1) lookup speed.

Real-life analogies:

| Analogy | Key | Value | Hash Function |
|---------|-----|-------|---------------|
| Dictionary lookup | Word | Definition | Locate the corresponding page by first letter |
| ID card lookup | ID number | Personal file | Certain digits of the number determine the file cabinet number |
| Phone contacts | Contact name | Phone number | Group by first letter of name |
| Parcel locker pickup | Pickup code | Package | Pickup code corresponds to locker door number |

## Hash Function

### What is a Hash Function?

A **Hash Function** is the core of a hash table. Its role is: accept a key of any length and output an integer within a fixed range (i.e., an array index).

A good hash function should have the following characteristics:

1. **Deterministic**: The same input always produces the same output
2. **Uniformity**: Output values should be distributed as evenly as possible to reduce collisions
3. **Efficiency**: Fast computation with low overhead
4. **Low collision**: Different keys should map to different positions as much as possible

### How Hash Functions Work

Here is a simplified hash function mapping process:

```mermaid
graph LR
    A["Key<br/>(e.g. 'apple')"] --> H["Hash Function<br/>hash('apple')"]
    H -->|"hash = 25637"| M["Modulo Operation<br/>25637 % 10 = 7"]
    M --> I["Array Index 7"]
    style H fill:#f59e0b,color:#fff
    style I fill:#3b82f6,color:#fff
```

A simple hash function example -- sum the ASCII values of each character in a string, then take the modulo of the array size:

```mermaid
graph LR
    subgraph Computation Process
        A["'cat'"] --> B["c=99 + a=97 + t=116"]
        B --> C["sum = 312"]
        C --> D["312 % 10 = 2"]
    end
    D --> E["Index 2"]
    style D fill:#10b981,color:#fff
```

### Common Hash Functions

| Hash Function | Characteristics | Use Case |
|---------------|-----------------|----------|
| Division method | `h(key) = key % m`, simple and efficient | Integer keys |
| Multiplicative hash | `h(key) = floor(m * (key * A % 1))` | General purpose |
| DJB2 | String hash, fast | String keys |
| MurmurHash | High performance, low collision | Big data scenarios |
| SHA-256 | Cryptographic-grade secure hash | Passwords, security scenarios |

## Collision Resolution

No matter how well the hash function is designed, when the data volume exceeds the array capacity, two different keys will inevitably be mapped to the same position -- this is a **Hash Collision**.

```mermaid
graph LR
    A["'cat'"] -->|"hash=2"| C["Array Index 2"]
    B["'dog'"] -->|"hash=2"| C
    style C fill:#ef4444,color:#fff
```

Below we introduce the two most common collision resolution methods.

### Method 1: Separate Chaining

The idea of **Separate Chaining** is very straightforward: each array position no longer stores just one element, but instead stores a **linked list**. When a collision occurs, the new element is appended to the end of the linked list at the corresponding position.

```mermaid
graph TD
    subgraph Hash Table Array
        I0["Index 0"] --> L0["Empty"]
        I1["Index 1"] --> L1["'bat' -> 'fox'"]
        I2["Index 2"] --> L2["'cat' -> 'dog'"]
        I3["Index 3"] --> L3["'egg'"]
        I4["Index 4"] --> L4["Empty"]
    end
    style I1 fill:#3b82f6,color:#fff
    style I2 fill:#3b82f6,color:#fff
    style I3 fill:#3b82f6,color:#fff
```

**Advantages**: Simple to implement; even many collisions won't cause insertion failures.

**Disadvantages**: When the linked list is too long, lookup degrades to O(n).

### Method 2: Open Addressing (Linear Probing)

The idea of **Open Addressing** is: if the target position is already occupied, **probe forward** according to some rule until an empty slot is found.

**Linear Probing** is the simplest probing method -- check one by one:

```mermaid
graph TD
    subgraph Insertion Process
        A["Insert 'cat'<br/>hash('cat')=2"] -->|"Index 2 is free"| B["Place at index 2 ✓"]
        C["Insert 'dog'<br/>hash('dog')=2"] -->|"Index 2 is occupied"| D["Probe index 3"]
        D -->|"Index 3 is occupied"| E["Probe index 4"]
        E -->|"Index 4 is free"| F["Place at index 4 ✓"]
    end
    style B fill:#10b981,color:#fff
    style F fill:#10b981,color:#fff
```

| Probing Method | Rule | Advantage | Disadvantage |
|----------------|------|-----------|--------------|
| Linear Probing | +1 sequentially | Simple to implement | Prone to "clustering" |
| Quadratic Probing | Jump by 1^2, 2^2, 3^2... | Reduces clustering | May not visit all slots |
| Double Hashing | Use a second hash function for step size | Most uniform distribution | Slightly higher computation cost |

:::tip Comparison of the Two Methods
Separate chaining is simpler to implement and works well for most scenarios; open addressing has better cache friendliness when the data volume is not too large. Most built-in hash tables in programming languages (such as Python's `dict`, Java's `HashMap`) use variants of separate chaining.
:::

## Basic Operations

The three basic operations of a hash table are: **Put (Insert)**, **Get (Search)**, and **Delete**.

Below we demonstrate a simple hash table implementation based on separate chaining in 7 languages.

### Put / Insert Operation

Store a key-value pair in the hash table. If the key already exists, update its value.

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
class HashTable:
    def __init__(self, size=16):
        self.size = size
        self.buckets = [[] for _ in range(size)]  # Each bucket is a linked list

    def _hash(self, key):
        """Compute hash value and take modulo"""
        return hash(key) % self.size

    def put(self, key, value):
        """Insert or update a key-value pair"""
        idx = self._hash(key)
        bucket = self.buckets[idx]
        for i, (k, v) in enumerate(bucket):
            if k == key:
                bucket[i] = (key, value)  # Key exists, update value
                return
        bucket.append((key, value))  # Key doesn't exist, append new element
```

</TabItem>
<TabItem value="c" label="C">

```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define TABLE_SIZE 16

// Linked list node
typedef struct Node {
    char *key;
    int value;
    struct Node *next;
} Node;

// Hash table
typedef struct {
    Node *buckets[TABLE_SIZE];
} HashTable;

unsigned int hash_func(const char *key) {
    unsigned int hash = 0;
    while (*key) {
        hash = (hash * 31) + (*key++);
    }
    return hash % TABLE_SIZE;
}

void put(HashTable *ht, const char *key, int value) {
    unsigned int idx = hash_func(key);
    Node *curr = ht->buckets[idx];
    // Check if key already exists
    while (curr) {
        if (strcmp(curr->key, key) == 0) {
            curr->value = value;  // Update value
            return;
        }
        curr = curr->next;
    }
    // Key doesn't exist, create new node and insert at head
    Node *new_node = malloc(sizeof(Node));
    new_node->key = strdup(key);
    new_node->value = value;
    new_node->next = ht->buckets[idx];
    ht->buckets[idx] = new_node;
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
#include <iostream>
#include <list>
#include <vector>
#include <string>
#include <utility>

class HashTable {
    static const int SIZE = 16;
    std::list<std::pair<std::string, int>> buckets[SIZE];

    unsigned int hash_func(const std::string &key) {
        unsigned int hash = 0;
        for (char c : key) {
            hash = (hash * 31) + c;
        }
        return hash % SIZE;
    }

public:
    void put(const std::string &key, int value) {
        unsigned int idx = hash_func(key);
        for (auto &pair : buckets[idx]) {
            if (pair.first == key) {
                pair.second = value;  // Key exists, update value
                return;
            }
        }
        buckets[idx].emplace_back(key, value);  // Append new element
    }
};
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
const TABLE_SIZE: usize = 16;

struct HashTable {
    buckets: Vec<Vec<(String, i32)>>,
}

impl HashTable {
    fn new() -> Self {
        HashTable {
            buckets: vec![Vec::new(); TABLE_SIZE],
        }
    }

    fn hash(&self, key: &str) -> usize {
        let mut h: usize = 0;
        for c in key.chars() {
            h = h.wrapping_mul(31).wrapping_add(c as usize);
        }
        h % TABLE_SIZE
    }

    fn put(&mut self, key: &str, value: i32) {
        let idx = self.hash(key);
        for pair in &mut self.buckets[idx] {
            if pair.0 == key {
                pair.1 = value;  // Key exists, update value
                return;
            }
        }
        self.buckets[idx].push((key.to_string(), value));  // Append new element
    }
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
import java.util.LinkedList;

public class HashTable {
    private static final int SIZE = 16;
    private LinkedList<Entry>[] buckets;

    static class Entry {
        String key;
        int value;
        Entry(String key, int value) {
            this.key = key;
            this.value = value;
        }
    }

    @SuppressWarnings("unchecked")
    public HashTable() {
        buckets = new LinkedList[SIZE];
        for (int i = 0; i < SIZE; i++) {
            buckets[i] = new LinkedList<>();
        }
    }

    private int hashFunc(String key) {
        int hash = 0;
        for (char c : key.toCharArray()) {
            hash = hash * 31 + c;
        }
        return Math.abs(hash) % SIZE;
    }

    public void put(String key, int value) {
        int idx = hashFunc(key);
        for (Entry entry : buckets[idx]) {
            if (entry.key.equals(key)) {
                entry.value = value;  // Key exists, update value
                return;
            }
        }
        buckets[idx].add(new Entry(key, value));  // Append new element
    }
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
class HashTable(private val size: Int = 16) {
    private data class Entry(val key: String, var value: Int)

    private val buckets: Array<MutableList<Entry>> = Array(size) { mutableListOf() }

    private fun hashFunc(key: String): Int {
        var hash = 0
        for (c in key) {
            hash = hash * 31 + c.code
        }
        return Math.abs(hash) % size
    }

    fun put(key: String, value: Int) {
        val idx = hashFunc(key)
        for (entry in buckets[idx]) {
            if (entry.key == key) {
                entry.value = value  // Key exists, update value
                return
            }
        }
        buckets[idx].add(Entry(key, value))  // Append new element
    }
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
package main

const tableSize = 16

type Entry struct {
	key   string
	value int
	next  *Entry
}

type HashTable struct {
	buckets [tableSize]*Entry
}

func hashFunc(key string) int {
	h := 0
	for _, c := range key {
		h = h*31 + int(c)
	}
	if h < 0 {
		h = -h
	}
	return h % tableSize
}

func (ht *HashTable) Put(key string, value int) {
	idx := hashFunc(key)
	curr := ht.buckets[idx]
	// Check if key already exists
	for curr != nil {
		if curr.key == key {
			curr.value = value // Update value
			return
		}
		curr = curr.next
	}
	// Key doesn't exist, insert at head of linked list
	ht.buckets[idx] = &Entry{key: key, value: value, next: ht.buckets[idx]}
}
```

</TabItem>
</Tabs>

### Get / Search Operation

Look up the corresponding value by key. If the key doesn't exist, return a special value (such as `null`, `None`, or an error code).

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
    def get(self, key):
        """Look up value by key"""
        idx = self._hash(key)
        for k, v in self.buckets[idx]:
            if k == key:
                return v
        return None  # Not found
```

</TabItem>
<TabItem value="c" label="C">

```c
// Returns 1 if found, 0 if not found; result stored in *result
int get(HashTable *ht, const char *key, int *result) {
    unsigned int idx = hash_func(key);
    Node *curr = ht->buckets[idx];
    while (curr) {
        if (strcmp(curr->key, key) == 0) {
            *result = curr->value;
            return 1;  // Found
        }
        curr = curr->next;
    }
    return 0;  // Not found
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
    // Returns whether found, result stored in value
    bool get(const std::string &key, int &value) {
        unsigned int idx = hash_func(key);
        for (const auto &pair : buckets[idx]) {
            if (pair.first == key) {
                value = pair.second;
                return true;  // Found
            }
        }
        return false;  // Not found
    }
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
    fn get(&self, key: &str) -> Option<i32> {
        let idx = self.hash(key);
        for pair in &self.buckets[idx] {
            if pair.0 == key {
                return Some(pair.1);  // Found
            }
        }
        None  // Not found
    }
```

</TabItem>
<TabItem value="java" label="Java">

```java
    public Integer get(String key) {
        int idx = hashFunc(key);
        for (Entry entry : buckets[idx]) {
            if (entry.key.equals(key)) {
                return entry.value;  // Found
            }
        }
        return null;  // Not found
    }
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
    fun get(key: String): Int? {
        val idx = hashFunc(key)
        for (entry in buckets[idx]) {
            if (entry.key == key) {
                return entry.value  // Found
            }
        }
        return null  // Not found
    }
```

</TabItem>
<TabItem value="go" label="Go">

```go
func (ht *HashTable) Get(key string) (int, bool) {
	idx := hashFunc(key)
	curr := ht.buckets[idx]
	for curr != nil {
		if curr.key == key {
			return curr.value, true // Found
		}
		curr = curr.next
	}
	return 0, false // Not found
}
```

</TabItem>
</Tabs>

### Delete Operation

Delete a key-value pair by key.

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
    def delete(self, key):
        """Delete the specified key-value pair"""
        idx = self._hash(key)
        bucket = self.buckets[idx]
        for i, (k, v) in enumerate(bucket):
            if k == key:
                del bucket[i]
                return True  # Deletion successful
        return False  # Key doesn't exist
```

</TabItem>
<TabItem value="c" label="C">

```c
int delete_key(HashTable *ht, const char *key) {
    unsigned int idx = hash_func(key);
    Node *curr = ht->buckets[idx];
    Node *prev = NULL;
    while (curr) {
        if (strcmp(curr->key, key) == 0) {
            if (prev) {
                prev->next = curr->next;
            } else {
                ht->buckets[idx] = curr->next;
            }
            free(curr->key);
            free(curr);
            return 1;  // Deletion successful
        }
        prev = curr;
        curr = curr->next;
    }
    return 0;  // Key doesn't exist
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
    bool remove(const std::string &key) {
        unsigned int idx = hash_func(key);
        auto &bucket = buckets[idx];
        for (auto it = bucket.begin(); it != bucket.end(); ++it) {
            if (it->first == key) {
                bucket.erase(it);
                return true;  // Deletion successful
            }
        }
        return false;  // Key doesn't exist
    }
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
    fn delete(&mut self, key: &str) -> bool {
        let idx = self.hash(key);
        let bucket = &mut self.buckets[idx];
        if let Some(pos) = bucket.iter().position(|pair| pair.0 == key) {
            bucket.remove(pos);
            return true;  // Deletion successful
        }
        false  // Key doesn't exist
    }
```

</TabItem>
<TabItem value="java" label="Java">

```java
    public boolean delete(String key) {
        int idx = hashFunc(key);
        var iter = buckets[idx].iterator();
        while (iter.hasNext()) {
            if (iter.next().key.equals(key)) {
                iter.remove();
                return true;  // Deletion successful
            }
        }
        return false;  // Key doesn't exist
    }
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
    fun delete(key: String): Boolean {
        val idx = hashFunc(key)
        return buckets[idx].removeAll { it.key == key }
    }
```

</TabItem>
<TabItem value="go" label="Go">

```go
func (ht *HashTable) Delete(key string) bool {
	idx := hashFunc(key)
	curr := ht.buckets[idx]
	var prev *Entry
	for curr != nil {
		if curr.key == key {
			if prev != nil {
				prev.next = curr.next
			} else {
				ht.buckets[idx] = curr.next
			}
			return true // Deletion successful
		}
		prev = curr
		curr = curr.next
	}
	return false // Key doesn't exist
}
```

</TabItem>
</Tabs>

## Load Factor and Rehashing

### Load Factor

The load factor is a key metric for measuring how "crowded" a hash table is:

**Load Factor = Number of stored elements ÷ Hash table capacity (number of buckets)**

| Load Factor | Status | Impact |
|-------------|--------|--------|
| 0 ~ 0.5 | Relaxed | Few collisions, fast lookups, but low space utilization |
| 0.5 ~ 0.75 | Moderate | Balances speed and space |
| 0.75 ~ 1.0 | Crowded | Frequent collisions, performance degradation |
| > 1.0 | Severely crowded | Long linked lists or long probe distances, approaching O(n) |

:::warning When do you need to resize?
Most hash table implementations automatically resize when the load factor reaches around **0.75**. Python's `dict` resizes at a load factor of 2/3, and Java's `HashMap` has a default threshold of 0.75.
:::

### Rehashing

When the load factor exceeds the threshold, the hash table needs to **resize** and **rehash** all elements:

```mermaid
graph TD
    A["Load factor > threshold"] --> B["Create new array<br/>Double the capacity"]
    B --> C["Traverse all elements in the old array"]
    C --> D["Recompute hash for each element<br/>(because capacity changed, modulo result changes)"]
    D --> E["Place into corresponding position in new array"]
    E --> F["Free the old array"]
    style A fill:#ef4444,color:#fff
    style B fill:#10b981,color:#fff
```

The rehashing process:

1. Create a new array with **2x** the original capacity
2. Traverse every element in the old array
3. Recompute the hash value for each element using the new capacity
4. Place elements into the new array
5. Replace the old array with the new one

Although a single rehash costs O(n), since resizing happens infrequently (capacity doubles each time), the **amortized** cost per insertion operation remains O(1).

## Hash Table vs Array vs Linked List

| Operation | Array | Linked List | Hash Table |
|-----------|-------|-------------|------------|
| Access by index | **O(1)** | O(n) | Not supported |
| Search by value | O(n) | O(n) | **O(1)** |
| Insert (at tail) | O(1) | O(1) | **O(1)** |
| Insert (at position) | O(n) | O(1) | O(1) |
| Delete | O(n) | O(1) | **O(1)** |
| Ordered | Ordered | Ordered | **Unordered** |
| Space overhead | Compact | Extra pointer per node | Pre-allocated array + linked list overhead |

:::tip How to Choose?
- Need frequent access by **index** --> use **Array**
- Need frequent **head** insertion/deletion --> use **Linked List**
- Need frequent lookup/insertion/deletion by **key** --> use **Hash Table**
- Need **ordered** traversal --> use sorted array, linked list, or **Balanced BST**
:::

## Time Complexity

The efficiency of a hash table depends on the quality of the hash function and the number of collisions:

| Operation | Average Time Complexity | Worst Time Complexity | Description |
|-----------|------------------------|----------------------|-------------|
| Put (Insert) | **O(1)** | O(n) | Constant time on average; worst case when all keys collide |
| Get (Search) | **O(1)** | O(n) | Constant time on average; worst case requires traversing the entire linked list |
| Delete | **O(1)** | O(n) | Constant time on average; worst case requires traversing the entire linked list |
| Rehash | O(n) | O(n) | Requires reinserting all elements |

> In practice, a good hash function makes collisions extremely rare, so the three major operations of a hash table can essentially maintain **O(1)** performance.

## Practical Applications

Hash tables are everywhere -- they are one of the most widely used data structures in computer science:

### 1. Database Indexing

Databases use hash indexes to speed up equality queries. When you execute `SELECT * FROM users WHERE id = 12345`, a hash index can directly locate the target row without scanning every row.

### 2. Caching Systems

The core of browser caches, CDNs, Redis, and other caching systems is a hash table:

```
Cache Key (URL)  ->  Cache Value (Web Page Content)
"/home"          ->  "<html>...</html>"
"/api/users"     ->  "[{...}, {...}]"
```

### 3. Set

A Set is a data structure that does not allow duplicate elements, typically implemented with a hash table underneath. Python's `set`, Java's `HashSet`, and Go's `map[T]struct{}` all work this way.

### 4. Dictionary / Map

Almost every programming language has a built-in hash-table-based dictionary/map:

| Language | Built-in Hash Table Type | Example |
|----------|-------------------------|---------|
| Python | `dict` | `{"name": "Alice", "age": 25}` |
| C++ | `std::unordered_map` | `unordered_map<string, int>` |
| Rust | `HashMap` | `HashMap<String, i32>` |
| Java | `HashMap` | `HashMap<String, Integer>` |
| Kotlin | `HashMap` / `mapOf()` | `mapOf("a" to 1)` |
| Go | `map` | `map[string]int{"a": 1}` |

### 5. Counter and Frequency Statistics

Counting the occurrences of each word in a text is one of the most classic applications of hash tables:

```python
# Python example: word frequency counting
text = "the cat sat on the mat the cat"
word_count = {}
for word in text.split():
    word_count[word] = word_count.get(word, 0) + 1
print(word_count)
# Output: {'the': 3, 'cat': 2, 'sat': 1, 'on': 1, 'mat': 1}
```

### 6. Deduplication

Using the uniqueness property of hash table keys, you can quickly remove duplicate data:

```python
# Python example: list deduplication
numbers = [1, 3, 2, 3, 1, 4, 2, 5]
unique = list(dict.fromkeys(numbers))
print(unique)  # Output: [1, 3, 2, 4, 5]
```

## Practice Problems

### Problem 1: Two Sum (LeetCode #1)

> Given an integer array `nums` and a target value `target`, find the indices of two numbers in the array that add up to the target.

**Hint**: Use a hash table to store numbers that have been traversed along with their indices. For each number, check if `target - num` is in the hash table.

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
def two_sum(nums, target):
    seen = {}  # value -> index
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
    return []

print(two_sum([2, 7, 11, 15], 9))  # Output: [0, 1]
```

</TabItem>
<TabItem value="c" label="C">

```c
#include <stdio.h>

// Simplified version: use a small hash table to solve Two Sum
#define SIZE 10007

typedef struct {
    int key, val, next;
} Entry;

Entry table[SIZE];
int head[SIZE], cnt = 0;

void insert(int key, int val) {
    int h = (key % SIZE + SIZE) % SIZE;
    table[++cnt] = (Entry){key, val, head[h]};
    head[h] = cnt;
}

int find(int key) {
    int h = (key % SIZE + SIZE) % SIZE;
    for (int i = head[h]; i; i = table[i].next)
        if (table[i].key == key) return table[i].val;
    return -1;
}

void two_sum(int *nums, int n, int target, int *result) {
    for (int i = 0; i < n; i++) {
        int comp = target - nums[i];
        int j = find(comp);
        if (j != -1) { result[0] = j; result[1] = i; return; }
        insert(nums[i], i);
    }
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
#include <vector>
#include <unordered_map>
using namespace std;

vector<int> twoSum(vector<int>& nums, int target) {
    unordered_map<int, int> seen;  // value -> index
    for (int i = 0; i < nums.size(); i++) {
        int complement = target - nums[i];
        if (seen.count(complement)) {
            return {seen[complement], i};
        }
        seen[nums[i]] = i;
    }
    return {};
}
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
use std::collections::HashMap;

fn two_sum(nums: &[i32], target: i32) -> Option<(usize, usize)> {
    let mut seen: HashMap<i32, usize> = HashMap::new();
    for (i, &num) in nums.iter().enumerate() {
        let complement = target - num;
        if let Some(&j) = seen.get(&complement) {
            return Some((j, i));
        }
        seen.insert(num, i);
    }
    None
}

fn main() {
    println!("{:?}", two_sum(&[2, 7, 11, 15], 9)); // Output: Some((0, 1))
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
import java.util.HashMap;
import java.util.Map;

public int[] twoSum(int[] nums, int target) {
    Map<Integer, Integer> seen = new HashMap<>();  // value -> index
    for (int i = 0; i < nums.length; i++) {
        int complement = target - nums[i];
        if (seen.containsKey(complement)) {
            return new int[]{seen.get(complement), i};
        }
        seen.put(nums[i], i);
    }
    return new int[]{};
}
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
fun twoSum(nums: IntArray, target: Int): Pair<Int, Int>? {
    val seen = HashMap<Int, Int>()  // value -> index
    for ((i, num) in nums.withIndex()) {
        val complement = target - num
        seen[complement]?.let { j -> return Pair(j, i) }
        seen[num] = i
    }
    return null
}

fun main() {
    println(twoSum(intArrayOf(2, 7, 11, 15), 9)) // Output: (0, 1)
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
func twoSum(nums []int, target int) [2]int {
    seen := make(map[int]int) // value -> index
    for i, num := range nums {
        complement := target - num
        if j, ok := seen[complement]; ok {
            return [2]int{j, i}
        }
        seen[num] = i
    }
    return [2]int{}
}

func main() {
    fmt.Println(twoSum([]int{2, 7, 11, 15}, 9)) // Output: [0 1]
}
```

</TabItem>
</Tabs>

### Problem 2: Valid Anagram (LeetCode #242)

> Given two strings `s` and `t`, determine whether `t` is an anagram of `s` (i.e., whether `t` is formed by rearranging the letters of `s`).

**Hint**: Use a hash table to count the occurrences of each character in `s`, then traverse `t` and decrement the counts.

### Problem 3: Design HashMap (LeetCode #706)

> Design a HashMap without using any built-in hash table libraries. Implement `put`, `get`, and `delete` operations.

**Hint**: Refer to the separate chaining implementation earlier in this chapter and write a complete hash table yourself.

## Summary

```mermaid
mindmap
  root((Hash Table))
    Core Concepts
      Hash Function: Key -> Index
      Bucket Array: Store Elements
      Collision Handling
    Collision Resolution
      Separate Chaining
      Open Addressing
    Operations
      Put O(1)
      Get O(1)
      Delete O(1)
    Key Metrics
      Load Factor
      Rehashing
    Applications
      Dictionary/Map
      Cache
      Set
      Database Index
```

The **Hash Table** is one of the most important data structures. Through the strategy of "trading space for time," it reduces the time complexity of lookup, insertion, and deletion from O(n) to **O(1)**. Understanding hash function design and collision resolution mechanisms is the key to mastering hash tables.

:::tip Next Steps
After learning about hash tables, it is recommended to continue with **Tree structures** -- especially **Binary Search Trees** and **Balanced Binary Trees**. They are another very important category of data structures, suitable for scenarios that require ordered data.
:::

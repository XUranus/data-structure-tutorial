---
title: 哈希表
sidebar_position: 5
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# 哈希表（Hash Table）

## 什么是哈希表？

想象你去图书馆找一本特定的书。如果你必须从第一个书架开始，一本一本地翻看每一本书，那效率会非常低。但如果图书馆有一套**索引卡片系统**——你告诉管理员书名，他立刻告诉你"三楼 B 区第 5 排"——你就能直达目的地。

**哈希表（Hash Table）** 就是计算机世界中的"索引卡片系统"。它是一种通过 **键（Key）** 直接访问 **值（Value）** 的数据结构，核心思想是：

> 通过一个"转换函数"（哈希函数），将键映射到数组的某个位置，从而实现近乎 O(1) 的查找速度。

生活中的类比：

| 类比场景 | 键（Key） | 值（Value） | 哈希函数 |
|---------|----------|------------|---------|
| 字典查单词 | 单词 | 释义 | 按首字母定位到对应页 |
| 身份证查信息 | 身份证号 | 个人档案 | 号码的某几位确定档案柜编号 |
| 手机通讯录 | 联系人姓名 | 电话号码 | 姓名首字母分组 |
| 快递柜取件 | 取件码 | 快递包裹 | 取件码对应柜门编号 |

## 哈希函数

### 什么是哈希函数？

**哈希函数（Hash Function）** 是哈希表的核心。它的作用是：接收一个任意长度的键，输出一个固定范围内的整数（即数组下标）。

一个好的哈希函数应该具备以下特点：

1. **确定性**：相同的输入永远产生相同的输出
2. **均匀性**：输出值应尽可能均匀分布，减少冲突
3. **高效性**：计算速度快，开销小
4. **低冲突**：不同的键应尽量映射到不同的位置

### 哈希函数的工作原理

下面是一个简化的哈希函数映射过程：

```mermaid
graph LR
    A["键 Key<br/>(如 'apple')"] --> H["哈希函数<br/>hash('apple')"]
    H -->|"hash = 25637"| M["取模运算<br/>25637 % 10 = 7"]
    M --> I["数组下标 7"]
    style H fill:#f59e0b,color:#fff
    style I fill:#3b82f6,color:#fff
```

一个简单的哈希函数示例——将字符串中每个字符的 ASCII 值相加后对数组大小取模：

```mermaid
graph LR
    subgraph 计算过程
        A["'cat'"] --> B["c=99 + a=97 + t=116"]
        B --> C["sum = 312"]
        C --> D["312 % 10 = 2"]
    end
    D --> E["下标 2"]
    style D fill:#10b981,color:#fff
```

### 常见的哈希函数

| 哈希函数 | 特点 | 适用场景 |
|---------|------|---------|
| 除留余数法 | `h(key) = key % m`，简单高效 | 整数键 |
| 乘法哈希 | `h(key) = floor(m * (key * A % 1))` | 通用场景 |
| DJB2 | 字符串哈希，速度快 | 字符串键 |
| MurmurHash | 高性能、低冲突 | 大数据场景 |
| SHA-256 | 加密级安全哈希 | 密码、安全场景 |

## 冲突解决

不管哈希函数设计得多好，当数据量超过数组容量时，总会出现两个不同的键被映射到同一个位置的情况——这就是 **哈希冲突（Collision）**。

```mermaid
graph LR
    A["'cat'"] -->|"hash=2"| C["数组下标 2"]
    B["'dog'"] -->|"hash=2"| C
    style C fill:#ef4444,color:#fff
```

下面我们介绍两种最常见的冲突解决方法。

### 方法一：链地址法（Separate Chaining）

**链地址法** 的思路非常直观：每个数组位置不再只存一个元素，而是存一个 **链表**。当发生冲突时，新的元素被追加到对应位置的链表末尾。

```mermaid
graph TD
    subgraph 哈希表数组
        I0["下标 0"] --> L0["空"]
        I1["下标 1"] --> L1["'bat' → 'fox'"]
        I2["下标 2"] --> L2["'cat' → 'dog'"]
        I3["下标 3"] --> L3["'egg'"]
        I4["下标 4"] --> L4["空"]
    end
    style I1 fill:#3b82f6,color:#fff
    style I2 fill:#3b82f6,color:#fff
    style I3 fill:#3b82f6,color:#fff
```

**优点**：实现简单，即使冲突很多也不会导致插入失败。

**缺点**：链表过长时，查找退化为 O(n)。

### 方法二：开放地址法（Open Addressing - Linear Probing）

**开放地址法** 的思路是：如果目标位置已被占用，就按照某种规则 **向后探测**，直到找到一个空位。

**线性探测（Linear Probing）** 是最简单的探测方式——逐个向后检查：

```mermaid
graph TD
    subgraph 插入过程
        A["插入 'cat'<br/>hash('cat')=2"] -->|"下标2空闲"| B["放入下标 2 ✓"]
        C["插入 'dog'<br/>hash('dog')=2"] -->|"下标2已占"| D["探测下标 3"]
        D -->|"下标3已占"| E["探测下标 4"]
        E -->|"下标4空闲"| F["放入下标 4 ✓"]
    end
    style B fill:#10b981,color:#fff
    style F fill:#10b981,color:#fff
```

| 探测方式 | 规则 | 优点 | 缺点 |
|---------|------|------|------|
| 线性探测 | 逐个向后 +1 | 实现简单 | 容易产生"聚集"现象 |
| 二次探测 | 按 1², 2², 3²... 跳跃 | 减少聚集 | 可能无法遍历所有槽位 |
| 双重哈希 | 用第二个哈希函数确定步长 | 分布最均匀 | 计算开销略大 |

:::tip 💡 两种方法对比
链地址法实现更简单，适合大多数场景；开放地址法在数据量不太大时缓存友好性更好。大多数编程语言的内置哈希表（如 Python 的 `dict`、Java 的 `HashMap`）采用的是链地址法的变体。
:::

## 基本操作

哈希表的三大基本操作是：**插入（Put）**、**查找（Get）** 和 **删除（Delete）**。

下面用 7 种语言演示一个基于链地址法的简易哈希表实现。

### 插入操作（Put / Insert）

将一个键值对存入哈希表。如果键已存在，则更新其值。

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
class HashTable:
    def __init__(self, size=16):
        self.size = size
        self.buckets = [[] for _ in range(size)]  # 每个桶是一个链表

    def _hash(self, key):
        """计算键的哈希值并取模"""
        return hash(key) % self.size

    def put(self, key, value):
        """插入或更新键值对"""
        idx = self._hash(key)
        bucket = self.buckets[idx]
        for i, (k, v) in enumerate(bucket):
            if k == key:
                bucket[i] = (key, value)  # 键已存在，更新值
                return
        bucket.append((key, value))  # 键不存在，追加新元素
```

</TabItem>
<TabItem value="c" label="C">

```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define TABLE_SIZE 16

// 链表节点
typedef struct Node {
    char *key;
    int value;
    struct Node *next;
} Node;

// 哈希表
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
    // 查找键是否已存在
    while (curr) {
        if (strcmp(curr->key, key) == 0) {
            curr->value = value;  // 更新值
            return;
        }
        curr = curr->next;
    }
    // 键不存在，创建新节点插入头部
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
                pair.second = value;  // 键已存在，更新值
                return;
            }
        }
        buckets[idx].emplace_back(key, value);  // 追加新元素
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
                pair.1 = value;  // 键已存在，更新值
                return;
            }
        }
        self.buckets[idx].push((key.to_string(), value));  // 追加新元素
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
                entry.value = value;  // 键已存在，更新值
                return;
            }
        }
        buckets[idx].add(new Entry(key, value));  // 追加新元素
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
                entry.value = value  // 键已存在，更新值
                return
            }
        }
        buckets[idx].add(Entry(key, value))  // 追加新元素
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
	// 查找键是否已存在
	for curr != nil {
		if curr.key == key {
			curr.value = value // 更新值
			return
		}
		curr = curr.next
	}
	// 键不存在，插入链表头部
	ht.buckets[idx] = &Entry{key: key, value: value, next: ht.buckets[idx]}
}
```

</TabItem>
</Tabs>

### 查找操作（Get / Search）

根据键查找对应的值。如果键不存在，返回一个特殊值（如 `null`、`None` 或错误码）。

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
    def get(self, key):
        """根据键查找值"""
        idx = self._hash(key)
        for k, v in self.buckets[idx]:
            if k == key:
                return v
        return None  # 未找到
```

</TabItem>
<TabItem value="c" label="C">

```c
// 返回 1 表示找到，0 表示未找到；结果存入 *result
int get(HashTable *ht, const char *key, int *result) {
    unsigned int idx = hash_func(key);
    Node *curr = ht->buckets[idx];
    while (curr) {
        if (strcmp(curr->key, key) == 0) {
            *result = curr->value;
            return 1;  // 找到
        }
        curr = curr->next;
    }
    return 0;  // 未找到
}
```

</TabItem>
<TabItem value="cpp" label="C++">

```cpp
    // 返回是否找到，结果存入 value
    bool get(const std::string &key, int &value) {
        unsigned int idx = hash_func(key);
        for (const auto &pair : buckets[idx]) {
            if (pair.first == key) {
                value = pair.second;
                return true;  // 找到
            }
        }
        return false;  // 未找到
    }
```

</TabItem>
<TabItem value="rust" label="Rust">

```rust
    fn get(&self, key: &str) -> Option<i32> {
        let idx = self.hash(key);
        for pair in &self.buckets[idx] {
            if pair.0 == key {
                return Some(pair.1);  // 找到
            }
        }
        None  // 未找到
    }
```

</TabItem>
<TabItem value="java" label="Java">

```java
    public Integer get(String key) {
        int idx = hashFunc(key);
        for (Entry entry : buckets[idx]) {
            if (entry.key.equals(key)) {
                return entry.value;  // 找到
            }
        }
        return null;  // 未找到
    }
```

</TabItem>
<TabItem value="kotlin" label="Kotlin">

```kotlin
    fun get(key: String): Int? {
        val idx = hashFunc(key)
        for (entry in buckets[idx]) {
            if (entry.key == key) {
                return entry.value  // 找到
            }
        }
        return null  // 未找到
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
			return curr.value, true // 找到
		}
		curr = curr.next
	}
	return 0, false // 未找到
}
```

</TabItem>
</Tabs>

### 删除操作（Delete）

根据键删除键值对。

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
    def delete(self, key):
        """删除指定键值对"""
        idx = self._hash(key)
        bucket = self.buckets[idx]
        for i, (k, v) in enumerate(bucket):
            if k == key:
                del bucket[i]
                return True  # 删除成功
        return False  # 键不存在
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
            return 1;  // 删除成功
        }
        prev = curr;
        curr = curr->next;
    }
    return 0;  // 键不存在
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
                return true;  // 删除成功
            }
        }
        return false;  // 键不存在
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
            return true;  // 删除成功
        }
        false  // 键不存在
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
                return true;  // 删除成功
            }
        }
        return false;  // 键不存在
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
			return true // 删除成功
		}
		prev = curr
		curr = curr.next
	}
	return false // 键不存在
}
```

</TabItem>
</Tabs>

## 负载因子与再哈希

### 负载因子（Load Factor）

负载因子是衡量哈希表"拥挤程度"的关键指标：

**负载因子 = 已存储的元素数量 ÷ 哈希表的容量（桶的数量）**

| 负载因子 | 状态 | 影响 |
|---------|------|------|
| 0 ~ 0.5 | 宽松 | 冲突少，查找快，但空间利用率低 |
| 0.5 ~ 0.75 | 适中 | 平衡了速度和空间 |
| 0.75 ~ 1.0 | 拥挤 | 冲突频繁，性能下降 |
| > 1.0 | 严重拥挤 | 链表很长或探测距离很远，接近 O(n) |

:::warning ⚠️ 何时需要扩容？
大多数哈希表实现会在负载因子达到 **0.75** 左右时自动扩容。Python 的 `dict` 在负载因子达到 2/3 时扩容，Java 的 `HashMap` 默认阈值是 0.75。
:::

### 再哈希（Rehashing）

当负载因子超过阈值时，哈希表需要 **扩容** 并 **重新哈希** 所有元素：

```mermaid
graph TD
    A["负载因子 > 阈值"] --> B["创建新数组<br/>容量翻倍"]
    B --> C["遍历旧数组中所有元素"]
    C --> D["对每个元素重新计算哈希值<br/>（因为容量变了，取模结果也变了）"]
    D --> E["放入新数组对应位置"]
    E --> F["释放旧数组"]
    style A fill:#ef4444,color:#fff
    style B fill:#10b981,color:#fff
```

再哈希的过程：

1. 创建一个容量为原来 **2 倍** 的新数组
2. 遍历旧数组中的每一个元素
3. 对每个元素用新的容量重新计算哈希值
4. 将元素放入新数组
5. 用新数组替换旧数组

虽然单次再哈希的开销是 O(n)，但由于扩容频率很低（每次容量翻倍），**均摊**下来每次插入操作仍然是 O(1)。

## 哈希表 vs 数组 vs 链表

| 操作 | 数组 | 链表 | 哈希表 |
|------|------|------|--------|
| 按索引访问 | **O(1)** | O(n) | 不支持 |
| 按值查找 | O(n) | O(n) | **O(1)** |
| 插入（尾部） | O(1) | O(1) | **O(1)** |
| 插入（指定位置） | O(n) | O(1) | O(1) |
| 删除 | O(n) | O(1) | **O(1)** |
| 有序性 | 有序 | 有序 | **无序** |
| 空间开销 | 紧凑 | 每个节点有额外指针 | 需要预分配数组 + 链表开销 |

:::tip 💡 如何选择？
- 需要频繁按**下标**访问 → 用**数组**
- 需要频繁在**头部**插入/删除 → 用**链表**
- 需要频繁按**键**查找/插入/删除 → 用**哈希表**
- 需要**有序**遍历 → 用有序数组、链表或**平衡二叉搜索树**
:::

## 时间复杂度

哈希表的效率取决于哈希函数的质量和冲突的多少：

| 操作 | 平均时间复杂度 | 最坏时间复杂度 | 说明 |
|------|-------------|--------------|------|
| 插入（Put） | **O(1)** | O(n) | 平均常数时间；最坏时所有键冲突 |
| 查找（Get） | **O(1)** | O(n) | 平均常数时间；最坏时需遍历整个链表 |
| 删除（Delete） | **O(1)** | O(n) | 平均常数时间；最坏时需遍历整个链表 |
| 再哈希（Rehash） | O(n) | O(n) | 需要重新插入所有元素 |

> 在实际应用中，好的哈希函数使得冲突极少发生，因此哈希表的三大操作基本都能保持在 **O(1)** 的水平。

## 实际应用场景

哈希表无处不在，它是计算机科学中使用最广泛的数据结构之一：

### 1. 数据库索引

数据库使用哈希索引加速等值查询。当你执行 `SELECT * FROM users WHERE id = 12345` 时，哈希索引可以直接定位到目标行，而不需要逐行扫描。

### 2. 缓存系统

浏览器缓存、CDN、Redis 等缓存系统的核心就是哈希表：

```
缓存键 (URL)  →  缓存值 (网页内容)
"/home"       →  "<html>...</html>"
"/api/users"  →  "[{...}, {...}]"
```

### 3. 集合（Set）

集合是一种不允许重复元素的数据结构，底层通常用哈希表实现。Python 的 `set`、Java 的 `HashSet`、Go 的 `map[T]struct{}` 都是如此。

### 4. 字典 / 映射（Map）

几乎每种编程语言都内置了哈希表实现的字典/映射：

| 语言 | 内置哈希表类型 | 示例 |
|------|-------------|------|
| Python | `dict` | `{"name": "Alice", "age": 25}` |
| C++ | `std::unordered_map` | `unordered_map<string, int>` |
| Rust | `HashMap` | `HashMap<String, i32>` |
| Java | `HashMap` | `HashMap<String, Integer>` |
| Kotlin | `HashMap` / `mapOf()` | `mapOf("a" to 1)` |
| Go | `map` | `map[string]int{"a": 1}` |

### 5. 计数器与频率统计

统计文本中每个单词出现的次数，是哈希表最经典的应用之一：

```python
# Python 示例：统计词频
text = "the cat sat on the mat the cat"
word_count = {}
for word in text.split():
    word_count[word] = word_count.get(word, 0) + 1
print(word_count)
# 输出: {'the': 3, 'cat': 2, 'sat': 1, 'on': 1, 'mat': 1}
```

### 6. 去重

利用哈希表键的唯一性，可以快速去除重复数据：

```python
# Python 示例：列表去重
numbers = [1, 3, 2, 3, 1, 4, 2, 5]
unique = list(dict.fromkeys(numbers))
print(unique)  # 输出: [1, 3, 2, 4, 5]
```

## 练习题

### 练习 1：两数之和（LeetCode #1）

> 给定一个整数数组 `nums` 和一个目标值 `target`，找出数组中和为目标值的两个数的下标。

**提示**：使用哈希表存储已遍历的数字及其下标，对每个数字检查 `target - num` 是否在哈希表中。

<Tabs groupId="lang">
<TabItem value="python" label="Python">

```python
def two_sum(nums, target):
    seen = {}  # 值 -> 下标
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
    return []

print(two_sum([2, 7, 11, 15], 9))  # 输出: [0, 1]
```

</TabItem>
<TabItem value="c" label="C">

```c
#include <stdio.h>

// 简化版：使用小哈希表解决两数之和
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
    unordered_map<int, int> seen;  // 值 -> 下标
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
    println!("{:?}", two_sum(&[2, 7, 11, 15], 9)); // 输出: Some((0, 1))
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
import java.util.HashMap;
import java.util.Map;

public int[] twoSum(int[] nums, int target) {
    Map<Integer, Integer> seen = new HashMap<>();  // 值 -> 下标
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
    val seen = HashMap<Int, Int>()  // 值 -> 下标
    for ((i, num) in nums.withIndex()) {
        val complement = target - num
        seen[complement]?.let { j -> return Pair(j, i) }
        seen[num] = i
    }
    return null
}

fun main() {
    println(twoSum(intArrayOf(2, 7, 11, 15), 9)) // 输出: (0, 1)
}
```

</TabItem>
<TabItem value="go" label="Go">

```go
func twoSum(nums []int, target int) [2]int {
    seen := make(map[int]int) // 值 -> 下标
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
    fmt.Println(twoSum([]int{2, 7, 11, 15}, 9)) // 输出: [0 1]
}
```

</TabItem>
</Tabs>

### 练习 2：有效的字母异位词（LeetCode #242）

> 给定两个字符串 `s` 和 `t`，判断 `t` 是否是 `s` 的字母异位词（即 `t` 是否由 `s` 中字母重新排列组成）。

**提示**：用哈希表统计 `s` 中每个字符的出现次数，再遍历 `t` 做减法。

### 练习 3：设计哈希映射（LeetCode #706）

> 不使用任何内置的哈希表库，设计一个哈希映射。实现 `put`、`get` 和 `delete` 三个操作。

**提示**：参考本章前面的链地址法实现，自己动手写一个完整的哈希表。

## 总结

```mermaid
mindmap
  root((哈希表))
    核心概念
      哈希函数：键 → 下标
      桶数组：存储元素
      冲突处理
    冲突解决
      链地址法
      开放地址法
    操作
      插入 O(1)
      查找 O(1)
      删除 O(1)
    关键指标
      负载因子
      再哈希
    应用
      字典/映射
      缓存
      集合
      数据库索引
```

**哈希表** 是最重要的数据结构之一。它通过"空间换时间"的策略，将查找、插入、删除的时间复杂度从 O(n) 降低到了 **O(1)**。理解哈希函数的设计和冲突解决机制，是掌握哈希表的关键。

:::tip 💡 下一步
学完哈希表后，建议继续学习**树结构**——特别是**二叉搜索树**和**平衡二叉树**。它们是另一类非常重要的数据结构，适用于需要有序数据的场景。
:::

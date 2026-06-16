---
sidebar_position: 1
title: Welcome to Data Structure Tutorial
---

# Welcome to Data Structure Tutorial 🎓

## Who is this tutorial for?

This tutorial is for **programmers who know at least one programming language** — you may already write Python, Java, or C, but are not yet familiar with data structures and algorithms. We'll start from the very basics, using **diagrams + animations + code** to help you master data structures step by step.

## What will you learn?

This tutorial covers the following core topics:

```mermaid
mindmap
  root((Data Structures))
    Linear
      Array
      Linked List
      Stack
      Queue
    Hash
      Hash Table
      Collision Resolution
    Tree
      Binary Tree
      BST
      Heap
    Graph
      Adjacency Matrix
      Adjacency List
      BFS/DFS
    Algorithms
      Sorting
      Searching
```

## Why learn data structures?

Imagine you need to find a value among 1 million records:

| Method | Comparisons (worst) | Estimated Time |
|--------|-------------------|----------------|
| Linear Search | 1,000,000 | ~1 second |
| Binary Search (sorted array) | 20 | ~0.00002 seconds |
| Hash Table Lookup | 1 | ~0.000001 seconds |

**Choosing the right data structure can make your program tens of thousands of times faster!**

## Learning Path

Recommended order:

```mermaid
graph LR
    A[Array] --> B[Linked List]
    B --> C[Stack & Queue]
    C --> D[Hash Table]
    A --> E[Tree]
    E --> F[Heap]
    F --> G[Graph]
    A --> H[Sorting]
    H --> I[Searching]
    style A fill:#3b82f6,color:#fff
    style E fill:#10b981,color:#fff
    style H fill:#f59e0b,color:#fff
```

## How to use this tutorial?

### 📖 Reading Guide

- Each chapter includes **concept explanations**, **diagrams**, **code examples**, and **exercises**
- Code examples support **7 languages**: Python, C, C++, Rust, Java, Kotlin, Go
- Click the language tab above code blocks to switch

### 🎮 Interactive Visualizations

The tutorial includes multiple **interactive visualization components** where you can:
- **Play/Pause** animations to observe each step
- **Step forward/backward** to analyze details carefully
- **Adjust speed** to learn at your own pace

## Complexity Cheat Sheet

Before diving in, let's look at common time complexities:

| Complexity | Name | Example | Operations at n=1000 |
|------------|------|---------|---------------------|
| O(1) | Constant | Array access by index | 1 |
| O(log n) | Logarithmic | Binary search | ~10 |
| O(n) | Linear | Array traversal | 1,000 |
| O(n log n) | Linearithmic | Merge sort | ~10,000 |
| O(n²) | Quadratic | Bubble sort | 1,000,000 |
| O(2ⁿ) | Exponential | Brute-force subset enumeration | 10³⁰¹ |

:::tip 💡 Learning Tips
Don't just read the code! Be sure to interact with the visualization components, operate each step yourself, to truly understand how data structures work.
:::

## Ready?

Click **Chapter 1: Array** in the left navigation to start learning! 🚀

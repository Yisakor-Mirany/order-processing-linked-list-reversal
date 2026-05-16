# Order Processing — Singly Linked List Reversal

An e-commerce order processing system that stores customer orders in a singly
linked list (oldest → newest) and then **reverses the list in-place** so the
most recently placed orders are processed first.

---

## Project Overview

Orders arrive and are appended to the tail of a singly linked list, preserving
insertion order. When it is time to process them (e.g., priority fulfilment of
the latest orders), the list is reversed by relinking nodes — **no array, stack,
or extra data structure is used**. The reversal runs in O(n) time and O(1) space.

### Key classes

| File | Purpose |
|---|---|
| `src/Order.js` | Represents a customer order (id, name, details, date, status) |
| `src/Node.js` | Wraps an `Order` as a linked-list node with a `next` pointer |
| `src/SinglyLinkedList.js` | Linked list with `append`, `display`, `reverse`, `size`, `isEmpty` |
| `src/index.js` | Demo script — builds a list, prints it, reverses it, processes orders |

---

## Project Structure

```
order-processing-linked-list-reversal/
├── src/
│   ├── Order.js
│   ├── Node.js
│   ├── SinglyLinkedList.js
│   └── index.js
├── tests/
│   └── SinglyLinkedList.test.js
├── diagrams/
│   └── reverse-flowchart.md
├── README.md
├── package.json
└── .gitignore
```

---

## Setup Instructions

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- npm (bundled with Node.js)

### Clone and install

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/order-processing-linked-list-reversal.git
cd order-processing-linked-list-reversal

# 2. Install dependencies (Jest)
npm install
```

---

## How to Run the App

```bash
npm start
# or
node src/index.js
```

**Expected output (abbreviated):**

```
======================================================================
 E-COMMERCE ORDER PROCESSING — SINGLY LINKED LIST REVERSAL
======================================================================

Total orders: 5

--- Orders as received (oldest → newest) ---
  [1] Order #1001 | Customer: Alice Johnson  | ... | Status: pending
  [2] Order #1002 | Customer: Bob Martinez   | ... | Status: pending
  [3] Order #1003 | Customer: Carol White    | ... | Status: processing
  [4] Order #1004 | Customer: David Kim      | ... | Status: pending
  [5] Order #1005 | Customer: Eva Müller     | ... | Status: pending

--- Orders after reversal (newest → oldest, priority processing) ---
  [1] Order #1005 | Customer: Eva Müller     | ... | Status: pending
  ...
  [5] Order #1001 | Customer: Alice Johnson  | ... | Status: pending

======================================================================
 Processing orders from most recent first...
======================================================================

Step 1: Processing — Order #1005 | ... | Status: shipped
...
```

---

## How to Run Tests

```bash
# Standard run
npm test

# With detailed test names
npm run test:verbose

# With coverage report
npm run test:coverage
```

### Test suite summary

| Suite | Test | Type |
|---|---|---|
| Normal cases | Appends orders in correct order | Normal |
| Normal cases | Displays orders without throwing | Normal |
| Normal cases | Reverses a list with multiple orders | Normal |
| Edge cases | Reversing an empty list leaves it empty | Edge |
| Edge cases | Reversing a list with one order is a no-op | Edge |
| Edge cases | Reversing a list with two orders swaps them | Edge |
| Additional | Double reversal restores original order | Extra |
| Additional | size() and isEmpty() stay consistent | Extra |
| Additional | Order toString() contains expected fields | Extra |

---

## Complexity Analysis

### `reverse()`

| Metric | Value | Reason |
|---|---|---|
| **Time** | **O(n)** | Visits each of the _n_ nodes exactly once |
| **Space** | **O(1)** | Uses three pointer variables regardless of list length |

### Other operations

| Method | Time | Space |
|---|---|---|
| `append(order)` | O(n) | O(1) — traverses to tail |
| `display()` | O(n) | O(1) |
| `size()` | O(1) | O(1) — tracked field |
| `isEmpty()` | O(1) | O(1) |

---

## Reversal Diagram

See [`diagrams/reverse-flowchart.md`](diagrams/reverse-flowchart.md) for a
full ASCII flowchart, step-by-step pointer trace, and pointer state table.

**Quick visual:**

```
Before:  head → [1] → [2] → [3] → [4] → null
After:   head → [4] → [3] → [2] → [1] → null
```

Three pointers (`prev`, `current`, `nextNode`) walk the list once, flipping
each `next` pointer as they go.

---

## Clarifying Questions

> **Q1 — Why reverse the list instead of appending to the head?**
> Appending to the tail preserves natural insertion order (order #1001 arrived
> first, sits at position 1). When the business needs to process newest-first,
> a single O(n) reversal achieves that without changing the insertion logic.

> **Q2 — Why use a singly linked list rather than an array or doubly linked list?**
> A singly linked list uses less memory per node (one pointer vs. two) and
> models a natural queue of incoming orders. Arrays would require O(n) shifts
> on insertion; a doubly linked list adds unnecessary complexity for this use
> case.

> **Q3 — What does "reverse by changing node links" mean, and why does it matter?**
> It means each node's `next` pointer is re-pointed to its predecessor rather
> than collecting node values into an array and rebuilding the list. The
> in-place approach keeps space complexity at O(1) — important for large order
> volumes.

> **Q4 — What happens if `reverse()` is called on an empty or single-node list?**
> Both cases are handled gracefully. An empty list (`head === null`) exits the
> while loop immediately and sets `head = null` (no-op). A single-node list
> sets `head` to that one node with `next` already `null` — also a no-op.

> **Q5 — Could `append` be made O(1) by tracking a `tail` pointer?**
> Yes — storing a `tail` reference would reduce `append` from O(n) to O(1).
> It was intentionally omitted here to keep the implementation minimal and
> focused on the reversal algorithm. Adding `tail` tracking would be the
> obvious first optimisation in a production system.

---

## Terminal Commands Reference

```bash
# Initialise a brand-new project from scratch
mkdir order-processing-linked-list-reversal
cd order-processing-linked-list-reversal
git init
npm init -y
npm install --save-dev jest

# Run the app
npm start

# Run tests
npm test
npm run test:verbose
npm run test:coverage

# Push to GitHub (after creating the remote repo)
git remote add origin https://github.com/<your-username>/order-processing-linked-list-reversal.git
git add .
git commit -m "feat: initial implementation of order processing linked list"
git push -u origin main
```

---

## License

MIT

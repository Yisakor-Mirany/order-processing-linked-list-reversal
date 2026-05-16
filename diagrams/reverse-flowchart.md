# Reverse Linked List — Flowchart

## Algorithm Overview

The `reverse()` method iterates through the list once, re-pointing each node's
`next` pointer backwards. Three pointers (`prev`, `current`, `nextNode`) track
state across iterations so no extra data structure is needed.

---

## Flowchart

```
START
  │
  ▼
Initialize pointers
  prev    = null
  current = head
  │
  ▼
┌─────────────────────────────────┐
│   Is current !== null ?         │
└─────────────────────────────────┘
        │ YES                    │ NO
        ▼                        ▼
Save next pointer            head = prev
nextNode = current.next          │
        │                        ▼
        ▼                      END
Reverse the link
current.next = prev
        │
        ▼
Advance pointers
prev    = current
current = nextNode
        │
        └──────────────────────► (loop back)
```

---

## Step-by-Step Example

**Initial list** (4 nodes, orders 1 → 2 → 3 → 4):

```
head
 │
 ▼
[1] ──► [2] ──► [3] ──► [4] ──► null
```

### Iteration 1

```
prev = null   current = [1]   nextNode = [2]

Action: [1].next = null   (reverse the arrow)
Advance: prev = [1]   current = [2]

null ◄── [1]     [2] ──► [3] ──► [4] ──► null
```

### Iteration 2

```
prev = [1]   current = [2]   nextNode = [3]

Action: [2].next = [1]
Advance: prev = [2]   current = [3]

null ◄── [1] ◄── [2]     [3] ──► [4] ──► null
```

### Iteration 3

```
prev = [2]   current = [3]   nextNode = [4]

Action: [3].next = [2]
Advance: prev = [3]   current = [4]

null ◄── [1] ◄── [2] ◄── [3]     [4] ──► null
```

### Iteration 4

```
prev = [3]   current = [4]   nextNode = null

Action: [4].next = [3]
Advance: prev = [4]   current = null
```

### Loop exits — set new head

```
head = prev = [4]
```

**Reversed list** (orders 4 → 3 → 2 → 1):

```
head
 │
 ▼
[4] ──► [3] ──► [2] ──► [1] ──► null
```

---

## Pointer State Table

| Iteration | `prev` | `current` | `nextNode` | Action              |
|-----------|--------|-----------|------------|---------------------|
| 1         | null   | [1]       | [2]        | [1].next = null     |
| 2         | [1]    | [2]       | [3]        | [2].next = [1]      |
| 3         | [2]    | [3]       | [4]        | [3].next = [2]      |
| 4         | [3]    | [4]       | null       | [4].next = [3]      |
| —         | [4]    | null      | —          | head = [4] → exit   |

---

## Complexity

| Metric | Value  | Reason                                          |
|--------|--------|-------------------------------------------------|
| Time   | O(n)   | Each node is visited exactly once               |
| Space  | O(1)   | Only three pointer variables; no array or stack |

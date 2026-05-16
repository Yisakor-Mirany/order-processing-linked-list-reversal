const Node = require('./Node');

class SinglyLinkedList {
  constructor() {
    this.head = null;
    this._size = 0;
  }

  append(order) {
    const newNode = new Node(order);
    if (this.head === null) {
      this.head = newNode;
    } else {
      let current = this.head;
      while (current.next !== null) {
        current = current.next;
      }
      current.next = newNode;
    }
    this._size++;
  }

  display() {
    if (this.isEmpty()) {
      console.log('(empty list)');
      return;
    }
    let current = this.head;
    let position = 1;
    while (current !== null) {
      console.log(`  [${position}] ${current.order.toString()}`);
      current = current.next;
      position++;
    }
  }

  // Reverses the list in-place by relinking nodes — O(n) time, O(1) space.
  reverse() {
    let prev = null;
    let current = this.head;
    while (current !== null) {
      const nextNode = current.next;
      current.next = prev;
      prev = current;
      current = nextNode;
    }
    this.head = prev;
  }

  size() {
    return this._size;
  }

  isEmpty() {
    return this._size === 0;
  }
}

module.exports = SinglyLinkedList;

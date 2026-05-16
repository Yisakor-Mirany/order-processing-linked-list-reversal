const Order = require('../src/Order');
const SinglyLinkedList = require('../src/SinglyLinkedList');

function makeOrder(id, name = 'Test Customer', details = 'Item x1', date = '2025-01-01') {
  return new Order(id, name, details, date, 'pending');
}

function listToArray(list) {
  const result = [];
  let current = list.head;
  while (current !== null) {
    result.push(current.order.orderId);
    current = current.next;
  }
  return result;
}

// ---------------------------------------------------------------------------
// Normal test cases
// ---------------------------------------------------------------------------

describe('Normal cases', () => {
  test('appends orders in the correct order', () => {
    const list = new SinglyLinkedList();
    list.append(makeOrder(1));
    list.append(makeOrder(2));
    list.append(makeOrder(3));

    expect(listToArray(list)).toEqual([1, 2, 3]);
    expect(list.size()).toBe(3);
  });

  test('displays orders without throwing', () => {
    const list = new SinglyLinkedList();
    list.append(makeOrder(10, 'Alice', 'Laptop x1', '2025-06-01'));
    list.append(makeOrder(11, 'Bob',   'Mouse x2',  '2025-06-02'));

    expect(() => list.display()).not.toThrow();
  });

  test('reverses a list with multiple orders', () => {
    const list = new SinglyLinkedList();
    list.append(makeOrder(1));
    list.append(makeOrder(2));
    list.append(makeOrder(3));
    list.append(makeOrder(4));
    list.append(makeOrder(5));

    list.reverse();

    expect(listToArray(list)).toEqual([5, 4, 3, 2, 1]);
    expect(list.size()).toBe(5);
  });
});

// ---------------------------------------------------------------------------
// Edge cases
// ---------------------------------------------------------------------------

describe('Edge cases', () => {
  test('reversing an empty list leaves it empty', () => {
    const list = new SinglyLinkedList();
    expect(list.isEmpty()).toBe(true);

    list.reverse();

    expect(list.isEmpty()).toBe(true);
    expect(list.head).toBeNull();
    expect(list.size()).toBe(0);
  });

  test('reversing a list with a single order is a no-op', () => {
    const list = new SinglyLinkedList();
    list.append(makeOrder(42, 'Solo Customer', 'Widget x1', '2025-03-15'));

    list.reverse();

    expect(listToArray(list)).toEqual([42]);
    expect(list.size()).toBe(1);
    expect(list.head.next).toBeNull();
  });

  test('reversing a list with two orders swaps them', () => {
    const list = new SinglyLinkedList();
    list.append(makeOrder(100));
    list.append(makeOrder(200));

    list.reverse();

    expect(listToArray(list)).toEqual([200, 100]);
    expect(list.size()).toBe(2);
    expect(list.head.order.orderId).toBe(200);
    expect(list.head.next.order.orderId).toBe(100);
    expect(list.head.next.next).toBeNull();
  });
});

// ---------------------------------------------------------------------------
// Additional correctness tests
// ---------------------------------------------------------------------------

describe('Additional correctness', () => {
  test('double reversal restores original order', () => {
    const list = new SinglyLinkedList();
    [1, 2, 3, 4].forEach(id => list.append(makeOrder(id)));

    list.reverse();
    list.reverse();

    expect(listToArray(list)).toEqual([1, 2, 3, 4]);
  });

  test('size() and isEmpty() stay consistent after operations', () => {
    const list = new SinglyLinkedList();
    expect(list.isEmpty()).toBe(true);

    list.append(makeOrder(1));
    expect(list.isEmpty()).toBe(false);
    expect(list.size()).toBe(1);

    list.append(makeOrder(2));
    list.reverse();
    expect(list.size()).toBe(2);
  });

  test('Order toString() contains expected fields', () => {
    const order = new Order(999, 'Zara Lee', 'Headphones x1', '2025-12-25', 'processing');
    const str = order.toString();

    expect(str).toContain('999');
    expect(str).toContain('Zara Lee');
    expect(str).toContain('Headphones x1');
    expect(str).toContain('2025-12-25');
    expect(str).toContain('processing');
  });
});

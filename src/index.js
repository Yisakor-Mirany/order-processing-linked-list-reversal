const Order = require('./Order');
const SinglyLinkedList = require('./SinglyLinkedList');

const list = new SinglyLinkedList();

list.append(new Order(1001, 'Alice Johnson',  'Laptop Stand x1',       '2025-01-10', 'pending'));
list.append(new Order(1002, 'Bob Martinez',   'Wireless Mouse x2',     '2025-01-11', 'pending'));
list.append(new Order(1003, 'Carol White',    'USB-C Hub x1',          '2025-01-12', 'processing'));
list.append(new Order(1004, 'David Kim',      'Mechanical Keyboard x1','2025-01-13', 'pending'));
list.append(new Order(1005, 'Eva Müller',     'Monitor Arm x1',        '2025-01-14', 'pending'));

console.log('='.repeat(70));
console.log(' E-COMMERCE ORDER PROCESSING — SINGLY LINKED LIST REVERSAL');
console.log('='.repeat(70));

console.log(`\nTotal orders: ${list.size()}`);

console.log('\n--- Orders as received (oldest → newest) ---');
list.display();

list.reverse();

console.log('\n--- Orders after reversal (newest → oldest, priority processing) ---');
list.display();

console.log('\n' + '='.repeat(70));
console.log(' Processing orders from most recent first...');
console.log('='.repeat(70));

let current = list.head;
let step = 1;
while (current !== null) {
  current.order.status = 'shipped';
  console.log(`\nStep ${step}: Processing — ${current.order.toString()}`);
  current = current.next;
  step++;
}

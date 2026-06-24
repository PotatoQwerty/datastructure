class ArrayQueue {
  constructor(capacity = 10) {
    this.data     = new Array(capacity).fill(null);
    this.capacity = capacity;
    this.front    = 0;   // index of the front element
    this.size     = 0;   // how many elements are currently stored
  }

  // add to the back — O(1)
  enqueue(element) {
    if (this.size === this.capacity) {
      throw new Error("Queue is full — cannot enqueue");
    }
    // calculate back index using circular wrap-around
    const back = (this.front + this.size) % this.capacity;
    this.data[back] = element;
    this.size++;
  }

  // remove from the front — O(1)
  dequeue() {
    if (this.isEmpty()) {
      throw new Error("Queue is empty — nothing to dequeue");
    }
    const value = this.data[this.front];
    this.data[this.front] = null;          // clear the slot
    this.front = (this.front + 1) % this.capacity; // advance front
    this.size--;
    return value;
  }

  // look at front without removing — O(1)
  peek() {
    if (this.isEmpty()) throw new Error("Queue is empty");
    return this.data[this.front];
  }

  isEmpty() { return this.size === 0; }
}


class Node {
  constructor(value) {
    this.value = value;
    this.next  = null; // pointer to the next node
  }
}

class LinkedListQueue {
  constructor() {
    this.head = null; // front of the queue (dequeue from here)
    this.tail = null; // back of the queue  (enqueue here)
    this.size = 0;
  }

  // add to the back — O(1)
  enqueue(element) {
    const node = new Node(element);
    if (this.tail) {
      this.tail.next = node; // link current tail to the new node
    }
    this.tail = node;        // new node is now the tail
    if (!this.head) {
      this.head = node;      // first element: head and tail are the same
    }
    this.size++;
  }

  // remove from the front — O(1)
  dequeue() {
    if (this.isEmpty()) {
      throw new Error("Queue is empty — nothing to dequeue");
    }
    const value = this.head.value;
    this.head = this.head.next; // move head forward (old head is GC'd)
    if (!this.head) {
      this.tail = null;         // queue became empty; clear the tail too
    }
    this.size--;
    return value;
  }

  // look at front without removing — O(1)
  peek() {
    if (this.isEmpty()) throw new Error("Queue is empty");
    return this.head.value;
  }

  isEmpty() { return this.size === 0; }
}

// ============================================================================
// PART 2: PRIORITY QUEUES
// Elements are objects structured as: { element: any, priority: number }
// Lower priority number = Higher priority urgency (Min-Heap rule)
// ============================================================================

// 1. MIN-HEAP-BASED PRIORITY QUEUE
class MinHeapPriorityQueue {
  constructor() {
    this.heap = [];
  }

  // Insert an element - O(log n)
  insert(item) {
    this.heap.push(item);
    this._bubbleUp(this.heap.length - 1);
  }

  // Remove and return item with minimum priority value - O(log n)
  extractMin() {
    if (this.isEmpty()) {
      throw new Error("Priority Queue is empty — cannot extract min");
    }
    const min = this.heap[0];
    const end = this.heap.pop();
    
    if (this.heap.length > 0) {
      this.heap[0] = end;
      this._bubbleDown(0);
    }
    return min;
  }

  // Read min element without removing it - O(1)
  peekMin() {
    if (this.isEmpty()) {
      throw new Error("Priority Queue is empty — cannot peek");
    }
    return this.heap[0];
  }

  isEmpty() {
    return this.heap.length === 0;
  }

  // --- Heap Helpers ---
  _bubbleUp(index) {
    while (index > 0) {
      const parentIdx = Math.floor((index - 1) / 2);
      if (this.heap[index].priority >= this.heap[parentIdx].priority) break;
      
      // Swap positions
      [this.heap[index], this.heap[parentIdx]] = [this.heap[parentIdx], this.heap[index]];
      index = parentIdx;
    }
  }

  _bubbleDown(index) {
    const length = this.heap.length;
    while (true) {
      let leftChildIdx = 2 * index + 1;
      let rightChildIdx = 2 * index + 2;
      let smallestIdx = index;

      if (leftChildIdx < length && this.heap[leftChildIdx].priority < this.heap[smallestIdx].priority) {
        smallestIdx = leftChildIdx;
      }
      if (rightChildIdx < length && this.heap[rightChildIdx].priority < this.heap[smallestIdx].priority) {
        smallestIdx = rightChildIdx;
      }
      if (smallestIdx === index) break;

      // Swap positions
      [this.heap[index], this.heap[smallestIdx]] = [this.heap[smallestIdx], this.heap[index]];
      index = smallestIdx;
    }
  }
}


// 2. ORDERED ARRAY-BASED PRIORITY QUEUE
class OrderedArrayPriorityQueue {
  constructor() {
    this.data = [];
  }

  // Insert an element, keeping items sorted in descending order of priority value 
  // so that the minimum priority number is always at the very end of the array.
  // This allows O(1) extraction while taking O(n) for sorting/shifting on insert.
  insert(item) {
    let index = 0;
    while (index < this.data.length && this.data[index].priority > item.priority) {
      index++;
    }
    this.data.splice(index, 0, item); // Insert in place
  }

  // Remove and return element with minimum priority - O(1)
  extractMin() {
    if (this.isEmpty()) {
      throw new Error("Priority Queue is empty — cannot extract min");
    }
    return this.data.pop(); // Pops the end element, which has lowest priority number
  }

  // Return element with minimum priority without removing it - O(1)
  peekMin() {
    if (this.isEmpty()) {
      throw new Error("Priority Queue is empty — cannot peek");
    }
    return this.data[this.data.length - 1];
  }

  isEmpty() {
    return this.data.length === 0;
  }
}

// ============================================================================
// QUICK VALIDATION RUN
// ============================================================================

console.log("--- Testing Priority Queues ---");
const minHeapPQ = new MinHeapPriorityQueue();
const orderedArrPQ = new OrderedArrayPriorityQueue();

const testItems = [
  { element: "Low Priority Task", priority: 10 },
  { element: "Critical Issue", priority: 1 },
  { element: "Medium Priority Task", priority: 5 }
];

testItems.forEach(item => {
  minHeapPQ.insert(item);
  orderedArrPQ.insert(item);
});

console.log("Min-Heap Top Priority Item:", minHeapPQ.peekMin().element); // Expected: Critical Issue
console.log("Ordered Array Top Priority Item:", orderedArrPQ.peekMin().element); // Expected: Critical Issue

console.log("Extracted from Heap:", minHeapPQ.extractMin().element); // Expected: Critical Issue
console.log("Extracted from Array:", orderedArrPQ.extractMin().element); // Expected: Critical Issue
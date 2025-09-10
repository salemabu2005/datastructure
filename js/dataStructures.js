// Data Structures Implementation for Libyana Mobile Phone System

// ============================================================================
// STACK DATA STRUCTURE - Recent Customer Queries
// ============================================================================

class Stack {
    constructor(maxSize = 100) {
        this.elements = [];
        this.maxSize = maxSize;
        this.currentSize = 0;
    }

    // O(1) - Add new query to top of stack
    push(item) {
        if (this.currentSize >= this.maxSize) {
            throw new Error("Stack overflow: Maximum size reached");
        }
        this.elements.unshift(item);
        this.currentSize++;
        return true;
    }

    // O(1) - Remove and return top query
    pop() {
        if (this.isEmpty()) {
            throw new Error("Stack underflow: Stack is empty");
        }
        this.currentSize--;
        return this.elements.shift();
    }

    // O(1) - View top query without removal
    peek() {
        if (this.isEmpty()) {
            return null;
        }
        return this.elements[0];
    }

    // O(1) - Check if stack is empty
    isEmpty() {
        return this.currentSize === 0;
    }

    // O(1) - Return current number of queries
    size() {
        return this.currentSize;
    }

    // Get all elements for visualization
    getAllElements() {
        return [...this.elements];
    }
}

// ============================================================================
// QUEUE DATA STRUCTURE - Service Lines (FIFO and Priority)
// ============================================================================

class FIFOQueue {
    constructor() {
        this.front = [];
        this.rear = [];
    }

    // O(1) - Add customer to end of queue
    enqueue(item) {
        this.rear.push(item);
        return true;
    }

    // O(1) - Remove and return first customer
    dequeue() {
        if (this.isEmpty()) {
            throw new Error("Queue underflow: Queue is empty");
        }
        
        if (this.front.length === 0) {
            this.front = this.rear.reverse();
            this.rear = [];
        }
        
        return this.front.pop();
    }

    // O(1) - View first customer without removal
    peek() {
        if (this.isEmpty()) {
            return null;
        }
        
        if (this.front.length === 0) {
            this.front = this.rear.reverse();
            this.rear = [];
        }
        
        return this.front[this.front.length - 1];
    }

    // O(1) - Check if queue is empty
    isEmpty() {
        return this.front.length === 0 && this.rear.length === 0;
    }

    // O(1) - Return queue size
    size() {
        return this.front.length + this.rear.length;
    }

    // Get all elements for visualization
    getAllElements() {
        return [...this.front.reverse(), ...this.rear];
    }
}

class PriorityQueue {
    constructor() {
        this.heap = [];
    }

    // O(log n) - Add customer with priority
    enqueue(item, priority) {
        this.heap.push({ item, priority });
        this._heapifyUp();
        return true;
    }

    // O(log n) - Remove highest priority customer
    dequeue() {
        if (this.isEmpty()) {
            throw new Error("Priority queue underflow: Queue is empty");
        }
        
        const max = this.heap[0];
        const last = this.heap.pop();
        
        if (this.heap.length > 0) {
            this.heap[0] = last;
            this._heapifyDown();
        }
        
        return max.item;
    }

    // O(1) - View highest priority customer
    peek() {
        if (this.isEmpty()) {
            return null;
        }
        return this.heap[0].item;
    }

    // O(1) - Check if queue is empty
    isEmpty() {
        return this.heap.length === 0;
    }

    // O(1) - Return queue size
    size() {
        return this.heap.length;
    }

    // Helper methods for heap operations
    _heapifyUp() {
        let index = this.heap.length - 1;
        while (index > 0) {
            const parentIndex = Math.floor((index - 1) / 2);
            if (this.heap[parentIndex].priority >= this.heap[index].priority) {
                break;
            }
            [this.heap[parentIndex], this.heap[index]] = [this.heap[index], this.heap[parentIndex]];
            index = parentIndex;
        }
    }

    _heapifyDown() {
        let index = 0;
        while (true) {
            let largest = index;
            const leftChild = 2 * index + 1;
            const rightChild = 2 * index + 2;

            if (leftChild < this.heap.length && 
                this.heap[leftChild].priority > this.heap[largest].priority) {
                largest = leftChild;
            }

            if (rightChild < this.heap.length && 
                this.heap[rightChild].priority > this.heap[largest].priority) {
                largest = rightChild;
            }

            if (largest === index) {
                break;
            }

            [this.heap[index], this.heap[largest]] = [this.heap[largest], this.heap[index]];
            index = largest;
        }
    }

    // Get all elements for visualization
    getAllElements() {
        return this.heap.map(entry => entry.item);
    }
}

// ============================================================================
// BINARY SEARCH TREE - SIM Card Storage
// ============================================================================

class TreeNode {
    constructor(data) {
        this.data = data;
        this.left = null;
        this.right = null;
    }
}

class BinarySearchTree {
    constructor() {
        this.root = null;
        this.size = 0;
    }

    // O(log n) average, O(n) worst case - Insert SIM card
    insert(item) {
        this.root = this._insertNode(this.root, item);
        this.size++;
        return true;
    }

    _insertNode(node, item) {
        if (node === null) {
            return new TreeNode(item);
        }

        if (item.simNumber < node.data.simNumber) {
            node.left = this._insertNode(node.left, item);
        } else if (item.simNumber > node.data.simNumber) {
            node.right = this._insertNode(node.right, item);
        }

        return node;
    }

    // O(log n) average, O(n) worst case - Search SIM card
    search(simNumber) {
        return this._searchNode(this.root, simNumber);
    }

    _searchNode(node, simNumber) {
        if (node === null || node.data.simNumber === simNumber) {
            return node;
        }

        if (simNumber < node.data.simNumber) {
            return this._searchNode(node.left, simNumber);
        }

        return this._searchNode(node.right, simNumber);
    }

    // O(log n) average, O(n) worst case - Delete SIM card
    delete(simNumber) {
        this.root = this._deleteNode(this.root, simNumber);
        this.size--;
        return true;
    }

    _deleteNode(node, simNumber) {
        if (node === null) {
            return null;
        }

        if (simNumber < node.data.simNumber) {
            node.left = this._deleteNode(node.left, simNumber);
        } else if (simNumber > node.data.simNumber) {
            node.right = this._deleteNode(node.right, simNumber);
        } else {
            // Node to delete found
            if (node.left === null) {
                return node.right;
            } else if (node.right === null) {
                return node.left;
            }

            // Node has two children
            const minNode = this._findMin(node.right);
            node.data = minNode.data;
            node.right = this._deleteNode(node.right, minNode.data.simNumber);
        }

        return node;
    }

    _findMin(node) {
        while (node.left !== null) {
            node = node.left;
        }
        return node;
    }

    // O(n) - Returns sorted list of all SIM cards
    inorder() {
        const result = [];
        this._inorderTraversal(this.root, result);
        return result;
    }

    _inorderTraversal(node, result) {
        if (node !== null) {
            this._inorderTraversal(node.left, result);
            result.push(node.data);
            this._inorderTraversal(node.right, result);
        }
    }

    // O(n) - Returns tree height
    height() {
        return this._calculateHeight(this.root);
    }

    _calculateHeight(node) {
        if (node === null) {
            return -1;
        }
        return Math.max(this._calculateHeight(node.left), this._calculateHeight(node.right)) + 1;
    }

    // Get tree structure for visualization
    getTreeStructure() {
        return this._getNodeStructure(this.root);
    }

    _getNodeStructure(node) {
        if (node === null) {
            return null;
        }
        return {
            data: node.data,
            left: this._getNodeStructure(node.left),
            right: this._getNodeStructure(node.right)
        };
    }
}

// ============================================================================
// ARRAY/LINKED LIST - Customer Records
// ============================================================================

class CustomerArray {
    constructor(initialCapacity = 10) {
        this.elements = new Array(initialCapacity);
        this.capacity = initialCapacity;
        this.size = 0;
    }

    // O(n) - Insert customer at specific index
    insert(index, item) {
        if (index < 0 || index > this.size) {
            throw new Error("Invalid index");
        }

        if (this.size >= this.capacity) {
            this._resize();
        }

        // Shift elements to make room
        for (let i = this.size; i > index; i--) {
            this.elements[i] = this.elements[i - 1];
        }

        this.elements[index] = item;
        this.size++;
        return true;
    }

    // O(n) - Delete customer at specific index
    delete(index) {
        if (index < 0 || index >= this.size) {
            throw new Error("Invalid index");
        }

        const deletedItem = this.elements[index];

        // Shift elements to fill gap
        for (let i = index; i < this.size - 1; i++) {
            this.elements[i] = this.elements[i + 1];
        }

        this.elements[this.size - 1] = null;
        this.size--;
        return deletedItem;
    }

    // O(1) - Get customer at specific index
    get(index) {
        if (index < 0 || index >= this.size) {
            throw new Error("Invalid index");
        }
        return this.elements[index];
    }

    // O(1) - Set customer at specific index
    set(index, item) {
        if (index < 0 || index >= this.size) {
            throw new Error("Invalid index");
        }
        this.elements[index] = item;
        return true;
    }

    // O(n) - Search for customer
    search(customerId) {
        for (let i = 0; i < this.size; i++) {
            if (this.elements[i].customerId === customerId) {
                return i;
            }
        }
        return -1;
    }

    // Helper method to resize array
    _resize() {
        this.capacity *= 2;
        const newElements = new Array(this.capacity);
        for (let i = 0; i < this.size; i++) {
            newElements[i] = this.elements[i];
        }
        this.elements = newElements;
    }

    // Get all elements for visualization
    getAllElements() {
        return this.elements.slice(0, this.size);
    }
}

class LinkedList {
    constructor() {
        this.head = null;
        this.tail = null;
        this.size = 0;
    }

    // O(1) - Insert customer at beginning
    insertAtBeginning(item) {
        const newNode = new ListNode(item);
        newNode.next = this.head;
        this.head = newNode;
        
        if (this.tail === null) {
            this.tail = newNode;
        }
        
        this.size++;
        return true;
    }

    // O(1) - Insert customer at end
    insertAtEnd(item) {
        const newNode = new ListNode(item);
        
        if (this.tail === null) {
            this.head = newNode;
            this.tail = newNode;
        } else {
            this.tail.next = newNode;
            this.tail = newNode;
        }
        
        this.size++;
        return true;
    }

    // O(n) - Delete customer
    delete(customerId) {
        if (this.head === null) {
            return false;
        }

        if (this.head.data.customerId === customerId) {
            this.head = this.head.next;
            if (this.head === null) {
                this.tail = null;
            }
            this.size--;
            return true;
        }

        let current = this.head;
        while (current.next !== null) {
            if (current.next.data.customerId === customerId) {
                current.next = current.next.next;
                if (current.next === null) {
                    this.tail = current;
                }
                this.size--;
                return true;
            }
            current = current.next;
        }

        return false;
    }

    // O(n) - Search for customer
    search(customerId) {
        let current = this.head;
        while (current !== null) {
            if (current.data.customerId === customerId) {
                return current;
            }
            current = current.next;
        }
        return null;
    }

    // O(n) - Traverse all customers
    traverse() {
        const result = [];
        let current = this.head;
        while (current !== null) {
            result.push(current.data);
            current = current.next;
        }
        return result;
    }

    // Get all elements for visualization
    getAllElements() {
        return this.traverse();
    }
}

class ListNode {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

// ============================================================================
// GLOBAL INSTANCES
// ============================================================================

// Initialize global instances for the application
window.customerQueryStack = new Stack(50);
window.serviceQueue = new FIFOQueue();
window.priorityQueue = new PriorityQueue();
window.simCardTree = new BinarySearchTree();
window.customerArray = new CustomerArray(20);
window.customerList = new LinkedList();

// Sample data for demonstration
function initializeSampleData() {
    // Add sample customer queries to stack
    const sampleQueries = [
        { id: 1, customerName: "Ahmed Ali", queryType: "Billing Issue", timestamp: new Date(), status: "Pending" },
        { id: 2, customerName: "Fatima Hassan", queryType: "Network Problem", timestamp: new Date(), status: "In Progress" },
        { id: 3, customerName: "Mohammed Omar", queryType: "SIM Activation", timestamp: new Date(), status: "Resolved" }
    ];

    sampleQueries.forEach(query => {
        window.customerQueryStack.push(query);
    });

    // Add sample customers to queues
    const sampleCustomers = [
        { id: 1, name: "Aisha Khalil", serviceType: "Technical Support", priority: 1 },
        { id: 2, name: "Omar Farouk", serviceType: "Billing", priority: 2 },
        { id: 3, name: "Layla Ahmed", serviceType: "General Inquiry", priority: 3 }
    ];

    sampleCustomers.forEach(customer => {
        window.serviceQueue.enqueue(customer);
        window.priorityQueue.enqueue(customer, customer.priority);
    });

    // Add sample SIM cards to tree
    const sampleSIMCards = [
        { simNumber: "218912345678", customerName: "Ahmed Ali", activationDate: "2023-01-15", plan: "Premium", status: "Active" },
        { simNumber: "218912345679", customerName: "Fatima Hassan", activationDate: "2023-02-20", plan: "Basic", status: "Active" },
        { simNumber: "218912345680", customerName: "Mohammed Omar", activationDate: "2023-03-10", plan: "Premium", status: "Suspended" }
    ];

    sampleSIMCards.forEach(simCard => {
        window.simCardTree.insert(simCard);
    });

    // Add sample customer records to array and list
    const sampleCustomerRecords = [
        { customerId: "C001", name: "Ahmed Ali", phone: "+218912345678", email: "ahmed.ali@email.com", plan: "Premium" },
        { customerId: "C002", name: "Fatima Hassan", phone: "+218912345679", email: "fatima.hassan@email.com", plan: "Basic" },
        { customerId: "C003", name: "Mohammed Omar", phone: "+218912345680", email: "mohammed.omar@email.com", plan: "Premium" }
    ];

    sampleCustomerRecords.forEach(customer => {
        window.customerArray.insert(window.customerArray.size, customer);
        window.customerList.insertAtEnd(customer);
    });
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        Stack,
        FIFOQueue,
        PriorityQueue,
        BinarySearchTree,
        CustomerArray,
        LinkedList
    };
}

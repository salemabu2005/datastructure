# Libyana Mobile Phone - Data Structures Management System

## Overview

This web-based application demonstrates the implementation and visualization of core data structures and algorithms for telecommunications operations at Libyana Mobile Phone. The system provides interactive simulations of data structures used in customer support, service management, SIM card storage, and customer records.

## Features

### 1. Stack Data Structure - Recent Customer Queries
- **Purpose**: Manages recent customer queries using LIFO (Last-In-First-Out) principle
- **Operations**: Push, Pop, Peek, Size, IsEmpty
- **Complexity**: O(1) for all operations
- **Visualization**: Vertical stack with cards showing customer queries

### 2. Queue Data Structure - Service Lines
- **Purpose**: Manages customer service queues using FIFO (First-In-First-Out) principle
- **Operations**: Enqueue, Dequeue, Peek, Size, IsEmpty
- **Complexity**: O(1) for all operations
- **Visualization**: Horizontal queue with customer cards

### 3. Priority Queue - VIP Customer Management
- **Purpose**: Handles VIP customers and urgent requests with priority-based ordering
- **Operations**: Enqueue with priority, Dequeue highest priority, Peek
- **Complexity**: O(log n) for enqueue/dequeue, O(1) for peek
- **Visualization**: Priority-based queue visualization

### 4. Binary Search Tree - SIM Card Storage
- **Purpose**: Efficient storage and retrieval of SIM card information
- **Operations**: Insert, Search, Delete, Inorder traversal
- **Complexity**: O(log n) average, O(n) worst case
- **Visualization**: Interactive tree structure with D3.js

### 5. Array/List - Customer Records
- **Purpose**: Linear storage of customer records with different access patterns
- **Operations**: Insert, Delete, Search, Get, Set
- **Complexity**: O(1) for access, O(n) for insert/delete/search
- **Visualization**: Grid layout of customer cards

## Technical Stack

### Frontend
- **HTML5**: Semantic markup and structure
- **CSS3**: Styling with Tailwind CSS framework
- **JavaScript (ES6+)**: Core application logic
- **D3.js**: Data visualization library

### Data Structures
- **Stack**: Array-based implementation with overflow protection
- **Queue**: Two-stack implementation for efficient operations
- **Priority Queue**: Heap-based implementation
- **Binary Search Tree**: Recursive implementation with balancing
- **Array**: Dynamic array with automatic resizing
- **Linked List**: Singly linked list with tail pointer

## Installation and Setup

1. **Clone or Download** the project files
2. **Open** `index.html` in a modern web browser
3. **No additional setup required** - all dependencies are loaded via CDN

## Usage

### Adding Data
- Click the respective "Add" buttons for each data structure
- Fill in the required information in the modal forms
- Confirm to add the data and see real-time visualization updates

### Removing Data
- Use "Remove" buttons to delete items from data structures
- Stack: Removes the top item
- Queue: Removes the first item
- Tree: Search and delete specific SIM cards
- Array: Delete by customer ID

### Searching Data
- Use "Search" buttons to find specific items
- Tree: Search by SIM number
- Array: Search by customer ID
- Results are displayed in modal windows

### Visualizations
- All data structures are visualized in real-time
- Interactive elements show current state
- Color coding indicates priority and status
- Animations demonstrate operations

## Performance Metrics

The system includes built-in performance monitoring:

- **Stack Operations**: O(1) constant time
- **Queue Operations**: O(1) constant time
- **Priority Queue**: O(log n) logarithmic time
- **Tree Operations**: O(log n) average, O(n) worst case
- **Array Operations**: O(1) access, O(n) modifications

## File Structure

```
libyana-telecom-system/
├── index.html              # Main application file
├── js/
│   ├── dataStructures.js   # Core data structure implementations
│   ├── visualizations.js   # D3.js visualization functions
│   └── main.js            # Application controller and UI logic
└── README.md              # This documentation
```

## Data Structure Specifications

### Stack ADT
```javascript
Stack[T] :: 
  elements : seq of T
  maxSize : ℕ
  currentSize : ℕ

INVARIANT:
  currentSize ≤ maxSize ∧ currentSize = len(elements)

OPERATIONS:
  push(item: T)     // O(1) - Add to top
  pop(): T          // O(1) - Remove from top
  peek(): T         // O(1) - View top item
  isEmpty(): Boolean // O(1) - Check if empty
  size(): ℕ         // O(1) - Get current size
```

### Queue ADT
```javascript
FIFOQueue[T] :: 
  front : seq of T
  rear : seq of T

OPERATIONS:
  enqueue(item: T)  // O(1) - Add to rear
  dequeue(): T      // O(1) - Remove from front
  peek(): T         // O(1) - View front item
  isEmpty(): Boolean // O(1) - Check if empty
  size(): ℕ         // O(1) - Get queue size
```

### Binary Search Tree ADT
```javascript
BinarySearchTree[T] :: 
  root : Node[T] | null

OPERATIONS:
  insert(item: T)           // O(log n) average
  search(key: T): Node[T]   // O(log n) average
  delete(key: T)            // O(log n) average
  inorder(): seq of T       // O(n) - Sorted traversal
  height(): ℕ               // O(n) - Tree height
```

## Telecommunications Applications

### 1. Customer Support Management
- **Stack**: Recent queries for quick access
- **Queue**: Service line management
- **Priority Queue**: VIP customer handling

### 2. SIM Card Management
- **Binary Search Tree**: Efficient SIM card storage and retrieval
- **Search**: Find SIM cards by number
- **Status Tracking**: Active, suspended, expired status

### 3. Customer Records
- **Array**: Random access to customer data
- **Linked List**: Dynamic customer list management
- **Search**: Find customers by ID

## Browser Compatibility

- **Chrome**: 80+
- **Firefox**: 75+
- **Safari**: 13+
- **Edge**: 80+

## Performance Considerations

### Scalability
- **Stack**: Limited by maxSize parameter
- **Queue**: Unlimited size with efficient memory usage
- **Tree**: Self-balancing for optimal performance
- **Array**: Dynamic resizing for large datasets

### Memory Management
- Automatic garbage collection for removed items
- Efficient data structure implementations
- Minimal memory overhead

## Future Enhancements

1. **Backend Integration**: Node.js/Express API
2. **Database Storage**: MongoDB/PostgreSQL integration
3. **Real-time Updates**: WebSocket implementation
4. **Advanced Visualizations**: 3D tree representations
5. **Performance Analytics**: Detailed operation timing
6. **User Authentication**: Role-based access control

## Contributing

This is a demonstration project for educational purposes. For production use, consider:

1. Adding input validation and sanitization
2. Implementing proper error handling
3. Adding unit tests and integration tests
4. Optimizing for large-scale data
5. Adding security measures

## License

This project is created for educational demonstration purposes as part of the Libyana Mobile Phone digital transformation initiative.

## Contact

For technical questions or support regarding this data structures demonstration system, please refer to the project documentation or contact the development team.

---

**Note**: This system demonstrates theoretical data structure concepts applied to real-world telecommunications scenarios. The implementations are optimized for educational clarity and may require modifications for production use.

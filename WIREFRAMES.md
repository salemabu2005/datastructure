# Libyana Mobile Phone - UI Wireframes and Design Specifications

## 1. Stack Visualization - Recent Customer Queries

```
┌─────────────────────────────────────────────────────────────┐
│                    Recent Customer Queries (Stack)          │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│                    ┌─────────────────┐                     │
│                    │   [TOP]         │ ← Most Recent Query │
│                    │ Ahmed Ali       │                     │
│                    │ Billing Issue   │                     │
│                    │ Pending         │                     │
│                    └─────────────────┘                     │
│                                                             │
│                    ┌─────────────────┐                     │
│                    │ Fatima Hassan   │ ← Previous Query    │
│                    │ Network Problem │                     │
│                    │ In Progress     │                     │
│                    └─────────────────┘                     │
│                                                             │
│                    ┌─────────────────┐                     │
│                    │ Mohammed Omar   │ ← Older Query       │
│                    │ SIM Activation  │                     │
│                    │ Resolved        │                     │
│                    └─────────────────┘                     │
│                                                             │
│  [Add Query] [Remove Top] [View All]                       │
└─────────────────────────────────────────────────────────────┘
```

## 2. Queue Visualization - Service Lines

```
┌─────────────────────────────────────────────────────────────┐
│                    Service Lines (Queue)                    │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ─────────────────────────────────────────────────────────  │
│                                                             │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐           │
│  │ [FRONT] │ │         │ │         │ │         │           │
│  │ Aisha   │ │ Omar    │ │ Layla   │ │ ...     │           │
│  │ Tech    │ │ Billing │ │ General │ │         │           │
│  │ #1      │ │ #2      │ │ #3      │ │         │           │
│  └─────────┘ └─────────┘ └─────────┘ └─────────┘           │
│                                                             │
│  [Add Customer] [Serve Customer] [Add VIP]                 │
└─────────────────────────────────────────────────────────────┘
```

## 3. Binary Tree Visualization - SIM Card Storage

```
┌─────────────────────────────────────────────────────────────┐
│                    SIM Card Storage (Binary Tree)           │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│                                                             │
│                    ┌─────────────┐                         │
│                    │   5678      │ ← Root Node              │
│                    │ Ahmed Ali   │                         │
│                    │    ●        │ ← Status Indicator       │
│                    └─────────────┘                         │
│                           │                                │
│                    ┌──────┴──────┐                         │
│              ┌─────┴─┐    ┌─────┴─────┐                    │
│              │ 5679  │    │   5680    │                    │
│              │Fatima │    │ Mohammed  │                    │
│              │  ●    │    │    ●      │                    │
│              └───────┘    └───────────┘                    │
│                                                             │
│  [Add SIM] [Search SIM] [Delete SIM]                       │
└─────────────────────────────────────────────────────────────┘
```

## 4. Array/List Visualization - Customer Records

```
┌─────────────────────────────────────────────────────────────┐
│                    Customer Records (Array/List)            │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐           │
│  │ [0] C001    │ │ [1] C002    │ │ [2] C003    │           │
│  │ Ahmed Ali   │ │ Fatima H.   │ │ Mohammed O. │           │
│  │ +218912...  │ │ +218912...  │ │ +218912...  │           │
│  │ Premium     │ │ Basic       │ │ Premium     │           │
│  └─────────────┘ └─────────────┘ └─────────────┘           │
│                                                             │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐           │
│  │ [3] C004    │ │ [4] C005    │ │ [5] C006    │           │
│  │ Sara K.     │ │ Ali M.      │ │ Nour A.     │           │
│  │ +218912...  │ │ +218912...  │ │ +218912...  │           │
│  │ Enterprise  │ │ Basic       │ │ Premium     │           │
│  └─────────────┘ └─────────────┘ └─────────────┘           │
│                                                             │
│  [Add Customer] [Search] [Delete]                           │
└─────────────────────────────────────────────────────────────┘
```

## 5. Dashboard Overview

```
┌─────────────────────────────────────────────────────────────┐
│  Libyana Mobile Phone - Data Structures Management System   │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐           │
│  │ Recent  │ │ Service │ │ SIM     │ │ Customer│           │
│  │ Queries │ │ Queue   │ │ Cards   │ │ Records │           │
│  │    3    │ │    4    │ │    3    │ │    6    │           │
│  └─────────┘ └─────────┘ └─────────┘ └─────────┘           │
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │                    Performance Metrics                  │ │
│  │  Stack: O(1) | Queue: O(1) | Tree: O(log n) | Array: O(n) │ │
│  └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

## 6. Modal Dialog Design

```
┌─────────────────────────────────────────────────────────────┐
│                    Add Customer Query                       │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Customer Name: [_________________]                         │
│                                                             │
│  Query Type: [Billing Issue ▼]                             │
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │                    [Cancel] [Confirm]                   │ │
│  └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

## 7. Priority Queue Visualization

```
┌─────────────────────────────────────────────────────────────┐
│                    Priority Queue (VIP Management)          │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐           │
│  │ [HIGHEST]   │ │ Priority: 5 │ │ Priority: 3 │           │
│  │ VIP Customer│ │ Omar F.     │ │ Layla A.    │           │
│  │ Priority: 10│ │ Billing     │ │ General     │           │
│  └─────────────┘ └─────────────┘ └─────────────┘           │
│                                                             │
│  Priority-based ordering with heap implementation           │
└─────────────────────────────────────────────────────────────┘
```

## 8. Search Results Display

```
┌─────────────────────────────────────────────────────────────┐
│                    SIM Card Found                           │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  SIM Number:    218912345678                                │
│  Customer Name: Ahmed Ali                                   │
│  Activation:    2023-01-15                                  │
│  Plan:          Premium                                      │
│  Status:        [Active]                                     │
│                                                             │
│                    [Close]                                  │
└─────────────────────────────────────────────────────────────┘
```

## Design Principles

### 1. Visual Hierarchy
- **Color Coding**: Different colors for different data structures
- **Status Indicators**: Visual cues for item status
- **Priority Levels**: Clear indication of priority in queues

### 2. Interactive Elements
- **Hover Effects**: Cards highlight on mouse over
- **Click Actions**: Buttons trigger specific operations
- **Real-time Updates**: Visualizations update immediately

### 3. Responsive Design
- **Grid Layout**: Adapts to different screen sizes
- **Flexible Cards**: Resize based on content
- **Mobile Friendly**: Touch-friendly interface

### 4. User Experience
- **Intuitive Navigation**: Clear button labels and actions
- **Feedback System**: Notifications for all operations
- **Error Handling**: Graceful error messages

## Color Scheme

- **Stack (Blue)**: #3b82f6 - Recent queries
- **Queue (Green)**: #10b981 - Service lines
- **Tree (Purple)**: #8b5cf6 - SIM card storage
- **Array (Orange)**: #f59e0b - Customer records
- **Success**: #10b981 - Green for success messages
- **Error**: #ef4444 - Red for error messages
- **Warning**: #f59e0b - Yellow for warnings

## Accessibility Features

- **Keyboard Navigation**: All functions accessible via keyboard
- **Screen Reader Support**: Proper ARIA labels
- **High Contrast**: Clear visual distinction
- **Focus Indicators**: Visible focus states

## Animation Specifications

- **Stack Push/Pop**: Smooth vertical transitions
- **Queue Enqueue/Dequeue**: Horizontal sliding animations
- **Tree Operations**: Fade in/out effects
- **Modal Transitions**: Smooth opacity changes
- **Notification System**: Slide-in notifications

## Performance Considerations

- **Efficient Rendering**: Only update changed elements
- **Debounced Updates**: Prevent excessive re-renders
- **Memory Management**: Clean up event listeners
- **Optimized Animations**: Use CSS transforms for performance

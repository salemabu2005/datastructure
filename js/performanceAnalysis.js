// Performance Analysis and Big-O Benchmarking System
// Task 5: Performance Analysis, Big-O Benchmarking, and Evaluation
// Libyana Mobile Phone - Digital Transformation Project

/**
 * PERFORMANCE ANALYZER
 * Comprehensive performance analysis and benchmarking system
 * 
 * Features:
 * - Big-O notation theoretical analysis
 * - Empirical benchmarking with performance.now()
 * - Algorithm comparison with statistical analysis
 * - Memory usage monitoring
 * - UI responsiveness tracking
 * - Scalability analysis
 */

class PerformanceAnalyzer {
    constructor() {
        this.benchmarkResults = new Map();
        this.memorySnapshots = [];
        this.uiResponsivenessData = [];
        this.bigOAnalysis = new Map();
        this.initializeBigOAnalysis();
    }

    // Initialize Big-O theoretical analysis
    initializeBigOAnalysis() {
        this.bigOAnalysis.set('stack', {
            push: { time: 'O(1)', space: 'O(1)', description: 'Constant time insertion at top' },
            pop: { time: 'O(1)', space: 'O(1)', description: 'Constant time removal from top' },
            peek: { time: 'O(1)', space: 'O(1)', description: 'Constant time access to top element' },
            isEmpty: { time: 'O(1)', space: 'O(1)', description: 'Constant time size check' }
        });

        this.bigOAnalysis.set('queue', {
            enqueue: { time: 'O(1)', space: 'O(1)', description: 'Constant time insertion at rear' },
            dequeue: { time: 'O(1)', space: 'O(1)', description: 'Constant time removal from front' },
            peek: { time: 'O(1)', space: 'O(1)', description: 'Constant time access to front element' },
            size: { time: 'O(1)', space: 'O(1)', description: 'Constant time size check' }
        });

        this.bigOAnalysis.set('priority_queue', {
            enqueue: { time: 'O(log n)', space: 'O(1)', description: 'Logarithmic time heap insertion' },
            dequeue: { time: 'O(log n)', space: 'O(1)', description: 'Logarithmic time heap extraction' },
            peek: { time: 'O(1)', space: 'O(1)', description: 'Constant time access to min element' },
            size: { time: 'O(1)', space: 'O(1)', description: 'Constant time size check' }
        });

        this.bigOAnalysis.set('binary_tree', {
            insert: { time: 'O(log n)', space: 'O(1)', description: 'Logarithmic time balanced insertion' },
            search: { time: 'O(log n)', space: 'O(1)', description: 'Logarithmic time balanced search' },
            delete: { time: 'O(log n)', space: 'O(1)', description: 'Logarithmic time balanced deletion' },
            traversal: { time: 'O(n)', space: 'O(h)', description: 'Linear time, height space for recursion' }
        });

        this.bigOAnalysis.set('dynamic_array', {
            access: { time: 'O(1)', space: 'O(1)', description: 'Constant time random access' },
            insert: { time: 'O(n)', space: 'O(1)', description: 'Linear time for shifting elements' },
            delete: { time: 'O(n)', space: 'O(1)', description: 'Linear time for shifting elements' },
            search: { time: 'O(n)', space: 'O(1)', description: 'Linear time sequential search' }
        });

        this.bigOAnalysis.set('sorting', {
            bubbleSort: { time: 'O(n²)', space: 'O(1)', description: 'Quadratic time, constant space' },
            quickSort: { time: 'O(n log n)', space: 'O(log n)', description: 'Linearithmic time, logarithmic space' },
            mergeSort: { time: 'O(n log n)', space: 'O(n)', description: 'Linearithmic time, linear space' },
            heapSort: { time: 'O(n log n)', space: 'O(1)', description: 'Linearithmic time, constant space' }
        });

        this.bigOAnalysis.set('searching', {
            linearSearch: { time: 'O(n)', space: 'O(1)', description: 'Linear time, constant space' },
            binarySearch: { time: 'O(log n)', space: 'O(1)', description: 'Logarithmic time, constant space' },
            interpolationSearch: { time: 'O(log log n)', space: 'O(1)', description: 'Super-logarithmic time, constant space' }
        });

        this.bigOAnalysis.set('pathfinding', {
            bfs: { time: 'O(V + E)', space: 'O(V)', description: 'Linear time and space' },
            dijkstra: { time: 'O((V + E) log V)', space: 'O(V)', description: 'Linearithmic time, linear space' },
            astar: { time: 'O(b^d)', space: 'O(b^d)', description: 'Exponential time and space' }
        });
    }

    // Empirical benchmarking with performance.now()
    async benchmarkAlgorithm(algorithmName, algorithm, testData, iterations = 10) {
        const results = {
            algorithm: algorithmName,
            dataSize: testData.length,
            iterations: iterations,
            times: [],
            memoryUsage: [],
            averageTime: 0,
            medianTime: 0,
            minTime: Infinity,
            maxTime: 0,
            standardDeviation: 0,
            bigO: this.getBigOForAlgorithm(algorithmName)
        };

        // Warm-up runs to optimize JIT compilation
        for (let i = 0; i < 3; i++) {
            const warmupData = [...testData];
            await algorithm(warmupData);
        }

        // Actual benchmarking
        for (let i = 0; i < iterations; i++) {
            const testDataCopy = [...testData];
            const memoryBefore = this.getMemoryUsage();
            
            const startTime = performance.now();
            await algorithm(testDataCopy);
            const endTime = performance.now();
            
            const memoryAfter = this.getMemoryUsage();
            
            const executionTime = endTime - startTime;
            const memoryDelta = memoryAfter.usedJSHeapSize - memoryBefore.usedJSHeapSize;
            
            results.times.push(executionTime);
            results.memoryUsage.push(memoryDelta);
            
            results.minTime = Math.min(results.minTime, executionTime);
            results.maxTime = Math.max(results.maxTime, executionTime);
        }

        // Calculate statistics
        results.averageTime = results.times.reduce((a, b) => a + b, 0) / results.times.length;
        results.medianTime = this.calculateMedian(results.times);
        results.standardDeviation = this.calculateStandardDeviation(results.times, results.averageTime);

        this.benchmarkResults.set(algorithmName, results);
        return results;
    }

    // Compare sorting algorithms
    async compareSortingAlgorithms() {
        const sizes = [100, 500, 1000, 5000, 10000, 50000];
        const algorithms = [
            { name: 'Bubble Sort', func: this.bubbleSort.bind(this) },
            { name: 'Quick Sort', func: this.quickSort.bind(this) },
            { name: 'Merge Sort', func: this.mergeSort.bind(this) },
            { name: 'Heap Sort', func: this.heapSort.bind(this) }
        ];

        const comparisonResults = {
            sizes: sizes,
            algorithms: algorithms.map(alg => alg.name),
            results: new Map()
        };

        for (const size of sizes) {
            const testData = this.generateRandomArray(size);
            
            for (const algorithm of algorithms) {
                const result = await this.benchmarkAlgorithm(
                    algorithm.name,
                    algorithm.func,
                    testData,
                    5 // Fewer iterations for large datasets
                );
                
                if (!comparisonResults.results.has(algorithm.name)) {
                    comparisonResults.results.set(algorithm.name, []);
                }
                comparisonResults.results.get(algorithm.name).push({
                    size: size,
                    averageTime: result.averageTime,
                    memoryUsage: result.memoryUsage.reduce((a, b) => a + b, 0) / result.memoryUsage.length
                });
            }
        }

        return comparisonResults;
    }

    // Compare searching algorithms
    async compareSearchingAlgorithms() {
        const sizes = [100, 1000, 10000, 100000, 1000000];
        const algorithms = [
            { name: 'Linear Search', func: this.linearSearch.bind(this) },
            { name: 'Binary Search', func: this.binarySearch.bind(this) },
            { name: 'Interpolation Search', func: this.interpolationSearch.bind(this) }
        ];

        const comparisonResults = {
            sizes: sizes,
            algorithms: algorithms.map(alg => alg.name),
            results: new Map()
        };

        for (const size of sizes) {
            const sortedData = this.generateSortedArray(size);
            const target = sortedData[Math.floor(Math.random() * size)];
            
            for (const algorithm of algorithms) {
                const result = await this.benchmarkAlgorithm(
                    algorithm.name,
                    (data) => algorithm.func(data, target),
                    sortedData,
                    100 // More iterations for searching
                );
                
                if (!comparisonResults.results.has(algorithm.name)) {
                    comparisonResults.results.set(algorithm.name, []);
                }
                comparisonResults.results.get(algorithm.name).push({
                    size: size,
                    averageTime: result.averageTime,
                    memoryUsage: result.memoryUsage.reduce((a, b) => a + b, 0) / result.memoryUsage.length
                });
            }
        }

        return comparisonResults;
    }

    // Analyze data structure trade-offs
    analyzeDataStructureTradeoffs() {
        const tradeoffs = {
            stack: {
                advantages: [
                    'O(1) push/pop operations',
                    'Simple implementation',
                    'Memory efficient',
                    'LIFO behavior useful for undo operations'
                ],
                disadvantages: [
                    'Limited access (only top element)',
                    'No random access',
                      'Fixed size in array implementation'
                ],
                useCases: [
                    'Function call stack',
                    'Expression evaluation',
                    'Undo operations',
                    'Browser history'
                ],
                memoryEfficiency: 'High - O(1) space per operation',
                scalability: 'Good for LIFO operations, poor for random access'
            },
            queue: {
                advantages: [
                    'O(1) enqueue/dequeue operations',
                    'FIFO behavior',
                    'Fair processing order',
                    'Simple implementation'
                ],
                disadvantages: [
                    'Limited access (only front/rear)',
                    'No random access',
                    'Fixed size in array implementation'
                ],
                useCases: [
                    'Task scheduling',
                    'Breadth-first search',
                    'Print job queue',
                    'Customer service queue'
                ],
                memoryEfficiency: 'High - O(1) space per operation',
                scalability: 'Good for FIFO operations, poor for random access'
            },
            priorityQueue: {
                advantages: [
                    'O(log n) insertion/extraction',
                    'Priority-based ordering',
                    'Efficient for scheduling',
                    'Heap property maintained'
                ],
                disadvantages: [
                    'More complex than simple queue',
                    'O(log n) operations vs O(1)',
                    'Additional memory for heap structure'
                ],
                useCases: [
                    'Task scheduling with priorities',
                    'Dijkstra\'s algorithm',
                    'Event simulation',
                    'Huffman coding'
                ],
                memoryEfficiency: 'Medium - O(log n) space per operation',
                scalability: 'Good for priority-based operations'
            },
            binaryTree: {
                advantages: [
                    'O(log n) search/insert/delete',
                    'Sorted order maintained',
                    'Efficient for range queries',
                    'Memory efficient'
                ],
                disadvantages: [
                    'Can become unbalanced',
                    'O(n) worst case if unbalanced',
                    'No random access',
                    'Complex deletion in some cases'
                ],
                useCases: [
                    'Database indexing',
                    'Symbol tables',
                    'Expression trees',
                    'File system organization'
                ],
                memoryEfficiency: 'High - O(log n) space for balanced tree',
                scalability: 'Excellent for balanced trees, poor for unbalanced'
            },
            dynamicArray: {
                advantages: [
                    'O(1) random access',
                    'Cache-friendly',
                    'Simple implementation',
                    'Good for sequential access'
                ],
                disadvantages: [
                    'O(n) insertion/deletion in middle',
                    'Memory reallocation overhead',
                    'Fixed size in some implementations'
                ],
                useCases: [
                    'General-purpose storage',
                    'Matrix operations',
                    'Image processing',
                    'Numerical computations'
                ],
                memoryEfficiency: 'Medium - O(n) space, reallocation overhead',
                scalability: 'Good for sequential access, poor for frequent insertions'
            }
        };

        return tradeoffs;
    }

    // Memory efficiency analysis
    analyzeMemoryEfficiency() {
        const memoryAnalysis = {
            dataStructures: {
                stack: {
                    spaceComplexity: 'O(n)',
                    overhead: 'Minimal - only array/pointer overhead',
                    fragmentation: 'Low - contiguous memory',
                    gcPressure: 'Low - simple structure'
                },
                queue: {
                    spaceComplexity: 'O(n)',
                    overhead: 'Minimal - only array/pointer overhead',
                    fragmentation: 'Low - contiguous memory',
                    gcPressure: 'Low - simple structure'
                },
                priorityQueue: {
                    spaceComplexity: 'O(n)',
                    overhead: 'Medium - heap structure overhead',
                    fragmentation: 'Medium - tree structure',
                    gcPressure: 'Medium - tree nodes'
                },
                binaryTree: {
                    spaceComplexity: 'O(n)',
                    overhead: 'Medium - node structure overhead',
                    fragmentation: 'High - scattered memory',
                    gcPressure: 'High - many small objects'
                },
                dynamicArray: {
                    spaceComplexity: 'O(n)',
                    overhead: 'Low - only array overhead',
                    fragmentation: 'Low - contiguous memory',
                    gcPressure: 'Medium - reallocation creates garbage'
                }
            },
            algorithms: {
                sorting: {
                    bubbleSort: 'O(1) space - in-place sorting',
                    quickSort: 'O(log n) space - recursion stack',
                    mergeSort: 'O(n) space - temporary arrays',
                    heapSort: 'O(1) space - in-place sorting'
                },
                searching: {
                    linearSearch: 'O(1) space - no additional storage',
                    binarySearch: 'O(1) space - iterative, O(log n) space - recursive',
                    interpolationSearch: 'O(1) space - no additional storage'
                }
            }
        };

        return memoryAnalysis;
    }

    // UI responsiveness analysis
    analyzeUIResponsiveness() {
        const responsivenessAnalysis = {
            criticalOperations: {
                threshold: 16.67, // 60 FPS = 16.67ms per frame
                operations: {
                    'Stack Push/Pop': { time: '< 1ms', impact: 'Minimal' },
                    'Queue Enqueue/Dequeue': { time: '< 1ms', impact: 'Minimal' },
                    'Tree Search': { time: '1-5ms', impact: 'Low' },
                    'Array Sort (1000 elements)': { time: '5-20ms', impact: 'Medium' },
                    'Array Sort (10000 elements)': { time: '50-200ms', impact: 'High' },
                    'Graph Pathfinding': { time: '10-100ms', impact: 'Medium' }
                }
            },
            recommendations: {
                'Immediate Operations': 'Stack, Queue, Priority Queue operations',
                'Background Processing': 'Large array sorting, complex pathfinding',
                'Progressive Loading': 'Large dataset visualization',
                'Animation Throttling': 'Limit animation updates to 60 FPS'
            },
            performanceOptimizations: [
                'Use Web Workers for heavy computations',
                'Implement progressive loading for large datasets',
                'Throttle UI updates during animations',
                'Use requestAnimationFrame for smooth animations',
                'Implement virtual scrolling for large lists'
            ]
        };

        return responsivenessAnalysis;
    }

    // Scalability analysis
    analyzeScalability() {
        const scalabilityAnalysis = {
            dataStructureScalability: {
                stack: {
                    '1K elements': 'Excellent',
                    '10K elements': 'Excellent',
                    '100K elements': 'Good',
                    '1M elements': 'Good',
                    '10M elements': 'Fair'
                },
                queue: {
                    '1K elements': 'Excellent',
                    '10K elements': 'Excellent',
                    '100K elements': 'Good',
                    '1M elements': 'Good',
                    '10M elements': 'Fair'
                },
                priorityQueue: {
                    '1K elements': 'Excellent',
                    '10K elements': 'Good',
                    '100K elements': 'Good',
                    '1M elements': 'Fair',
                    '10M elements': 'Poor'
                },
                binaryTree: {
                    '1K elements': 'Excellent',
                    '10K elements': 'Good',
                    '100K elements': 'Good',
                    '1M elements': 'Fair',
                    '10M elements': 'Poor'
                },
                dynamicArray: {
                    '1K elements': 'Excellent',
                    '10K elements': 'Excellent',
                    '100K elements': 'Good',
                    '1M elements': 'Fair',
                    '10M elements': 'Poor'
                }
            },
            algorithmScalability: {
                bubbleSort: {
                    '1K elements': 'Good',
                    '10K elements': 'Poor',
                    '100K elements': 'Very Poor',
                    '1M elements': 'Unusable'
                },
                quickSort: {
                    '1K elements': 'Excellent',
                    '10K elements': 'Excellent',
                    '100K elements': 'Good',
                    '1M elements': 'Good',
                    '10M elements': 'Fair'
                },
                mergeSort: {
                    '1K elements': 'Excellent',
                    '10K elements': 'Excellent',
                    '100K elements': 'Good',
                    '1M elements': 'Good',
                    '10M elements': 'Fair'
                },
                linearSearch: {
                    '1K elements': 'Good',
                    '10K elements': 'Fair',
                    '100K elements': 'Poor',
                    '1M elements': 'Very Poor'
                },
                binarySearch: {
                    '1K elements': 'Excellent',
                    '10K elements': 'Excellent',
                    '100K elements': 'Excellent',
                    '1M elements': 'Excellent',
                    '10M elements': 'Good'
                }
            }
        };

        return scalabilityAnalysis;
    }

    // Utility methods
    getMemoryUsage() {
        if (performance.memory) {
            return {
                usedJSHeapSize: performance.memory.usedJSHeapSize,
                totalJSHeapSize: performance.memory.totalJSHeapSize,
                jsHeapSizeLimit: performance.memory.jsHeapSizeLimit
            };
        }
        return { usedJSHeapSize: 0, totalJSHeapSize: 0, jsHeapSizeLimit: 0 };
    }

    getBigOForAlgorithm(algorithmName) {
        for (const [category, algorithms] of this.bigOAnalysis) {
            if (algorithms[algorithmName.toLowerCase().replace(/\s+/g, '_')]) {
                return algorithms[algorithmName.toLowerCase().replace(/\s+/g, '_')];
            }
        }
        return { time: 'Unknown', space: 'Unknown', description: 'Unknown complexity' };
    }

    calculateMedian(numbers) {
        const sorted = [...numbers].sort((a, b) => a - b);
        const mid = Math.floor(sorted.length / 2);
        return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
    }

    calculateStandardDeviation(numbers, mean) {
        const variance = numbers.reduce((acc, num) => acc + Math.pow(num - mean, 2), 0) / numbers.length;
        return Math.sqrt(variance);
    }

    generateRandomArray(size) {
        return Array.from({ length: size }, () => Math.floor(Math.random() * 10000));
    }

    generateSortedArray(size) {
        return Array.from({ length: size }, (_, i) => i);
    }

    // Algorithm implementations for benchmarking
    async bubbleSort(arr) {
        const n = arr.length;
        for (let i = 0; i < n - 1; i++) {
            for (let j = 0; j < n - i - 1; j++) {
                if (arr[j] > arr[j + 1]) {
                    [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                }
            }
        }
        return arr;
    }

    async quickSort(arr) {
        if (arr.length <= 1) return arr;
        
        const pivot = arr[Math.floor(arr.length / 2)];
        const left = arr.filter(x => x < pivot);
        const middle = arr.filter(x => x === pivot);
        const right = arr.filter(x => x > pivot);
        
        return [...await this.quickSort(left), ...middle, ...await this.quickSort(right)];
    }

    async mergeSort(arr) {
        if (arr.length <= 1) return arr;
        
        const mid = Math.floor(arr.length / 2);
        const left = await this.mergeSort(arr.slice(0, mid));
        const right = await this.mergeSort(arr.slice(mid));
        
        return this.merge(left, right);
    }

    merge(left, right) {
        const result = [];
        let i = 0, j = 0;
        
        while (i < left.length && j < right.length) {
            if (left[i] <= right[j]) {
                result.push(left[i++]);
            } else {
                result.push(right[j++]);
            }
        }
        
        return result.concat(left.slice(i)).concat(right.slice(j));
    }

    async heapSort(arr) {
        const n = arr.length;
        
        // Build heap
        for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
            this.heapify(arr, n, i);
        }
        
        // Extract elements from heap
        for (let i = n - 1; i > 0; i--) {
            [arr[0], arr[i]] = [arr[i], arr[0]];
            this.heapify(arr, i, 0);
        }
        
        return arr;
    }

    heapify(arr, n, i) {
        let largest = i;
        const left = 2 * i + 1;
        const right = 2 * i + 2;
        
        if (left < n && arr[left] > arr[largest]) {
            largest = left;
        }
        
        if (right < n && arr[right] > arr[largest]) {
            largest = right;
        }
        
        if (largest !== i) {
            [arr[i], arr[largest]] = [arr[largest], arr[i]];
            this.heapify(arr, n, largest);
        }
    }

    linearSearch(arr, target) {
        for (let i = 0; i < arr.length; i++) {
            if (arr[i] === target) {
                return i;
            }
        }
        return -1;
    }

    binarySearch(arr, target) {
        let left = 0;
        let right = arr.length - 1;
        
        while (left <= right) {
            const mid = Math.floor((left + right) / 2);
            
            if (arr[mid] === target) {
                return mid;
            } else if (arr[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        
        return -1;
    }

    interpolationSearch(arr, target) {
        let left = 0;
        let right = arr.length - 1;
        
        while (left <= right && target >= arr[left] && target <= arr[right]) {
            const pos = left + Math.floor(((target - arr[left]) * (right - left)) / (arr[right] - arr[left]));
            
            if (arr[pos] === target) {
                return pos;
            } else if (arr[pos] < target) {
                left = pos + 1;
            } else {
                right = pos - 1;
            }
        }
        
        return -1;
    }
}

// Initialize global performance analyzer
window.performanceAnalyzer = new PerformanceAnalyzer();

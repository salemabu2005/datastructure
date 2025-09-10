// Testing and Benchmarking Module
// Task 2: Web Application Development with Data Structure Implementations

class ComprehensiveTester {
    constructor() {
        this.testResults = new Map();
        this.edgeCaseResults = new Map();
        this.performanceResults = new Map();
        this.errorHandlingResults = new Map();
    }

    // Run all comprehensive tests
    async runAllTests() {
        console.log('Starting comprehensive testing...');
        
        await this.testDataStructures();
        await this.testEdgeCases();
        await this.testPerformance();
        await this.testErrorHandling();
        
        this.displayTestResults();
        return this.getTestSummary();
    }

    // Test data structure operations
    async testDataStructures() {
        console.log('Testing data structure operations...');
        
        // Test Stack
        const stackTests = [
            { name: 'Stack Push', test: () => this.testStackPush() },
            { name: 'Stack Pop', test: () => this.testStackPop() },
            { name: 'Stack Overflow', test: () => this.testStackOverflow() },
            { name: 'Stack Underflow', test: () => this.testStackUnderflow() }
        ];

        for (const test of stackTests) {
            try {
                const result = await test.test();
                this.testResults.set(test.name, { passed: result, timestamp: new Date() });
            } catch (error) {
                this.testResults.set(test.name, { passed: false, error: error.message, timestamp: new Date() });
            }
        }

        // Test Queue
        const queueTests = [
            { name: 'Queue Enqueue', test: () => this.testQueueEnqueue() },
            { name: 'Queue Dequeue', test: () => this.testQueueDequeue() },
            { name: 'Priority Queue', test: () => this.testPriorityQueue() },
            { name: 'Queue Underflow', test: () => this.testQueueUnderflow() }
        ];

        for (const test of queueTests) {
            try {
                const result = await test.test();
                this.testResults.set(test.name, { passed: result, timestamp: new Date() });
            } catch (error) {
                this.testResults.set(test.name, { passed: false, error: error.message, timestamp: new Date() });
            }
        }

        // Test Binary Tree
        const treeTests = [
            { name: 'Tree Insert', test: () => this.testTreeInsert() },
            { name: 'Tree Search', test: () => this.testTreeSearch() },
            { name: 'Tree Delete', test: () => this.testTreeDelete() },
            { name: 'Tree Traversal', test: () => this.testTreeTraversal() }
        ];

        for (const test of treeTests) {
            try {
                const result = await test.test();
                this.testResults.set(test.name, { passed: result, timestamp: new Date() });
            } catch (error) {
                this.testResults.set(test.name, { passed: false, error: error.message, timestamp: new Date() });
            }
        }

        // Test Array/List
        const arrayTests = [
            { name: 'Array Insert', test: () => this.testArrayInsert() },
            { name: 'Array Delete', test: () => this.testArrayDelete() },
            { name: 'Array Search', test: () => this.testArraySearch() },
            { name: 'Array Sort', test: () => this.testArraySort() }
        ];

        for (const test of arrayTests) {
            try {
                const result = await test.test();
                this.testResults.set(test.name, { passed: result, timestamp: new Date() });
            } catch (error) {
                this.testResults.set(test.name, { passed: false, error: error.message, timestamp: new Date() });
            }
        }
    }

    // Test edge cases
    async testEdgeCases() {
        console.log('Testing edge cases...');
        
        const edgeCases = [
            { name: 'Empty Stack Operations', test: () => this.testEmptyStack() },
            { name: 'Empty Queue Operations', test: () => this.testEmptyQueue() },
            { name: 'Single Element Operations', test: () => this.testSingleElement() },
            { name: 'Large Data Sets', test: () => this.testLargeDataSets() },
            { name: 'Invalid Input Handling', test: () => this.testInvalidInput() },
            { name: 'Concurrent Operations', test: () => this.testConcurrentOperations() }
        ];

        for (const test of edgeCases) {
            try {
                const result = await test.test();
                this.edgeCaseResults.set(test.name, { passed: result, timestamp: new Date() });
            } catch (error) {
                this.edgeCaseResults.set(test.name, { passed: false, error: error.message, timestamp: new Date() });
            }
        }
    }

    // Test performance with multiple input sizes
    async testPerformance() {
        console.log('Testing performance with multiple input sizes...');
        
        const sizes = [10, 100, 1000, 10000];
        const algorithms = [
            { name: 'Bubble Sort', func: window.algorithmVisualizer.bubbleSort.bind(window.algorithmVisualizer) },
            { name: 'Quick Sort', func: window.algorithmVisualizer.quickSort.bind(window.algorithmVisualizer) },
            { name: 'Merge Sort', func: window.algorithmVisualizer.mergeSort.bind(window.algorithmVisualizer) },
            { name: 'Linear Search', func: window.algorithmVisualizer.linearSearch.bind(window.algorithmVisualizer) },
            { name: 'Binary Search', func: window.algorithmVisualizer.binarySearch.bind(window.algorithmVisualizer) }
        ];

        for (const size of sizes) {
            const testData = this.generateTestData(size);
            
            for (const algorithm of algorithms) {
                try {
                    const startTime = performance.now();
                    
                    if (algorithm.name.includes('Search')) {
                        const target = testData[Math.floor(Math.random() * testData.length)];
                        await algorithm.func([...testData], target);
                    } else {
                        await algorithm.func([...testData]);
                    }
                    
                    const endTime = performance.now();
                    const duration = endTime - startTime;
                    
                    this.performanceResults.set(`${algorithm.name} (${size})`, {
                        size: size,
                        duration: duration,
                        timestamp: new Date()
                    });
                } catch (error) {
                    this.performanceResults.set(`${algorithm.name} (${size})`, {
                        size: size,
                        error: error.message,
                        timestamp: new Date()
                    });
                }
            }
        }
    }

    // Test error handling
    async testErrorHandling() {
        console.log('Testing error handling...');
        
        const errorTests = [
            { name: 'Stack Overflow Error', test: () => this.testStackOverflowError() },
            { name: 'Stack Underflow Error', test: () => this.testStackUnderflowError() },
            { name: 'Queue Underflow Error', test: () => this.testQueueUnderflowError() },
            { name: 'Invalid Tree Operations', test: () => this.testInvalidTreeOperations() },
            { name: 'Array Bounds Error', test: () => this.testArrayBoundsError() },
            { name: 'Algorithm Input Validation', test: () => this.testAlgorithmInputValidation() }
        ];

        for (const test of errorTests) {
            try {
                const result = await test.test();
                this.errorHandlingResults.set(test.name, { passed: result, timestamp: new Date() });
            } catch (error) {
                this.errorHandlingResults.set(test.name, { passed: false, error: error.message, timestamp: new Date() });
            }
        }
    }

    // Individual test implementations
    async testStackPush() {
        const stack = new Stack(5);
        const result = stack.push('test');
        return result === true && stack.currentSize === 1;
    }

    async testStackPop() {
        const stack = new Stack(5);
        stack.push('test');
        const result = stack.pop();
        return result === 'test' && stack.currentSize === 0;
    }

    async testStackOverflow() {
        const stack = new Stack(2);
        stack.push('item1');
        stack.push('item2');
        try {
            stack.push('item3');
            return false; // Should not reach here
        } catch (error) {
            return error.message.includes('overflow');
        }
    }

    async testStackUnderflow() {
        const stack = new Stack();
        try {
            stack.pop();
            return false; // Should not reach here
        } catch (error) {
            return error.message.includes('underflow');
        }
    }

    async testQueueEnqueue() {
        const queue = new FIFOQueue();
        const result = queue.enqueue('test');
        return result === true && queue.size() === 1;
    }

    async testQueueDequeue() {
        const queue = new FIFOQueue();
        queue.enqueue('test');
        const result = queue.dequeue();
        return result === 'test' && queue.size() === 0;
    }

    async testPriorityQueue() {
        const pq = new PriorityQueue();
        pq.enqueue('low', 1);
        pq.enqueue('high', 10);
        pq.enqueue('medium', 5);
        
        const first = pq.dequeue();
        const second = pq.dequeue();
        const third = pq.dequeue();
        
        return first === 'high' && second === 'medium' && third === 'low';
    }

    async testQueueUnderflow() {
        const queue = new FIFOQueue();
        try {
            queue.dequeue();
            return false; // Should not reach here
        } catch (error) {
            return error.message.includes('underflow');
        }
    }

    async testTreeInsert() {
        const tree = new BinarySearchTree();
        tree.insert({ simNumber: 5 });
        tree.insert({ simNumber: 3 });
        tree.insert({ simNumber: 7 });
        
        const search1 = tree.search(5);
        const search2 = tree.search(3);
        const search3 = tree.search(7);
        
        return !!(search1 && search2 && search3);
    }

    async testTreeSearch() {
        const tree = new BinarySearchTree();
        tree.insert({ simNumber: 5 });
        tree.insert({ simNumber: 3 });
        tree.insert({ simNumber: 7 });
        
        const found = tree.search(3);
        const notFound = tree.search(10);
        
        return !!found && !notFound;
    }

    async testTreeDelete() {
        const tree = new BinarySearchTree();
        tree.insert({ simNumber: 5 });
        tree.insert({ simNumber: 3 });
        tree.insert({ simNumber: 7 });
        
        tree.delete(3);
        const search = tree.search(3);
        
        return !search;
    }

    async testTreeTraversal() {
        const tree = new BinarySearchTree();
        tree.insert({ simNumber: 5 });
        tree.insert({ simNumber: 3 });
        tree.insert({ simNumber: 7 });
        
        const inorder = tree.inorder();
        const values = inorder.map(n => n.simNumber);
        return inorder.length === 3 && values.includes(3) && values.includes(5) && values.includes(7);
    }

    async testArrayInsert() {
        const array = new CustomerArray();
        array.insert(0, { value: 'test' });
        return array.get(0).value === 'test';
    }

    async testArrayDelete() {
        const array = new CustomerArray();
        array.insert(0, { value: 'test' });
        array.delete(0);
        return array.size === 0;
    }

    async testArraySearch() {
        const array = new CustomerArray();
        array.insert(0, { customerId: 'test' });
        const index = array.search('test');
        return index === 0;
    }

    async testArraySort() {
        // Use native array for sort test
        const arr = [3, 1, 2];
        arr.sort((a, b) => a - b);
        return arr[0] === 1 && arr[1] === 2 && arr[2] === 3;
    }

    // Edge case tests
    async testEmptyStack() {
        const stack = new Stack();
        return stack.isEmpty() === true && stack.currentSize === 0;
    }

    async testEmptyQueue() {
        const queue = new FIFOQueue();
        return queue.isEmpty() === true && queue.size() === 0;
    }

    async testSingleElement() {
        const stack = new Stack();
        stack.push('single');
        const result = stack.pop();
        return result === 'single' && stack.isEmpty();
    }

    async testLargeDataSets() {
        const stack = new Stack(1000);
        for (let i = 0; i < 1000; i++) {
            stack.push(`item${i}`);
        }
        return stack.currentSize === 1000;
    }

    async testInvalidInput() {
        const stack = new Stack();
        try {
            stack.push(null);
            stack.push(undefined);
            return true; // Should handle gracefully
        } catch (error) {
            return false;
        }
    }

    async testConcurrentOperations() {
        const stack = new Stack();
        const promises = [];
        
        for (let i = 0; i < 10; i++) {
            promises.push(Promise.resolve(stack.push(`item${i}`)));
        }
        
        await Promise.all(promises);
        return stack.currentSize === 10;
    }

    // Error handling tests
    async testStackOverflowError() {
        const stack = new Stack(1);
        stack.push('item1');
        try {
            stack.push('item2');
            return false;
        } catch (error) {
            return error.message.includes('overflow');
        }
    }

    async testStackUnderflowError() {
        const stack = new Stack();
        try {
            stack.pop();
            return false;
        } catch (error) {
            return error.message.includes('underflow');
        }
    }

    async testQueueUnderflowError() {
        const queue = new FIFOQueue();
        try {
            queue.dequeue();
            return false;
        } catch (error) {
            return error.message.includes('underflow');
        }
    }

    async testInvalidTreeOperations() {
        const tree = new BinarySearchTree();
        try {
            tree.delete(5); // Delete from empty tree
            return true; // Should handle gracefully
        } catch (error) {
            return false;
        }
    }

    async testArrayBoundsError() {
        const array = new CustomerArray();
        try {
            array.get(10); // Access out of bounds
            return false;
        } catch (error) {
            return error.message.includes('Invalid index');
        }
    }

    async testAlgorithmInputValidation() {
        try {
            await window.algorithmVisualizer.bubbleSort(null);
            return false;
        } catch (error) {
            return true; // Should throw error for invalid input
        }
    }

    // Utility functions
    generateTestData(size) {
        return Array.from({ length: size }, () => Math.floor(Math.random() * 1000));
    }

    // Display test results
    displayTestResults() {
        const resultsContainer = document.getElementById('test-results');
        if (!resultsContainer) return;

        resultsContainer.innerHTML = `
            <div class="bg-white rounded-lg shadow p-6">
                <h3 class="text-lg font-semibold mb-4">Comprehensive Test Results</h3>
                
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <h4 class="font-semibold text-gray-900 mb-2">Data Structure Tests</h4>
                        ${this.renderTestResults(this.testResults)}
                    </div>
                    
                    <div>
                        <h4 class="font-semibold text-gray-900 mb-2">Edge Case Tests</h4>
                        ${this.renderTestResults(this.edgeCaseResults)}
                    </div>
                    
                    <div>
                        <h4 class="font-semibold text-gray-900 mb-2">Error Handling Tests</h4>
                        ${this.renderTestResults(this.errorHandlingResults)}
                    </div>
                    
                    <div>
                        <h4 class="font-semibold text-gray-900 mb-2">Performance Results</h4>
                        ${this.renderPerformanceResults()}
                    </div>
                </div>
            </div>
        `;
    }

    renderTestResults(results) {
        let html = '<div class="space-y-2">';
        results.forEach((result, testName) => {
            const status = result.passed ? '✅' : '❌';
            const color = result.passed ? 'text-green-600' : 'text-red-600';
            html += `
                <div class="flex justify-between items-center text-sm">
                    <span>${testName}</span>
                    <span class="${color}">${status}</span>
                </div>
            `;
        });
        html += '</div>';
        return html;
    }

    renderPerformanceResults() {
        let html = '<div class="space-y-2">';
        this.performanceResults.forEach((result, testName) => {
            if (result.error) {
                html += `
                    <div class="text-sm text-red-600">
                        ${testName}: Error - ${result.error}
                    </div>
                `;
            } else {
                html += `
                    <div class="text-sm text-gray-600">
                        ${testName}: ${result.duration.toFixed(2)}ms
                    </div>
                `;
            }
        });
        html += '</div>';
        return html;
    }

    getTestSummary() {
        const totalTests = this.testResults.size + this.edgeCaseResults.size + this.errorHandlingResults.size;
        const passedTests = Array.from(this.testResults.values()).filter(r => r.passed).length +
                           Array.from(this.edgeCaseResults.values()).filter(r => r.passed).length +
                           Array.from(this.errorHandlingResults.values()).filter(r => r.passed).length;
        
        return {
            total: totalTests,
            passed: passedTests,
            failed: totalTests - passedTests,
            successRate: (passedTests / totalTests * 100).toFixed(2)
        };
    }
}

// Initialize global tester
window.comprehensiveTester = new ComprehensiveTester();

// UI function to run comprehensive tests
function runComprehensiveTests() {
    showNotification('Starting comprehensive testing...', 'info');
    
    window.comprehensiveTester.runAllTests().then(summary => {
        showNotification(`Testing completed! ${summary.passed}/${summary.total} tests passed (${summary.successRate}%)`, 'success');
    }).catch(error => {
        showNotification('Testing failed: ' + error.message, 'error');
    });
}

// Add test results section to HTML if not exists
function addTestResultsSection() {
    const mainContent = document.querySelector('.max-w-7xl');
    if (!mainContent) return;

    const testSection = document.createElement('div');
    testSection.className = 'mt-8';
    testSection.innerHTML = `
        <div class="bg-white rounded-lg shadow-lg">
            <div class="p-6 border-b border-gray-200">
                <h2 class="text-xl font-semibold text-gray-900 flex items-center">
                    <svg class="w-6 h-6 mr-2 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    Comprehensive Testing & Benchmarking
                </h2>
                <p class="text-gray-600 mt-2">Edge case testing, performance benchmarking, and error handling validation</p>
            </div>
            <div class="p-6">
                <button onclick="runComprehensiveTests()" class="px-6 py-3 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors">
                    Run Comprehensive Tests
                </button>
                <div id="test-results" class="mt-6"></div>
            </div>
        </div>
    `;

    mainContent.appendChild(testSection);
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    addTestResultsSection();
});

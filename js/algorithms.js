// Algorithms Module - Sorting and Searching Implementations
// Task 2: Web Application Development with Data Structure Implementations

class AlgorithmVisualizer {
    constructor() {
        this.animationSpeed = 100;
        this.isRunning = false;
        this.currentAlgorithm = null;
    }

    // Utility function for animation delays
    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    // Highlight elements during algorithm execution
    highlightElements(indices, color = '#ff6b6b') {
        indices.forEach(index => {
            const element = document.querySelector(`[data-index="${index}"]`);
            if (element) {
                element.style.backgroundColor = color;
                element.style.transform = 'scale(1.1)';
            }
        });
    }

    // Reset element highlighting
    resetHighlighting() {
        document.querySelectorAll('[data-index]').forEach(element => {
            element.style.backgroundColor = '';
            element.style.transform = '';
        });
    }

    // Update visualization with current array state
    updateVisualization(arr, containerId = 'algorithm-visualization') {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = '';
        const width = container.clientWidth;
        const height = 200;
        const barWidth = Math.max(20, (width - 40) / arr.length);

        const svg = d3.select(container)
            .append('svg')
            .attr('width', width)
            .attr('height', height);

        const maxValue = Math.max(...arr);
        const scale = (height - 40) / maxValue;

        svg.selectAll('rect')
            .data(arr)
            .enter()
            .append('rect')
            .attr('data-index', (d, i) => i)
            .attr('x', (d, i) => i * barWidth + 20)
            .attr('y', d => height - (d * scale) - 20)
            .attr('width', barWidth - 2)
            .attr('height', d => d * scale)
            .attr('fill', '#4f46e5')
            .attr('rx', 2);

        // Add value labels
        svg.selectAll('text')
            .data(arr)
            .enter()
            .append('text')
            .text(d => d)
            .attr('x', (d, i) => i * barWidth + 20 + barWidth / 2)
            .attr('y', d => height - (d * scale) - 25)
            .attr('text-anchor', 'middle')
            .attr('font-size', '12px')
            .attr('fill', 'white');
    }

    // BUBBLE SORT - O(n²) complexity
    async bubbleSort(arr) {
        this.isRunning = true;
        this.currentAlgorithm = 'Bubble Sort';
        const n = arr.length;
        let swapped;

        for (let i = 0; i < n - 1 && this.isRunning; i++) {
            swapped = false;
            for (let j = 0; j < n - i - 1 && this.isRunning; j++) {
                // Highlight current comparison
                this.highlightElements([j, j + 1], '#ff6b6b');
                await this.sleep(this.animationSpeed);

                if (arr[j] > arr[j + 1]) {
                    // Swap elements
                    [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                    swapped = true;
                    
                    // Update visualization
                    this.updateVisualization([...arr]);
                    await this.sleep(this.animationSpeed);
                }
                
                this.resetHighlighting();
            }
            if (!swapped) break;
        }
        
        this.isRunning = false;
        this.currentAlgorithm = null;
        return arr;
    }

    // QUICK SORT - O(n log n) average complexity
    async quickSort(arr, low = 0, high = arr.length - 1) {
        if (low < high && this.isRunning) {
            const pi = await this.partition(arr, low, high);
            await this.quickSort(arr, low, pi - 1);
            await this.quickSort(arr, pi + 1, high);
        }
        return arr;
    }

    async partition(arr, low, high) {
        const pivot = arr[high];
        let i = low - 1;

        for (let j = low; j < high && this.isRunning; j++) {
            this.highlightElements([j, high], '#4ecdc4');
            await this.sleep(this.animationSpeed);

            if (arr[j] < pivot) {
                i++;
                [arr[i], arr[j]] = [arr[j], arr[i]];
                this.updateVisualization([...arr]);
                await this.sleep(this.animationSpeed);
            }
            this.resetHighlighting();
        }

        [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
        this.updateVisualization([...arr]);
        await this.sleep(this.animationSpeed);

        return i + 1;
    }

    // MERGE SORT - O(n log n) guaranteed complexity
    async mergeSort(arr) {
        if (arr.length <= 1) return arr;

        const mid = Math.floor(arr.length / 2);
        const left = arr.slice(0, mid);
        const right = arr.slice(mid);

        await this.mergeSort(left);
        await this.mergeSort(right);

        return await this.merge(left, right, arr);
    }

    async merge(left, right, originalArr) {
        let i = 0, j = 0, k = 0;

        while (i < left.length && j < right.length && this.isRunning) {
            this.highlightElements([k], '#ffa726');
            await this.sleep(this.animationSpeed);

            if (left[i] <= right[j]) {
                originalArr[k] = left[i];
                i++;
            } else {
                originalArr[k] = right[j];
                j++;
            }
            k++;
            this.updateVisualization([...originalArr]);
            this.resetHighlighting();
        }

        while (i < left.length && this.isRunning) {
            originalArr[k] = left[i];
            i++;
            k++;
            this.updateVisualization([...originalArr]);
            await this.sleep(this.animationSpeed);
        }

        while (j < right.length && this.isRunning) {
            originalArr[k] = right[j];
            j++;
            k++;
            this.updateVisualization([...originalArr]);
            await this.sleep(this.animationSpeed);
        }

        return originalArr;
    }

    // LINEAR SEARCH - O(n) complexity
    async linearSearch(arr, target) {
        this.isRunning = true;
        this.currentAlgorithm = 'Linear Search';

        for (let i = 0; i < arr.length && this.isRunning; i++) {
            this.highlightElements([i], '#ff6b6b');
            await this.sleep(this.animationSpeed);

            if (arr[i] === target) {
                this.highlightElements([i], '#4caf50');
                this.isRunning = false;
                this.currentAlgorithm = null;
                return i;
            }
            this.resetHighlighting();
        }

        this.isRunning = false;
        this.currentAlgorithm = null;
        return -1;
    }

    // BINARY SEARCH - O(log n) complexity
    async binarySearch(arr, target) {
        this.isRunning = true;
        this.currentAlgorithm = 'Binary Search';

        let left = 0;
        let right = arr.length - 1;

        while (left <= right && this.isRunning) {
            const mid = Math.floor((left + right) / 2);
            
            this.highlightElements([mid], '#ff6b6b');
            await this.sleep(this.animationSpeed);

            if (arr[mid] === target) {
                this.highlightElements([mid], '#4caf50');
                this.isRunning = false;
                this.currentAlgorithm = null;
                return mid;
            } else if (arr[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
            this.resetHighlighting();
        }

        this.isRunning = false;
        this.currentAlgorithm = null;
        return -1;
    }

    // Generate random array for testing
    generateRandomArray(size = 20, maxValue = 100) {
        return Array.from({ length: size }, () => Math.floor(Math.random() * maxValue) + 1);
    }

    // Stop current algorithm execution
    stopAlgorithm() {
        this.isRunning = false;
        this.resetHighlighting();
    }

    // Set animation speed
    setAnimationSpeed(speed) {
        this.animationSpeed = speed;
    }

    // Get current algorithm status
    getStatus() {
        return {
            isRunning: this.isRunning,
            currentAlgorithm: this.currentAlgorithm
        };
    }
}

// Initialize global algorithm visualizer
window.algorithmVisualizer = new AlgorithmVisualizer();

// Performance benchmarking for algorithms
class AlgorithmBenchmark {
    constructor() {
        this.results = new Map();
    }

    async benchmarkAlgorithm(algorithmName, algorithm, data, iterations = 5) {
        const times = [];
        
        for (let i = 0; i < iterations; i++) {
            const testData = [...data]; // Create copy for each test
            const startTime = performance.now();
            
            if (algorithmName.includes('Search')) {
                const target = testData[Math.floor(Math.random() * testData.length)];
                await algorithm(testData, target);
            } else {
                await algorithm(testData);
            }
            
            const endTime = performance.now();
            times.push(endTime - startTime);
        }

        const averageTime = times.reduce((a, b) => a + b, 0) / times.length;
        this.results.set(algorithmName, {
            averageTime,
            times,
            dataSize: data.length
        });

        return averageTime;
    }

    getResults() {
        return this.results;
    }

    displayResults() {
        const resultsContainer = document.getElementById('benchmark-results');
        if (!resultsContainer) return;

        resultsContainer.innerHTML = '<h3 class="text-lg font-semibold mb-4">Algorithm Performance Results</h3>';
        
        this.results.forEach((result, algorithm) => {
            const resultDiv = document.createElement('div');
            resultDiv.className = 'bg-white p-4 rounded-lg shadow mb-2';
            resultDiv.innerHTML = `
                <div class="flex justify-between items-center">
                    <span class="font-medium">${algorithm}</span>
                    <span class="text-blue-600">${result.averageTime.toFixed(2)}ms</span>
                </div>
                <div class="text-sm text-gray-600">
                    Data size: ${result.dataSize} elements
                </div>
            `;
            resultsContainer.appendChild(resultDiv);
        });
    }
}

// Initialize global benchmark
window.algorithmBenchmark = new AlgorithmBenchmark();

// UI Functions for Algorithm Controls
function initializeAlgorithmControls() {
    const controlsContainer = document.getElementById('algorithm-controls');
    if (!controlsContainer) return;

    controlsContainer.innerHTML = `
        <div class="bg-white rounded-lg shadow p-6 mb-6">
            <h3 class="text-lg font-semibold mb-4">Algorithm Controls</h3>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Array Size</label>
                    <input type="range" id="array-size" min="5" max="50" value="20" class="w-full">
                    <span id="array-size-value" class="text-sm text-gray-600">20</span>
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Animation Speed</label>
                    <input type="range" id="animation-speed" min="50" max="500" value="100" class="w-full">
                    <span id="animation-speed-value" class="text-sm text-gray-600">100ms</span>
                </div>
            </div>

            <div class="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4">
                <button onclick="generateNewArray()" class="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
                    Generate Array
                </button>
                <button onclick="runBubbleSort()" class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                    Bubble Sort
                </button>
                <button onclick="runQuickSort()" class="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700">
                    Quick Sort
                </button>
                <button onclick="runMergeSort()" class="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">
                    Merge Sort
                </button>
            </div>

            <div class="grid grid-cols-2 gap-2 mb-4">
                <button onclick="runLinearSearch()" class="px-4 py-2 bg-orange-600 text-white rounded hover:bg-orange-700">
                    Linear Search
                </button>
                <button onclick="runBinarySearch()" class="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">
                    Binary Search
                </button>
            </div>

            <div class="flex space-x-2">
                <button onclick="stopAlgorithm()" class="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">
                    Stop
                </button>
                <button onclick="runBenchmark()" class="px-4 py-2 bg-yellow-600 text-white rounded hover:bg-yellow-700">
                    Run Benchmark
                </button>
            </div>
        </div>
    `;

    // Add event listeners for sliders
    document.getElementById('array-size').addEventListener('input', function() {
        document.getElementById('array-size-value').textContent = this.value;
    });

    document.getElementById('animation-speed').addEventListener('input', function() {
        const speed = this.value;
        document.getElementById('animation-speed-value').textContent = speed + 'ms';
        window.algorithmVisualizer.setAnimationSpeed(parseInt(speed));
    });
}

// Algorithm execution functions
let currentArray = [];

function generateNewArray() {
    const size = parseInt(document.getElementById('array-size').value);
    currentArray = window.algorithmVisualizer.generateRandomArray(size);
    window.algorithmVisualizer.updateVisualization(currentArray);
}

async function runBubbleSort() {
    if (currentArray.length === 0) {
        currentArray = window.algorithmVisualizer.generateRandomArray(20);
    }
    const arr = [...currentArray];
    await window.algorithmVisualizer.bubbleSort(arr);
    currentArray = arr;
}

async function runQuickSort() {
    if (currentArray.length === 0) {
        currentArray = window.algorithmVisualizer.generateRandomArray(20);
    }
    const arr = [...currentArray];
    window.algorithmVisualizer.isRunning = true;
    window.algorithmVisualizer.currentAlgorithm = 'Quick Sort';
    await window.algorithmVisualizer.quickSort(arr);
    window.algorithmVisualizer.isRunning = false;
    window.algorithmVisualizer.currentAlgorithm = null;
    currentArray = arr;
}

async function runMergeSort() {
    if (currentArray.length === 0) {
        currentArray = window.algorithmVisualizer.generateRandomArray(20);
    }
    const arr = [...currentArray];
    window.algorithmVisualizer.isRunning = true;
    window.algorithmVisualizer.currentAlgorithm = 'Merge Sort';
    await window.algorithmVisualizer.mergeSort(arr);
    window.algorithmVisualizer.isRunning = false;
    window.algorithmVisualizer.currentAlgorithm = null;
    currentArray = arr;
}

async function runLinearSearch() {
    if (currentArray.length === 0) {
        currentArray = window.algorithmVisualizer.generateRandomArray(20);
        window.algorithmVisualizer.updateVisualization(currentArray);
    }
    const target = currentArray[Math.floor(Math.random() * currentArray.length)];
    const result = await window.algorithmVisualizer.linearSearch([...currentArray], target);
    showNotification(`Linear Search: Found ${target} at index ${result}`, result >= 0 ? 'success' : 'error');
}

async function runBinarySearch() {
    if (currentArray.length === 0) {
        currentArray = window.algorithmVisualizer.generateRandomArray(20);
    }
    
    // Sort array first for binary search
    const sortedArray = [...currentArray].sort((a, b) => a - b);
    window.algorithmVisualizer.updateVisualization(sortedArray);
    
    const target = sortedArray[Math.floor(Math.random() * sortedArray.length)];
    const result = await window.algorithmVisualizer.binarySearch([...sortedArray], target);
    showNotification(`Binary Search: Found ${target} at index ${result}`, result >= 0 ? 'success' : 'error');
}

function stopAlgorithm() {
    window.algorithmVisualizer.stopAlgorithm();
    showNotification('Algorithm execution stopped', 'info');
}

async function runBenchmark() {
    const sizes = [10, 50, 100, 500];
    const algorithms = [
        { name: 'Bubble Sort', func: window.algorithmVisualizer.bubbleSort.bind(window.algorithmVisualizer) },
        { name: 'Quick Sort', func: window.algorithmVisualizer.quickSort.bind(window.algorithmVisualizer) },
        { name: 'Merge Sort', func: window.algorithmVisualizer.mergeSort.bind(window.algorithmVisualizer) },
        { name: 'Linear Search', func: window.algorithmVisualizer.linearSearch.bind(window.algorithmVisualizer) },
        { name: 'Binary Search', func: window.algorithmVisualizer.binarySearch.bind(window.algorithmVisualizer) }
    ];

    showNotification('Running benchmark tests...', 'info');

    for (const size of sizes) {
        const testData = window.algorithmVisualizer.generateRandomArray(size);
        
        for (const algorithm of algorithms) {
            if (algorithm.name.includes('Search')) {
                const target = testData[Math.floor(Math.random() * testData.length)];
                await window.algorithmBenchmark.benchmarkAlgorithm(
                    `${algorithm.name} (${size})`,
                    algorithm.func,
                    testData
                );
            } else {
                await window.algorithmBenchmark.benchmarkAlgorithm(
                    `${algorithm.name} (${size})`,
                    algorithm.func,
                    testData
                );
            }
        }
    }

    window.algorithmBenchmark.displayResults();
    showNotification('Benchmark completed!', 'success');
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeAlgorithmControls();
    generateNewArray();
});

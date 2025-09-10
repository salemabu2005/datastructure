// Performance Analysis Main Controller
// Task 5: Performance Analysis, Big-O Benchmarking, and Evaluation
// Libyana Mobile Phone - Digital Transformation Project

// Initialize Task 5 functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeTask5();
});

function initializeTask5() {
    console.log('Initializing Task 5: Performance Analysis and Big-O Benchmarking');
    
    // Initialize performance dashboard
    window.performanceVisualizer.renderPerformanceDashboard();
    
    // Set up event listeners
    setupPerformanceEventListeners();
    
    console.log('Task 5 initialization completed');
}

// Set up event listeners for performance analysis
function setupPerformanceEventListeners() {
    // Benchmark sorting algorithms button
    document.getElementById('benchmark-sorting')?.addEventListener('click', runSortingBenchmark);
    
    // Benchmark searching algorithms button
    document.getElementById('benchmark-searching')?.addEventListener('click', runSearchingBenchmark);
    
    // Run comprehensive benchmark button
    document.getElementById('run-comprehensive-benchmark')?.addEventListener('click', runComprehensiveBenchmark);
    
    // Export results button
    document.getElementById('export-results')?.addEventListener('click', exportBenchmarkResults);
    
    // Clear results button
    document.getElementById('clear-results')?.addEventListener('click', clearBenchmarkResults);
}

// Run sorting algorithm benchmark
async function runSortingBenchmark() {
    showNotification('Running sorting algorithm benchmark...', 'info');
    
    try {
        const comparisonData = await window.performanceAnalyzer.compareSortingAlgorithms();
        
        // Render comparison chart
        window.performanceVisualizer.renderSortingComparisonChart(comparisonData);
        
        // Display results table
        displaySortingResults(comparisonData);
        
        showNotification('Sorting benchmark completed!', 'success');
    } catch (error) {
        showNotification('Benchmark failed: ' + error.message, 'error');
        console.error('Sorting benchmark error:', error);
    }
}

// Run searching algorithm benchmark
async function runSearchingBenchmark() {
    showNotification('Running searching algorithm benchmark...', 'info');
    
    try {
        const comparisonData = await window.performanceAnalyzer.compareSearchingAlgorithms();
        
        // Render comparison chart
        window.performanceVisualizer.renderSearchingComparisonChart(comparisonData);
        
        // Display results table
        displaySearchingResults(comparisonData);
        
        showNotification('Searching benchmark completed!', 'success');
    } catch (error) {
        showNotification('Benchmark failed: ' + error.message, 'error');
        console.error('Searching benchmark error:', error);
    }
}

// Run comprehensive benchmark
async function runComprehensiveBenchmark() {
    showNotification('Running comprehensive performance analysis...', 'info');
    
    try {
        // Run all benchmarks
        const sortingData = await window.performanceAnalyzer.compareSortingAlgorithms();
        const searchingData = await window.performanceAnalyzer.compareSearchingAlgorithms();
        
        // Render all visualizations
        window.performanceVisualizer.renderSortingComparisonChart(sortingData);
        window.performanceVisualizer.renderSearchingComparisonChart(searchingData);
        window.performanceVisualizer.renderTradeoffAnalysis();
        
        // Display comprehensive results
        displayComprehensiveResults(sortingData, searchingData);
        
        showNotification('Comprehensive analysis completed!', 'success');
    } catch (error) {
        showNotification('Analysis failed: ' + error.message, 'error');
        console.error('Comprehensive benchmark error:', error);
    }
}

// Display sorting results
function displaySortingResults(comparisonData) {
    const container = document.getElementById('sorting-results');
    if (!container) return;

    let html = `
        <div class="bg-white rounded-lg shadow p-6">
            <h3 class="text-lg font-semibold mb-4 text-gray-800">Sorting Algorithm Performance Results</h3>
            <div class="overflow-x-auto">
                <table class="min-w-full divide-y divide-gray-200">
                    <thead class="bg-gray-50">
                        <tr>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Algorithm</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">100</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">1K</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">10K</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">50K</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">100K</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Big-O</th>
                        </tr>
                    </thead>
                    <tbody class="bg-white divide-y divide-gray-200">
    `;

    for (const algorithm of comparisonData.algorithms) {
        const results = comparisonData.results.get(algorithm);
        html += `
            <tr>
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">${algorithm}</td>
        `;
        
        for (const result of results) {
            const time = result.averageTime < 1 ? result.averageTime.toFixed(3) : result.averageTime.toFixed(1);
            html += `<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${time}ms</td>`;
        }
        
        const bigO = window.performanceAnalyzer.getBigOForAlgorithm(algorithm);
        html += `<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${bigO.time}</td>`;
        html += `</tr>`;
    }

    html += `
                    </tbody>
                </table>
            </div>
        </div>
    `;

    container.innerHTML = html;
}

// Display searching results
function displaySearchingResults(comparisonData) {
    const container = document.getElementById('searching-results');
    if (!container) return;

    let html = `
        <div class="bg-white rounded-lg shadow p-6">
            <h3 class="text-lg font-semibold mb-4 text-gray-800">Searching Algorithm Performance Results</h3>
            <div class="overflow-x-auto">
                <table class="min-w-full divide-y divide-gray-200">
                    <thead class="bg-gray-50">
                        <tr>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Algorithm</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">100</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">1K</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">10K</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">100K</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">1M</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Big-O</th>
                        </tr>
                    </thead>
                    <tbody class="bg-white divide-y divide-gray-200">
    `;

    for (const algorithm of comparisonData.algorithms) {
        const results = comparisonData.results.get(algorithm);
        html += `
            <tr>
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">${algorithm}</td>
        `;
        
        for (const result of results) {
            const time = result.averageTime < 0.001 ? result.averageTime.toFixed(6) : 
                        result.averageTime < 0.01 ? result.averageTime.toFixed(4) : 
                        result.averageTime.toFixed(3);
            html += `<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${time}ms</td>`;
        }
        
        const bigO = window.performanceAnalyzer.getBigOForAlgorithm(algorithm);
        html += `<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${bigO.time}</td>`;
        html += `</tr>`;
    }

    html += `
                    </tbody>
                </table>
            </div>
        </div>
    `;

    container.innerHTML = html;
}

// Display comprehensive results
function displayComprehensiveResults(sortingData, searchingData) {
    const container = document.getElementById('comprehensive-results');
    if (!container) return;

    const html = `
        <div class="bg-white rounded-lg shadow p-6">
            <h3 class="text-lg font-semibold mb-4 text-gray-800">Comprehensive Performance Analysis</h3>
            
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                    <h4 class="font-semibold text-gray-700 mb-3">Sorting Algorithm Summary</h4>
                    <div class="space-y-2">
                        ${generateAlgorithmSummary(sortingData, 'sorting')}
                    </div>
                </div>
                
                <div>
                    <h4 class="font-semibold text-gray-700 mb-3">Searching Algorithm Summary</h4>
                    <div class="space-y-2">
                        ${generateAlgorithmSummary(searchingData, 'searching')}
                    </div>
                </div>
            </div>
            
            <div class="mt-6">
                <h4 class="font-semibold text-gray-700 mb-3">Key Insights</h4>
                <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <ul class="text-sm text-blue-800 space-y-1">
                        <li>• <strong>Quick Sort</strong> and <strong>Merge Sort</strong> show similar O(n log n) performance characteristics</li>
                        <li>• <strong>Binary Search</strong> significantly outperforms <strong>Linear Search</strong> for large datasets</li>
                        <li>• <strong>Bubble Sort</strong> becomes impractical for datasets larger than 10,000 elements</li>
                        <li>• <strong>Interpolation Search</strong> shows excellent performance for uniformly distributed data</li>
                        <li>• Memory usage scales differently across algorithms, affecting UI responsiveness</li>
                    </ul>
                </div>
            </div>
        </div>
    `;

    container.innerHTML = html;
}

// Generate algorithm summary
function generateAlgorithmSummary(data, type) {
    let summary = '';
    
    for (const algorithm of data.algorithms) {
        const results = data.results.get(algorithm);
        const lastResult = results[results.length - 1];
        const bigO = window.performanceAnalyzer.getBigOForAlgorithm(algorithm);
        
        const performance = lastResult.averageTime < 1 ? 'Excellent' :
                          lastResult.averageTime < 10 ? 'Good' :
                          lastResult.averageTime < 100 ? 'Fair' : 'Poor';
        
        const performanceColor = performance === 'Excellent' ? 'text-green-600' :
                               performance === 'Good' ? 'text-blue-600' :
                               performance === 'Fair' ? 'text-yellow-600' : 'text-red-600';
        
        summary += `
            <div class="flex justify-between items-center p-2 bg-gray-50 rounded">
                <span class="text-sm font-medium">${algorithm}</span>
                <div class="text-right">
                    <span class="text-xs ${performanceColor}">${performance}</span>
                    <span class="text-xs text-gray-500 ml-2">${bigO.time}</span>
                </div>
            </div>
        `;
    }
    
    return summary;
}

// Export benchmark results
function exportBenchmarkResults() {
    const results = {
        timestamp: new Date().toISOString(),
        sorting: Array.from(window.performanceAnalyzer.benchmarkResults.entries())
            .filter(([key]) => ['Bubble Sort', 'Quick Sort', 'Merge Sort', 'Heap Sort'].includes(key)),
        searching: Array.from(window.performanceAnalyzer.benchmarkResults.entries())
            .filter(([key]) => ['Linear Search', 'Binary Search', 'Interpolation Search'].includes(key)),
        bigOAnalysis: Object.fromEntries(window.performanceAnalyzer.bigOAnalysis),
        tradeoffs: window.performanceAnalyzer.analyzeDataStructureTradeoffs(),
        memoryEfficiency: window.performanceAnalyzer.analyzeMemoryEfficiency(),
        scalability: window.performanceAnalyzer.analyzeScalability()
    };

    const dataStr = JSON.stringify(results, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    
    const link = document.createElement('a');
    link.href = URL.createObjectURL(dataBlob);
    link.download = `performance-analysis-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    
    showNotification('Results exported successfully!', 'success');
}

// Clear benchmark results
function clearBenchmarkResults() {
    window.performanceAnalyzer.benchmarkResults.clear();
    
    // Clear all result containers
    const containers = [
        'sorting-results',
        'searching-results',
        'comprehensive-results',
        'sorting-comparison-chart',
        'searching-comparison-chart',
        'benchmark-results-table'
    ];
    
    containers.forEach(id => {
        const container = document.getElementById(id);
        if (container) {
            container.innerHTML = '';
        }
    });
    
    showNotification('Results cleared!', 'info');
}

// Run individual algorithm benchmark
async function runIndividualBenchmark(algorithmName, algorithm, testSizes = [100, 1000, 10000]) {
    const results = [];
    
    for (const size of testSizes) {
        const testData = window.performanceAnalyzer.generateRandomArray(size);
        const result = await window.performanceAnalyzer.benchmarkAlgorithm(
            algorithmName,
            algorithm,
            testData,
            5
        );
        results.push(result);
    }
    
    return results;
}

// Display performance comparison table
function displayPerformanceComparisonTable() {
    const container = document.getElementById('performance-comparison-table');
    if (!container) return;

    const results = Array.from(window.performanceAnalyzer.benchmarkResults.entries());
    window.performanceVisualizer.renderBenchmarkResults(results);
}

// Analyze algorithm efficiency
function analyzeAlgorithmEfficiency() {
    const analysis = {
        mostEfficient: {
            sorting: 'Quick Sort',
            searching: 'Binary Search',
            pathfinding: 'A*'
        },
        leastEfficient: {
            sorting: 'Bubble Sort',
            searching: 'Linear Search',
            pathfinding: 'BFS'
        },
        recommendations: {
            smallDatasets: 'Use simple algorithms (Bubble Sort, Linear Search)',
            largeDatasets: 'Use efficient algorithms (Quick Sort, Binary Search)',
            realTime: 'Use optimized algorithms with caching',
            memoryConstrained: 'Use in-place algorithms (Heap Sort)'
        }
    };

    return analysis;
}

// Export functions for global access
window.runSortingBenchmark = runSortingBenchmark;
window.runSearchingBenchmark = runSearchingBenchmark;
window.runComprehensiveBenchmark = runComprehensiveBenchmark;
window.exportBenchmarkResults = exportBenchmarkResults;
window.clearBenchmarkResults = clearBenchmarkResults;

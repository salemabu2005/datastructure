// Performance Visualization Component
// Task 5: Performance Analysis, Big-O Benchmarking, and Evaluation
// Libyana Mobile Phone - Digital Transformation Project

class PerformanceVisualizer {
    constructor() {
        this.chartColors = {
            bubbleSort: '#ef4444',
            quickSort: '#3b82f6',
            mergeSort: '#10b981',
            heapSort: '#f59e0b',
            linearSearch: '#ef4444',
            binarySearch: '#3b82f6',
            interpolationSearch: '#10b981'
        };
    }

    // Render performance analysis dashboard
    renderPerformanceDashboard() {
        const container = document.getElementById('performance-dashboard');
        if (!container) return;

        container.innerHTML = `
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                <div class="bg-white rounded-lg shadow p-6">
                    <h3 class="text-lg font-semibold mb-4 text-blue-800">Big-O Analysis</h3>
                    <div id="big-o-analysis" class="space-y-2">
                        <!-- Big-O analysis will be rendered here -->
                    </div>
                </div>
                
                <div class="bg-white rounded-lg shadow p-6">
                    <h3 class="text-lg font-semibold mb-4 text-green-800">Memory Efficiency</h3>
                    <div id="memory-analysis" class="space-y-2">
                        <!-- Memory analysis will be rendered here -->
                    </div>
                </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                <div class="bg-white rounded-lg shadow p-6">
                    <h3 class="text-lg font-semibold mb-4 text-purple-800">UI Responsiveness</h3>
                    <div id="ui-responsiveness" class="space-y-2">
                        <!-- UI responsiveness will be rendered here -->
                    </div>
                </div>
                
                <div class="bg-white rounded-lg shadow p-6">
                    <h3 class="text-lg font-semibold mb-4 text-orange-800">Scalability Analysis</h3>
                    <div id="scalability-analysis" class="space-y-2">
                        <!-- Scalability analysis will be rendered here -->
                    </div>
                </div>
            </div>
        `;

        this.renderBigOAnalysis();
        this.renderMemoryAnalysis();
        this.renderUIResponsiveness();
        this.renderScalabilityAnalysis();
    }

    // Render Big-O analysis
    renderBigOAnalysis() {
        const container = document.getElementById('big-o-analysis');
        if (!container) return;

        const bigOData = window.performanceAnalyzer.bigOAnalysis;
        let html = '';

        for (const [category, algorithms] of bigOData) {
            html += `<div class="mb-4">`;
            html += `<h4 class="font-semibold text-gray-700 mb-2 capitalize">${category.replace('_', ' ')}</h4>`;
            
            for (const [algorithm, complexity] of Object.entries(algorithms)) {
                html += `
                    <div class="flex justify-between items-center p-2 bg-gray-50 rounded mb-1">
                        <span class="text-sm font-medium">${algorithm.replace('_', ' ')}</span>
                        <div class="text-right">
                            <span class="text-xs text-blue-600">Time: ${complexity.time}</span>
                            <span class="text-xs text-green-600 ml-2">Space: ${complexity.space}</span>
                        </div>
                    </div>
                `;
            }
            html += `</div>`;
        }

        container.innerHTML = html;
    }

    // Render memory analysis
    renderMemoryAnalysis() {
        const container = document.getElementById('memory-analysis');
        if (!container) return;

        const memoryData = window.performanceAnalyzer.analyzeMemoryEfficiency();
        let html = '';

        // Data structures memory analysis
        html += `<div class="mb-4">`;
        html += `<h4 class="font-semibold text-gray-700 mb-2">Data Structures</h4>`;
        
        for (const [structure, analysis] of Object.entries(memoryData.dataStructures)) {
            html += `
                <div class="p-3 bg-gray-50 rounded mb-2">
                    <div class="font-medium text-sm">${structure.replace('_', ' ')}</div>
                    <div class="text-xs text-gray-600 mt-1">
                        <div>Space: ${analysis.spaceComplexity}</div>
                        <div>Overhead: ${analysis.overhead}</div>
                        <div>Fragmentation: ${analysis.fragmentation}</div>
                        <div>GC Pressure: ${analysis.gcPressure}</div>
                    </div>
                </div>
            `;
        }
        html += `</div>`;

        // Algorithms memory analysis
        html += `<div>`;
        html += `<h4 class="font-semibold text-gray-700 mb-2">Algorithms</h4>`;
        
        for (const [category, algorithms] of Object.entries(memoryData.algorithms)) {
            html += `<div class="mb-2">`;
            html += `<div class="font-medium text-sm text-gray-600">${category}</div>`;
            
            for (const [algorithm, space] of Object.entries(algorithms)) {
                html += `
                    <div class="flex justify-between items-center text-xs p-1">
                        <span>${algorithm}</span>
                        <span class="text-blue-600">${space}</span>
                    </div>
                `;
            }
            html += `</div>`;
        }
        html += `</div>`;

        container.innerHTML = html;
    }

    // Render UI responsiveness analysis
    renderUIResponsiveness() {
        const container = document.getElementById('ui-responsiveness');
        if (!container) return;

        const responsivenessData = window.performanceAnalyzer.analyzeUIResponsiveness();
        let html = '';

        // Critical operations
        html += `<div class="mb-4">`;
        html += `<h4 class="font-semibold text-gray-700 mb-2">Critical Operations (60 FPS Threshold: 16.67ms)</h4>`;
        
        for (const [operation, data] of Object.entries(responsivenessData.criticalOperations.operations)) {
            const impactColor = data.impact === 'Minimal' ? 'text-green-600' : 
                              data.impact === 'Low' ? 'text-yellow-600' : 
                              data.impact === 'Medium' ? 'text-orange-600' : 'text-red-600';
            
            html += `
                <div class="flex justify-between items-center p-2 bg-gray-50 rounded mb-1">
                    <span class="text-sm">${operation}</span>
                    <div class="text-right">
                        <span class="text-xs text-blue-600">${data.time}</span>
                        <span class="text-xs ${impactColor} ml-2">${data.impact}</span>
                    </div>
                </div>
            `;
        }
        html += `</div>`;

        // Recommendations
        html += `<div>`;
        html += `<h4 class="font-semibold text-gray-700 mb-2">Recommendations</h4>`;
        
        for (const [category, operations] of Object.entries(responsivenessData.recommendations)) {
            html += `
                <div class="mb-2">
                    <div class="font-medium text-sm text-gray-600">${category}</div>
                    <div class="text-xs text-gray-500">${operations}</div>
                </div>
            `;
        }
        html += `</div>`;

        container.innerHTML = html;
    }

    // Render scalability analysis
    renderScalabilityAnalysis() {
        const container = document.getElementById('scalability-analysis');
        if (!container) return;

        const scalabilityData = window.performanceAnalyzer.analyzeScalability();
        let html = '';

        // Data structure scalability
        html += `<div class="mb-4">`;
        html += `<h4 class="font-semibold text-gray-700 mb-2">Data Structure Scalability</h4>`;
        
        for (const [structure, scalability] of Object.entries(scalabilityData.dataStructureScalability)) {
            html += `<div class="mb-3">`;
            html += `<div class="font-medium text-sm mb-1">${structure.replace('_', ' ')}</div>`;
            
            for (const [size, rating] of Object.entries(scalability)) {
                const ratingColor = rating === 'Excellent' ? 'text-green-600' : 
                                  rating === 'Good' ? 'text-blue-600' : 
                                  rating === 'Fair' ? 'text-yellow-600' : 
                                  rating === 'Poor' ? 'text-orange-600' : 'text-red-600';
                
                html += `
                    <div class="flex justify-between items-center text-xs p-1">
                        <span>${size}</span>
                        <span class="${ratingColor}">${rating}</span>
                    </div>
                `;
            }
            html += `</div>`;
        }
        html += `</div>`;

        // Algorithm scalability
        html += `<div>`;
        html += `<h4 class="font-semibold text-gray-700 mb-2">Algorithm Scalability</h4>`;
        
        for (const [algorithm, scalability] of Object.entries(scalabilityData.algorithmScalability)) {
            html += `<div class="mb-3">`;
            html += `<div class="font-medium text-sm mb-1">${algorithm}</div>`;
            
            for (const [size, rating] of Object.entries(scalability)) {
                const ratingColor = rating === 'Excellent' ? 'text-green-600' : 
                                  rating === 'Good' ? 'text-blue-600' : 
                                  rating === 'Fair' ? 'text-yellow-600' : 
                                  rating === 'Poor' ? 'text-orange-600' : 'text-red-600';
                
                html += `
                    <div class="flex justify-between items-center text-xs p-1">
                        <span>${size}</span>
                        <span class="${ratingColor}">${rating}</span>
                    </div>
                `;
            }
            html += `</div>`;
        }
        html += `</div>`;

        container.innerHTML = html;
    }

    // Render sorting algorithm comparison chart
    renderSortingComparisonChart(comparisonData) {
        const container = document.getElementById('sorting-comparison-chart');
        if (!container) return;

        const width = container.clientWidth || 800;
        const height = 400;
        const margin = { top: 20, right: 80, bottom: 40, left: 60 };

        // Clear previous chart
        container.innerHTML = '';

        const svg = d3.select(container)
            .append('svg')
            .attr('width', width)
            .attr('height', height);

        // Create scales
        const xScale = d3.scaleLog()
            .domain(d3.extent(comparisonData.sizes))
            .range([margin.left, width - margin.right]);

        const yScale = d3.scaleLog()
            .domain([0.1, d3.max(comparisonData.algorithms, alg => 
                d3.max(comparisonData.results.get(alg), d => d.averageTime)
            )])
            .range([height - margin.bottom, margin.top]);

        // Create line generator
        const line = d3.line()
            .x(d => xScale(d.size))
            .y(d => yScale(d.averageTime))
            .curve(d3.curveMonotoneX);

        // Add axes
        svg.append('g')
            .attr('transform', `translate(0,${height - margin.bottom})`)
            .call(d3.axisBottom(xScale).tickFormat(d3.format('~s')))
            .selectAll('text')
            .style('font-size', '12px');

        svg.append('g')
            .attr('transform', `translate(${margin.left},0)`)
            .call(d3.axisLeft(yScale).tickFormat(d3.format('~s')))
            .selectAll('text')
            .style('font-size', '12px');

        // Add axis labels
        svg.append('text')
            .attr('transform', 'rotate(-90)')
            .attr('y', 0 - margin.left)
            .attr('x', 0 - (height / 2))
            .attr('dy', '1em')
            .style('text-anchor', 'middle')
            .style('font-size', '14px')
            .text('Time (ms)');

        svg.append('text')
            .attr('transform', `translate(${width / 2}, ${height - 5})`)
            .style('text-anchor', 'middle')
            .style('font-size', '14px')
            .text('Array Size');

        // Add lines for each algorithm
        comparisonData.algorithms.forEach((algorithm, index) => {
            const data = comparisonData.results.get(algorithm);
            const color = this.chartColors[algorithm.toLowerCase().replace(/\s+/g, '')] || '#6b7280';

            svg.append('path')
                .datum(data)
                .attr('fill', 'none')
                .attr('stroke', color)
                .attr('stroke-width', 2)
                .attr('d', line);

            // Add circles for data points
            svg.selectAll(`.dot-${index}`)
                .data(data)
                .enter()
                .append('circle')
                .attr('class', `dot-${index}`)
                .attr('cx', d => xScale(d.size))
                .attr('cy', d => yScale(d.averageTime))
                .attr('r', 4)
                .attr('fill', color);

            // Add legend
            svg.append('circle')
                .attr('cx', width - margin.right + 10)
                .attr('cy', margin.top + index * 20)
                .attr('r', 6)
                .attr('fill', color);

            svg.append('text')
                .attr('x', width - margin.right + 25)
                .attr('y', margin.top + index * 20 + 5)
                .style('font-size', '12px')
                .text(algorithm);
        });
    }

    // Render searching algorithm comparison chart
    renderSearchingComparisonChart(comparisonData) {
        const container = document.getElementById('searching-comparison-chart');
        if (!container) return;

        const width = container.clientWidth || 800;
        const height = 400;
        const margin = { top: 20, right: 80, bottom: 40, left: 60 };

        // Clear previous chart
        container.innerHTML = '';

        const svg = d3.select(container)
            .append('svg')
            .attr('width', width)
            .attr('height', height);

        // Create scales
        const xScale = d3.scaleLog()
            .domain(d3.extent(comparisonData.sizes))
            .range([margin.left, width - margin.right]);

        const yScale = d3.scaleLog()
            .domain([0.001, d3.max(comparisonData.algorithms, alg => 
                d3.max(comparisonData.results.get(alg), d => d.averageTime)
            )])
            .range([height - margin.bottom, margin.top]);

        // Create line generator
        const line = d3.line()
            .x(d => xScale(d.size))
            .y(d => yScale(d.averageTime))
            .curve(d3.curveMonotoneX);

        // Add axes
        svg.append('g')
            .attr('transform', `translate(0,${height - margin.bottom})`)
            .call(d3.axisBottom(xScale).tickFormat(d3.format('~s')))
            .selectAll('text')
            .style('font-size', '12px');

        svg.append('g')
            .attr('transform', `translate(${margin.left},0)`)
            .call(d3.axisLeft(yScale).tickFormat(d3.format('~s')))
            .selectAll('text')
            .style('font-size', '12px');

        // Add axis labels
        svg.append('text')
            .attr('transform', 'rotate(-90)')
            .attr('y', 0 - margin.left)
            .attr('x', 0 - (height / 2))
            .attr('dy', '1em')
            .style('text-anchor', 'middle')
            .style('font-size', '14px')
            .text('Time (ms)');

        svg.append('text')
            .attr('transform', `translate(${width / 2}, ${height - 5})`)
            .style('text-anchor', 'middle')
            .style('font-size', '14px')
            .text('Array Size');

        // Add lines for each algorithm
        comparisonData.algorithms.forEach((algorithm, index) => {
            const data = comparisonData.results.get(algorithm);
            const color = this.chartColors[algorithm.toLowerCase().replace(/\s+/g, '')] || '#6b7280';

            svg.append('path')
                .datum(data)
                .attr('fill', 'none')
                .attr('stroke', color)
                .attr('stroke-width', 2)
                .attr('d', line);

            // Add circles for data points
            svg.selectAll(`.dot-${index}`)
                .data(data)
                .enter()
                .append('circle')
                .attr('class', `dot-${index}`)
                .attr('cx', d => xScale(d.size))
                .attr('cy', d => yScale(d.averageTime))
                .attr('r', 4)
                .attr('fill', color);

            // Add legend
            svg.append('circle')
                .attr('cx', width - margin.right + 10)
                .attr('cy', margin.top + index * 20)
                .attr('r', 6)
                .attr('fill', color);

            svg.append('text')
                .attr('x', width - margin.right + 25)
                .attr('y', margin.top + index * 20 + 5)
                .style('font-size', '12px')
                .text(algorithm);
        });
    }

    // Render trade-off analysis
    renderTradeoffAnalysis() {
        const container = document.getElementById('tradeoff-analysis');
        if (!container) return;

        const tradeoffs = window.performanceAnalyzer.analyzeDataStructureTradeoffs();
        let html = '';

        for (const [structure, analysis] of Object.entries(tradeoffs)) {
            html += `
                <div class="bg-white rounded-lg shadow p-6 mb-6">
                    <h3 class="text-lg font-semibold mb-4 text-gray-800">${structure.replace('_', ' ').toUpperCase()}</h3>
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <h4 class="font-semibold text-green-700 mb-2">Advantages</h4>
                            <ul class="text-sm text-gray-600 space-y-1">
                                ${analysis.advantages.map(adv => `<li>• ${adv}</li>`).join('')}
                            </ul>
                        </div>
                        
                        <div>
                            <h4 class="font-semibold text-red-700 mb-2">Disadvantages</h4>
                            <ul class="text-sm text-gray-600 space-y-1">
                                ${analysis.disadvantages.map(dis => `<li>• ${dis}</li>`).join('')}
                            </ul>
                        </div>
                    </div>
                    
                    <div class="mt-4">
                        <h4 class="font-semibold text-blue-700 mb-2">Use Cases</h4>
                        <div class="text-sm text-gray-600">
                            ${analysis.useCases.map(use => `<span class="inline-block bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs mr-2 mb-1">${use}</span>`).join('')}
                        </div>
                    </div>
                    
                    <div class="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <h4 class="font-semibold text-purple-700 mb-1">Memory Efficiency</h4>
                            <div class="text-sm text-gray-600">${analysis.memoryEfficiency}</div>
                        </div>
                        <div>
                            <h4 class="font-semibold text-orange-700 mb-1">Scalability</h4>
                            <div class="text-sm text-gray-600">${analysis.scalability}</div>
                        </div>
                    </div>
                </div>
            `;
        }

        container.innerHTML = html;
    }

    // Render benchmark results table
    renderBenchmarkResults(results) {
        const container = document.getElementById('benchmark-results-table');
        if (!container) return;

        let html = `
            <div class="overflow-x-auto">
                <table class="min-w-full divide-y divide-gray-200">
                    <thead class="bg-gray-50">
                        <tr>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Algorithm</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Data Size</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Avg Time (ms)</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Median (ms)</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Min (ms)</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Max (ms)</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Std Dev</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Big-O</th>
                        </tr>
                    </thead>
                    <tbody class="bg-white divide-y divide-gray-200">
        `;

        for (const [algorithm, result] of results) {
            html += `
                <tr>
                    <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">${result.algorithm}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${result.dataSize.toLocaleString()}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${result.averageTime.toFixed(3)}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${result.medianTime.toFixed(3)}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${result.minTime.toFixed(3)}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${result.maxTime.toFixed(3)}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${result.standardDeviation.toFixed(3)}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <span class="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">${result.bigO.time}</span>
                    </td>
                </tr>
            `;
        }

        html += `
                    </tbody>
                </table>
            </div>
        `;

        container.innerHTML = html;
    }
}

// Initialize global performance visualizer
window.performanceVisualizer = new PerformanceVisualizer();

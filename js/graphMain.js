// Graph and Pathfinding Main Controller
// Task 4: Graph and Pathfinding Simulation
// Libyana Mobile Phone - Digital Transformation Project

// Global variables for pathfinding
let selectedStartVertex = null;
let selectedGoalVertex = null;
let currentAlgorithm = null;

// Initialize Task 4 functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeTask4();
});

function initializeTask4() {
    console.log('Initializing Task 4: Graph and Pathfinding Simulation');
    
    // Initialize graph visualization
    window.graphVisualizer.initializeGraphVisualization();
    
    // Add sample data for demonstration
    addSampleTelecomNetwork();
    
    // Set up event listeners
    setupEventListeners();
    
    console.log('Task 4 initialization completed');
}

// Add sample telecommunications network
function addSampleTelecomNetwork() {
    // Add cities (major population centers)
    const cities = [
        { id: 'tripoli', name: 'Tripoli', type: 'city', x: 200, y: 150, population: 1200000 },
        { id: 'benghazi', name: 'Benghazi', type: 'city', x: 400, y: 200, population: 800000 },
        { id: 'misrata', name: 'Misrata', type: 'city', x: 300, y: 100, population: 400000 },
        { id: 'zawiya', name: 'Zawiya', type: 'city', x: 150, y: 120, population: 200000 },
        { id: 'sabha', name: 'Sabha', type: 'city', x: 250, y: 350, population: 150000 },
        { id: 'derna', name: 'Derna', type: 'city', x: 450, y: 150, population: 100000 },
        { id: 'tobruk', name: 'Tobruk', type: 'city', x: 500, y: 100, population: 120000 }
    ];

    // Add support centers
    const supportCenters = [
        { id: 'support_tripoli', name: 'Tripoli Support', type: 'support_center', x: 180, y: 170, population: 0 },
        { id: 'support_benghazi', name: 'Benghazi Support', type: 'support_center', x: 420, y: 220, population: 0 },
        { id: 'support_misrata', name: 'Misrata Support', type: 'support_center', x: 320, y: 120, population: 0 }
    ];

    // Add distribution centers
    const distributionCenters = [
        { id: 'dist_tripoli', name: 'Tripoli Distribution', type: 'distribution_center', x: 220, y: 130, population: 0 },
        { id: 'dist_benghazi', name: 'Benghazi Distribution', type: 'distribution_center', x: 380, y: 180, population: 0 }
    ];

    // Add all vertices
    [...cities, ...supportCenters, ...distributionCenters].forEach(cityData => {
        const vertex = new Vertex(
            cityData.id,
            cityData.name,
            cityData.type,
            cityData.x,
            cityData.y,
            cityData.population
        );
        window.telecomGraph.addVertex(vertex);
    });

    // Add edges (connections between cities)
    const connections = [
        // Major highways
        { from: 'tripoli', to: 'zawiya', weight: 50, type: 'highway' },
        { from: 'tripoli', to: 'misrata', weight: 200, type: 'highway' },
        { from: 'tripoli', to: 'benghazi', weight: 1000, type: 'highway' },
        { from: 'misrata', to: 'benghazi', weight: 800, type: 'highway' },
        { from: 'benghazi', to: 'derna', weight: 200, type: 'highway' },
        { from: 'derna', to: 'tobruk', weight: 150, type: 'highway' },
        { from: 'tripoli', to: 'sabha', weight: 600, type: 'road' },
        { from: 'benghazi', to: 'sabha', weight: 700, type: 'road' },
        
        // Support center connections
        { from: 'tripoli', to: 'support_tripoli', weight: 10, type: 'road' },
        { from: 'benghazi', to: 'support_benghazi', weight: 10, type: 'road' },
        { from: 'misrata', to: 'support_misrata', weight: 10, type: 'road' },
        
        // Distribution center connections
        { from: 'tripoli', to: 'dist_tripoli', weight: 5, type: 'road' },
        { from: 'benghazi', to: 'dist_benghazi', weight: 5, type: 'road' },
        
        // Inter-city connections
        { from: 'zawiya', to: 'misrata', weight: 150, type: 'road' },
        { from: 'misrata', to: 'sabha', weight: 500, type: 'road' },
        { from: 'sabha', to: 'tobruk', weight: 800, type: 'road' }
    ];

    connections.forEach(conn => {
        window.telecomGraph.addEdge(conn.from, conn.to, conn.weight, conn.type);
    });

    // Render the graph
    window.graphVisualizer.renderGraph();
    
    // Update statistics
    updateGraphStatistics();
}

// Set up event listeners
function setupEventListeners() {
    // Algorithm selection
    document.getElementById('algorithm-select')?.addEventListener('change', function() {
        currentAlgorithm = this.value;
    });

    // Animation speed control
    document.getElementById('animation-speed')?.addEventListener('input', function() {
        const speed = parseInt(this.value);
        window.graphVisualizer.setAnimationSpeed(speed);
        document.getElementById('speed-value').textContent = speed + 'ms';
    });

    // Start pathfinding button
    document.getElementById('start-pathfinding')?.addEventListener('click', startPathfinding);

    // Clear path button
    document.getElementById('clear-path')?.addEventListener('click', clearPath);

    // Add vertex button
    document.getElementById('add-vertex')?.addEventListener('click', showAddVertexForm);

    // Add edge button
    document.getElementById('add-edge')?.addEventListener('click', showAddEdgeForm);

    // Performance comparison button
    document.getElementById('compare-algorithms')?.addEventListener('click', compareAlgorithms);
}

// Handle vertex click for pathfinding
window.onVertexClick = function(vertex) {
    if (!selectedStartVertex) {
        selectedStartVertex = vertex;
        showNotification(`Selected start: ${vertex.getName()}`, 'info');
        highlightSelectedVertex(vertex, 'start');
    } else if (!selectedGoalVertex && vertex !== selectedStartVertex) {
        selectedGoalVertex = vertex;
        showNotification(`Selected goal: ${vertex.getName()}`, 'info');
        highlightSelectedVertex(vertex, 'goal');
    } else {
        // Reset selection
        clearSelection();
        selectedStartVertex = vertex;
        showNotification(`Selected start: ${vertex.getName()}`, 'info');
        highlightSelectedVertex(vertex, 'start');
    }
};

// Highlight selected vertex
function highlightSelectedVertex(vertex, type) {
    const color = type === 'start' ? '#10b981' : '#ef4444';
    const size = vertex.getSize() + 5;
    
    window.graphVisualizer.svg.selectAll('.vertex')
        .filter(d => d.id === vertex.getId())
        .attr('stroke', color)
        .attr('stroke-width', 4)
        .attr('r', size);
}

// Clear selection
function clearSelection() {
    selectedStartVertex = null;
    selectedGoalVertex = null;
    
    window.graphVisualizer.svg.selectAll('.vertex')
        .attr('stroke', '#ffffff')
        .attr('stroke-width', 2)
        .attr('r', d => d.size);
}

// Start pathfinding
async function startPathfinding() {
    if (!selectedStartVertex || !selectedGoalVertex) {
        showNotification('Please select both start and goal cities', 'error');
        return;
    }

    const algorithm = document.getElementById('algorithm-select')?.value || 'bfs';
    const startId = selectedStartVertex.getId();
    const goalId = selectedGoalVertex.getId();

    showNotification(`Starting ${algorithm.toUpperCase()} pathfinding...`, 'info');

    let result;
    const startTime = performance.now();

    switch (algorithm) {
        case 'bfs':
            result = await window.graphVisualizer.animatePathfinding(
                window.bfsAlgorithm, startId, goalId
            );
            break;
        case 'dijkstra':
            result = await window.graphVisualizer.animatePathfinding(
                window.dijkstraAlgorithm, startId, goalId
            );
            break;
        case 'astar':
            result = await window.graphVisualizer.animatePathfinding(
                window.astarAlgorithm, startId, goalId
            );
            break;
        default:
            showNotification('Invalid algorithm selected', 'error');
            return;
    }

    const endTime = performance.now();
    const duration = endTime - startTime;

    if (result.success) {
        showNotification(`Path found in ${duration.toFixed(2)}ms!`, 'success');
        updatePerformanceResults(algorithm, result, duration);
    } else {
        showNotification('No path found', 'error');
    }
}

// Clear current path
function clearPath() {
    window.graphVisualizer.resetVisualization();
    clearSelection();
    
    const infoContainer = document.getElementById('path-info');
    if (infoContainer) {
        infoContainer.innerHTML = '';
    }
    
    showNotification('Path cleared', 'info');
}

// Show add vertex form
function showAddVertexForm() {
    const formHTML = `
        <form id="add-vertex-form" class="space-y-4">
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">City Name</label>
                <input type="text" name="name" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="Enter city name">
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Type</label>
                <select name="type" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="city">City</option>
                    <option value="support_center">Support Center</option>
                    <option value="distribution_center">Distribution Center</option>
                </select>
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Population</label>
                <input type="number" name="population" min="0" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="Enter population">
            </div>
        </form>
    `;

    showModal('Add New City/Center', formHTML, () => {
        const formData = new FormData(document.getElementById('add-vertex-form'));
        const id = formData.get('name').toLowerCase().replace(/\s+/g, '_');
        const name = formData.get('name');
        const type = formData.get('type');
        const population = parseInt(formData.get('population')) || 0;

        const vertex = new Vertex(id, name, type, 0, 0, population);
        window.graphVisualizer.addVertex(vertex);
        updateGraphStatistics();
        showNotification('City/center added successfully!', 'success');
    });
}

// Show add edge form
function showAddEdgeForm() {
    const vertices = window.telecomGraph.getAllVertices();
    
    const formHTML = `
        <form id="add-edge-form" class="space-y-4">
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">From City</label>
                <select name="from" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    ${vertices.map(v => `<option value="${v.getId()}">${v.getName()}</option>`).join('')}
                </select>
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">To City</label>
                <select name="to" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    ${vertices.map(v => `<option value="${v.getId()}">${v.getName()}</option>`).join('')}
                </select>
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Distance (km)</label>
                <input type="number" name="weight" min="1" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="Enter distance">
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Route Type</label>
                <select name="type" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="road">Road</option>
                    <option value="highway">Highway</option>
                    <option value="air">Air Route</option>
                    <option value="sea">Sea Route</option>
                </select>
            </div>
        </form>
    `;

    showModal('Add New Connection', formHTML, () => {
        const formData = new FormData(document.getElementById('add-edge-form'));
        const from = formData.get('from');
        const to = formData.get('to');
        const weight = parseInt(formData.get('weight'));
        const type = formData.get('type');

        if (from === to) {
            showNotification('Cannot connect city to itself', 'error');
            return;
        }

        window.graphVisualizer.addEdge(from, to, weight, type);
        updateGraphStatistics();
        showNotification('Connection added successfully!', 'success');
    });
}

// Compare algorithms performance
async function compareAlgorithms() {
    if (!selectedStartVertex || !selectedGoalVertex) {
        showNotification('Please select both start and goal cities', 'error');
        return;
    }

    const startId = selectedStartVertex.getId();
    const goalId = selectedGoalVertex.getId();
    const results = [];

    showNotification('Running performance comparison...', 'info');

    // Test BFS
    const bfsStart = performance.now();
    const bfsResult = await window.bfsAlgorithm.findPath(startId, goalId, false);
    const bfsTime = performance.now() - bfsStart;

    // Test Dijkstra
    const dijkstraStart = performance.now();
    const dijkstraResult = await window.dijkstraAlgorithm.findPath(startId, goalId, false);
    const dijkstraTime = performance.now() - dijkstraStart;

    // Test A*
    const astarStart = performance.now();
    const astarResult = await window.astarAlgorithm.findPath(startId, goalId, false);
    const astarTime = performance.now() - astarStart;

    results.push({
        algorithm: 'BFS',
        time: bfsTime,
        distance: bfsResult.success ? bfsResult.distance : Infinity,
        visited: bfsResult.visited || 0,
        success: bfsResult.success
    });

    results.push({
        algorithm: 'Dijkstra',
        time: dijkstraTime,
        distance: dijkstraResult.success ? dijkstraResult.distance : Infinity,
        visited: dijkstraResult.visited || 0,
        success: dijkstraResult.success
    });

    results.push({
        algorithm: 'A*',
        time: astarTime,
        distance: astarResult.success ? astarResult.distance : Infinity,
        visited: astarResult.visited || 0,
        success: astarResult.success
    });

    displayPerformanceComparison(results);
}

// Display performance comparison results
function displayPerformanceComparison(results) {
    const container = document.getElementById('performance-comparison');
    if (!container) return;

    container.innerHTML = `
        <div class="bg-white rounded-lg shadow p-6">
            <h3 class="text-lg font-semibold mb-4">Algorithm Performance Comparison</h3>
            <div class="overflow-x-auto">
                <table class="min-w-full divide-y divide-gray-200">
                    <thead class="bg-gray-50">
                        <tr>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Algorithm</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time (ms)</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Distance</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cities Visited</th>
                            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Success</th>
                        </tr>
                    </thead>
                    <tbody class="bg-white divide-y divide-gray-200">
                        ${results.map(result => `
                            <tr>
                                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">${result.algorithm}</td>
                                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${result.time.toFixed(2)}</td>
                                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${result.distance === Infinity ? '∞' : result.distance.toFixed(1)}</td>
                                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${result.visited}</td>
                                <td class="px-6 py-4 whitespace-nowrap text-sm">
                                    <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${result.success ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}">
                                        ${result.success ? 'Yes' : 'No'}
                                    </span>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

// Update performance results
function updatePerformanceResults(algorithm, result, duration) {
    const container = document.getElementById('algorithm-results');
    if (!container) return;

    const existingResults = container.innerHTML;
    const newResult = `
        <div class="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-2">
            <div class="flex justify-between items-center">
                <span class="font-medium text-blue-800">${algorithm.toUpperCase()}</span>
                <span class="text-sm text-blue-600">${duration.toFixed(2)}ms</span>
            </div>
            <div class="text-sm text-blue-600">
                Distance: ${result.distance.toFixed(1)}km | Visited: ${result.visited} cities
            </div>
        </div>
    `;

    container.innerHTML = newResult + existingResults;
}

// Update graph statistics
function updateGraphStatistics() {
    const stats = window.graphVisualizer.getGraphStats();
    
    const container = document.getElementById('graph-stats');
    if (!container) return;

    container.innerHTML = `
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div class="bg-blue-100 p-3 rounded">
                <p class="text-sm text-blue-600">Total Cities</p>
                <p class="text-xl font-bold text-blue-800">${stats.vertices}</p>
            </div>
            <div class="bg-green-100 p-3 rounded">
                <p class="text-sm text-green-600">Connections</p>
                <p class="text-xl font-bold text-green-800">${stats.edges}</p>
            </div>
            <div class="bg-purple-100 p-3 rounded">
                <p class="text-sm text-purple-600">Support Centers</p>
                <p class="text-xl font-bold text-purple-800">${stats.supportCenters}</p>
            </div>
            <div class="bg-orange-100 p-3 rounded">
                <p class="text-sm text-orange-600">Distribution Centers</p>
                <p class="text-xl font-bold text-orange-800">${stats.distributionCenters}</p>
            </div>
        </div>
    `;
}

// Export functions for global access
window.startPathfinding = startPathfinding;
window.clearPath = clearPath;
window.showAddVertexForm = showAddVertexForm;
window.showAddEdgeForm = showAddEdgeForm;
window.compareAlgorithms = compareAlgorithms;

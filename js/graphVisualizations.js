// Graph Visualization Component
// Task 4: Graph and Pathfinding Simulation
// Libyana Mobile Phone - Digital Transformation Project

class GraphVisualizer {
    constructor() {
        this.width = 800;
        this.height = 600;
        this.margin = { top: 20, right: 20, bottom: 20, left: 20 };
        this.svg = null;
        this.simulation = null;
        this.animationSpeed = 1000;
        this.isAnimating = false;
        this.currentPath = [];
        this.visitedNodes = [];
    }

    // Initialize the graph visualization
    initializeGraphVisualization(containerId = 'graph-visualization') {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = '';
        
        this.width = container.clientWidth || 800;
        this.height = Math.max(400, this.width * 0.6);

        this.svg = d3.select(container)
            .append('svg')
            .attr('width', this.width)
            .attr('height', this.height)
            .style('background-color', '#f8fafc')
            .style('border', '1px solid #e5e7eb')
            .style('border-radius', '8px');

        // Add zoom behavior
        const zoom = d3.zoom()
            .scaleExtent([0.1, 4])
            .on('zoom', (event) => {
                this.svg.selectAll('g').attr('transform', event.transform);
            });

        this.svg.call(zoom);

        // Create main group for all elements
        this.svg.append('g').attr('class', 'graph-content');

        this.renderGraph();
    }

    // Render the complete graph
    renderGraph() {
        if (!this.svg) return;

        const graphContent = this.svg.select('.graph-content');
        graphContent.selectAll('*').remove();

        const vertices = window.telecomGraph.getAllVertices();
        const edges = window.telecomGraph.getAllEdges();

        // Create force simulation
        this.simulation = d3.forceSimulation(vertices)
            .force('link', d3.forceLink(edges)
                .id(d => d.id)
                .distance(d => Math.max(50, d.weight * 10))
            )
            .force('charge', d3.forceManyBody().strength(-300))
            .force('center', d3.forceCenter(this.width / 2, this.height / 2))
            .force('collision', d3.forceCollide().radius(d => d.size + 10));

        // Render edges
        this.renderEdges(graphContent, edges);

        // Render vertices
        this.renderVertices(graphContent, vertices);

        // Start simulation
        this.simulation.on('tick', () => {
            this.updatePositions();
        });
    }

    // Render graph edges
    renderEdges(container, edges) {
        const edgeGroup = container.append('g').attr('class', 'edges');

        const edgePaths = edgeGroup.selectAll('path')
            .data(edges)
            .enter()
            .append('path')
            .attr('class', 'edge')
            .attr('stroke', d => d.color)
            .attr('stroke-width', d => d.width)
            .attr('fill', 'none')
            .attr('stroke-dasharray', d => d.type === 'highway' ? '5,5' : 'none')
            .style('opacity', 0.7);

        // Add edge labels (weights)
        const edgeLabels = edgeGroup.selectAll('text')
            .data(edges)
            .enter()
            .append('text')
            .attr('class', 'edge-label')
            .text(d => d.weight)
            .attr('font-size', '12px')
            .attr('fill', '#374151')
            .attr('text-anchor', 'middle')
            .style('pointer-events', 'none');

        // Update edge positions on simulation tick
        this.simulation.on('tick', () => {
            edgePaths.attr('d', d => {
                const sourceX = d.source.x;
                const sourceY = d.source.y;
                const targetX = d.target.x;
                const targetY = d.target.y;
                
                // Create curved path for better visualization
                const midX = (sourceX + targetX) / 2;
                const midY = (sourceY + targetY) / 2;
                const offset = 20;
                
                return `M ${sourceX} ${sourceY} Q ${midX} ${midY - offset} ${targetX} ${targetY}`;
            });

            edgeLabels.attr('x', d => (d.source.x + d.target.x) / 2)
                .attr('y', d => (d.source.y + d.target.y) / 2 - 5);
        });
    }

    // Render graph vertices
    renderVertices(container, vertices) {
        const vertexGroup = container.append('g').attr('class', 'vertices');

        const vertexCircles = vertexGroup.selectAll('circle')
            .data(vertices)
            .enter()
            .append('circle')
            .attr('class', 'vertex')
            .attr('r', d => d.size)
            .attr('fill', d => d.color)
            .attr('stroke', '#ffffff')
            .attr('stroke-width', 2)
            .style('cursor', 'pointer')
            .on('click', (event, d) => this.onVertexClick(d))
            .on('mouseover', (event, d) => this.onVertexHover(event, d))
            .on('mouseout', (event, d) => this.onVertexLeave(event, d));

        // Add vertex labels
        const vertexLabels = vertexGroup.selectAll('text')
            .data(vertices)
            .enter()
            .append('text')
            .attr('class', 'vertex-label')
            .text(d => d.name)
            .attr('font-size', '12px')
            .attr('fill', '#ffffff')
            .attr('text-anchor', 'middle')
            .attr('dy', '0.35em')
            .style('pointer-events', 'none')
            .style('font-weight', 'bold');

        // Add drag behavior
        const drag = d3.drag()
            .on('start', (event, d) => {
                if (!event.active) this.simulation.alphaTarget(0.3).restart();
                d.fx = d.x;
                d.fy = d.y;
            })
            .on('drag', (event, d) => {
                d.fx = event.x;
                d.fy = event.y;
            })
            .on('end', (event, d) => {
                if (!event.active) this.simulation.alphaTarget(0);
                d.fx = null;
                d.fy = null;
            });

        vertexCircles.call(drag);
    }

    // Update vertex and edge positions
    updatePositions() {
        this.svg.selectAll('.vertex')
            .attr('cx', d => d.x)
            .attr('cy', d => d.y);

        this.svg.selectAll('.vertex-label')
            .attr('x', d => d.x)
            .attr('y', d => d.y);
    }

    // Animate pathfinding algorithm
    async animatePathfinding(algorithm, startId, goalId) {
        this.isAnimating = true;
        this.currentPath = [];
        this.visitedNodes = [];

        // Reset all vertices
        window.telecomGraph.resetVertices();
        this.resetVisualization();

        // Start pathfinding
        const result = await algorithm.findPath(startId, goalId, true);

        if (result.success) {
            this.currentPath = result.path;
            this.visitedNodes = result.visited;
            this.highlightPath(result.path);
            this.showPathInfo(result);
        } else {
            this.showNoPathMessage();
        }

        this.isAnimating = false;
        return result;
    }

    // Highlight the found path
    highlightPath(path) {
        if (!path || path.length < 2) return;

        // Highlight path edges
        const pathEdges = [];
        for (let i = 0; i < path.length - 1; i++) {
            const fromId = path[i].getId();
            const toId = path[i + 1].getId();
            const edge = window.telecomGraph.getEdge(fromId, toId);
            if (edge) {
                pathEdges.push(edge);
            }
        }

        this.svg.selectAll('.edge')
            .style('opacity', d => pathEdges.includes(d) ? 1 : 0.3)
            .attr('stroke', d => pathEdges.includes(d) ? '#ef4444' : d.color)
            .attr('stroke-width', d => pathEdges.includes(d) ? 4 : d.width);

        // Highlight path vertices
        this.svg.selectAll('.vertex')
            .style('opacity', d => path.includes(d) ? 1 : 0.6)
            .attr('stroke', d => path.includes(d) ? '#ef4444' : '#ffffff')
            .attr('stroke-width', d => path.includes(d) ? 4 : 2);

        // Add path direction arrows
        this.addPathArrows(path);
    }

    // Add directional arrows to show path direction
    addPathArrows(path) {
        // Remove existing arrows
        this.svg.selectAll('.path-arrow').remove();

        const arrowGroup = this.svg.append('g').attr('class', 'path-arrows');

        for (let i = 0; i < path.length - 1; i++) {
            const source = path[i];
            const target = path[i + 1];
            
            const midX = (source.x + target.x) / 2;
            const midY = (source.y + target.y) / 2;
            
            // Calculate angle
            const angle = Math.atan2(target.y - source.y, target.x - source.x);
            
            arrowGroup.append('path')
                .attr('d', `M ${midX} ${midY} L ${midX - 10} ${midY - 5} L ${midX - 10} ${midY + 5} Z`)
                .attr('fill', '#ef4444')
                .attr('transform', `rotate(${angle * 180 / Math.PI} ${midX} ${midY})`);
        }
    }

    // Show path information
    showPathInfo(result) {
        const infoContainer = document.getElementById('path-info');
        if (!infoContainer) return;

        const totalDistance = result.distance;
        const pathLength = result.path.length;
        const visitedCount = result.visited;

        infoContainer.innerHTML = `
            <div class="bg-green-50 border border-green-200 rounded-lg p-4">
                <h3 class="text-lg font-semibold text-green-800 mb-2">Path Found!</h3>
                <div class="grid grid-cols-2 gap-4 text-sm">
                    <div>
                        <span class="font-medium">Total Distance:</span>
                        <span class="text-green-600">${totalDistance.toFixed(1)} km</span>
                    </div>
                    <div>
                        <span class="font-medium">Path Length:</span>
                        <span class="text-green-600">${pathLength} cities</span>
                    </div>
                    <div>
                        <span class="font-medium">Cities Visited:</span>
                        <span class="text-green-600">${visitedCount}</span>
                    </div>
                    <div>
                        <span class="font-medium">Efficiency:</span>
                        <span class="text-green-600">${((pathLength / visitedCount) * 100).toFixed(1)}%</span>
                    </div>
                </div>
                <div class="mt-3">
                    <span class="font-medium">Path:</span>
                    <span class="text-green-600">${result.path.map(v => v.getName()).join(' → ')}</span>
                </div>
            </div>
        `;
    }

    // Show no path message
    showNoPathMessage() {
        const infoContainer = document.getElementById('path-info');
        if (!infoContainer) return;

        infoContainer.innerHTML = `
            <div class="bg-red-50 border border-red-200 rounded-lg p-4">
                <h3 class="text-lg font-semibold text-red-800 mb-2">No Path Found</h3>
                <p class="text-red-600">There is no connection between the selected cities.</p>
            </div>
        `;
    }

    // Reset visualization
    resetVisualization() {
        this.svg.selectAll('.edge')
            .style('opacity', 0.7)
            .attr('stroke', d => d.color)
            .attr('stroke-width', d => d.width);

        this.svg.selectAll('.vertex')
            .style('opacity', 1)
            .attr('stroke', '#ffffff')
            .attr('stroke-width', 2);

        this.svg.selectAll('.path-arrow').remove();
    }

    // Event handlers
    onVertexClick(vertex) {
        console.log('Clicked vertex:', vertex.getName());
        // This will be handled by the main controller
        if (window.onVertexClick) {
            window.onVertexClick(vertex);
        }
    }

    onVertexHover(event, vertex) {
        // Show tooltip
        const tooltip = d3.select('body').append('div')
            .attr('class', 'graph-tooltip')
            .style('position', 'absolute')
            .style('background', 'rgba(0, 0, 0, 0.8)')
            .style('color', 'white')
            .style('padding', '8px')
            .style('border-radius', '4px')
            .style('font-size', '12px')
            .style('pointer-events', 'none')
            .style('z-index', '1000');

        tooltip.html(`
            <div><strong>${vertex.getName()}</strong></div>
            <div>Type: ${vertex.getType()}</div>
            <div>Population: ${vertex.getPopulation().toLocaleString()}</div>
            <div>Distance: ${vertex.getDistance() === Infinity ? '∞' : vertex.getDistance().toFixed(1)}</div>
        `);

        tooltip.style('left', (event.pageX + 10) + 'px')
            .style('top', (event.pageY - 10) + 'px');
    }

    onVertexLeave(event, vertex) {
        d3.selectAll('.graph-tooltip').remove();
    }

    // Add new vertex
    addVertex(vertex) {
        window.telecomGraph.addVertex(vertex);
        this.renderGraph();
    }

    // Add new edge
    addEdge(fromId, toId, weight, type) {
        window.telecomGraph.addEdge(fromId, toId, weight, type);
        this.renderGraph();
    }

    // Remove vertex
    removeVertex(vertexId) {
        window.telecomGraph.removeVertex(vertexId);
        this.renderGraph();
    }

    // Remove edge
    removeEdge(fromId, toId) {
        window.telecomGraph.removeEdge(fromId, toId);
        this.renderGraph();
    }

    // Set animation speed
    setAnimationSpeed(speed) {
        this.animationSpeed = speed;
        window.bfsAlgorithm.setAnimationSpeed(speed);
        window.dijkstraAlgorithm.setAnimationSpeed(speed);
        window.astarAlgorithm.setAnimationSpeed(speed);
    }

    // Get graph statistics
    getGraphStats() {
        return {
            vertices: window.telecomGraph.getVertexCount(),
            edges: window.telecomGraph.getEdgeCount(),
            cities: window.telecomGraph.getAllVertices().filter(v => v.isCity()).length,
            supportCenters: window.telecomGraph.getAllVertices().filter(v => v.isSupportCenter()).length,
            distributionCenters: window.telecomGraph.getAllVertices().filter(v => v.isDistributionCenter()).length
        };
    }
}

// Initialize global visualizer
window.graphVisualizer = new GraphVisualizer();

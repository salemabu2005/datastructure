// Graph Data Structures and Pathfinding Algorithms
// Task 4: Graph and Pathfinding Simulation
// Libyana Mobile Phone - Digital Transformation Project

/**
 * GRAPH DATA STRUCTURE
 * Formal ADT Definition using Imperative OO Notation
 * 
 * ADT Graph {
 *   Data: 
 *     - vertices: Map<String, Vertex>
 *     - edges: Array<Edge>
 *     - isDirected: Boolean
 *     - isWeighted: Boolean
 *   
 *   Operations:
 *     + addVertex(vertex: Vertex): Boolean
 *     + addEdge(edge: Edge): Boolean
 *     + removeVertex(vertexId: String): Boolean
 *     + removeEdge(fromId: String, toId: String): Boolean
 *     + getVertex(vertexId: String): Vertex
 *     + getNeighbors(vertexId: String): Array<Vertex>
 *     + getEdgeWeight(fromId: String, toId: String): Number
 *     + getAllVertices(): Array<Vertex>
 *     + getAllEdges(): Array<Edge>
 *     + getVertexCount(): Number
 *     + getEdgeCount(): Number
 *     + clear(): void
 * }
 */

class Vertex {
    constructor(id, name, type, x = 0, y = 0, population = 0) {
        this.id = id;
        this.name = name;
        this.type = type; // 'city', 'support_center', 'distribution_center'
        this.x = x;
        this.y = y;
        this.population = population;
        this.visited = false;
        this.distance = Infinity;
        this.previous = null;
        this.color = this._getDefaultColor();
        this.size = this._calculateSize();
    }

    // Encapsulation: Getters and setters for controlled access
    getId() { return this.id; }
    getName() { return this.name; }
    getType() { return this.type; }
    getX() { return this.x; }
    getY() { return this.y; }
    getPopulation() { return this.population; }
    isVisited() { return this.visited; }
    getDistance() { return this.distance; }
    getPrevious() { return this.previous; }
    getColor() { return this.color; }
    getSize() { return this.size; }

    setVisited(visited) { this.visited = visited; }
    setDistance(distance) { this.distance = distance; }
    setPrevious(previous) { this.previous = previous; }
    setColor(color) { this.color = color; }
    setPosition(x, y) { 
        this.x = x; 
        this.y = y; 
    }

    // Abstraction: High-level operations
    isCity() { return this.type === 'city'; }
    isSupportCenter() { return this.type === 'support_center'; }
    isDistributionCenter() { return this.type === 'distribution_center'; }
    
    // Object-oriented modularity: Vertex-specific behavior
    _getDefaultColor() {
        const colorMap = {
            'city': '#4f46e5',
            'support_center': '#10b981',
            'distribution_center': '#f59e0b'
        };
        return colorMap[this.type] || '#6b7280';
    }

    _calculateSize() {
        // Size based on population for cities, fixed for centers
        if (this.type === 'city') {
            return Math.max(20, Math.min(50, this.population / 10000));
        }
        return 30;
    }

    reset() {
        this.visited = false;
        this.distance = Infinity;
        this.previous = null;
        this.color = this._getDefaultColor();
    }

    toString() {
        return `Vertex(${this.id}, ${this.name}, ${this.type})`;
    }
}

class Edge {
    constructor(from, to, weight = 1, type = 'road') {
        this.from = from;
        this.to = to;
        this.weight = weight;
        this.type = type; // 'road', 'highway', 'air', 'sea'
        this.color = this._getDefaultColor();
        this.width = this._calculateWidth();
    }

    // Encapsulation: Getters and setters
    getFrom() { return this.from; }
    getTo() { return this.to; }
    getWeight() { return this.weight; }
    getType() { return this.type; }
    getColor() { return this.color; }
    getWidth() { return this.width; }

    setWeight(weight) { 
        this.weight = weight; 
        this.width = this._calculateWidth();
    }
    setType(type) { 
        this.type = type; 
        this.color = this._getDefaultColor();
    }

    // Abstraction: High-level operations
    isHighway() { return this.type === 'highway'; }
    isAirRoute() { return this.type === 'air'; }
    isSeaRoute() { return this.type === 'sea'; }

    // Object-oriented modularity: Edge-specific behavior
    _getDefaultColor() {
        const colorMap = {
            'road': '#6b7280',
            'highway': '#ef4444',
            'air': '#3b82f6',
            'sea': '#06b6d4'
        };
        return colorMap[this.type] || '#6b7280';
    }

    _calculateWidth() {
        // Width based on weight/importance
        return Math.max(1, Math.min(5, this.weight / 20));
    }

    toString() {
        return `Edge(${this.from} -> ${this.to}, weight: ${this.weight})`;
    }
}

class Graph {
    constructor(isDirected = false, isWeighted = true) {
        this.vertices = new Map();
        this.edges = [];
        this.isDirected = isDirected;
        this.isWeighted = isWeighted;
    }

    // Core graph operations
    addVertex(vertex) {
        if (this.vertices.has(vertex.getId())) {
            return false; // Vertex already exists
        }
        this.vertices.set(vertex.getId(), vertex);
        return true;
    }

    addEdge(fromId, toId, weight = 1, type = 'road') {
        if (!this.vertices.has(fromId) || !this.vertices.has(toId)) {
            return false; // One or both vertices don't exist
        }

        const edge = new Edge(fromId, toId, weight, type);
        this.edges.push(edge);

        // Add reverse edge for undirected graphs
        if (!this.isDirected) {
            const reverseEdge = new Edge(toId, fromId, weight, type);
            this.edges.push(reverseEdge);
        }

        return true;
    }

    removeVertex(vertexId) {
        if (!this.vertices.has(vertexId)) {
            return false;
        }

        // Remove all edges connected to this vertex
        this.edges = this.edges.filter(edge => 
            edge.getFrom() !== vertexId && edge.getTo() !== vertexId
        );

        this.vertices.delete(vertexId);
        return true;
    }

    removeEdge(fromId, toId) {
        const initialLength = this.edges.length;
        this.edges = this.edges.filter(edge => 
            !(edge.getFrom() === fromId && edge.getTo() === toId)
        );

        if (!this.isDirected) {
            this.edges = this.edges.filter(edge => 
                !(edge.getFrom() === toId && edge.getTo() === fromId)
            );
        }

        return this.edges.length < initialLength;
    }

    // Accessor methods
    getVertex(vertexId) {
        return this.vertices.get(vertexId);
    }

    getNeighbors(vertexId) {
        const neighbors = [];
        for (const edge of this.edges) {
            if (edge.getFrom() === vertexId) {
                const neighbor = this.vertices.get(edge.getTo());
                if (neighbor) {
                    neighbors.push(neighbor);
                }
            }
        }
        return neighbors;
    }

    getEdgeWeight(fromId, toId) {
        for (const edge of this.edges) {
            if (edge.getFrom() === fromId && edge.getTo() === toId) {
                return edge.getWeight();
            }
        }
        return Infinity; // No edge exists
    }

    getEdge(fromId, toId) {
        for (const edge of this.edges) {
            if (edge.getFrom() === fromId && edge.getTo() === toId) {
                return edge;
            }
        }
        return null;
    }

    getAllVertices() {
        return Array.from(this.vertices.values());
    }

    getAllEdges() {
        return [...this.edges];
    }

    getVertexCount() {
        return this.vertices.size;
    }

    getEdgeCount() {
        return this.edges.length;
    }

    clear() {
        this.vertices.clear();
        this.edges = [];
    }

    // Reset all vertices for new pathfinding
    resetVertices() {
        for (const vertex of this.vertices.values()) {
            vertex.reset();
        }
    }
}

/**
 * BREADTH-FIRST SEARCH (BFS) ALGORITHM
 * Time Complexity: O(V + E)
 * Space Complexity: O(V)
 * 
 * Pseudocode:
 * BFS(graph, start, goal):
 *   1. Initialize queue with start vertex
 *   2. Mark start as visited
 *   3. While queue is not empty:
 *      a. Dequeue vertex v
 *      b. If v is goal, return path
 *      c. For each unvisited neighbor of v:
 *         - Mark as visited
 *         - Set distance and previous
 *         - Enqueue neighbor
 *   4. Return no path found
 */
class BreadthFirstSearch {
    constructor(graph) {
        this.graph = graph;
        this.visited = [];
        this.path = [];
        this.isRunning = false;
        this.animationSpeed = 1000;
    }

    async findPath(startId, goalId, animate = true) {
        this.isRunning = true;
        this.visited = [];
        this.path = [];
        
        // Reset all vertices
        this.graph.resetVertices();
        
        const start = this.graph.getVertex(startId);
        const goal = this.graph.getVertex(goalId);
        
        if (!start || !goal) {
            this.isRunning = false;
            return { success: false, error: 'Start or goal vertex not found' };
        }

        const queue = [start];
        start.setVisited(true);
        start.setDistance(0);
        this.visited.push(start);

        if (animate) {
            await this._animateVertex(start, 'visiting');
        }

        while (queue.length > 0 && this.isRunning) {
            const current = queue.shift();
            
            if (current.getId() === goalId) {
                this.path = this._reconstructPath(start, goal);
                this.isRunning = false;
                return { 
                    success: true, 
                    path: this.path, 
                    distance: goal.getDistance(),
                    visited: this.visited.length
                };
            }

            const neighbors = this.graph.getNeighbors(current.getId());
            
            for (const neighbor of neighbors) {
                if (!neighbor.isVisited()) {
                    neighbor.setVisited(true);
                    neighbor.setDistance(current.getDistance() + 1);
                    neighbor.setPrevious(current);
                    this.visited.push(neighbor);
                    queue.push(neighbor);

                    if (animate) {
                        await this._animateVertex(neighbor, 'visiting');
                        await this._sleep(this.animationSpeed);
                    }
                }
            }
        }

        this.isRunning = false;
        return { success: false, error: 'No path found' };
    }

    _reconstructPath(start, goal) {
        const path = [];
        let current = goal;
        
        while (current && current !== start) {
            path.unshift(current);
            current = current.getPrevious();
        }
        
        if (current === start) {
            path.unshift(start);
        }
        
        return path;
    }

    async _animateVertex(vertex, state) {
        // This will be implemented in the visualization layer
        console.log(`BFS: ${state} vertex ${vertex.getName()}`);
    }

    _sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    stop() {
        this.isRunning = false;
    }

    setAnimationSpeed(speed) {
        this.animationSpeed = speed;
    }
}

/**
 * DIJKSTRA'S ALGORITHM
 * Time Complexity: O((V + E) log V) with priority queue
 * Space Complexity: O(V)
 * 
 * Pseudocode:
 * Dijkstra(graph, start, goal):
 *   1. Initialize priority queue with start vertex (distance 0)
 *   2. Set all other vertices to distance infinity
 *   3. While priority queue is not empty:
 *      a. Extract vertex v with minimum distance
 *      b. If v is goal, return path
 *      c. For each neighbor of v:
 *         - Calculate new distance = v.distance + edge_weight
 *         - If new distance < neighbor.distance:
 *           - Update neighbor.distance
 *           - Set neighbor.previous = v
 *           - Add neighbor to priority queue
 *   4. Return no path found
 */
class DijkstraAlgorithm {
    constructor(graph) {
        this.graph = graph;
        this.visited = [];
        this.path = [];
        this.isRunning = false;
        this.animationSpeed = 1000;
    }

    async findPath(startId, goalId, animate = true) {
        this.isRunning = true;
        this.visited = [];
        this.path = [];
        
        // Reset all vertices
        this.graph.resetVertices();
        
        const start = this.graph.getVertex(startId);
        const goal = this.graph.getVertex(goalId);
        
        if (!start || !goal) {
            this.isRunning = false;
            return { success: false, error: 'Start or goal vertex not found' };
        }

        // Priority queue implementation using array with sorting
        const priorityQueue = [{ vertex: start, distance: 0 }];
        start.setDistance(0);

        while (priorityQueue.length > 0 && this.isRunning) {
            // Sort by distance and get minimum
            priorityQueue.sort((a, b) => a.distance - b.distance);
            const { vertex: current, distance } = priorityQueue.shift();
            
            if (current.isVisited()) {
                continue;
            }

            current.setVisited(true);
            this.visited.push(current);

            if (animate) {
                await this._animateVertex(current, 'visiting');
            }

            if (current.getId() === goalId) {
                this.path = this._reconstructPath(start, goal);
                this.isRunning = false;
                return { 
                    success: true, 
                    path: this.path, 
                    distance: goal.getDistance(),
                    visited: this.visited.length
                };
            }

            const neighbors = this.graph.getNeighbors(current.getId());
            
            for (const neighbor of neighbors) {
                if (!neighbor.isVisited()) {
                    const edgeWeight = this.graph.getEdgeWeight(current.getId(), neighbor.getId());
                    const newDistance = distance + edgeWeight;
                    
                    if (newDistance < neighbor.getDistance()) {
                        neighbor.setDistance(newDistance);
                        neighbor.setPrevious(current);
                        priorityQueue.push({ vertex: neighbor, distance: newDistance });
                    }
                }
            }

            if (animate) {
                await this._sleep(this.animationSpeed);
            }
        }

        this.isRunning = false;
        return { success: false, error: 'No path found' };
    }

    _reconstructPath(start, goal) {
        const path = [];
        let current = goal;
        
        while (current && current !== start) {
            path.unshift(current);
            current = current.getPrevious();
        }
        
        if (current === start) {
            path.unshift(start);
        }
        
        return path;
    }

    async _animateVertex(vertex, state) {
        // This will be implemented in the visualization layer
        console.log(`Dijkstra: ${state} vertex ${vertex.getName()}`);
    }

    _sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    stop() {
        this.isRunning = false;
    }

    setAnimationSpeed(speed) {
        this.animationSpeed = speed;
    }
}

/**
 * A* ALGORITHM (Advanced Pathfinding)
 * Time Complexity: O(b^d) where b is branching factor, d is depth
 * Space Complexity: O(b^d)
 * 
 * Pseudocode:
 * AStar(graph, start, goal, heuristic):
 *   1. Initialize open set with start vertex (f = g + h)
 *   2. Initialize closed set as empty
 *   3. While open set is not empty:
 *      a. Get vertex with lowest f score
 *      b. If vertex is goal, return path
 *      c. Move vertex to closed set
 *      d. For each neighbor:
 *         - Calculate tentative g score
 *         - If better path found:
 *           - Update g, h, f scores
 *           - Add to open set if not already
 *   4. Return no path found
 */
class AStarAlgorithm {
    constructor(graph, heuristic = null) {
        this.graph = graph;
        this.heuristic = heuristic || this._defaultHeuristic;
        this.visited = [];
        this.path = [];
        this.isRunning = false;
        this.animationSpeed = 1000;
    }

    _defaultHeuristic(vertex, goal) {
        // Euclidean distance as default heuristic
        const dx = vertex.getX() - goal.getX();
        const dy = vertex.getY() - goal.getY();
        return Math.sqrt(dx * dx + dy * dy);
    }

    async findPath(startId, goalId, animate = true) {
        this.isRunning = true;
        this.visited = [];
        this.path = [];
        
        // Reset all vertices
        this.graph.resetVertices();
        
        const start = this.graph.getVertex(startId);
        const goal = this.graph.getVertex(goalId);
        
        if (!start || !goal) {
            this.isRunning = false;
            return { success: false, error: 'Start or goal vertex not found' };
        }

        const openSet = [{ vertex: start, f: 0, g: 0, h: 0 }];
        const closedSet = new Set();
        
        start.setDistance(0);

        while (openSet.length > 0 && this.isRunning) {
            // Sort by f score and get minimum
            openSet.sort((a, b) => a.f - b.f);
            const { vertex: current, g } = openSet.shift();
            
            if (closedSet.has(current.getId())) {
                continue;
            }

            closedSet.add(current.getId());
            current.setVisited(true);
            this.visited.push(current);

            if (animate) {
                await this._animateVertex(current, 'visiting');
            }

            if (current.getId() === goalId) {
                this.path = this._reconstructPath(start, goal);
                this.isRunning = false;
                return { 
                    success: true, 
                    path: this.path, 
                    distance: goal.getDistance(),
                    visited: this.visited.length
                };
            }

            const neighbors = this.graph.getNeighbors(current.getId());
            
            for (const neighbor of neighbors) {
                if (closedSet.has(neighbor.getId())) {
                    continue;
                }

                const edgeWeight = this.graph.getEdgeWeight(current.getId(), neighbor.getId());
                const tentativeG = g + edgeWeight;
                
                if (tentativeG < neighbor.getDistance()) {
                    neighbor.setDistance(tentativeG);
                    neighbor.setPrevious(current);
                    
                    const h = this.heuristic(neighbor, goal);
                    const f = tentativeG + h;
                    
                    // Add to open set if not already there
                    const existingIndex = openSet.findIndex(item => item.vertex.getId() === neighbor.getId());
                    if (existingIndex >= 0) {
                        openSet[existingIndex] = { vertex: neighbor, f, g: tentativeG, h };
                    } else {
                        openSet.push({ vertex: neighbor, f, g: tentativeG, h });
                    }
                }
            }

            if (animate) {
                await this._sleep(this.animationSpeed);
            }
        }

        this.isRunning = false;
        return { success: false, error: 'No path found' };
    }

    _reconstructPath(start, goal) {
        const path = [];
        let current = goal;
        
        while (current && current !== start) {
            path.unshift(current);
            current = current.getPrevious();
        }
        
        if (current === start) {
            path.unshift(start);
        }
        
        return path;
    }

    async _animateVertex(vertex, state) {
        // This will be implemented in the visualization layer
        console.log(`A*: ${state} vertex ${vertex.getName()}`);
    }

    _sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    stop() {
        this.isRunning = false;
    }

    setAnimationSpeed(speed) {
        this.animationSpeed = speed;
    }
}

// Initialize global instances
window.telecomGraph = new Graph(false, true); // Undirected, weighted graph
window.bfsAlgorithm = new BreadthFirstSearch(window.telecomGraph);
window.dijkstraAlgorithm = new DijkstraAlgorithm(window.telecomGraph);
window.astarAlgorithm = new AStarAlgorithm(window.telecomGraph);

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { 
        Vertex, 
        Edge, 
        Graph, 
        BreadthFirstSearch, 
        DijkstraAlgorithm, 
        AStarAlgorithm 
    };
}

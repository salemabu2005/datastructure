// Visualization Implementation for Libyana Mobile Phone System
// Using D3.js for interactive data structure visualizations

// ============================================================================
// STACK VISUALIZATION - Recent Customer Queries
// ============================================================================

function renderStackVisualization() {
    const container = document.getElementById('stack-visualization');
    container.innerHTML = '';
    
    const elements = window.customerQueryStack.getAllElements();
    const width = container.clientWidth;
    const height = 250;
    
    const svg = d3.select(container)
        .append('svg')
        .attr('width', width)
        .attr('height', height);
    
    if (elements.length === 0) {
        svg.append('text')
            .attr('x', width / 2)
            .attr('y', height / 2)
            .attr('text-anchor', 'middle')
            .attr('fill', '#6b7280')
            .text('Stack is empty');
        return;
    }
    
    const cardWidth = Math.min(200, width - 40);
    const cardHeight = 60;
    const spacing = 10;
    
    elements.forEach((element, index) => {
        const y = height - (index + 1) * (cardHeight + spacing);
        const x = (width - cardWidth) / 2;
        
        // Stack card
        const card = svg.append('g')
            .attr('class', 'stack-card')
            .attr('transform', `translate(${x}, ${y})`);
        
        // Card background
        card.append('rect')
            .attr('width', cardWidth)
            .attr('height', cardHeight)
            .attr('rx', 8)
            .attr('fill', index === 0 ? '#3b82f6' : '#ffffff')
            .attr('stroke', '#e5e7eb')
            .attr('stroke-width', 1);
        
        // Customer name
        card.append('text')
            .attr('x', 10)
            .attr('y', 20)
            .attr('fill', index === 0 ? '#ffffff' : '#1f2937')
            .attr('font-weight', '600')
            .text(element.customerName);
        
        // Query type
        card.append('text')
            .attr('x', 10)
            .attr('y', 35)
            .attr('fill', index === 0 ? '#e0e7ff' : '#6b7280')
            .attr('font-size', '12px')
            .text(element.queryType);
        
        // Status
        card.append('text')
            .attr('x', 10)
            .attr('y', 50)
            .attr('fill', index === 0 ? '#e0e7ff' : '#6b7280')
            .attr('font-size', '12px')
            .text(element.status);
        
        // Stack indicator
        if (index === 0) {
            card.append('text')
                .attr('x', cardWidth - 10)
                .attr('y', 20)
                .attr('text-anchor', 'end')
                .attr('fill', '#ffffff')
                .attr('font-weight', 'bold')
                .text('TOP');
        }
    });
    
    // Update counter
    document.getElementById('stack-count').textContent = elements.length;
}

// ============================================================================
// QUEUE VISUALIZATION - Service Lines
// ============================================================================

function renderQueueVisualization() {
    const container = document.getElementById('queue-visualization');
    container.innerHTML = '';
    
    const elements = window.serviceQueue.getAllElements();
    const width = container.clientWidth;
    const height = 250;
    
    const svg = d3.select(container)
        .append('svg')
        .attr('width', width)
        .attr('height', height);
    
    if (elements.length === 0) {
        svg.append('text')
            .attr('x', width / 2)
            .attr('y', height / 2)
            .attr('text-anchor', 'middle')
            .attr('fill', '#6b7280')
            .text('Queue is empty');
        return;
    }
    
    const cardWidth = 120;
    const cardHeight = 80;
    const spacing = 15;
    const startX = 20;
    const startY = (height - cardHeight) / 2;
    
    // Queue line
    svg.append('line')
        .attr('x1', startX - 10)
        .attr('y1', startY + cardHeight / 2)
        .attr('x2', startX + elements.length * (cardWidth + spacing) + 10)
        .attr('y2', startY + cardHeight / 2)
        .attr('stroke', '#e5e7eb')
        .attr('stroke-width', 2);
    
    elements.forEach((element, index) => {
        const x = startX + index * (cardWidth + spacing);
        const y = startY;
        
        // Queue item
        const item = svg.append('g')
            .attr('class', 'queue-item')
            .attr('transform', `translate(${x}, ${y})`);
        
        // Item background
        item.append('rect')
            .attr('width', cardWidth)
            .attr('height', cardHeight)
            .attr('rx', 6)
            .attr('fill', index === 0 ? '#10b981' : '#ffffff')
            .attr('stroke', '#e5e7eb')
            .attr('stroke-width', 1);
        
        // Customer name
        item.append('text')
            .attr('x', cardWidth / 2)
            .attr('y', 25)
            .attr('text-anchor', 'middle')
            .attr('fill', index === 0 ? '#ffffff' : '#1f2937')
            .attr('font-weight', '600')
            .attr('font-size', '12px')
            .text(element.name);
        
        // Service type
        item.append('text')
            .attr('x', cardWidth / 2)
            .attr('y', 45)
            .attr('text-anchor', 'middle')
            .attr('fill', index === 0 ? '#d1fae5' : '#6b7280')
            .attr('font-size', '10px')
            .text(element.serviceType);
        
        // Position indicator
        item.append('text')
            .attr('x', cardWidth / 2)
            .attr('y', 65)
            .attr('text-anchor', 'middle')
            .attr('fill', index === 0 ? '#d1fae5' : '#6b7280')
            .attr('font-size', '10px')
            .text(`#${index + 1}`);
        
        // Front indicator
        if (index === 0) {
            item.append('text')
                .attr('x', cardWidth + 5)
                .attr('y', cardHeight / 2)
                .attr('fill', '#10b981')
                .attr('font-weight', 'bold')
                .attr('font-size', '12px')
                .text('FRONT');
        }
    });
    
    // Update counter
    document.getElementById('queue-count').textContent = elements.length;
}

// ============================================================================
// TREE VISUALIZATION - SIM Card Storage
// ============================================================================

function renderTreeVisualization() {
    const container = document.getElementById('tree-visualization');
    container.innerHTML = '';
    
    const treeData = window.simCardTree.getTreeStructure();
    const width = container.clientWidth;
    const height = 300;
    
    const svg = d3.select(container)
        .append('svg')
        .attr('width', width)
        .attr('height', height);
    
    if (!treeData) {
        svg.append('text')
            .attr('x', width / 2)
            .attr('y', height / 2)
            .attr('text-anchor', 'middle')
            .attr('fill', '#6b7280')
            .text('Tree is empty');
        return;
    }
    
    // Create hierarchical layout
    const tree = d3.tree().size([width - 40, height - 40]);
    const root = d3.hierarchy(treeData);
    tree(root);
    
    // Draw links
    svg.selectAll('.link')
        .data(root.links())
        .enter()
        .append('path')
        .attr('class', 'link')
        .attr('d', d3.linkHorizontal()
            .x(d => d.y)
            .y(d => d.x))
        .attr('fill', 'none')
        .attr('stroke', '#e5e7eb')
        .attr('stroke-width', 2);
    
    // Draw nodes
    const nodes = svg.selectAll('.node')
        .data(root.descendants())
        .enter()
        .append('g')
        .attr('class', 'node')
        .attr('transform', d => `translate(${d.y},${d.x})`);
    
    // Node circles
    nodes.append('circle')
        .attr('r', 25)
        .attr('fill', '#8b5cf6')
        .attr('stroke', '#7c3aed')
        .attr('stroke-width', 2);
    
    // SIM number
    nodes.append('text')
        .attr('dy', -5)
        .attr('text-anchor', 'middle')
        .attr('fill', '#ffffff')
        .attr('font-size', '8px')
        .text(d => d.data.data.simNumber.slice(-4));
    
    // Customer name
    nodes.append('text')
        .attr('dy', 8)
        .attr('text-anchor', 'middle')
        .attr('fill', '#ffffff')
        .attr('font-size', '8px')
        .text(d => d.data.data.customerName.split(' ')[0]);
    
    // Status indicator
    nodes.append('circle')
        .attr('r', 4)
        .attr('cx', 15)
        .attr('cy', -15)
        .attr('fill', d => {
            switch(d.data.data.status) {
                case 'Active': return '#10b981';
                case 'Suspended': return '#f59e0b';
                case 'Expired': return '#ef4444';
                default: return '#6b7280';
            }
        });
    
    // Update counter
    document.getElementById('tree-count').textContent = window.simCardTree.size;
}

// ============================================================================
// ARRAY/LIST VISUALIZATION - Customer Records
// ============================================================================

function renderArrayVisualization() {
    const container = document.getElementById('array-visualization');
    container.innerHTML = '';
    
    const elements = window.customerArray.getAllElements();
    const width = container.clientWidth;
    const height = 250;
    
    const svg = d3.select(container)
        .append('svg')
        .attr('width', width)
        .attr('height', height);
    
    if (elements.length === 0) {
        svg.append('text')
            .attr('x', width / 2)
            .attr('y', height / 2)
            .attr('text-anchor', 'middle')
            .attr('fill', '#6b7280')
            .text('Array is empty');
        return;
    }
    
    const cardWidth = 150;
    const cardHeight = 100;
    const spacing = 10;
    const startX = 20;
    const startY = 20;
    
    // Calculate layout
    const itemsPerRow = Math.floor((width - 40) / (cardWidth + spacing));
    const rows = Math.ceil(elements.length / itemsPerRow);
    
    elements.forEach((element, index) => {
        const row = Math.floor(index / itemsPerRow);
        const col = index % itemsPerRow;
        const x = startX + col * (cardWidth + spacing);
        const y = startY + row * (cardHeight + spacing);
        
        // Array item
        const item = svg.append('g')
            .attr('class', 'customer-row')
            .attr('transform', `translate(${x}, ${y})`);
        
        // Item background
        item.append('rect')
            .attr('width', cardWidth)
            .attr('height', cardHeight)
            .attr('rx', 6)
            .attr('fill', '#ffffff')
            .attr('stroke', '#e5e7eb')
            .attr('stroke-width', 1);
        
        // Customer ID
        item.append('text')
            .attr('x', 10)
            .attr('y', 20)
            .attr('fill', '#1f2937')
            .attr('font-weight', '600')
            .attr('font-size', '12px')
            .text(element.customerId);
        
        // Customer name
        item.append('text')
            .attr('x', 10)
            .attr('y', 35)
            .attr('fill', '#374151')
            .attr('font-size', '11px')
            .text(element.name);
        
        // Phone number
        item.append('text')
            .attr('x', 10)
            .attr('y', 50)
            .attr('fill', '#6b7280')
            .attr('font-size', '10px')
            .text(element.phone);
        
        // Plan
        item.append('text')
            .attr('x', 10)
            .attr('y', 65)
            .attr('fill', '#6b7280')
            .attr('font-size', '10px')
            .text(element.plan);
        
        // Index indicator
        item.append('text')
            .attr('x', cardWidth - 10)
            .attr('y', 20)
            .attr('text-anchor', 'end')
            .attr('fill', '#9ca3af')
            .attr('font-size', '10px')
            .text(`[${index}]`);
    });
    
    // Update counter
    document.getElementById('array-count').textContent = elements.length;
}

// ============================================================================
// PRIORITY QUEUE VISUALIZATION
// ============================================================================

function renderPriorityQueueVisualization() {
    const container = document.getElementById('priority-queue-visualization');
    if (!container) return;
    
    container.innerHTML = '';
    
    const elements = window.priorityQueue.getAllElements();
    const width = container.clientWidth;
    const height = 200;
    
    const svg = d3.select(container)
        .append('svg')
        .attr('width', width)
        .attr('height', height);
    
    if (elements.length === 0) {
        svg.append('text')
            .attr('x', width / 2)
            .attr('y', height / 2)
            .attr('text-anchor', 'middle')
            .attr('fill', '#6b7280')
            .text('Priority Queue is empty');
        return;
    }
    
    const cardWidth = 120;
    const cardHeight = 60;
    const spacing = 10;
    const startX = 20;
    const startY = (height - cardHeight) / 2;
    
    elements.forEach((element, index) => {
        const x = startX + index * (cardWidth + spacing);
        const y = startY;
        
        // Priority item
        const item = svg.append('g')
            .attr('transform', `translate(${x}, ${y})`);
        
        // Item background
        item.append('rect')
            .attr('width', cardWidth)
            .attr('height', cardHeight)
            .attr('rx', 6)
            .attr('fill', index === 0 ? '#8b5cf6' : '#ffffff')
            .attr('stroke', '#e5e7eb')
            .attr('stroke-width', 1);
        
        // Customer name
        item.append('text')
            .attr('x', cardWidth / 2)
            .attr('y', 25)
            .attr('text-anchor', 'middle')
            .attr('fill', index === 0 ? '#ffffff' : '#1f2937')
            .attr('font-weight', '600')
            .attr('font-size', '11px')
            .text(element.name);
        
        // Priority level
        item.append('text')
            .attr('x', cardWidth / 2)
            .attr('y', 45)
            .attr('text-anchor', 'middle')
            .attr('fill', index === 0 ? '#ddd6fe' : '#6b7280')
            .attr('font-size', '10px')
            .text(`Priority: ${element.priority}`);
    });
}

// ============================================================================
// ANIMATION FUNCTIONS
// ============================================================================

function animateStackPush() {
    const container = document.getElementById('stack-visualization');
    const cards = container.querySelectorAll('.stack-card');
    
    cards.forEach((card, index) => {
        card.style.transition = 'transform 0.3s ease';
        card.style.transform = `translateY(${index * 5}px)`;
    });
}

function animateQueueDequeue() {
    const container = document.getElementById('queue-visualization');
    const items = container.querySelectorAll('.queue-item');
    
    if (items.length > 0) {
        const firstItem = items[0];
        firstItem.style.transition = 'transform 0.5s ease, opacity 0.5s ease';
        firstItem.style.transform = 'translateX(-200px)';
        firstItem.style.opacity = '0';
        
        setTimeout(() => {
            renderQueueVisualization();
        }, 500);
    }
}

function animateTreeInsert() {
    const container = document.getElementById('tree-visualization');
    const nodes = container.querySelectorAll('.node');
    
    nodes.forEach((node, index) => {
        node.style.opacity = '0';
        node.style.transition = 'opacity 0.3s ease';
        
        setTimeout(() => {
            node.style.opacity = '1';
        }, index * 100);
    });
}

// ============================================================================
// UPDATE ALL VISUALIZATIONS
// ============================================================================

function updateAllVisualizations() {
    renderStackVisualization();
    renderQueueVisualization();
    renderTreeVisualization();
    renderArrayVisualization();
    renderPriorityQueueVisualization();
}

// ============================================================================
// EXPORT FUNCTIONS
// ============================================================================

window.renderStackVisualization = renderStackVisualization;
window.renderQueueVisualization = renderQueueVisualization;
window.renderTreeVisualization = renderTreeVisualization;
window.renderArrayVisualization = renderArrayVisualization;
window.renderPriorityQueueVisualization = renderPriorityQueueVisualization;
window.updateAllVisualizations = updateAllVisualizations;
window.animateStackPush = animateStackPush;
window.animateQueueDequeue = animateQueueDequeue;
window.animateTreeInsert = animateTreeInsert;

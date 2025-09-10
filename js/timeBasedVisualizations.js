// Time-Based Data Visualizations Module
// Task 3: Simulation of Time-Based and Ordered Data
// Libyana Mobile Phone - Digital Transformation Project

class TimeBasedVisualizer {
    constructor() {
        this.animationSpeed = 500;
        this.isAnimating = false;
    }

    // Render customer registration dashboard
    renderCustomerRegistrationDashboard() {
        const container = document.getElementById('customer-registration-dashboard');
        if (!container) return;

        const stats = window.customerRegistrationSystem.getRegistrationStats();
        
        container.innerHTML = `
            <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div class="bg-blue-100 p-4 rounded-lg">
                    <h3 class="text-lg font-semibold text-blue-800">Total Registrations</h3>
                    <p class="text-3xl font-bold text-blue-600">${stats.totalRegistrations}</p>
                </div>
                <div class="bg-green-100 p-4 rounded-lg">
                    <h3 class="text-lg font-semibold text-green-800">Completed</h3>
                    <p class="text-3xl font-bold text-green-600">${stats.completedRegistrations}</p>
                </div>
                <div class="bg-yellow-100 p-4 rounded-lg">
                    <h3 class="text-lg font-semibold text-yellow-800">Pending</h3>
                    <p class="text-3xl font-bold text-yellow-600">${stats.pendingRegistrations}</p>
                </div>
                <div class="bg-purple-100 p-4 rounded-lg">
                    <h3 class="text-lg font-semibold text-purple-800">Avg Wait Time</h3>
                    <p class="text-3xl font-bold text-purple-600">${stats.averageWaitTime.toFixed(1)}m</p>
                </div>
            </div>
        `;
    }

    // Render newest customers (Stack behavior - LIFO)
    renderNewestCustomers() {
        const container = document.getElementById('newest-customers');
        if (!container) return;

        const newestCustomers = window.customerRegistrationSystem.getNewestCustomers(10);
        
        container.innerHTML = `
            <div class="bg-white rounded-lg shadow p-6">
                <h3 class="text-lg font-semibold mb-4 flex items-center">
                    <svg class="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                    </svg>
                    Newest Customers (Stack - LIFO)
                </h3>
                <div class="space-y-2">
                    ${newestCustomers.map(customer => this.renderCustomerCard(customer, 'newest')).join('')}
                </div>
            </div>
        `;
    }

    // Render oldest customers (Queue behavior - FIFO)
    renderOldestCustomers() {
        const container = document.getElementById('oldest-customers');
        if (!container) return;

        const oldestCustomers = window.customerRegistrationSystem.getOldestCustomers(10);
        
        container.innerHTML = `
            <div class="bg-white rounded-lg shadow p-6">
                <h3 class="text-lg font-semibold mb-4 flex items-center">
                    <svg class="w-5 h-5 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    Service Queue (Queue - FIFO)
                </h3>
                <div class="space-y-2">
                    ${oldestCustomers.map(customer => this.renderCustomerCard(customer, 'queue')).join('')}
                </div>
            </div>
        `;
    }

    // Render priority-based service flow
    renderServiceFlow() {
        const container = document.getElementById('service-flow');
        if (!container) return;

        const serviceFlow = window.customerRegistrationSystem.getServiceFlow();
        
        container.innerHTML = `
            <div class="bg-white rounded-lg shadow p-6">
                <h3 class="text-lg font-semibold mb-4 flex items-center">
                    <svg class="w-5 h-5 mr-2 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    Priority Service Flow
                </h3>
                <div class="space-y-2">
                    ${serviceFlow.map((customer, index) => this.renderCustomerCard(customer, 'priority', index + 1)).join('')}
                </div>
            </div>
        `;
    }

    // Render individual customer card
    renderCustomerCard(customer, type, position = null) {
        const priorityColor = {
            'high': 'bg-red-100 border-red-300 text-red-800',
            'normal': 'bg-blue-100 border-blue-300 text-blue-800',
            'low': 'bg-gray-100 border-gray-300 text-gray-800'
        };

        const statusColor = {
            'pending': 'bg-yellow-100 text-yellow-800',
            'processing': 'bg-blue-100 text-blue-800',
            'completed': 'bg-green-100 text-green-800',
            'cancelled': 'bg-red-100 text-red-800'
        };

        const timeAgo = this.formatTimeAgo(customer.getTimestamp());
        const waitTime = customer.getEstimatedWaitTime();

        return `
            <div class="border rounded-lg p-4 ${priorityColor[customer.getPriority()]} transition-all duration-300 hover:shadow-md">
                <div class="flex justify-between items-start">
                    <div class="flex-1">
                        <div class="flex items-center space-x-2">
                            ${position ? `<span class="bg-gray-200 text-gray-700 px-2 py-1 rounded text-sm font-medium">#${position}</span>` : ''}
                            <h4 class="font-semibold">${customer.getName()}</h4>
                            <span class="px-2 py-1 rounded text-xs font-medium ${statusColor[customer.getStatus()]}">
                                ${customer.getStatus().toUpperCase()}
                            </span>
                        </div>
                        <p class="text-sm text-gray-600 mt-1">${customer.getPhoneNumber()}</p>
                        <p class="text-sm text-gray-600">${customer.getRegistrationType().toUpperCase()} • ${timeAgo}</p>
                        ${waitTime > 0 ? `<p class="text-sm text-orange-600">Wait: ${waitTime.toFixed(0)} min</p>` : ''}
                    </div>
                    <div class="text-right">
                        <div class="text-xs text-gray-500">ID: ${customer.getId().substr(-8)}</div>
                        <div class="text-xs text-gray-500">Priority: ${customer.getPriority()}</div>
                    </div>
                </div>
            </div>
        `;
    }

    // Render timestamp-based search results
    renderTimestampSearch(startTime, endTime) {
        const container = document.getElementById('timestamp-search-results');
        if (!container) return;

        const results = window.customerRegistrationSystem.searchByTimestamp(startTime, endTime);
        
        container.innerHTML = `
            <div class="bg-white rounded-lg shadow p-6">
                <h3 class="text-lg font-semibold mb-4 flex items-center">
                    <svg class="w-5 h-5 mr-2 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                    </svg>
                    Search Results (${results.length} customers found)
                </h3>
                <div class="space-y-2">
                    ${results.map(customer => this.renderCustomerCard(customer, 'search')).join('')}
                </div>
            </div>
        `;
    }

    // Render service flow simulation
    renderServiceFlowSimulation() {
        const container = document.getElementById('service-flow-simulation');
        if (!container) return;

        const stats = window.serviceFlowSimulator.getSimulationStats();
        
        container.innerHTML = `
            <div class="bg-white rounded-lg shadow p-6">
                <h3 class="text-lg font-semibold mb-4 flex items-center">
                    <svg class="w-5 h-5 mr-2 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                    </svg>
                    Service Flow Simulation
                    <span class="ml-2 px-2 py-1 rounded text-xs ${stats.isRunning ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}">
                        ${stats.isRunning ? 'RUNNING' : 'STOPPED'}
                    </span>
                </h3>
                
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div class="bg-blue-50 p-3 rounded">
                        <p class="text-sm text-blue-600">Total Agents</p>
                        <p class="text-xl font-bold text-blue-800">${stats.totalAgents}</p>
                    </div>
                    <div class="bg-green-50 p-3 rounded">
                        <p class="text-sm text-green-600">Available</p>
                        <p class="text-xl font-bold text-green-800">${stats.availableAgents}</p>
                    </div>
                    <div class="bg-purple-50 p-3 rounded">
                        <p class="text-sm text-purple-600">Processing</p>
                        <p class="text-xl font-bold text-purple-800">${stats.totalAgents - stats.availableAgents}</p>
                    </div>
                </div>

                <div class="space-y-2">
                    <h4 class="font-semibold text-gray-700">Service Agents</h4>
                    ${stats.agentStats.map(agent => `
                        <div class="flex justify-between items-center p-2 border rounded ${agent.isAvailable ? 'bg-green-50' : 'bg-red-50'}">
                            <span class="font-medium">${agent.name}</span>
                            <div class="flex space-x-2">
                                <span class="text-sm text-gray-600">Processed: ${agent.customersProcessed}</span>
                                <span class="px-2 py-1 rounded text-xs ${agent.isAvailable ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'}">
                                    ${agent.isAvailable ? 'Available' : 'Busy'}
                                </span>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    // Render time-based analytics chart
    renderTimeBasedAnalytics() {
        const container = document.getElementById('time-based-analytics');
        if (!container) return;

        const stats = window.customerRegistrationSystem.getRegistrationStats();
        const history = window.customerRegistrationSystem._registrationHistory;
        
        // Create hourly registration data
        const hourlyData = this.generateHourlyData(history);
        
        container.innerHTML = `
            <div class="bg-white rounded-lg shadow p-6">
                <h3 class="text-lg font-semibold mb-4 flex items-center">
                    <svg class="w-5 h-5 mr-2 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                    </svg>
                    Time-Based Analytics
                </h3>
                <div id="analytics-chart" class="h-64"></div>
            </div>
        `;

        // Render D3.js chart
        this.renderAnalyticsChart(hourlyData);
    }

    // Generate hourly registration data
    generateHourlyData(history) {
        const now = new Date();
        const hourlyData = [];
        
        for (let i = 23; i >= 0; i--) {
            const hour = new Date(now.getTime() - (i * 60 * 60 * 1000));
            const nextHour = new Date(hour.getTime() + (60 * 60 * 1000));
            
            let count = 0;
            for (let j = 0; j < history.size(); j++) {
                const customer = history.get(j);
                if (customer.getTimestamp() >= hour && customer.getTimestamp() < nextHour) {
                    count++;
                }
            }
            
            hourlyData.push({
                hour: hour.getHours(),
                count: count,
                time: hour.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
            });
        }
        
        return hourlyData;
    }

    // Render analytics chart using D3.js
    renderAnalyticsChart(data) {
        const container = d3.select('#analytics-chart');
        container.selectAll('*').remove();

        const width = container.node().clientWidth;
        const height = 200;
        const margin = { top: 20, right: 20, bottom: 30, left: 40 };

        const svg = container
            .append('svg')
            .attr('width', width)
            .attr('height', height);

        const xScale = d3.scaleBand()
            .domain(data.map(d => d.time))
            .range([margin.left, width - margin.right])
            .padding(0.1);

        const yScale = d3.scaleLinear()
            .domain([0, d3.max(data, d => d.count)])
            .range([height - margin.bottom, margin.top]);

        // Bars
        svg.selectAll('rect')
            .data(data)
            .enter()
            .append('rect')
            .attr('x', d => xScale(d.time))
            .attr('y', d => yScale(d.count))
            .attr('width', xScale.bandwidth())
            .attr('height', d => height - margin.bottom - yScale(d.count))
            .attr('fill', '#4f46e5')
            .attr('rx', 2);

        // X-axis
        svg.append('g')
            .attr('transform', `translate(0,${height - margin.bottom})`)
            .call(d3.axisBottom(xScale))
            .selectAll('text')
            .style('font-size', '10px');

        // Y-axis
        svg.append('g')
            .attr('transform', `translate(${margin.left},0)`)
            .call(d3.axisLeft(yScale))
            .selectAll('text')
            .style('font-size', '10px');
    }

    // Utility function to format time ago
    formatTimeAgo(timestamp) {
        const now = new Date();
        const diffInMinutes = Math.floor((now - timestamp) / (1000 * 60));
        
        if (diffInMinutes < 1) return 'Just now';
        if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
        
        const diffInHours = Math.floor(diffInMinutes / 60);
        if (diffInHours < 24) return `${diffInHours}h ago`;
        
        const diffInDays = Math.floor(diffInHours / 24);
        return `${diffInDays}d ago`;
    }

    // Update all visualizations
    updateAllVisualizations() {
        this.renderCustomerRegistrationDashboard();
        this.renderNewestCustomers();
        this.renderOldestCustomers();
        this.renderServiceFlow();
        this.renderServiceFlowSimulation();
        this.renderTimeBasedAnalytics();
    }

    // Animate customer registration
    animateCustomerRegistration(customer) {
        const container = document.getElementById('newest-customers');
        if (!container) return;

        // Add animation class
        const customerCard = container.querySelector(`[data-customer-id="${customer.getId()}"]`);
        if (customerCard) {
            customerCard.classList.add('animate-pulse', 'bg-blue-200');
            setTimeout(() => {
                customerCard.classList.remove('animate-pulse', 'bg-blue-200');
            }, 2000);
        }
    }
}

// Initialize global visualizer
window.timeBasedVisualizer = new TimeBasedVisualizer();

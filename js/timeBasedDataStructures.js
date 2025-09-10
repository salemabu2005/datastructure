// Time-Based Data Structures Module
// Task 3: Simulation of Time-Based and Ordered Data
// Libyana Mobile Phone - Digital Transformation Project

/**
 * CUSTOMER REGISTRATION SYSTEM
 * Formal ADT Definition using Imperative OO Notation
 * 
 * ADT CustomerRegistrationSystem {
 *   Data: 
 *     - customerQueue: Queue<Customer>
 *     - recentCustomers: Stack<Customer>
 *     - registrationHistory: Array<Customer>
 *     - timestamp: DateTime
 *   
 *   Operations:
 *     + registerCustomer(customer: Customer): Boolean
 *     + getNewestCustomers(): Stack<Customer>
 *     + getOldestCustomers(): Queue<Customer>
 *     + searchByTimestamp(start: DateTime, end: DateTime): Array<Customer>
 *     + getServiceFlow(): Array<Customer>
 *     + getRegistrationStats(): RegistrationStats
 * }
 */

class Customer {
    constructor(id, name, phoneNumber, registrationType, priority = 'normal') {
        this.id = id;
        this.name = name;
        this.phoneNumber = phoneNumber;
        this.registrationType = registrationType; // 'new', 'renewal', 'upgrade', 'complaint'
        this.priority = priority; // 'high', 'normal', 'low'
        this.timestamp = new Date();
        this.status = 'pending'; // 'pending', 'processing', 'completed', 'cancelled'
        this.serviceAgent = null;
        this.estimatedWaitTime = 0;
    }

    // Encapsulation: Getters and setters for controlled access
    getId() { return this.id; }
    getName() { return this.name; }
    getPhoneNumber() { return this.phoneNumber; }
    getRegistrationType() { return this.registrationType; }
    getPriority() { return this.priority; }
    getTimestamp() { return this.timestamp; }
    getStatus() { return this.status; }
    getServiceAgent() { return this.serviceAgent; }
    getEstimatedWaitTime() { return this.estimatedWaitTime; }

    setStatus(status) { 
        if (['pending', 'processing', 'completed', 'cancelled'].includes(status)) {
            this.status = status; 
        }
    }
    
    setServiceAgent(agent) { this.serviceAgent = agent; }
    setEstimatedWaitTime(time) { this.estimatedWaitTime = time; }

    // Abstraction: High-level operations
    isHighPriority() { return this.priority === 'high'; }
    isCompleted() { return this.status === 'completed'; }
    getAgeInMinutes() { return (new Date() - this.timestamp) / (1000 * 60); }
    
    // Object-oriented modularity: Customer-specific behavior
    calculatePriorityScore() {
        let score = 0;
        if (this.priority === 'high') score += 100;
        if (this.registrationType === 'complaint') score += 50;
        if (this.getAgeInMinutes() > 30) score += 25; // Older requests get higher priority
        return score;
    }

    toString() {
        return `Customer(${this.id}, ${this.name}, ${this.registrationType}, ${this.priority})`;
    }
}

/**
 * TIME-BASED CUSTOMER REGISTRATION SYSTEM
 * Implements both Stack and Queue behaviors for different ordering requirements
 */
class CustomerRegistrationSystem {
    constructor() {
        // Encapsulation: Private data members
        this._customerQueue = new FIFOQueue(); // FIFO for service order
        this._recentCustomers = new Stack(); // LIFO for newest first
        this._registrationHistory = new CustomerArray(); // Complete history
        this._priorityQueue = new PriorityQueue(); // Priority-based service
        this._systemStartTime = new Date();
        this._totalRegistrations = 0;
        this._completedRegistrations = 0;
    }

    // Abstraction: High-level registration interface
    registerCustomer(customerData) {
        try {
            const customer = new Customer(
                this._generateCustomerId(),
                customerData.name,
                customerData.phoneNumber,
                customerData.registrationType,
                customerData.priority || 'normal'
            );

            // Add to all relevant data structures
            this._customerQueue.enqueue(customer);
            this._recentCustomers.push(customer);
            this._registrationHistory.insert(this._registrationHistory.size(), customer);
            this._priorityQueue.enqueue(customer, customer.calculatePriorityScore());
            
            this._totalRegistrations++;
            this._updateWaitTimes();
            
            return { success: true, customer: customer };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    // Time-based ordering: Newest to Oldest (Stack behavior)
    getNewestCustomers(limit = 10) {
        const newest = [];
        const tempStack = new Stack();
        const originalStack = this._recentCustomers;
        
        // Create a copy to avoid modifying original
        while (!originalStack.isEmpty() && newest.length < limit) {
            const customer = originalStack.pop();
            newest.push(customer);
            tempStack.push(customer);
        }
        
        // Restore original stack
        while (!tempStack.isEmpty()) {
            originalStack.push(tempStack.pop());
        }
        
        return newest;
    }

    // Time-based ordering: Oldest to Newest (Queue behavior)
    getOldestCustomers(limit = 10) {
        const oldest = [];
        const tempQueue = new FIFOQueue();
        const originalQueue = this._customerQueue;
        
        // Create a copy to avoid modifying original
        while (!originalQueue.isEmpty() && oldest.length < limit) {
            const customer = originalQueue.dequeue();
            oldest.push(customer);
            tempQueue.enqueue(customer);
        }
        
        // Restore original queue
        while (!tempQueue.isEmpty()) {
            originalQueue.enqueue(tempQueue.dequeue());
        }
        
        return oldest;
    }

    // Priority-based service flow
    getServiceFlow() {
        const serviceOrder = [];
        const tempPriorityQueue = new PriorityQueue();
        const originalPriorityQueue = this._priorityQueue;
        
        // Create a copy to avoid modifying original
        while (!originalPriorityQueue.isEmpty()) {
            const customer = originalPriorityQueue.dequeue();
            serviceOrder.push(customer);
            tempPriorityQueue.enqueue(customer, customer.calculatePriorityScore());
        }
        
        // Restore original priority queue
        while (!tempPriorityQueue.isEmpty()) {
            const customer = tempPriorityQueue.dequeue();
            originalPriorityQueue.enqueue(customer, customer.calculatePriorityScore());
        }
        
        return serviceOrder;
    }

    // Search by timestamp range
    searchByTimestamp(startTime, endTime) {
        const results = [];
        for (let i = 0; i < this._registrationHistory.size(); i++) {
            const customer = this._registrationHistory.get(i);
            if (customer.getTimestamp() >= startTime && customer.getTimestamp() <= endTime) {
                results.push(customer);
            }
        }
        return results.sort((a, b) => b.getTimestamp() - a.getTimestamp()); // Newest first
    }

    // Process next customer (FIFO with priority consideration)
    processNextCustomer(serviceAgent) {
        if (this._customerQueue.isEmpty()) {
            return { success: false, message: "No customers in queue" };
        }

        const customer = this._customerQueue.dequeue();
        customer.setStatus('processing');
        customer.setServiceAgent(serviceAgent);
        this._completedRegistrations++;
        
        return { success: true, customer: customer };
    }

    // Get registration statistics
    getRegistrationStats() {
        const now = new Date();
        const totalTime = (now - this._systemStartTime) / (1000 * 60); // minutes
        
        return {
            totalRegistrations: this._totalRegistrations,
            completedRegistrations: this._completedRegistrations,
            pendingRegistrations: this._customerQueue.size(),
            averageWaitTime: this._calculateAverageWaitTime(),
            systemUptime: totalTime,
            registrationRate: this._totalRegistrations / (totalTime / 60), // per hour
            priorityBreakdown: this._getPriorityBreakdown()
        };
    }

    // Encapsulation: Private helper methods
    _generateCustomerId() {
        return `CUST_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;
    }

    _updateWaitTimes() {
        const queueSize = this._customerQueue.size();
        const averageProcessingTime = 5; // minutes per customer
        
        // Update estimated wait times for all customers in queue
        const tempQueue = new FIFOQueue();
        while (!this._customerQueue.isEmpty()) {
            const customer = this._customerQueue.dequeue();
            customer.setEstimatedWaitTime(queueSize * averageProcessingTime);
            tempQueue.enqueue(customer);
        }
        
        // Restore queue
        while (!tempQueue.isEmpty()) {
            this._customerQueue.enqueue(tempQueue.dequeue());
        }
    }

    _calculateAverageWaitTime() {
        if (this._completedRegistrations === 0) return 0;
        
        let totalWaitTime = 0;
        for (let i = 0; i < this._registrationHistory.size(); i++) {
            const customer = this._registrationHistory.get(i);
            if (customer.isCompleted()) {
                totalWaitTime += customer.getAgeInMinutes();
            }
        }
        
        return totalWaitTime / this._completedRegistrations;
    }

    _getPriorityBreakdown() {
        const breakdown = { high: 0, normal: 0, low: 0 };
        
        for (let i = 0; i < this._registrationHistory.size(); i++) {
            const customer = this._registrationHistory.get(i);
            breakdown[customer.getPriority()]++;
        }
        
        return breakdown;
    }

    // Getters for encapsulation
    getQueueSize() { return this._customerQueue.size(); }
    getRecentCustomersSize() { return this._recentCustomers.currentSize; }
    getTotalHistorySize() { return this._registrationHistory.size(); }
    getSystemStartTime() { return this._systemStartTime; }
}

/**
 * SERVICE FLOW SIMULATOR
 * Demonstrates how stack and queue structures simulate real-world service flow
 */
class ServiceFlowSimulator {
    constructor(registrationSystem) {
        this.registrationSystem = registrationSystem;
        this.serviceAgents = [];
        this.currentTime = new Date();
        this.simulationSpeed = 1000; // milliseconds per simulation step
        this.isRunning = false;
    }

    // Add service agent
    addServiceAgent(agentId, name, specialization = 'general') {
        this.serviceAgents.push({
            id: agentId,
            name: name,
            specialization: specialization,
            isAvailable: true,
            customersProcessed: 0
        });
    }

    // Start simulation
    startSimulation() {
        this.isRunning = true;
        this._simulateServiceFlow();
    }

    // Stop simulation
    stopSimulation() {
        this.isRunning = false;
    }

    // Simulate service flow using both stack and queue behaviors
    async _simulateServiceFlow() {
        while (this.isRunning) {
            // Process customers using queue (FIFO) for fair service
            const availableAgent = this.serviceAgents.find(agent => agent.isAvailable);
            
            if (availableAgent && this.registrationSystem.getQueueSize() > 0) {
                const result = this.registrationSystem.processNextCustomer(availableAgent.id);
                
                if (result.success) {
                    availableAgent.isAvailable = false;
                    availableAgent.customersProcessed++;
                    
                    // Simulate processing time
                    setTimeout(() => {
                        result.customer.setStatus('completed');
                        availableAgent.isAvailable = true;
                    }, Math.random() * 5000 + 2000); // 2-7 seconds
                }
            }

            // Update system every second
            await new Promise(resolve => setTimeout(resolve, this.simulationSpeed));
        }
    }

    // Get simulation statistics
    getSimulationStats() {
        const agentStats = this.serviceAgents.map(agent => ({
            id: agent.id,
            name: agent.name,
            customersProcessed: agent.customersProcessed,
            isAvailable: agent.isAvailable
        }));

        return {
            isRunning: this.isRunning,
            totalAgents: this.serviceAgents.length,
            availableAgents: this.serviceAgents.filter(a => a.isAvailable).length,
            agentStats: agentStats,
            registrationStats: this.registrationSystem.getRegistrationStats()
        };
    }
}

// Initialize global instances
window.customerRegistrationSystem = new CustomerRegistrationSystem();
window.serviceFlowSimulator = new ServiceFlowSimulator(window.customerRegistrationSystem);

// Add some sample service agents
window.serviceFlowSimulator.addServiceAgent('AGENT_001', 'Ahmed Hassan', 'new_registrations');
window.serviceFlowSimulator.addServiceAgent('AGENT_002', 'Fatima Ali', 'complaints');
window.serviceFlowSimulator.addServiceAgent('AGENT_003', 'Omar Khalil', 'upgrades');

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Customer, CustomerRegistrationSystem, ServiceFlowSimulator };
}

// Time-Based Data Main Controller
// Task 3: Simulation of Time-Based and Ordered Data
// Libyana Mobile Phone - Digital Transformation Project

// Initialize Task 3 functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeTask3();
});

function initializeTask3() {
    console.log('Initializing Task 3: Time-Based and Ordered Data Simulation');
    
    // Initialize time-based visualizations
    window.timeBasedVisualizer.updateAllVisualizations();
    
    // Set default time range for search (last 24 hours)
    const now = new Date();
    const yesterday = new Date(now.getTime() - (24 * 60 * 60 * 1000));
    
    document.getElementById('search-start-time').value = yesterday.toISOString().slice(0, 16);
    document.getElementById('search-end-time').value = now.toISOString().slice(0, 16);
    
    // Add some sample data for demonstration
    addSampleCustomerData();
    
    console.log('Task 3 initialization completed');
}

// Customer Registration Functions
function showCustomerRegistrationForm() {
    const formHTML = `
        <form id="customer-registration-form" class="space-y-4">
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Customer Name</label>
                <input type="text" name="name" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="Enter customer name">
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                <input type="tel" name="phoneNumber" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="Enter phone number">
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Registration Type</label>
                <select name="registrationType" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="new">New Registration</option>
                    <option value="renewal">Service Renewal</option>
                    <option value="upgrade">Plan Upgrade</option>
                    <option value="complaint">Complaint</option>
                </select>
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Priority Level</label>
                <select name="priority" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="normal">Normal</option>
                    <option value="high">High Priority</option>
                    <option value="low">Low Priority</option>
                </select>
            </div>
        </form>
    `;

    showModal('Register New Customer', formHTML, () => {
        const formData = new FormData(document.getElementById('customer-registration-form'));
        const customerData = {
            name: formData.get('name'),
            phoneNumber: formData.get('phoneNumber'),
            registrationType: formData.get('registrationType'),
            priority: formData.get('priority')
        };

        const result = window.customerRegistrationSystem.registerCustomer(customerData);
        
        if (result.success) {
            showNotification('Customer registered successfully!', 'success');
            window.timeBasedVisualizer.updateAllVisualizations();
            window.timeBasedVisualizer.animateCustomerRegistration(result.customer);
        } else {
            showNotification('Registration failed: ' + result.error, 'error');
        }
    });
}

// Service Flow Simulation Functions
function startServiceFlowSimulation() {
    window.serviceFlowSimulator.startSimulation();
    showNotification('Service flow simulation started', 'success');
    window.timeBasedVisualizer.updateAllVisualizations();
    
    // Update simulation display every 2 seconds
    const simulationInterval = setInterval(() => {
        if (!window.serviceFlowSimulator.isRunning) {
            clearInterval(simulationInterval);
        } else {
            window.timeBasedVisualizer.updateAllVisualizations();
        }
    }, 2000);
}

function stopServiceFlowSimulation() {
    window.serviceFlowSimulator.stopSimulation();
    showNotification('Service flow simulation stopped', 'info');
    window.timeBasedVisualizer.updateAllVisualizations();
}

// Time-Based Search Functions
function searchByTimestamp() {
    const startTime = new Date(document.getElementById('search-start-time').value);
    const endTime = new Date(document.getElementById('search-end-time').value);
    
    if (startTime >= endTime) {
        showNotification('Start time must be before end time', 'error');
        return;
    }
    
    window.timeBasedVisualizer.renderTimestampSearch(startTime, endTime);
    showNotification(`Search completed for time range: ${startTime.toLocaleString()} - ${endTime.toLocaleString()}`, 'success');
}

// Add sample customer data for demonstration
function addSampleCustomerData() {
    const sampleCustomers = [
        {
            name: 'Ahmed Hassan',
            phoneNumber: '+218-91-234-5678',
            registrationType: 'new',
            priority: 'high'
        },
        {
            name: 'Fatima Ali',
            phoneNumber: '+218-92-345-6789',
            registrationType: 'complaint',
            priority: 'high'
        },
        {
            name: 'Omar Khalil',
            phoneNumber: '+218-93-456-7890',
            registrationType: 'upgrade',
            priority: 'normal'
        },
        {
            name: 'Aisha Mohamed',
            phoneNumber: '+218-94-567-8901',
            registrationType: 'renewal',
            priority: 'normal'
        },
        {
            name: 'Khalid Ibrahim',
            phoneNumber: '+218-95-678-9012',
            registrationType: 'new',
            priority: 'low'
        },
        {
            name: 'Mariam Ahmed',
            phoneNumber: '+218-96-789-0123',
            registrationType: 'complaint',
            priority: 'high'
        },
        {
            name: 'Youssef Omar',
            phoneNumber: '+218-97-890-1234',
            registrationType: 'upgrade',
            priority: 'normal'
        },
        {
            name: 'Nour Hassan',
            phoneNumber: '+218-98-901-2345',
            registrationType: 'renewal',
            priority: 'low'
        }
    ];

    // Add customers with staggered timestamps
    sampleCustomers.forEach((customer, index) => {
        setTimeout(() => {
            const result = window.customerRegistrationSystem.registerCustomer(customer);
            if (result.success) {
                console.log(`Added sample customer: ${customer.name}`);
            }
        }, index * 1000); // Stagger by 1 second each
    });

    // Update visualizations after all customers are added
    setTimeout(() => {
        window.timeBasedVisualizer.updateAllVisualizations();
    }, sampleCustomers.length * 1000 + 1000);
}

// Utility function to demonstrate time-based ordering
function demonstrateTimeBasedOrdering() {
    showNotification('Demonstrating time-based ordering...', 'info');
    
    // Show newest customers (Stack behavior)
    const newestCustomers = window.customerRegistrationSystem.getNewestCustomers(5);
    console.log('Newest customers (Stack - LIFO):', newestCustomers.map(c => c.getName()));
    
    // Show oldest customers (Queue behavior)
    const oldestCustomers = window.customerRegistrationSystem.getOldestCustomers(5);
    console.log('Service queue (Queue - FIFO):', oldestCustomers.map(c => c.getName()));
    
    // Show priority service flow
    const serviceFlow = window.customerRegistrationSystem.getServiceFlow();
    console.log('Priority service flow:', serviceFlow.map(c => `${c.getName()} (${c.getPriority()})`));
}

// Export functions for global access
window.showCustomerRegistrationForm = showCustomerRegistrationForm;
window.startServiceFlowSimulation = startServiceFlowSimulation;
window.stopServiceFlowSimulation = stopServiceFlowSimulation;
window.searchByTimestamp = searchByTimestamp;
window.demonstrateTimeBasedOrdering = demonstrateTimeBasedOrdering;

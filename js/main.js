// Main Application Controller for Libyana Mobile Phone System
// Handles user interactions and coordinates data structure operations

// ============================================================================
// GLOBAL VARIABLES
// ============================================================================

let currentModalAction = null;
let currentModalData = {};

// ============================================================================
// STACK OPERATIONS - Recent Customer Queries
// ============================================================================

function addQuery() {
    showModal('Add Customer Query', createQueryForm(), () => {
        const formData = new FormData(document.getElementById('query-form'));
        const query = {
            id: Date.now(),
            customerName: formData.get('customerName'),
            queryType: formData.get('queryType'),
            timestamp: new Date(),
            status: 'Pending'
        };
        
        try {
            window.customerQueryStack.push(query);
            updateAllVisualizations();
            showNotification('Query added successfully!', 'success');
        } catch (error) {
            showNotification('Error: ' + error.message, 'error');
        }
    });
}

function removeQuery() {
    try {
        const removedQuery = window.customerQueryStack.pop();
        updateAllVisualizations();
        showNotification(`Removed query from ${removedQuery.customerName}`, 'success');
    } catch (error) {
        showNotification('Error: ' + error.message, 'error');
    }
}

function viewAllQueries() {
    const queries = window.customerQueryStack.getAllElements();
    const queryList = queries.map(query => 
        `<div class="p-3 border-b border-gray-200">
            <div class="font-semibold">${query.customerName}</div>
            <div class="text-sm text-gray-600">${query.queryType} - ${query.status}</div>
            <div class="text-xs text-gray-500">${query.timestamp.toLocaleString()}</div>
        </div>`
    ).join('');
    
    showModal('All Customer Queries', 
        `<div class="max-h-96 overflow-y-auto">${queryList}</div>`, 
        null, 'Close');
}

function createQueryForm() {
    return `
        <form id="query-form" class="space-y-4">
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Customer Name</label>
                <input type="text" name="customerName" required 
                       class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Query Type</label>
                <select name="queryType" required 
                        class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="">Select query type</option>
                    <option value="Billing Issue">Billing Issue</option>
                    <option value="Network Problem">Network Problem</option>
                    <option value="SIM Activation">SIM Activation</option>
                    <option value="Technical Support">Technical Support</option>
                    <option value="General Inquiry">General Inquiry</option>
                </select>
            </div>
        </form>
    `;
}

// ============================================================================
// QUEUE OPERATIONS - Service Lines
// ============================================================================

function addCustomer() {
    showModal('Add Customer to Queue', createCustomerForm(), () => {
        const formData = new FormData(document.getElementById('customer-form'));
        const customer = {
            id: Date.now(),
            name: formData.get('customerName'),
            serviceType: formData.get('serviceType'),
            priority: parseInt(formData.get('priority'))
        };
        
        try {
            window.serviceQueue.enqueue(customer);
            window.priorityQueue.enqueue(customer, customer.priority);
            updateAllVisualizations();
            showNotification('Customer added to queue!', 'success');
        } catch (error) {
            showNotification('Error: ' + error.message, 'error');
        }
    });
}

function serveCustomer() {
    try {
        const servedCustomer = window.serviceQueue.dequeue();
        updateAllVisualizations();
        showNotification(`Served customer: ${servedCustomer.name}`, 'success');
    } catch (error) {
        showNotification('Error: ' + error.message, 'error');
    }
}

function addVIPCustomer() {
    showModal('Add VIP Customer', createVIPCustomerForm(), () => {
        const formData = new FormData(document.getElementById('vip-form'));
        const customer = {
            id: Date.now(),
            name: formData.get('customerName'),
            serviceType: formData.get('serviceType'),
            priority: 10 // Highest priority for VIP
        };
        
        try {
            window.serviceQueue.enqueue(customer);
            window.priorityQueue.enqueue(customer, customer.priority);
            updateAllVisualizations();
            showNotification('VIP customer added with highest priority!', 'success');
        } catch (error) {
            showNotification('Error: ' + error.message, 'error');
        }
    });
}

function createCustomerForm() {
    return `
        <form id="customer-form" class="space-y-4">
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Customer Name</label>
                <input type="text" name="customerName" required 
                       class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Service Type</label>
                <select name="serviceType" required 
                        class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="">Select service type</option>
                    <option value="Technical Support">Technical Support</option>
                    <option value="Billing">Billing</option>
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="SIM Activation">SIM Activation</option>
                </select>
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Priority (1-5)</label>
                <input type="number" name="priority" min="1" max="5" value="3" required 
                       class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
            </div>
        </form>
    `;
}

function createVIPCustomerForm() {
    return `
        <form id="vip-form" class="space-y-4">
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">VIP Customer Name</label>
                <input type="text" name="customerName" required 
                       class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Service Type</label>
                <select name="serviceType" required 
                        class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="">Select service type</option>
                    <option value="Technical Support">Technical Support</option>
                    <option value="Billing">Billing</option>
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="SIM Activation">SIM Activation</option>
                </select>
            </div>
            <div class="bg-yellow-50 p-3 rounded-md">
                <p class="text-sm text-yellow-800">This customer will be added with highest priority (10)</p>
            </div>
        </form>
    `;
}

// ============================================================================
// TREE OPERATIONS - SIM Card Storage
// ============================================================================

function addSIMCard() {
    showModal('Add SIM Card', createSIMCardForm(), () => {
        const formData = new FormData(document.getElementById('sim-form'));
        const simCard = {
            simNumber: formData.get('simNumber'),
            customerName: formData.get('customerName'),
            activationDate: formData.get('activationDate'),
            plan: formData.get('plan'),
            status: formData.get('status')
        };
        
        try {
            window.simCardTree.insert(simCard);
            updateAllVisualizations();
            showNotification('SIM card added successfully!', 'success');
        } catch (error) {
            showNotification('Error: ' + error.message, 'error');
        }
    });
}

function searchSIMCard() {
    showModal('Search SIM Card', createSearchForm(), () => {
        const formData = new FormData(document.getElementById('search-form'));
        const simNumber = formData.get('simNumber');
        
        try {
            const result = window.simCardTree.search(simNumber);
            if (result) {
                showModal('SIM Card Found', createSIMCardDetails(result.data), null, 'Close');
            } else {
                showNotification('SIM card not found!', 'error');
            }
        } catch (error) {
            showNotification('Error: ' + error.message, 'error');
        }
    });
}

function deleteSIMCard() {
    showModal('Delete SIM Card', createDeleteForm(), () => {
        const formData = new FormData(document.getElementById('delete-form'));
        const simNumber = formData.get('simNumber');
        
        try {
            window.simCardTree.delete(simNumber);
            updateAllVisualizations();
            showNotification('SIM card deleted successfully!', 'success');
        } catch (error) {
            showNotification('Error: ' + error.message, 'error');
        }
    });
}

function createSIMCardForm() {
    return `
        <form id="sim-form" class="space-y-4">
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">SIM Number</label>
                <input type="text" name="simNumber" placeholder="218912345678" required 
                       class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Customer Name</label>
                <input type="text" name="customerName" required 
                       class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Activation Date</label>
                <input type="date" name="activationDate" required 
                       class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Plan</label>
                <select name="plan" required 
                        class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="">Select plan</option>
                    <option value="Basic">Basic</option>
                    <option value="Premium">Premium</option>
                    <option value="Enterprise">Enterprise</option>
                </select>
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select name="status" required 
                        class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="Active">Active</option>
                    <option value="Suspended">Suspended</option>
                    <option value="Expired">Expired</option>
                </select>
            </div>
        </form>
    `;
}

function createSearchForm() {
    return `
        <form id="search-form" class="space-y-4">
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">SIM Number</label>
                <input type="text" name="simNumber" placeholder="218912345678" required 
                       class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
            </div>
        </form>
    `;
}

function createDeleteForm() {
    return `
        <form id="delete-form" class="space-y-4">
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">SIM Number to Delete</label>
                <input type="text" name="simNumber" placeholder="218912345678" required 
                       class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
            </div>
            <div class="bg-red-50 p-3 rounded-md">
                <p class="text-sm text-red-800">Warning: This action cannot be undone!</p>
            </div>
        </form>
    `;
}

function createSIMCardDetails(simCard) {
    return `
        <div class="space-y-3">
            <div class="grid grid-cols-2 gap-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700">SIM Number</label>
                    <p class="text-sm text-gray-900">${simCard.simNumber}</p>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700">Customer Name</label>
                    <p class="text-sm text-gray-900">${simCard.customerName}</p>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700">Activation Date</label>
                    <p class="text-sm text-gray-900">${simCard.activationDate}</p>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700">Plan</label>
                    <p class="text-sm text-gray-900">${simCard.plan}</p>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700">Status</label>
                    <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        simCard.status === 'Active' ? 'bg-green-100 text-green-800' :
                        simCard.status === 'Suspended' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                    }">${simCard.status}</span>
                </div>
            </div>
        </div>
    `;
}

// ============================================================================
// ARRAY/LIST OPERATIONS - Customer Records
// ============================================================================

function addCustomerRecord() {
    showModal('Add Customer Record', createCustomerRecordForm(), () => {
        const formData = new FormData(document.getElementById('record-form'));
        const customer = {
            customerId: formData.get('customerId'),
            name: formData.get('customerName'),
            phone: formData.get('phone'),
            email: formData.get('email'),
            plan: formData.get('plan')
        };
        
        try {
            window.customerArray.insert(window.customerArray.size, customer);
            window.customerList.insertAtEnd(customer);
            updateAllVisualizations();
            showNotification('Customer record added successfully!', 'success');
        } catch (error) {
            showNotification('Error: ' + error.message, 'error');
        }
    });
}

function searchCustomerRecord() {
    showModal('Search Customer Record', createCustomerSearchForm(), () => {
        const formData = new FormData(document.getElementById('customer-search-form'));
        const customerId = formData.get('customerId');
        
        try {
            const index = window.customerArray.search(customerId);
            if (index !== -1) {
                const customer = window.customerArray.get(index);
                showModal('Customer Found', createCustomerDetails(customer), null, 'Close');
            } else {
                showNotification('Customer not found!', 'error');
            }
        } catch (error) {
            showNotification('Error: ' + error.message, 'error');
        }
    });
}

function deleteCustomerRecord() {
    showModal('Delete Customer Record', createCustomerDeleteForm(), () => {
        const formData = new FormData(document.getElementById('customer-delete-form'));
        const customerId = formData.get('customerId');
        
        try {
            const index = window.customerArray.search(customerId);
            if (index !== -1) {
                window.customerArray.delete(index);
                window.customerList.delete(customerId);
                updateAllVisualizations();
                showNotification('Customer record deleted successfully!', 'success');
            } else {
                showNotification('Customer not found!', 'error');
            }
        } catch (error) {
            showNotification('Error: ' + error.message, 'error');
        }
    });
}

function createCustomerRecordForm() {
    return `
        <form id="record-form" class="space-y-4">
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Customer ID</label>
                <input type="text" name="customerId" placeholder="C001" required 
                       class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Customer Name</label>
                <input type="text" name="customerName" required 
                       class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input type="tel" name="phone" placeholder="+218912345678" required 
                       class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input type="email" name="email" required 
                       class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Plan</label>
                <select name="plan" required 
                        class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="">Select plan</option>
                    <option value="Basic">Basic</option>
                    <option value="Premium">Premium</option>
                    <option value="Enterprise">Enterprise</option>
                </select>
            </div>
        </form>
    `;
}

function createCustomerSearchForm() {
    return `
        <form id="customer-search-form" class="space-y-4">
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Customer ID</label>
                <input type="text" name="customerId" placeholder="C001" required 
                       class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
            </div>
        </form>
    `;
}

function createCustomerDeleteForm() {
    return `
        <form id="customer-delete-form" class="space-y-4">
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Customer ID to Delete</label>
                <input type="text" name="customerId" placeholder="C001" required 
                       class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
            </div>
            <div class="bg-red-50 p-3 rounded-md">
                <p class="text-sm text-red-800">Warning: This action cannot be undone!</p>
            </div>
        </form>
    `;
}

function createCustomerDetails(customer) {
    return `
        <div class="space-y-3">
            <div class="grid grid-cols-2 gap-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700">Customer ID</label>
                    <p class="text-sm text-gray-900">${customer.customerId}</p>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700">Name</label>
                    <p class="text-sm text-gray-900">${customer.name}</p>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700">Phone</label>
                    <p class="text-sm text-gray-900">${customer.phone}</p>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700">Email</label>
                    <p class="text-sm text-gray-900">${customer.email}</p>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700">Plan</label>
                    <p class="text-sm text-gray-900">${customer.plan}</p>
                </div>
            </div>
        </div>
    `;
}

// ============================================================================
// MODAL MANAGEMENT
// ============================================================================

function showModal(title, content, onConfirm, confirmText = 'Confirm') {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-content').innerHTML = content;
    
    const confirmButton = document.getElementById('modal-confirm');
    confirmButton.textContent = confirmText;
    
    if (onConfirm) {
        confirmButton.onclick = () => {
            onConfirm();
            closeModal();
        };
    } else {
        confirmButton.onclick = closeModal;
    }
    
    document.getElementById('modal').classList.remove('hidden');
}

function closeModal() {
    document.getElementById('modal').classList.add('hidden');
}

// ============================================================================
// NOTIFICATION SYSTEM
// ============================================================================

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 ${
        type === 'success' ? 'bg-green-500 text-white' :
        type === 'error' ? 'bg-red-500 text-white' :
        'bg-blue-500 text-white'
    }`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// ============================================================================
// INITIALIZATION
// ============================================================================

function initializeApplication() {
    // Initialize sample data
    initializeSampleData();
    
    // Render initial visualizations
    updateAllVisualizations();
    
    // Add event listeners
    document.addEventListener('click', (e) => {
        if (e.target.id === 'modal') {
            closeModal();
        }
    });
    
    // Add keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
    
    console.log('Libyana Mobile Phone Data Structures System initialized successfully!');
}

// ============================================================================
// PERFORMANCE MONITORING
// ============================================================================

function measureOperationTime(operation, name) {
    const start = performance.now();
    const result = operation();
    const end = performance.now();
    
    console.log(`${name} completed in ${(end - start).toFixed(2)}ms`);
    return result;
}

// ============================================================================
// EXPORT FUNCTIONS
// ============================================================================

window.addQuery = addQuery;
window.removeQuery = removeQuery;
window.viewAllQueries = viewAllQueries;
window.addCustomer = addCustomer;
window.serveCustomer = serveCustomer;
window.addVIPCustomer = addVIPCustomer;
window.addSIMCard = addSIMCard;
window.searchSIMCard = searchSIMCard;
window.deleteSIMCard = deleteSIMCard;
window.addCustomerRecord = addCustomerRecord;
window.searchCustomerRecord = searchCustomerRecord;
window.deleteCustomerRecord = deleteCustomerRecord;
window.closeModal = closeModal;

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeApplication);

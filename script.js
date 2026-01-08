// 1. Initialize data from LocalStorage
let expenses = JSON.parse(localStorage.getItem('expenses')) || [];
let editingId = null; 

// --- SECTION A: HOME PAGE LOGIC ---
const expenseForm = document.getElementById('expenseForm');
const expenseTableBody = document.getElementById('expenseTableBody');
const submitBtn = document.getElementById('submitBtn');

// Only run this if the Home Page elements exist
if (expenseForm && expenseTableBody) {
    
    expenseForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const category = document.getElementById('category').value;
        const amount = parseFloat(document.getElementById('amount').value);
        const date = document.getElementById('date').value;
        const description = document.getElementById('description').value;
        
        // Validation logic
        const selectedDate = new Date(date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (selectedDate > today) { alert("Date cannot be in future!"); return; }
        if (amount <= 0 || amount > 100000) { alert("Amount must be between 1-100,000."); return; }
        if (category === "Other" && description.trim() === "") { alert("Description required for 'Other' category."); return; }
        
        if (editingId !== null) {
            // Update existing
            const index = expenses.findIndex(exp => exp.id === editingId);
            expenses[index] = { id: editingId, category, amount, date, description };
            editingId = null;
            submitBtn.textContent = 'Save Expense';
        } else {
            // Add new
            expenses.push({
                id: Date.now(),
                category, amount, date, description
            });
        }
        
        saveAndRender();
        expenseForm.reset();
        document.getElementById('category').value = '';
    });

    function renderTable() {
        expenseTableBody.innerHTML = '';
        expenses.forEach(expense => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${expense.date}</td>
                <td>${expense.category}</td>
                <td>${expense.description || ''}</td>
                <td>$${expense.amount.toFixed(2)}</td>
                <td>
                    <button class="btn-edit" onclick="editExpense(${expense.id})">Edit</button>
                    <button class="btn-delete" onclick="deleteExpense(${expense.id})">Delete</button>
                </td>
            `;
            expenseTableBody.appendChild(row);
        });
    }

    // Global functions for buttons
    window.editExpense = function(id) {
        const expense = expenses.find(exp => exp.id === id);
        document.getElementById('category').value = expense.category;
        document.getElementById('amount').value = expense.amount;
        document.getElementById('date').value = expense.date;
        document.getElementById('description').value = expense.description || '';
        editingId = id;
        submitBtn.textContent = 'Update Expense';
        document.querySelector('.form-section').scrollIntoView();
    };

    window.deleteExpense = function(id) {
        if(confirm("Are you sure you want to delete this?")) {
            expenses = expenses.filter(exp => exp.id !== id);
            saveAndRender();
        }
    };

    function saveAndRender() {
        localStorage.setItem('expenses', JSON.stringify(expenses));
        renderTable();
    }

    renderTable(); // Initial load for Home
}

// --- SECTION B: FILTERS PAGE LOGIC ---
document.addEventListener('DOMContentLoaded', function() {
    const filterTableBody = document.getElementById('filterTableBody');
    const countDisplay = document.getElementById('filterCountDisplay');

    if (filterTableBody) {
        const filterYear = document.getElementById('filterYear');
        const filterMonth = document.getElementById('filterMonth');
        const filterDay = document.getElementById('filterDay');
        const filterMaxPrice = document.getElementById('filterMaxPrice');
        const applyBtn = document.getElementById('applyFiltersBtn');
        const clearBtn = document.getElementById('clearFiltersBtn');

        function filterExpenses() {
            let filtered = JSON.parse(localStorage.getItem('expenses')) || [];
            
            const year = filterYear.value;
            const month = filterMonth.value;
            const day = filterDay.value;
            const maxPrice = parseFloat(filterMaxPrice.value);

            if (year) filtered = filtered.filter(e => e.date.split('-')[0] === year);
            if (month) filtered = filtered.filter(e => e.date.split('-')[1] === month);
            if (day) filtered = filtered.filter(e => e.date === day);
            if (!isNaN(maxPrice)) filtered = filtered.filter(e => e.amount <= maxPrice);

            renderFilterTable(filtered);
        }

        function renderFilterTable(data) {
            filterTableBody.innerHTML = '';
            if (countDisplay) {
                countDisplay.textContent = `Filtered Results (${data.length} expenses)`;
            }

            data.forEach(e => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${e.date}</td>
                    <td>${e.category}</td>
                    <td>${e.description || ''}</td>
                    <td>$${e.amount.toFixed(2)}</td>
                `;
                filterTableBody.appendChild(row);
            });
        }

        applyBtn.addEventListener('click', filterExpenses);
        clearBtn.addEventListener('click', () => {
            filterYear.value = '';
            filterMonth.value = '';
            filterDay.value = '';
            filterMaxPrice.value = '';
            filterExpenses();
        });

        filterExpenses(); // Initial load for Filters
    }
});

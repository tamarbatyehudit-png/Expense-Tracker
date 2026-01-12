// Get expenses data from LocalStorage
const expenses = JSON.parse(localStorage.getItem('expenses')) || [];

// Organise data categories for charts
const categoryData = {};
expenses.forEach(e => {
    categoryData[e.category] = (categoryData[e.category] || 0) + e.amount;
});

// Sort by month
const monthData = {};
expenses.forEach(e => {
    const month = e.date.substring(0, 7); 
    monthData[month] = (monthData[month] || 0) + e.amount;
});

// Creating the charts
new Chart(document.getElementById('categoryChart'), {
    type: 'doughnut', 
    data: {
        labels: Object.keys(categoryData),
        datasets: [{
            data: Object.values(categoryData),
            backgroundColor: [
                '#3b4a8b', 
                '#820e0e', 
                '#515aa3', 
                '#48703c', 
                '#7d81a2', 
                '#2c3e50'  
            ] 
        }]
    }
});

new Chart(document.getElementById('timeChart'), {
    type: 'bar',
    data: {
        labels: Object.keys(monthData),
        datasets: [{
            label: 'Monthly Spending',
            
          
            backgroundColor: [
                '#3b4a8b', '#515aa3', '#7d81a2', '#3b4a8b', '#515aa3', '#7d81a2',
                '#3b4a8b', '#515aa3', '#7d81a2', '#3b4a8b', '#515aa3', '#7d81a2'
            ],
            borderColor: '#2c3e50',
            borderWidth: 1,
            borderRadius: 5, 
            data: Object.values(monthData)
            
        }]
    },
    options: {
        responsive: true,
        scales: {
            y: { beginAtZero: true }
        }
    }
});

// Export data csv option

document.getElementById('downloadCSV').onclick = () => {
    let csv = 'Date,Category,Description,Amount\n';
    expenses.forEach(e => {
        csv += `${e.date},${e.category},"${e.description || ''}",${e.amount}\n`;
    });
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'expenses.csv';
    a.click();
};

// Export data pdf version
document.getElementById('downloadPDF').onclick = () => {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    doc.text("My Expense Report", 10, 10);
    
    
    const rows = expenses.map(e => [e.date, e.category, e.description, e.amount + ' $']);
    doc.autoTable({
        head: [['Date', 'Category', 'Description', 'Amount']],
        body: rows,
    });
    doc.save("Report.pdf");
};
// 1. Get the expenses from LocalStorage
const expenses = JSON.parse(localStorage.getItem('expenses')) || [];

// 2. Prepare Category Data (for the Pie Chart)
const categoryData = {};
expenses.forEach(e => {
    categoryData[e.category] = (categoryData[e.category] || 0) + e.amount;
});

// 3. Prepare Monthly Data (for the Bar Chart/Histogram)
const monthData = {};
expenses.forEach(e => {
    const month = e.date.substring(0, 7); // Takes "2026-01-25" and keeps "2026-01"
    monthData[month] = (monthData[month] || 0) + e.amount;
});

// --- RENDER PIE CHART ---
new Chart(document.getElementById('categoryChart'), {
    type: 'doughnut', 
    data: {
        labels: Object.keys(categoryData),
        datasets: [{
            data: Object.values(categoryData),
            backgroundColor: [
                '#3b4a8b', // Deep Indigo (Comma instead of semicolon)
                '#820e0e', // Crimson
                '#515aa3', // Periwinkle
                '#48703c', // Forest Green
                '#7d81a2', // Muted Lavender
                '#2c3e50'  // Dark Slate
            ] // Closed the bracket here
        }]
    }
});

new Chart(document.getElementById('timeChart'), {
    type: 'bar',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        datasets: [{
            label: 'Monthly Spending',
            
            // Using your theme colors in a repeating sequence:
            backgroundColor: [
                '#3b4a8b', '#515aa3', '#7d81a2', '#3b4a8b', '#515aa3', '#7d81a2',
                '#3b4a8b', '#515aa3', '#7d81a2', '#3b4a8b', '#515aa3', '#7d81a2'
            ],
            borderColor: '#2c3e50',
            borderWidth: 1,
            borderRadius: 5, // This rounds the tops of the bars!
            data: [1200, 1900, 1500, 2100, 1800, 2400, 1700, 2200, 2000, 2600, 2300, 2800] 
        }]
    },
    options: {
        responsive: true,
        scales: {
            y: { beginAtZero: true }
        }
    }
});

// --- EXPORT CSV ---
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

// --- EXPORT PDF ---
document.getElementById('downloadPDF').onclick = () => {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    doc.text("My Expense Report", 10, 10);
    
    // Using the autoTable plugin we linked in the HTML
    const rows = expenses.map(e => [e.date, e.category, e.description, e.amount + ' ₪']);
    doc.autoTable({
        head: [['Date', 'Category', 'Description', 'Amount']],
        body: rows,
    });
    doc.save("Report.pdf");
};
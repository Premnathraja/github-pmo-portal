const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];

new Chart(document.getElementById('exceptionChart'), {
  type: 'line',
  data: {
    labels: months,
    datasets: [
      { label: 'Open Exceptions', data: [24, 19, 16, 13, 10, 7] },
      { label: 'High Priority', data: [8, 6, 5, 4, 3, 3] }
    ]
  },
  options: { responsive: true }
});

new Chart(document.getElementById('completionChart'), {
  type: 'bar',
  data: {
    labels: ['HC', 'HI', 'Capital', 'Loans', 'PPNR', 'Credit Card'],
    datasets: [{ label: 'Completion %', data: [98, 92, 85, 78, 88, 81] }]
  },
  options: {
    responsive: true,
    scales: { y: { beginAtZero: true, max: 100 } }
  }
});

function generateExport() {
  const payload = {
    report: 'FR Y-9C sample automation export',
    period: '2026-Q2',
    institution: 'Sample Holding Company',
    status: 'Generated - pending attestation',
    validationSummary: {
      totalRules: 128,
      passed: 121,
      review: 4,
      failed: 3
    },
    generatedAt: new Date().toISOString()
  };

  document.getElementById('exportBox').textContent = JSON.stringify(payload, null, 2);
}

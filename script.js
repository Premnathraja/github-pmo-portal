const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];

new Chart(document.getElementById('ragChart'), {
  type: 'doughnut',
  data: {
    labels: ['Green', 'Amber', 'Red'],
    datasets: [{ data: [14, 3, 1] }]
  }
});

new Chart(document.getElementById('velocityChart'), {
  type: 'bar',
  data: {
    labels,
    datasets: [{
      label: 'Story Points Completed',
      data: [42, 48, 52, 57, 61, 66]
    }]
  },
  options: { responsive: true }
});

new Chart(document.getElementById('burndownChart'), {
  type: 'line',
  data: {
    labels,
    datasets: [
      { label: 'Planned Remaining Work', data: [120, 100, 80, 60, 35, 0] },
      { label: 'Actual Remaining Work', data: [120, 108, 84, 63, 41, 12] }
    ]
  },
  options: { responsive: true }
});

new Chart(document.getElementById('resourceChart'), {
  type: 'bar',
  data: {
    labels: ['PMO', 'Engineering', 'QA', 'Business', 'Architecture'],
    datasets: [{
      label: 'Utilization %',
      data: [82, 91, 76, 68, 88]
    }]
  },
  options: {
    responsive: true,
    scales: { y: { beginAtZero: true, max: 100 } }
  }
});

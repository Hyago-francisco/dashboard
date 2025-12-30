// Alternar Tema (Dark/Light)
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    const icon = themeToggle.querySelector('span');
    icon.textContent = document.body.classList.contains('dark-theme') ? 'light_mode' : 'dark_mode';
});

// Configuração do Gráfico Premium
const ctx = document.getElementById('mainChart').getContext('2d');
let gradient = ctx.createLinearGradient(0, 0, 0, 400);
gradient.addColorStop(0, 'rgba(99, 102, 241, 0.2)');
gradient.addColorStop(1, 'rgba(99, 102, 241, 0)');

const mainChart = new Chart(ctx, {
    type: 'line',
    data: {
        labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul'],
        datasets: [{
            label: 'Receita',
            data: [30, 45, 35, 60, 55, 80, 75],
            borderColor: '#6366f1',
            borderWidth: 3,
            tension: 0.4,
            fill: true,
            backgroundColor: gradient,
            pointRadius: 0,
            pointHoverRadius: 6,
            pointBackgroundColor: '#6366f1'
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
            y: { display: false },
            x: { grid: { display: false }, ticks: { color: '#94a3b8' } }
        }
    }
});

// Simulação de Tempo Real (Update de dados)
setInterval(() => {
    const newValue = Math.floor(Math.random() * (90 - 20) + 20);
    mainChart.data.datasets[0].data.push(newValue);
    mainChart.data.datasets[0].data.shift();
    mainChart.update();
}, 4000);
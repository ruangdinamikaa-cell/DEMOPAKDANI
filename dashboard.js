// Dashboard JavaScript

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    // Initialize
    initNavigation();
    initCharts();
    initCounters();
    initFormHandling();
    initSidebarToggle();
    initPageTitles();
});

// ========== NAVIGATION ==========
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.content-section');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get section ID
            const sectionId = this.getAttribute('data-section');
            
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Hide all sections
            sections.forEach(section => section.classList.remove('active'));
            
            // Show selected section
            const selectedSection = document.getElementById(sectionId);
            if (selectedSection) {
                selectedSection.classList.add('active');
                updatePageTitle(sectionId);
                
                // Trigger animations
                if (sectionId === 'dashboard') {
                    animateCounters();
                    // Reinitialize charts if needed
                    setTimeout(() => {
                        if (window.charts) {
                            Object.values(window.charts).forEach(chart => {
                                if (chart && chart.resize) {
                                    chart.resize();
                                }
                            });
                        }
                    }, 100);
                }
            }
        });
    });
    
    // Activate dashboard by default
    const dashboardLink = document.querySelector('[data-section="dashboard"]');
    if (dashboardLink) {
        dashboardLink.click();
    }
}

// ========== PAGE TITLES ==========
function initPageTitles() {
    const titles = {
        'dashboard': { title: 'Dashboard Overview', subtitle: 'Analisis ringkas performa keuangan Anda' },
        'journal-umum': { title: 'Jurnal Umum', subtitle: 'Catat semua transaksi yang tidak masuk dalam jurnal khusus' },
        'journal-kas': { title: 'Jurnal Kas', subtitle: 'Catat penerimaan dan pengeluaran kas' },
        'journal-bank': { title: 'Jurnal Bank', subtitle: 'Catat transaksi yang melalui rekening bank' },
        'journal-beli': { title: 'Jurnal Pembelian', subtitle: 'Catat semua transaksi pembelian barang atau jasa' },
        'journal-jual': { title: 'Jurnal Penjualan', subtitle: 'Catat semua transaksi penjualan barang atau jasa' },
        'buku-besar': { title: 'Buku Besar', subtitle: 'Lihat semua akun dan transaksinya yang sudah diposting' },
        'neraca-lajur': { title: 'Neraca Lajur', subtitle: 'Verifikasi keseimbangan debit dan kredit' },
        'income-statement': { title: 'Laporan Laba Rugi', subtitle: 'Periode: 1 Mei 2026 - 31 Mei 2026' },
        'balance-sheet': { title: 'Neraca (Balance Sheet)', subtitle: 'Per 31 Mei 2026' },
        'cash-flow': { title: 'Laporan Arus Kas', subtitle: 'Periode: 1 Mei 2026 - 31 Mei 2026' },
        'equity-statement': { title: 'Laporan Perubahan Ekuitas', subtitle: 'Periode: 1 Mei 2026 - 31 Mei 2026' },
        'notes-financial': { title: 'Catatan atas Laporan Keuangan', subtitle: 'Periode: 1 Mei 2026 - 31 Mei 2026' }
    };
    
    window.pageTitles = titles;
}

function updatePageTitle(sectionId) {
    const titleEl = document.getElementById('page-title');
    const subtitleEl = document.getElementById('page-subtitle');
    
    if (window.pageTitles && window.pageTitles[sectionId]) {
        const info = window.pageTitles[sectionId];
        titleEl.textContent = info.title;
        subtitleEl.textContent = info.subtitle;
        
        // Animation
        titleEl.style.animation = 'none';
        subtitleEl.style.animation = 'none';
        setTimeout(() => {
            titleEl.style.animation = 'slideIn 0.4s ease';
            subtitleEl.style.animation = 'slideIn 0.4s ease';
        }, 10);
    }
}

// ========== CHARTS ==========
function initCharts() {
    window.charts = {};
    
    // Check if Chart.js is loaded
    if (typeof Chart === 'undefined') {
        console.error('Chart.js not loaded');
        return;
    }
    
    // Set Chart.js defaults
    Chart.defaults.color = '#a0b5ff';
    Chart.defaults.borderColor = 'rgba(255, 255, 255, 0.1)';
    Chart.defaults.font.family = "'Inter', sans-serif";
    
    // Trend Chart
    const trendCtx = document.getElementById('trendChart');
    if (trendCtx) {
        window.charts.trend = new Chart(trendCtx, {
            type: 'line',
            data: {
                labels: ['Minggu 1', 'Minggu 2', 'Minggu 3', 'Minggu 4', 'Minggu 5'],
                datasets: [
                    {
                        label: 'Penjualan',
                        data: [8500000, 9200000, 8800000, 10500000, 12000000],
                        borderColor: '#00d4ff',
                        backgroundColor: 'rgba(0, 212, 255, 0.1)',
                        tension: 0.4,
                        fill: true,
                        pointRadius: 6,
                        pointHoverRadius: 8,
                        pointBackgroundColor: '#00d4ff',
                        pointBorderColor: 'rgba(0, 212, 255, 0.5)',
                        pointBorderWidth: 2,
                    },
                    {
                        label: 'Pembelian',
                        data: [5000000, 5500000, 4800000, 6000000, 6500000],
                        borderColor: '#ff8c00',
                        backgroundColor: 'rgba(255, 140, 0, 0.1)',
                        tension: 0.4,
                        fill: true,
                        pointRadius: 6,
                        pointHoverRadius: 8,
                        pointBackgroundColor: '#ff8c00',
                        pointBorderColor: 'rgba(255, 140, 0, 0.5)',
                        pointBorderWidth: 2,
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                interaction: {
                    intersect: false,
                    mode: 'index'
                },
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return 'Rp ' + (value / 1000000).toFixed(1) + 'M';
                            }
                        },
                        grid: {
                            drawBorder: false
                        }
                    },
                    x: {
                        grid: {
                            drawBorder: false,
                            display: false
                        }
                    }
                }
            }
        });
    }
    
    // Expense Distribution
    const expenseCtx = document.getElementById('expenseChart');
    if (expenseCtx) {
        window.charts.expense = new Chart(expenseCtx, {
            type: 'doughnut',
            data: {
                labels: ['Gaji Karyawan', 'Sewa Kantor', 'Operasional', 'Penyusutan', 'Lainnya'],
                datasets: [{
                    data: [40, 20, 25, 10, 5],
                    backgroundColor: [
                        '#ff4757',
                        '#ff8c00',
                        '#00d4ff',
                        '#7c3aed',
                        '#00ff88'
                    ],
                    borderColor: 'rgba(6, 11, 22, 0.8)',
                    borderWidth: 3,
                    hoverBorderWidth: 4,
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 15,
                            usePointStyle: true,
                            pointStyle: 'circle'
                        }
                    }
                }
            }
        });
    }
    
    // Profit Comparison
    const profitCtx = document.getElementById('profitChart');
    if (profitCtx) {
        window.charts.profit = new Chart(profitCtx, {
            type: 'bar',
            data: {
                labels: ['Q1', 'Q2', 'Q3', 'Q4'],
                datasets: [{
                    label: 'Laba Bersih',
                    data: [15000000, 18000000, 22000000, 31500000],
                    backgroundColor: [
                        'rgba(0, 212, 255, 0.7)',
                        'rgba(0, 212, 255, 0.7)',
                        'rgba(0, 212, 255, 0.7)',
                        'rgba(0, 255, 136, 0.8)'
                    ],
                    borderColor: [
                        '#00d4ff',
                        '#00d4ff',
                        '#00d4ff',
                        '#00ff88'
                    ],
                    borderWidth: 2,
                    borderRadius: 8,
                    hoverBackgroundColor: 'rgba(0, 212, 255, 1)'
                }]
            },
            options: {
                indexAxis: 'x',
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: true,
                        labels: {
                            padding: 15
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return 'Rp ' + (value / 1000000).toFixed(0) + 'M';
                            }
                        }
                    }
                }
            }
        });
    }
    
    // Cash Position
    const cashCtx = document.getElementById('cashChart');
    if (cashCtx) {
        window.charts.cash = new Chart(cashCtx, {
            type: 'bar',
            data: {
                labels: ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'],
                datasets: [{
                    label: 'Kas Harian',
                    data: [2000000, 2500000, 2200000, 2800000, 2500000],
                    backgroundColor: 'rgba(0, 255, 136, 0.7)',
                    borderColor: '#00ff88',
                    borderWidth: 2,
                    borderRadius: 8,
                }]
            },
            options: {
                indexAxis: 'y',
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    x: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return 'Rp ' + (value / 1000000).toFixed(1) + 'M';
                            }
                        }
                    }
                }
            }
        });
    }
}

// ========== COUNTERS ==========
function initCounters() {
    animateCounters();
}

function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-value'));
        let current = 0;
        const increment = Math.ceil(target / 60);
        const duration = 60;
        let count = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            // Format the number
            counter.textContent = formatCurrency(current);
            count++;
        }, duration / 60);
    });
}

function formatCurrency(value) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        maximumFractionDigits: 0
    }).replace('IDR', 'Rp').trim();
}

// ========== FORM HANDLING ==========
function initFormHandling() {
    // Add Entry Button
    const addEntryBtn = document.getElementById('addEntryBtn');
    if (addEntryBtn) {
        addEntryBtn.addEventListener('click', addJournalEntry);
    }
    
    // Form submissions
    const forms = document.querySelectorAll('.journal-form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            showNotification('Data telah disimpan berhasil!', 'success');
            
            // Reset form
            setTimeout(() => {
                this.reset();
            }, 500);
        });
    });
}

function addJournalEntry() {
    const tbody = document.getElementById('journalEntries');
    const newRow = document.createElement('tr');
    newRow.innerHTML = `
        <td><input type="text" placeholder="Pilih akun" class="account-input"></td>
        <td><input type="number" placeholder="0" class="debit-input"></td>
        <td><input type="number" placeholder="0" class="credit-input"></td>
        <td><button type="button" class="btn-remove" onclick="this.parentElement.parentElement.remove()"><i class="fas fa-trash"></i></button></td>
    `;
    tbody.appendChild(newRow);
}

// ========== SIDEBAR TOGGLE ==========
function initSidebarToggle() {
    const toggleBtn = document.getElementById('sidebarToggle');
    const sidebar = document.querySelector('.sidebar');
    const mainContent = document.querySelector('.main-content');
    
    if (toggleBtn) {
        toggleBtn.addEventListener('click', function() {
            sidebar.classList.toggle('collapsed');
            mainContent.classList.toggle('collapsed');
            
            // Rotate icon
            if (sidebar.classList.contains('collapsed')) {
                toggleBtn.style.transform = 'rotate(180deg)';
            } else {
                toggleBtn.style.transform = 'rotate(0)';
            }
        });
    }
}

// ========== NOTIFICATIONS ==========
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    notification.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: ${type === 'success' ? 'rgba(0, 255, 136, 0.9)' : 'rgba(0, 212, 255, 0.9)'};
        color: ${type === 'success' ? '#000' : '#fff'};
        padding: 15px 25px;
        border-radius: 8px;
        display: flex;
        align-items: center;
        gap: 10px;
        font-weight: 600;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        z-index: 2000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// ========== UTILITIES ==========
function formatRupiah(value) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(value);
}

// ========== KEYBOARD SHORTCUTS ==========
document.addEventListener('keydown', function(e) {
    // Alt + D = Dashboard
    if (e.altKey && e.key === 'd') {
        e.preventDefault();
        document.querySelector('[data-section="dashboard"]').click();
    }
    
    // Alt + J = Jurnal Umum
    if (e.altKey && e.key === 'j') {
        e.preventDefault();
        document.querySelector('[data-section="journal-umum"]').click();
    }
});

// ========== SEARCH FUNCTIONALITY ==========
document.addEventListener('DOMContentLoaded', function() {
    // Add search in sidebar
    const sidebar = document.querySelector('.sidebar');
    
    // You can add more keyboard shortcuts here
});

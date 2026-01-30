// ExpenseVault - Analytics & Reports v2.1
// Made with ❤️ by Imran Af

let analyticsPeriod = 'month';
let analyticsMonth = new Date();
let reportsMonth = new Date();
let analyticsInitialized = false;
let reportsInitialized = false;

// ============ ANALYTICS ============
function renderAnalytics() {
    if (!analyticsInitialized) {
        bindAnalyticsTabs();
        bindAnalyticsMonthNav();
        analyticsInitialized = true;
    }
    updateAnalyticsMonthLabel();
    renderAnalyticsContent();
}

function bindAnalyticsTabs() {
    document.querySelectorAll('#analyticsPeriod .tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('#analyticsPeriod .tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            analyticsPeriod = tab.dataset.period;
            renderAnalyticsContent();
        });
    });
}

function bindAnalyticsMonthNav() {
    document.getElementById('analyticsPrevMonth')?.addEventListener('click', () => {
        analyticsMonth.setMonth(analyticsMonth.getMonth() - 1);
        updateAnalyticsMonthLabel();
        renderAnalyticsContent();
    });
    
    document.getElementById('analyticsNextMonth')?.addEventListener('click', () => {
        analyticsMonth.setMonth(analyticsMonth.getMonth() + 1);
        updateAnalyticsMonthLabel();
        renderAnalyticsContent();
    });
}

function updateAnalyticsMonthLabel() {
    const label = document.getElementById('analyticsMonthLabel');
    if (label) {
        label.textContent = utils.formatMonthYear(analyticsMonth);
    }
}

function getAnalyticsDateRange(period) {
    const baseDate = analyticsMonth;
    const year = baseDate.getFullYear();
    const month = baseDate.getMonth();
    let start, end;
    
    switch(period) {
        case 'week':
            const now = new Date(year, month, baseDate.getDate());
            start = new Date(now);
            start.setDate(start.getDate() - 6);
            end = new Date(now);
            break;
        case 'month':
            start = new Date(year, month, 1);
            end = new Date(year, month + 1, 0);
            break;
        case 'year':
            start = new Date(year, 0, 1);
            end = new Date(year, 11, 31);
            break;
        default:
            start = new Date(year, month, 1);
            end = new Date(year, month + 1, 0);
    }
    
    return {
        start: start.toISOString().split('T')[0],
        end: end.toISOString().split('T')[0],
        days: Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1
    };
}

function renderAnalyticsContent() {
    const range = getAnalyticsDateRange(analyticsPeriod);
    const transactions = state.transactions.filter(t => t.date >= range.start && t.date <= range.end);
    
    renderAnalyticsCards(transactions, range);
    
    setTimeout(() => {
        renderTrendChart(transactions, range);
        renderCategoryChart(transactions);
    }, 50);
}

function renderAnalyticsCards(transactions, range) {
    const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const expenses = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    const savings = income - expenses;
    const days = range.days || 30;
    const avgDaily = days > 0 ? expenses / days : 0;
    
    document.getElementById('analyticsCards').innerHTML = `
        <div class="stat-card">
            <div class="stat-label">Income</div>
            <div class="stat-value income">${utils.formatCurrency(income)}</div>
        </div>
        <div class="stat-card">
            <div class="stat-label">Expenses</div>
            <div class="stat-value expense">${utils.formatCurrency(expenses)}</div>
        </div>
        <div class="stat-card">
            <div class="stat-label">Savings</div>
            <div class="stat-value ${savings >= 0 ? 'income' : 'expense'}">${utils.formatCurrency(savings)}</div>
        </div>
        <div class="stat-card">
            <div class="stat-label">Daily Avg</div>
            <div class="stat-value">${utils.formatCurrency(avgDaily)}</div>
        </div>
    `;
}

function renderTrendChart(transactions, range) {
    const canvas = document.getElementById('trendChart');
    if (!canvas) return;
    
    const container = canvas.parentElement;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    
    const width = container.clientWidth;
    const height = container.clientHeight;
    
    if (width === 0 || height === 0) return;
    
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.scale(dpr, dpr);
    
    const padding = { top: 20, right: 20, bottom: 30, left: 55 };
    
    ctx.clearRect(0, 0, width, height);
    
    const byDate = {};
    let current = new Date(range.start);
    const endDate = new Date(range.end);
    
    while (current <= endDate) {
        const dateStr = current.toISOString().split('T')[0];
        byDate[dateStr] = { income: 0, expense: 0 };
        current.setDate(current.getDate() + 1);
    }
    
    transactions.forEach(t => {
        if (byDate[t.date]) {
            if (t.type === 'income') byDate[t.date].income += t.amount;
            else byDate[t.date].expense += t.amount;
        }
    });
    
    const dates = Object.keys(byDate).sort();
    const expenseData = dates.map(d => byDate[d].expense);
    const maxVal = Math.max(...expenseData, 1000);
    
    const chartW = width - padding.left - padding.right;
    const chartH = height - padding.top - padding.bottom;
    
    const styles = getComputedStyle(document.documentElement);
    const gridColor = styles.getPropertyValue('--border').trim() || '#e2e8f0';
    const textColor = styles.getPropertyValue('--text-tertiary').trim() || '#94a3b8';
    const accentColor = styles.getPropertyValue('--danger').trim() || '#ef4444';
    
    ctx.strokeStyle = gridColor;
    ctx.lineWidth = 0.5;
    
    for (let i = 0; i <= 4; i++) {
        const y = padding.top + (chartH / 4) * i;
        ctx.beginPath();
        ctx.moveTo(padding.left, y);
        ctx.lineTo(width - padding.right, y);
        ctx.stroke();
        
        const value = maxVal - (maxVal / 4) * i;
        ctx.fillStyle = textColor;
        ctx.font = '10px Inter, sans-serif';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        
        let label = value >= 1000 ? (value / 1000).toFixed(0) + 'k' : value.toFixed(0);
        ctx.fillText(label, padding.left - 8, y);
    }
    
    if (dates.length < 2) {
        ctx.fillStyle = textColor;
        ctx.font = '14px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Not enough data', width / 2, height / 2);
        return;
    }
    
    const points = expenseData.map((val, i) => ({
        x: padding.left + (chartW / (dates.length - 1)) * i,
        y: padding.top + chartH - (val / maxVal) * chartH
    }));
    
    const gradient = ctx.createLinearGradient(0, padding.top, 0, height - padding.bottom);
    gradient.addColorStop(0, 'rgba(239, 68, 68, 0.25)');
    gradient.addColorStop(1, 'rgba(239, 68, 68, 0.02)');
    
    ctx.beginPath();
    ctx.moveTo(points[0].x, height - padding.bottom);
    points.forEach((p, i) => {
        if (i === 0) {
            ctx.lineTo(p.x, p.y);
        } else {
            const prev = points[i - 1];
            const cpX = (prev.x + p.x) / 2;
            ctx.bezierCurveTo(cpX, prev.y, cpX, p.y, p.x, p.y);
        }
    });
    ctx.lineTo(points[points.length - 1].x, height - padding.bottom);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();
    
    ctx.beginPath();
    points.forEach((p, i) => {
        if (i === 0) ctx.moveTo(p.x, p.y);
        else {
            const prev = points[i - 1];
            const cpX = (prev.x + p.x) / 2;
            ctx.bezierCurveTo(cpX, prev.y, cpX, p.y, p.x, p.y);
        }
    });
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.stroke();
    
    const pointInterval = Math.ceil(dates.length / 8);
    points.forEach((p, i) => {
        if (dates.length > 10 && i % pointInterval !== 0 && i !== dates.length - 1) return;
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#fff';
        ctx.fill();
        ctx.strokeStyle = accentColor;
        ctx.lineWidth = 2;
        ctx.stroke();
    });
}

function renderCategoryChart(transactions) {
    const canvas = document.getElementById('categoryChart');
    if (!canvas) return;
    
    const expenses = transactions.filter(t => t.type === 'expense');
    const byCategory = {};
    
    expenses.forEach(t => {
        if (!byCategory[t.category]) byCategory[t.category] = 0;
        byCategory[t.category] += t.amount;
    });
    
    const sorted = Object.entries(byCategory)
        .map(([id, amount]) => ({ cat: utils.getCat(id), amount }))
        .filter(x => x.cat)
        .sort((a, b) => b.amount - a.amount)
        .slice(0, 6);
    
    const total = sorted.reduce((s, x) => s + x.amount, 0);
    const legendEl = document.getElementById('categoryLegend');
    
    const container = canvas.parentElement;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    
    const width = container.clientWidth;
    const height = container.clientHeight;
    
    if (width === 0 || height === 0) return;
    
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.scale(dpr, dpr);
    
    ctx.clearRect(0, 0, width, height);
    
    if (total === 0) {
        const styles = getComputedStyle(document.documentElement);
        ctx.fillStyle = styles.getPropertyValue('--text-tertiary').trim() || '#94a3b8';
        ctx.font = '14px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('No expense data', width / 2, height / 2);
        legendEl.innerHTML = '';
        return;
    }
    
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) / 2 - 20;
    const innerRadius = radius * 0.65;
    
    let startAngle = -Math.PI / 2;
    
    sorted.forEach(item => {
        const sliceAngle = (item.amount / total) * Math.PI * 2;
        
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, startAngle, startAngle + sliceAngle);
        ctx.arc(centerX, centerY, innerRadius, startAngle + sliceAngle, startAngle, true);
        ctx.closePath();
        ctx.fillStyle = item.cat.color;
        ctx.fill();
        
        startAngle += sliceAngle;
    });
    
    const styles = getComputedStyle(document.documentElement);
    ctx.fillStyle = styles.getPropertyValue('--text-primary').trim() || '#0f172a';
    ctx.font = 'bold 18px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(utils.formatCurrency(total), centerX, centerY - 8);
    
    ctx.font = '11px Inter, sans-serif';
    ctx.fillStyle = styles.getPropertyValue('--text-tertiary').trim() || '#94a3b8';
    ctx.fillText('Total Spent', centerX, centerY + 12);
    
    legendEl.innerHTML = sorted.map(item => {
        const percent = ((item.amount / total) * 100).toFixed(0);
        return `
            <div class="legend-item">
                <span class="legend-dot" style="background:${item.cat.color}"></span>
                <span>${item.cat.name} (${percent}%)</span>
            </div>
        `;
    }).join('');
}

// ============ REPORTS ============
function renderReports() {
    if (!reportsInitialized) {
        bindReportsMonthNav();
        bindReportSearch();
        reportsInitialized = true;
    }
    updateReportsMonthLabel();
    renderReportsContent();
}

function bindReportsMonthNav() {
    document.getElementById('reportsPrevMonth')?.addEventListener('click', () => {
        reportsMonth.setMonth(reportsMonth.getMonth() - 1);
        updateReportsMonthLabel();
        renderReportsContent();
    });
    
    document.getElementById('reportsNextMonth')?.addEventListener('click', () => {
        reportsMonth.setMonth(reportsMonth.getMonth() + 1);
        updateReportsMonthLabel();
        renderReportsContent();
    });
}

function updateReportsMonthLabel() {
    const label = document.getElementById('reportsMonthLabel');
    if (label) {
        label.textContent = utils.formatMonthYear(reportsMonth);
    }
}

function getReportsDateRange() {
    const year = reportsMonth.getFullYear();
    const month = reportsMonth.getMonth();
    const start = new Date(year, month, 1);
    const end = new Date(year, month + 1, 0);
    
    return {
        start: start.toISOString().split('T')[0],
        end: end.toISOString().split('T')[0]
    };
}

function bindReportSearch() {
    const input = document.getElementById('reportSearchInput');
    const clearBtn = document.getElementById('reportSearchClear');
    
    if (input) {
        input.addEventListener('input', (e) => {
            const query = e.target.value.trim();
            clearBtn.classList.toggle('visible', query.length > 0);
            handleReportSearch(query);
        });
    }
    
    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            input.value = '';
            clearBtn.classList.remove('visible');
            document.getElementById('searchResultsCard').style.display = 'none';
        });
    }
}

function handleReportSearch(query) {
    const resultsCard = document.getElementById('searchResultsCard');
    const resultsContainer = document.getElementById('searchResults');
    const totalContainer = document.getElementById('searchTotal');
    const badge = document.getElementById('searchResultsBadge');
    
    if (!query) {
        resultsCard.style.display = 'none';
        return;
    }
    
    const range = getReportsDateRange();
    const transactions = state.transactions.filter(t => 
        t.date >= range.start && 
        t.date <= range.end && 
        t.type === 'expense'
    );
    
    // Case-insensitive search
    const searchLower = query.toLowerCase();
    const matches = transactions.filter(t => 
        t.name.toLowerCase().includes(searchLower)
    );
    
    resultsCard.style.display = 'block';
    badge.textContent = `${matches.length} items`;
    
    if (matches.length === 0) {
        resultsContainer.innerHTML = `
            <p class="text-muted" style="text-align:center;padding:20px">
                No items matching "${query}" found
            </p>
        `;
        totalContainer.innerHTML = '';
        return;
    }
    
    // Group by item name (case-insensitive)
    const grouped = {};
    matches.forEach(tx => {
        const key = tx.name.toLowerCase();
        if (!grouped[key]) {
            grouped[key] = {
                name: tx.name,
                items: [],
                total: 0
            };
        }
        grouped[key].items.push(tx);
        grouped[key].total += tx.amount;
    });
    
    const grandTotal = matches.reduce((s, t) => s + t.amount, 0);
    
    let html = '';
    Object.values(grouped).forEach(group => {
        const cat = utils.getCat(group.items[0].category) || { icon: 'other', color: '#64748b' };
        const iconDisplay = cat.emoji || utils.getIcon(cat.icon);
        
        html += `
            <div class="report-item">
                <div class="report-icon" style="background:${cat.color}15;color:${cat.color}">
                    ${iconDisplay}
                </div>
                <div class="report-info">
                    <div class="report-name">${group.name}</div>
                    <div class="report-stats">${group.items.length}× purchases this month</div>
                </div>
                <div class="report-value">${utils.formatCurrency(group.total)}</div>
            </div>
        `;
        
        // Show individual items
        group.items.forEach(item => {
            html += `
                <div class="report-item" style="margin-left:54px;background:var(--bg-base)">
                    <div class="report-info">
                        <div class="report-stats">${utils.formatDate(item.date)} ${item.time ? '• ' + utils.formatTime(item.time) : ''}</div>
                    </div>
                    <div class="report-value" style="font-size:13px">${utils.formatCurrency(item.amount)}</div>
                </div>
            `;
        });
    });
    
    resultsContainer.innerHTML = html;
    totalContainer.innerHTML = `
        <div class="search-total-label">Total for "${query}"</div>
        <div class="search-total-value">${utils.formatCurrency(grandTotal)}</div>
    `;
}

function renderReportsContent() {
    const range = getReportsDateRange();
    const transactions = state.transactions.filter(t => t.date >= range.start && t.date <= range.end);
    
    renderFrequentItems(transactions);
    renderRepeatedItems(transactions);
    renderWeeklyBreakdown(transactions, range);
    renderTopCategories(transactions);
    renderSpendingInsights(transactions);
}

function renderFrequentItems(transactions) {
    const expenses = transactions.filter(t => t.type === 'expense');
    const itemMap = new Map();
    
    expenses.forEach(tx => {
        const key = tx.name.toLowerCase().trim();
        
        if (!itemMap.has(key)) {
            itemMap.set(key, {
                name: tx.name,
                category: tx.category,
                count: 0,
                total: 0
            });
        }
        
        const item = itemMap.get(key);
        item.count++;
        item.total += tx.amount;
    });
    
    // Get items with highest frequency
    const frequent = Array.from(itemMap.values())
        .sort((a, b) => b.count - a.count)
        .slice(0, 5);
    
    const container = document.getElementById('frequentItems');
    
    if (frequent.length === 0) {
        container.innerHTML = '<p class="text-muted" style="text-align:center;padding:20px">No purchases this month</p>';
        return;
    }
    
    container.innerHTML = frequent.map(item => {
        const cat = utils.getCat(item.category) || { icon: 'other', color: '#64748b' };
        const iconDisplay = cat.emoji || utils.getIcon(cat.icon);
        return `
            <div class="report-item">
                <div class="report-icon" style="background:${cat.color}15;color:${cat.color}">
                    ${iconDisplay}
                </div>
                <div class="report-info">
                    <div class="report-name">${item.name}</div>
                    <div class="report-stats">${item.count}× this month</div>
                </div>
                <div class="report-value">${utils.formatCurrency(item.total)}</div>
            </div>
        `;
    }).join('');
}

function renderRepeatedItems(transactions) {
    const expenses = transactions.filter(t => t.type === 'expense');
    const itemMap = new Map();
    
    expenses.forEach(tx => {
        const key = tx.name.toLowerCase().trim();
        
        if (!itemMap.has(key)) {
            itemMap.set(key, {
                name: tx.name,
                category: tx.category,
                purchases: 0,
                totalAmount: 0,
                amounts: []
            });
        }
        
        const item = itemMap.get(key);
        item.purchases++;
        item.totalAmount += tx.amount;
        item.amounts.push(tx.amount);
    });
    
    const repeated = Array.from(itemMap.values())
        .filter(item => item.purchases > 1)
        .map(item => ({
            ...item,
            avgPrice: item.totalAmount / item.purchases
        }))
        .sort((a, b) => b.totalAmount - a.totalAmount)
        .slice(0, 8);
    
    const container = document.getElementById('repeatedItems');
    
    if (repeated.length === 0) {
        container.innerHTML = '<p class="text-muted" style="text-align:center;padding:20px">No repeated purchases found</p>';
        return;
    }
    
    container.innerHTML = repeated.map(item => {
        const cat = utils.getCat(item.category) || { icon: 'other', color: '#64748b' };
        const iconDisplay = cat.emoji || utils.getIcon(cat.icon);
        return `
            <div class="report-item">
                <div class="report-icon" style="background:${cat.color}15;color:${cat.color}">
                    ${iconDisplay}
                </div>
                <div class="report-info">
                    <div class="report-name">${item.name}</div>
                    <div class="report-stats">${item.purchases}× purchases • Avg: ${utils.formatCurrency(item.avgPrice)}</div>
                </div>
                <div class="report-value">${utils.formatCurrency(item.totalAmount)}</div>
            </div>
        `;
    }).join('');
}

function renderWeeklyBreakdown(transactions, range) {
    const expenses = transactions.filter(t => t.type === 'expense');
    const weeks = [];
    
    let weekStart = new Date(range.start);
    const startDay = weekStart.getDay();
    if (startDay !== 0) {
        weekStart.setDate(weekStart.getDate() - startDay);
    }
    
    const endDate = new Date(range.end);
    
    while (weekStart <= endDate) {
        const weekEnd = new Date(weekStart);
        weekEnd.setDate(weekEnd.getDate() + 6);
        
        const weekStartStr = weekStart.toISOString().split('T')[0];
        const weekEndStr = weekEnd.toISOString().split('T')[0];
        
        const weekTx = expenses.filter(t => t.date >= weekStartStr && t.date <= weekEndStr);
        const total = weekTx.reduce((s, t) => s + t.amount, 0);
        
        if (total > 0 || weekStart >= new Date(range.start)) {
            weeks.push({
                label: `${utils.formatDateShort(weekStart)} - ${utils.formatDateShort(weekEnd)}`,
                total,
                count: weekTx.length
            });
        }
        
        weekStart.setDate(weekStart.getDate() + 7);
    }
    
    const container = document.getElementById('weeklyBreakdown');
    
    if (weeks.length === 0) {
        container.innerHTML = '<p class="text-muted" style="text-align:center;padding:20px">No data for this period</p>';
        return;
    }
    
    const maxTotal = Math.max(...weeks.map(w => w.total), 1);
    
    container.innerHTML = weeks.map(week => `
        <div class="report-item" style="flex-direction:column;align-items:stretch;gap:8px">
            <div style="display:flex;justify-content:space-between;align-items:center">
                <span style="font-size:13px;font-weight:600;color:var(--text-primary)">${week.label}</span>
                <span style="font-size:14px;font-weight:700;color:var(--danger)">${utils.formatCurrency(week.total)}</span>
            </div>
            <div class="week-bar">
                <div class="week-fill" style="width:${(week.total / maxTotal) * 100}%"></div>
            </div>
        </div>
    `).join('');
}

function renderTopCategories(transactions) {
    const expenses = transactions.filter(t => t.type === 'expense');
    const byCategory = {};
    
    expenses.forEach(t => {
        if (!byCategory[t.category]) byCategory[t.category] = { amount: 0, count: 0 };
        byCategory[t.category].amount += t.amount;
        byCategory[t.category].count++;
    });
    
    const sorted = Object.entries(byCategory)
        .map(([id, data]) => ({ cat: utils.getCat(id), ...data }))
        .filter(x => x.cat)
        .sort((a, b) => b.amount - a.amount)
        .slice(0, 5);
    
    const total = sorted.reduce((s, x) => s + x.amount, 0);
    const container = document.getElementById('topCategories');
    
    if (sorted.length === 0) {
        container.innerHTML = '<p class="text-muted" style="text-align:center;padding:20px">No expense data</p>';
        return;
    }
    
    container.innerHTML = sorted.map(item => {
        const percent = total > 0 ? ((item.amount / total) * 100).toFixed(0) : 0;
        const iconDisplay = item.cat.emoji || utils.getIcon(item.cat.icon);
        return `
            <div class="report-item">
                <div class="report-icon" style="background:${item.cat.color}15;color:${item.cat.color}">
                    ${iconDisplay}
                </div>
                <div class="report-info">
                    <div class="report-name">${item.cat.name}</div>
                    <div class="report-stats">${item.count} transactions • ${percent}%</div>
                </div>
                <div class="report-value">${utils.formatCurrency(item.amount)}</div>
            </div>
        `;
    }).join('');
}

function renderSpendingInsights(transactions) {
    const expenses = transactions.filter(t => t.type === 'expense');
    const container = document.getElementById('spendingInsights');
    
    if (expenses.length === 0) {
        container.innerHTML = '<p class="text-muted" style="text-align:center;padding:20px">No spending data</p>';
        return;
    }
    
    const total = expenses.reduce((s, t) => s + t.amount, 0);
    
    // Largest expense
    const largest = [...expenses].sort((a, b) => b.amount - a.amount)[0];
    
    // Day with most spending
    const byDay = {};
    expenses.forEach(t => {
        if (!byDay[t.date]) byDay[t.date] = 0;
        byDay[t.date] += t.amount;
    });
    const topDayEntry = Object.entries(byDay).sort((a, b) => b[1] - a[1])[0];
    
    // Average per transaction
    const avgTx = total / expenses.length;
    
    // Busiest day of week
    const byWeekday = [0, 0, 0, 0, 0, 0, 0];
    expenses.forEach(t => {
        const day = new Date(t.date).getDay();
        byWeekday[day] += t.amount;
    });
    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const busiestDayIndex = byWeekday.indexOf(Math.max(...byWeekday));
    
    container.innerHTML = `
        <div class="report-item">
            <div class="report-icon" style="background:var(--danger-bg);color:var(--danger)">
                ${Icons.trendUp}
            </div>
            <div class="report-info">
                <div class="report-name">Largest Expense</div>
                <div class="report-stats">${largest.name}</div>
            </div>
            <div class="report-value text-danger">${utils.formatCurrency(largest.amount)}</div>
        </div>
        <div class="report-item">
            <div class="report-icon" style="background:var(--accent-bg);color:var(--accent)">
                ${Icons.calendar}
            </div>
            <div class="report-info">
                <div class="report-name">Top Spending Day</div>
                <div class="report-stats">${utils.formatDate(topDayEntry[0])}</div>
            </div>
            <div class="report-value">${utils.formatCurrency(topDayEntry[1])}</div>
        </div>
        <div class="report-item">
            <div class="report-icon" style="background:var(--success-bg);color:var(--success)">
                ${Icons.receipt}
            </div>
            <div class="report-info">
                <div class="report-name">Avg. Transaction</div>
                <div class="report-stats">${expenses.length} transactions total</div>
            </div>
            <div class="report-value">${utils.formatCurrency(avgTx)}</div>
        </div>
        <div class="report-item">
            <div class="report-icon" style="background:var(--warning-bg);color:var(--warning)">
                ${Icons.clock}
            </div>
            <div class="report-info">
                <div class="report-name">Busiest Day</div>
                <div class="report-stats">${dayNames[busiestDayIndex]}</div>
            </div>
            <div class="report-value">${utils.formatCurrency(byWeekday[busiestDayIndex])}</div>
        </div>
    `;
}

// Export
window.renderAnalytics = renderAnalytics;
window.renderReports = renderReports;

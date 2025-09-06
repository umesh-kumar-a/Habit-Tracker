// Habit Tracker Application
class HabitTracker {
    constructor() {
        this.habits = [];
        this.completions = [];
        this.currentView = 'dashboard';
        this.selectedColor = '#3B82F6';
        this.habitToDelete = null;
        this.completionChart = null;
        this.trendChart = null;
        
        this.init();
    }

    init() {
        this.loadSampleData();
        this.bindEvents();
        this.updateCurrentDate();
        this.renderDashboard();
        this.updateStats();
    }

    loadSampleData() {
        // Sample habits data
        this.habits = [
            { id: 1, name: "Reading (30 minutes)", color: "#3B82F6", created_date: "2025-08-15" },
            { id: 2, name: "Gym Workout", color: "#EF4444", created_date: "2025-08-15" },
            { id: 3, name: "Coding Practice", color: "#10B981", created_date: "2025-08-15" },
            { id: 4, name: "Meditation", color: "#8B5CF6", created_date: "2025-08-20" },
            { id: 5, name: "Drink Water (8 glasses)", color: "#06B6D4", created_date: "2025-08-25" }
        ];

        // Sample completions data
        this.completions = [
            {"habit_id": 1, "date": "2025-09-01", "completed": true},
            {"habit_id": 1, "date": "2025-09-02", "completed": true},
            {"habit_id": 1, "date": "2025-09-03", "completed": false},
            {"habit_id": 1, "date": "2025-09-04", "completed": true},
            {"habit_id": 1, "date": "2025-09-05", "completed": true},
            {"habit_id": 1, "date": "2025-09-06", "completed": false},
            
            {"habit_id": 2, "date": "2025-09-01", "completed": true},
            {"habit_id": 2, "date": "2025-09-02", "completed": false},
            {"habit_id": 2, "date": "2025-09-03", "completed": true},
            {"habit_id": 2, "date": "2025-09-04", "completed": true},
            {"habit_id": 2, "date": "2025-09-05", "completed": true},
            {"habit_id": 2, "date": "2025-09-06", "completed": false},
            
            {"habit_id": 3, "date": "2025-09-01", "completed": true},
            {"habit_id": 3, "date": "2025-09-02", "completed": true},
            {"habit_id": 3, "date": "2025-09-03", "completed": true},
            {"habit_id": 3, "date": "2025-09-04", "completed": false},
            {"habit_id": 3, "date": "2025-09-05", "completed": true},
            {"habit_id": 3, "date": "2025-09-06", "completed": true},
            
            {"habit_id": 4, "date": "2025-09-02", "completed": true},
            {"habit_id": 4, "date": "2025-09-03", "completed": true},
            {"habit_id": 4, "date": "2025-09-04", "completed": true},
            {"habit_id": 4, "date": "2025-09-05", "completed": false},
            {"habit_id": 4, "date": "2025-09-06", "completed": true},
            
            {"habit_id": 5, "date": "2025-09-03", "completed": true},
            {"habit_id": 5, "date": "2025-09-04", "completed": true},
            {"habit_id": 5, "date": "2025-09-05", "completed": true},
            {"habit_id": 5, "date": "2025-09-06", "completed": false}
        ];
    }

    bindEvents() {
        // Navigation - Fixed event binding
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const view = e.target.getAttribute('data-view');
                this.switchView(view);
            });
        });

        // Add habit modal - Fixed event binding
        const addHabitBtn = document.getElementById('add-habit-btn');
        if (addHabitBtn) {
            addHabitBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.openAddHabitModal();
            });
        }

        // Modal close events - Fixed
        const modalClose = document.getElementById('modal-close');
        if (modalClose) {
            modalClose.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.closeAddHabitModal();
            });
        }
        
        const modalOverlay = document.getElementById('modal-overlay');
        if (modalOverlay) {
            modalOverlay.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.closeAddHabitModal();
            });
        }

        const cancelBtn = document.getElementById('cancel-btn');
        if (cancelBtn) {
            cancelBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.closeAddHabitModal();
            });
        }

        // Delete modal events - Fixed
        const deleteModalClose = document.getElementById('delete-modal-close');
        if (deleteModalClose) {
            deleteModalClose.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.closeDeleteModal();
            });
        }
        
        const deleteOverlay = document.getElementById('delete-overlay');
        if (deleteOverlay) {
            deleteOverlay.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.closeDeleteModal();
            });
        }

        const cancelDeleteBtn = document.getElementById('cancel-delete-btn');
        if (cancelDeleteBtn) {
            cancelDeleteBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.closeDeleteModal();
            });
        }

        const confirmDeleteBtn = document.getElementById('confirm-delete-btn');
        if (confirmDeleteBtn) {
            confirmDeleteBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.confirmDeleteHabit();
            });
        }

        // Color picker - Fixed
        document.querySelectorAll('.color-option').forEach(option => {
            option.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const color = e.target.getAttribute('data-color');
                this.selectColor(color);
            });
        });

        // Add habit form - Fixed
        const addHabitForm = document.getElementById('add-habit-form');
        if (addHabitForm) {
            addHabitForm.addEventListener('submit', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.addHabit();
            });
        }
    }

    updateCurrentDate() {
        const today = new Date();
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        const currentDateEl = document.getElementById('current-date');
        if (currentDateEl) {
            currentDateEl.textContent = `Today - ${today.toLocaleDateString('en-US', options)}`;
        }
    }

    switchView(view) {
        console.log('Switching to view:', view);
        
        // Update navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        const activeBtn = document.querySelector(`[data-view="${view}"]`);
        if (activeBtn) {
            activeBtn.classList.add('active');
        }

        // Update views
        document.querySelectorAll('.view').forEach(v => {
            v.classList.remove('active');
        });
        const targetView = document.getElementById(`${view}-view`);
        if (targetView) {
            targetView.classList.add('active');
        }

        this.currentView = view;

        // Render analytics if switching to analytics view
        if (view === 'analytics') {
            // Small delay to ensure view is visible before rendering charts
            setTimeout(() => {
                this.renderAnalytics();
            }, 100);
        }
    }

    getCurrentDateString() {
        const today = new Date();
        return today.toISOString().split('T')[0];
    }

    addHabit() {
        const nameInput = document.getElementById('habit-name');
        if (!nameInput) return;
        
        const name = nameInput.value.trim();
        if (!name) return;

        const newHabit = {
            id: Date.now(),
            name: name,
            color: this.selectedColor,
            created_date: this.getCurrentDateString()
        };

        this.habits.push(newHabit);
        this.renderDashboard();
        this.updateStats();
        this.closeAddHabitModal();
        nameInput.value = '';
    }

    deleteHabit(habitId) {
        const habit = this.habits.find(h => h.id === habitId);
        if (!habit) return;

        this.habitToDelete = habitId;
        const deleteHabitName = document.querySelector('.delete-habit-name');
        if (deleteHabitName) {
            deleteHabitName.textContent = habit.name;
        }
        this.openDeleteModal();
    }

    confirmDeleteHabit() {
        if (this.habitToDelete) {
            this.habits = this.habits.filter(h => h.id !== this.habitToDelete);
            this.completions = this.completions.filter(c => c.habit_id !== this.habitToDelete);
            this.renderDashboard();
            this.updateStats();
            this.closeDeleteModal();
            this.habitToDelete = null;
        }
    }

    toggleCompletion(habitId) {
        const today = this.getCurrentDateString();
        const existingCompletion = this.completions.find(
            c => c.habit_id === habitId && c.date === today
        );

        if (existingCompletion) {
            existingCompletion.completed = !existingCompletion.completed;
        } else {
            this.completions.push({
                habit_id: habitId,
                date: today,
                completed: true
            });
        }

        this.renderDashboard();
        this.updateStats();
    }

    isCompletedToday(habitId) {
        const today = this.getCurrentDateString();
        const completion = this.completions.find(
            c => c.habit_id === habitId && c.date === today
        );
        return completion ? completion.completed : false;
    }

    getCurrentStreak(habitId) {
        const today = new Date();
        let streak = 0;
        let currentDate = new Date(today);

        while (true) {
            const dateStr = currentDate.toISOString().split('T')[0];
            const completion = this.completions.find(
                c => c.habit_id === habitId && c.date === dateStr
            );

            if (completion && completion.completed) {
                streak++;
                currentDate.setDate(currentDate.getDate() - 1);
            } else {
                break;
            }
        }

        return streak;
    }

    getLongestStreak(habitId) {
        const habitCompletions = this.completions
            .filter(c => c.habit_id === habitId && c.completed)
            .sort((a, b) => new Date(a.date) - new Date(b.date));

        if (habitCompletions.length === 0) return 0;

        let maxStreak = 1;
        let currentStreak = 1;

        for (let i = 1; i < habitCompletions.length; i++) {
            const prevDate = new Date(habitCompletions[i - 1].date);
            const currDate = new Date(habitCompletions[i].date);
            const diffTime = currDate - prevDate;
            const diffDays = diffTime / (1000 * 60 * 60 * 24);

            if (diffDays === 1) {
                currentStreak++;
                maxStreak = Math.max(maxStreak, currentStreak);
            } else {
                currentStreak = 1;
            }
        }

        return maxStreak;
    }

    getCompletionRate(habitId) {
        const habitCompletions = this.completions.filter(c => c.habit_id === habitId);
        if (habitCompletions.length === 0) return 0;

        const completed = habitCompletions.filter(c => c.completed).length;
        return Math.round((completed / habitCompletions.length) * 100);
    }

    renderDashboard() {
        const habitsGrid = document.getElementById('habits-grid');
        if (!habitsGrid) return;
        
        if (this.habits.length === 0) {
            habitsGrid.innerHTML = `
                <div class="empty-state">
                    <h3>No habits yet</h3>
                    <p>Start building better habits by adding your first one!</p>
                </div>
            `;
            return;
        }

        habitsGrid.innerHTML = this.habits.map(habit => {
            const isCompleted = this.isCompletedToday(habit.id);
            const currentStreak = this.getCurrentStreak(habit.id);
            const completionRate = this.getCompletionRate(habit.id);

            return `
                <div class="habit-card fade-in">
                    <div class="habit-color-bar" style="background: ${habit.color};"></div>
                    <div class="habit-header">
                        <div class="habit-info">
                            <h4 class="habit-name">${habit.name}</h4>
                            <p class="habit-streak">
                                ${currentStreak} day streak • ${completionRate}% completion rate
                            </p>
                        </div>
                        <div class="habit-actions">
                            <button class="habit-delete" onclick="tracker.deleteHabit(${habit.id})">
                                ✕
                            </button>
                        </div>
                    </div>
                    <div class="habit-completion">
                        <span class="completion-status">
                            ${isCompleted ? 'Completed today' : 'Not completed today'}
                        </span>
                        <button class="completion-toggle ${isCompleted ? 'completed' : ''}" 
                                onclick="tracker.toggleCompletion(${habit.id})">
                        </button>
                    </div>
                </div>
            `;
        }).join('');
    }

    updateStats() {
        const today = this.getCurrentDateString();
        const todayCompletions = this.completions.filter(
            c => c.date === today && c.completed
        );
        
        const completedToday = todayCompletions.length;
        const totalHabits = this.habits.length;
        const completionRate = totalHabits > 0 ? 
            Math.round((completedToday / totalHabits) * 100) : 0;

        // Update dashboard stats
        const completedTodayEl = document.getElementById('completed-today');
        const totalHabitsEl = document.getElementById('total-habits');
        const completionRateEl = document.getElementById('completion-rate');
        
        if (completedTodayEl) completedTodayEl.textContent = completedToday;
        if (totalHabitsEl) totalHabitsEl.textContent = totalHabits;
        if (completionRateEl) completionRateEl.textContent = `${completionRate}%`;

        // Update analytics stats
        const allStreaks = this.habits.map(h => this.getCurrentStreak(h.id));
        const longestStreak = Math.max(...allStreaks, 0);
        const totalCompletions = this.completions.filter(c => c.completed).length;
        const allCompletions = this.completions.length;
        const avgCompletion = allCompletions > 0 ? 
            Math.round((totalCompletions / allCompletions) * 100) : 0;

        const longestStreakEl = document.getElementById('longest-streak');
        const totalCompletionsEl = document.getElementById('total-completions');
        const avgCompletionEl = document.getElementById('avg-completion');
        
        if (longestStreakEl) longestStreakEl.textContent = longestStreak;
        if (totalCompletionsEl) totalCompletionsEl.textContent = totalCompletions;
        if (avgCompletionEl) avgCompletionEl.textContent = `${avgCompletion}%`;
    }

    renderAnalytics() {
        this.renderCompletionChart();
        this.renderTrendChart();
        this.renderStreaksList();
    }

    renderCompletionChart() {
        const ctx = document.getElementById('completion-chart');
        if (!ctx) return;
        
        if (this.completionChart) {
            this.completionChart.destroy();
        }

        const data = this.habits.map(habit => ({
            label: habit.name,
            rate: this.getCompletionRate(habit.id),
            color: habit.color
        }));

        this.completionChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: data.map(d => d.label),
                datasets: [{
                    label: 'Completion Rate (%)',
                    data: data.map(d => d.rate),
                    backgroundColor: data.map(d => d.color),
                    borderRadius: 8,
                    borderSkipped: false,
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            callback: function(value) {
                                return value + '%';
                            }
                        }
                    }
                }
            }
        });
    }

    renderTrendChart() {
        const ctx = document.getElementById('trend-chart');
        if (!ctx) return;
        
        if (this.trendChart) {
            this.trendChart.destroy();
        }

        // Get last 7 days
        const days = [];
        const today = new Date();
        
        for (let i = 6; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            days.push(date.toISOString().split('T')[0]);
        }

        const completionsPerDay = days.map(day => {
            return this.completions.filter(c => 
                c.date === day && c.completed
            ).length;
        });

        this.trendChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: days.map(day => {
                    const date = new Date(day);
                    return date.toLocaleDateString('en-US', { weekday: 'short' });
                }),
                datasets: [{
                    label: 'Completed Habits',
                    data: completionsPerDay,
                    borderColor: '#3B82F6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#3B82F6',
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2,
                    pointRadius: 6,
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            stepSize: 1
                        }
                    }
                }
            }
        });
    }

    renderStreaksList() {
        const streaksList = document.getElementById('streaks-list');
        if (!streaksList) return;
        
        if (this.habits.length === 0) {
            streaksList.innerHTML = '<p class="empty-state">No habits to show streaks for.</p>';
            return;
        }

        streaksList.innerHTML = this.habits.map(habit => {
            const currentStreak = this.getCurrentStreak(habit.id);
            return `
                <div class="streak-item">
                    <div class="streak-info">
                        <div class="streak-color" style="background: ${habit.color};"></div>
                        <span class="streak-name">${habit.name}</span>
                    </div>
                    <span class="streak-count">${currentStreak} days</span>
                </div>
            `;
        }).join('');
    }

    openAddHabitModal() {
        const modal = document.getElementById('add-habit-modal');
        if (modal) {
            modal.classList.remove('hidden');
            modal.style.display = 'flex';
            const habitNameInput = document.getElementById('habit-name');
            if (habitNameInput) {
                setTimeout(() => habitNameInput.focus(), 100);
            }
        }
    }

    closeAddHabitModal() {
        const modal = document.getElementById('add-habit-modal');
        if (modal) {
            modal.classList.add('hidden');
            modal.style.display = 'none';
        }
    }

    openDeleteModal() {
        const modal = document.getElementById('delete-modal');
        if (modal) {
            modal.classList.remove('hidden');
            modal.style.display = 'flex';
        }
    }

    closeDeleteModal() {
        const modal = document.getElementById('delete-modal');
        if (modal) {
            modal.classList.add('hidden');
            modal.style.display = 'none';
        }
    }

    selectColor(color) {
        if (!color) return;
        
        this.selectedColor = color;
        document.querySelectorAll('.color-option').forEach(option => {
            option.classList.remove('active');
        });
        const selectedOption = document.querySelector(`[data-color="${color}"]`);
        if (selectedOption) {
            selectedOption.classList.add('active');
        }
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.tracker = new HabitTracker();
});
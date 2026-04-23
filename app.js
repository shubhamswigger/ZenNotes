// ZenNotes - Application Logic

class ZenNotes {
    constructor() {
        this.notes = JSON.parse(localStorage.getItem('zennotes_data')) || [];
        this.filter = 'all';
        this.init();
    }

    init() {
        // Elements
        this.noteInput = document.getElementById('noteInput');
        this.reminderTime = document.getElementById('reminderTime');
        this.addBtn = document.getElementById('addBtn');
        this.notesList = document.getElementById('notesList');
        this.filterBtns = document.querySelectorAll('.filter-btn');
        this.toast = document.getElementById('toast');

        // Event Listeners
        this.addBtn.addEventListener('click', () => this.addNote());
        this.noteInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addNote();
        });

        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.setFilter(e.target.dataset.filter);
            });
        });

        // Request notification permission
        if ("Notification" in window) {
            Notification.requestPermission();
        }

        // Start reminder checker
        setInterval(() => this.checkReminders(), 10000); // Check every 10 seconds

        this.render();
    }

    save() {
        localStorage.setItem('zennotes_data', JSON.stringify(this.notes));
    }

    addNote() {
        const text = this.noteInput.value.trim();
        const reminder = this.reminderTime.value;

        if (!text) {
            this.showToast('Please enter a note!');
            return;
        }

        const newNote = {
            id: Date.now(),
            text,
            reminder: reminder ? new Date(reminder).getTime() : null,
            completed: false,
            notified: false,
            createdAt: Date.now()
        };

        this.notes.unshift(newNote);
        this.save();
        this.render();

        // Clear inputs
        this.noteInput.value = '';
        this.reminderTime.value = '';
        this.showToast('Note added successfully!');
    }

    deleteNote(id) {
        this.notes = this.notes.filter(note => note.id !== id);
        this.save();
        this.render();
        this.showToast('Note deleted');
    }

    toggleComplete(id) {
        const note = this.notes.find(n => n.id === id);
        if (note) {
            note.completed = !note.completed;
            this.save();
            this.render();
        }
    }

    setFilter(filter) {
        this.filter = filter;
        this.filterBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.filter === filter);
        });
        this.render();
    }

    checkReminders() {
        const now = Date.now();
        let updated = false;

        this.notes.forEach(note => {
            if (note.reminder && !note.notified && !note.completed) {
                if (now >= note.reminder) {
                    this.notify(note);
                    note.notified = true;
                    updated = true;
                }
            }
        });

        if (updated) {
            this.save();
            this.render();
        }
    }

    notify(note) {
        // Show in-app toast
        this.showToast(`🔔 Reminder: ${note.text}`);

        // Show browser notification if permitted
        if ("Notification" in window && Notification.permission === "granted") {
            new Notification("ZenNotes Reminder", {
                body: note.text,
                icon: "https://cdn-icons-png.flaticon.com/512/564/564445.png" // Generic note icon
            });
        }
    }

    showToast(message) {
        this.toast.textContent = message;
        this.toast.classList.remove('hidden');
        
        setTimeout(() => {
            this.toast.classList.add('hidden');
        }, 3000);
    }

    formatTime(timestamp) {
        const date = new Date(timestamp);
        return date.toLocaleString([], { 
            month: 'short', 
            day: 'numeric', 
            hour: '2-digit', 
            minute: '2-digit' 
        });
    }

    render() {
        let filteredNotes = this.notes;
        if (this.filter === 'reminders') {
            filteredNotes = this.notes.filter(n => n.reminder && !n.completed);
        } else if (this.filter === 'completed') {
            filteredNotes = this.notes.filter(n => n.completed);
        }

        if (filteredNotes.length === 0) {
            this.notesList.innerHTML = `
                <div class="empty-state">
                    <p>${this.filter === 'all' ? 'No notes yet. Add one above!' : 'No matching notes found.'}</p>
                </div>
            `;
            return;
        }

        this.notesList.innerHTML = filteredNotes.map(note => `
            <div class="note-item ${note.completed ? 'completed' : ''}" data-id="${note.id}">
                <div class="note-content">
                    <div class="note-text">${this.escapeHtml(note.text)}</div>
                    <div class="note-meta">
                        ${note.reminder ? `
                            <span class="reminder-badge">
                                🔔 ${this.formatTime(note.reminder)}
                            </span>
                        ` : ''}
                        <span>${this.formatTime(note.createdAt)}</span>
                    </div>
                </div>
                <div class="note-actions">
                    <button class="action-btn check" onclick="app.toggleComplete(${note.id})" title="Mark as done">
                        ${note.completed ? '↩️' : '✅'}
                    </button>
                    <button class="action-btn delete" onclick="app.deleteNote(${note.id})" title="Delete">
                        🗑️
                    </button>
                </div>
            </div>
        `).join('');
    }

    escapeHtml(unsafe) {
        return unsafe
             .replace(/&/g, "&amp;")
             .replace(/</g, "&lt;")
             .replace(/>/g, "&gt;")
             .replace(/"/g, "&quot;")
             .replace(/'/g, "&#039;");
    }
}

// Initialize the app
const app = new ZenNotes();
// Expose to window for onclick handlers
window.app = app;

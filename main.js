import { VibeKanbanWebCompanion } from 'vibe-kanban-web-companion';
import { format, isPast, startOfDay } from 'date-fns';

// Storage configuration
const STORAGE_KEYS = {
    TODOS: 'todoApp_todos',
    NEXT_ID: 'todoApp_nextId',
    FILTER: 'todoApp_currentFilter'
};

// Storage utility functions - Save operations
function saveTodos() {
    try {
        localStorage.setItem(STORAGE_KEYS.TODOS, JSON.stringify(todos));
    } catch (error) {
        handleStorageError('saveTodos', error);
    }
}

function saveNextId() {
    try {
        localStorage.setItem(STORAGE_KEYS.NEXT_ID, JSON.stringify(nextId));
    } catch (error) {
        handleStorageError('saveNextId', error);
    }
}

function saveFilter() {
    try {
        localStorage.setItem(STORAGE_KEYS.FILTER, JSON.stringify(currentFilter));
    } catch (error) {
        handleStorageError('saveFilter', error);
    }
}

function saveState() {
    saveTodos();
    saveNextId();
    saveFilter();
}

// Storage utility functions - Load operations
function isValidTodo(todo) {
    return todo &&
           typeof todo === 'object' &&
           typeof todo.id === 'number' &&
           typeof todo.text === 'string' &&
           typeof todo.completed === 'boolean' &&
           (todo.dueDate === undefined || typeof todo.dueDate === 'string');
}

function loadTodos() {
    try {
        const stored = localStorage.getItem(STORAGE_KEYS.TODOS);
        if (stored === null) return [];

        const parsed = JSON.parse(stored);
        if (!Array.isArray(parsed)) return [];

        // Validate each todo object
        const validTodos = parsed.filter(isValidTodo);
        return validTodos.length > 0 ? validTodos : [];
    } catch (error) {
        handleStorageError('loadTodos', error);
        return [];
    }
}

function loadNextId() {
    try {
        const stored = localStorage.getItem(STORAGE_KEYS.NEXT_ID);
        if (stored === null) return 1;

        const parsed = JSON.parse(stored);
        return typeof parsed === 'number' && parsed > 0 ? parsed : 1;
    } catch (error) {
        handleStorageError('loadNextId', error);
        return 1;
    }
}

function loadFilter() {
    try {
        const stored = localStorage.getItem(STORAGE_KEYS.FILTER);
        if (stored === null) return 'all';

        const parsed = JSON.parse(stored);
        const validFilters = ['all', 'active', 'completed'];
        return validFilters.includes(parsed) ? parsed : 'all';
    } catch (error) {
        handleStorageError('loadFilter', error);
        return 'all';
    }
}

// Error handling for storage operations
function handleStorageError(operation, error) {
    if (error instanceof QuotaExceededError) {
        console.error(`Storage quota exceeded during ${operation}`);
    } else if (error instanceof SyntaxError) {
        console.error(`Corrupted storage data in ${operation}:`, error.message);
    } else {
        console.error(`Storage error in ${operation}:`, error.message);
    }
}

// Initialize state from storage
function initializeState() {
    todos = loadTodos();
    nextId = loadNextId();
    currentFilter = loadFilter();
}

// Optional: Clear all stored data
function clearAllStorage() {
    try {
        localStorage.removeItem(STORAGE_KEYS.TODOS);
        localStorage.removeItem(STORAGE_KEYS.NEXT_ID);
        localStorage.removeItem(STORAGE_KEYS.FILTER);
    } catch (error) {
        console.error('Error clearing storage:', error);
    }
}

// Todos array (Feature 1)
let todos = [];
let nextId = 1;

// Current filter (Feature 2)
let currentFilter = 'all';

// Current sort option
let sortByDueDate = false;

document.addEventListener('DOMContentLoaded', () => {
    init();
    initVibeKanban();
});

function init() {
    // Load persisted state first
    initializeState();

    // Wire up add button
    const addBtn = document.getElementById('addBtn');
    const todoInput = document.getElementById('todoInput');

    addBtn.addEventListener('click', addTodo);
    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addTodo();
    });

    // Wire up filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => setFilter(btn.dataset.filter));
    });

    // Wire up sort by date button
    const sortBtn = document.getElementById('sortByDateBtn');
    sortBtn.addEventListener('click', toggleSortByDate);

    renderTodos();
}

function initVibeKanban() {
    const companion = new VibeKanbanWebCompanion();
    companion.render(document.body);
}

// Feature 1: Add, toggle, delete todos
function addTodo() {
    const input = document.getElementById('todoInput');
    const dueDateInput = document.getElementById('dueDateInput');
    const text = input.value.trim();

    if (text === '') return;

    const newTodo = {
        id: nextId++,
        text: text,
        completed: false
    };

    // Add optional due date if provided
    if (dueDateInput.value) {
        newTodo.dueDate = dueDateInput.value;
    }

    todos.push(newTodo);

    input.value = '';
    dueDateInput.value = '';
    saveState();
    renderTodos();
}

function toggleTodo(id) {
    const todo = todos.find(t => t.id === id);
    if (todo) {
        todo.completed = !todo.completed;
        saveTodos();
        renderTodos();
    }
}

function deleteTodo(id) {
    todos = todos.filter(t => t.id !== id);
    saveTodos();
    renderTodos();
}

// Feature 3: Sort by due date
function toggleSortByDate() {
    sortByDueDate = !sortByDueDate;
    const sortBtn = document.getElementById('sortByDateBtn');
    sortBtn.classList.toggle('active', sortByDueDate);
    renderTodos();
}

function formatDueDate(dateString) {
    try {
        const date = new Date(dateString);
        return format(date, 'MMM d, yyyy');
    } catch (error) {
        return dateString;
    }
}

function isOverdue(dateString) {
    try {
        const date = new Date(dateString);
        return isPast(startOfDay(date));
    } catch (error) {
        return false;
    }
}

function sortTodosByDate(todosToSort) {
    return [...todosToSort].sort((a, b) => {
        // Todos without due dates go to the end
        if (!a.dueDate && !b.dueDate) return 0;
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;

        // Sort by due date (earliest first)
        return new Date(a.dueDate) - new Date(b.dueDate);
    });
}

// Feature 1: Render todos
function renderTodos() {
    const todoList = document.getElementById('todoList');
    let displayTodos = getFilteredTodos();

    // Apply sorting if enabled
    if (sortByDueDate) {
        displayTodos = sortTodosByDate(displayTodos);
    }

    todoList.innerHTML = '';

    displayTodos.forEach(todo => {
        const li = document.createElement('li');
        li.className = 'todo-item';
        if (todo.completed) li.classList.add('completed');
        if (todo.dueDate && isOverdue(todo.dueDate) && !todo.completed) {
            li.classList.add('overdue');
        }

        let dueDateHtml = '';
        if (todo.dueDate) {
            const formatted = formatDueDate(todo.dueDate);
            const overdue = isOverdue(todo.dueDate) && !todo.completed ? ' (overdue)' : '';
            dueDateHtml = `<span class="due-date">${formatted}${overdue}</span>`;
        }

        li.innerHTML = `
            <input type="checkbox" class="todo-checkbox" ${todo.completed ? 'checked' : ''}>
            <span class="todo-text">${escapeHtml(todo.text)}</span>
            ${dueDateHtml}
            <button class="todo-delete">Delete</button>
        `;

        li.querySelector('.todo-checkbox').addEventListener('change', () => toggleTodo(todo.id));
        li.querySelector('.todo-delete').addEventListener('click', () => deleteTodo(todo.id));

        todoList.appendChild(li);
    });
}

// Feature 2: Filter todos based on current filter
function getFilteredTodos() {
    if (currentFilter === 'active') {
        return todos.filter(t => !t.completed);
    } else if (currentFilter === 'completed') {
        return todos.filter(t => t.completed);
    }
    return todos; // 'all'
}

// Feature 2: Set filter and update UI
function setFilter(filter) {
    currentFilter = filter;
    saveFilter();

    // Update button styling
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.filter === filter) {
            btn.classList.add('active');
        }
    });

    renderTodos();
}

// Utility function to escape HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

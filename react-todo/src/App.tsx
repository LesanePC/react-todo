import { useState, useEffect } from 'react';
import type { Todo, FilterType, Priority, DateFilter } from './types/todo';
import { TodoForm } from './components/TodoForm';
import { TodoList } from './components/TodoList';
import './App.css';

const STORAGE_KEY = 'react-todo';

function App() {
    const [todos, setTodos] = useState<Todo[]>(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : [];
    });
    const [filter, setFilter] = useState<FilterType>('all');
    const [dateFilter, setDateFilter] = useState<DateFilter>('all');
    const [sortBy, setSortBy] = useState<'date' | 'priority' | 'name'>('date');
    
    // Тема с сохранением в localStorage
    const [isLightTheme, setIsLightTheme] = useState(() => {
        const savedTheme = localStorage.getItem('todo-theme');
        if (savedTheme === 'light') {
            document.body.classList.add('light-theme');
            return true;
        }
        return false;
    });

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    }, [todos]);

    // Функция сортировки
    const getSortedTodos = (todosToSort: Todo[]) => {
    return [...todosToSort].sort((a, b) => {
        switch (sortBy) {
            case 'date':
                
                const dateA = a.dueDate ? new Date(a.dueDate).getTime() : 0;
                const dateB = b.dueDate ? new Date(b.dueDate).getTime() : 0;
                return dateA - dateB;
            case 'priority':
                const priorityOrder = { high: 0, medium: 1, low: 2 };
                return priorityOrder[a.priority] - priorityOrder[b.priority];
            case 'name':
                return a.text.localeCompare(b.text);
            default:
                return 0;
        }
    });
};

    const addTodo = (text: string, priority: Priority, dueDate: Date | null) => {
        const newTodo: Todo = {
            id: Date.now().toString(),
            text,
            completed: false,
            priority,
            dueDate,
            createdAt: new Date()
        };
        setTodos([newTodo, ...todos]);
    };

    const toggleTodo = (id: string) => {
        setTodos(todos.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
    };

    const deleteTodo = (id: string) => {
        setTodos(todos.filter(todo => todo.id !== id));
    };

    const editTodo = (id: string, newText: string) => {
        setTodos(todos.map(todo =>
            todo.id === id ? { ...todo, text: newText } : todo
        ));
    };

    const filterByStatus = (todo: Todo) => {
        if (filter === 'active') return !todo.completed;
        if (filter === 'completed') return todo.completed;
        return true;
    };

    const filterByDate = (todo: Todo) => {
        if (!todo.dueDate) return dateFilter === 'all';
        
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        
        const nextWeek = new Date(today);
        nextWeek.setDate(nextWeek.getDate() + 7);
        
        const dueDate = new Date(todo.dueDate);
        dueDate.setHours(0, 0, 0, 0);
        
        switch (dateFilter) {
            case 'today':
                return dueDate.getTime() === today.getTime();
            case 'tomorrow':
                return dueDate.getTime() === tomorrow.getTime();
            case 'week':
                return dueDate >= today && dueDate <= nextWeek;
            default:
                return true;
        }
    };

    const filteredTodos = todos
        .filter(filterByStatus)
        .filter(filterByDate);
    
    const sortedTodos = getSortedTodos(filteredTodos);

    const totalCount = todos.length;
    const activeCount = todos.filter(t => !t.completed).length;
    const completedCount = todos.filter(t => t.completed).length;

    const toggleTheme = () => {
        const newTheme = !isLightTheme;
        setIsLightTheme(newTheme);
        if (newTheme) {
            document.body.classList.add('light-theme');
            localStorage.setItem('todo-theme', 'light');
        } else {
            document.body.classList.remove('light-theme');
            localStorage.setItem('todo-theme', 'dark');
        }
    };

    return (
        <div className={`app ${isLightTheme ? 'light-theme' : ''}`}>
            {/* Боковая панель */}
            <aside className="sidebar">
                <div className="logo-section">
                    <h1>Task Manager</h1>
                    <p>организуй свои задачи</p>
                </div>
                
                <div className="stats-sidebar">
                    <div className="stat-item">
                        <span className="stat-label">Всего</span>
                        <span className="stat-value">{totalCount}</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-label">Активные</span>
                        <span className="stat-value">{activeCount}</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-label">Выполнено</span>
                        <span className="stat-value">{completedCount}</span>
                    </div>
                </div>
                
                <div className="filters-sidebar">
                    <div className="filter-section">
                        <div className="filter-section-title">Статус</div>
                        <div className="filter-buttons-vertical">
                            <button 
                                className={`filter-btn-vertical ${filter === 'all' ? 'active' : ''}`}
                                onClick={() => setFilter('all')}
                            >
                                <span className="filter-icon">📋</span>
                                <span>Все задачи</span>
                                <span className="filter-count">{totalCount}</span>
                            </button>
                            <button 
                                className={`filter-btn-vertical ${filter === 'active' ? 'active' : ''}`}
                                onClick={() => setFilter('active')}
                            >
                                <span className="filter-icon">🔄</span>
                                <span>Активные</span>
                                <span className="filter-count">{activeCount}</span>
                            </button>
                            <button 
                                className={`filter-btn-vertical ${filter === 'completed' ? 'active' : ''}`}
                                onClick={() => setFilter('completed')}
                            >
                                <span className="filter-icon">✅</span>
                                <span>Выполненные</span>
                                <span className="filter-count">{completedCount}</span>
                            </button>
                        </div>
                    </div>
                    
                    <div className="filter-section">
                        <div className="filter-section-title">Дата</div>
                        <div className="filter-buttons-vertical">
                            <button 
                                className={`filter-btn-vertical ${dateFilter === 'all' ? 'active' : ''}`}
                                onClick={() => setDateFilter('all')}
                            >
                                <span className="filter-icon">📅</span>
                                <span>Все даты</span>
                            </button>
                            <button 
                                className={`filter-btn-vertical ${dateFilter === 'today' ? 'active' : ''}`}
                                onClick={() => setDateFilter('today')}
                            >
                                <span className="filter-icon">🌟</span>
                                <span>Сегодня</span>
                            </button>
                            <button 
                                className={`filter-btn-vertical ${dateFilter === 'tomorrow' ? 'active' : ''}`}
                                onClick={() => setDateFilter('tomorrow')}
                            >
                                <span className="filter-icon">⏰</span>
                                <span>Завтра</span>
                            </button>
                            <button 
                                className={`filter-btn-vertical ${dateFilter === 'week' ? 'active' : ''}`}
                                onClick={() => setDateFilter('week')}
                            >
                                <span className="filter-icon">📆</span>
                                <span>Эта неделя</span>
                            </button>
                        </div>
                    </div>
                    
                    {/* НОВЫЙ БЛОК СОРТИРОВКИ */}
                    <div className="filter-section">
                        <div className="filter-section-title">Сортировка</div>
                        <div className="filter-buttons-vertical">
                            <button 
                                className={`filter-btn-vertical ${sortBy === 'date' ? 'active' : ''}`}
                                onClick={() => setSortBy('date')}
                            >
                                <span className="filter-icon">📅</span>
                                <span>По дате</span>
                            </button>
                            <button 
                                className={`filter-btn-vertical ${sortBy === 'priority' ? 'active' : ''}`}
                                onClick={() => setSortBy('priority')}
                            >
                                <span className="filter-icon">⚡</span>
                                <span>По приоритету</span>
                            </button>
                            <button 
                                className={`filter-btn-vertical ${sortBy === 'name' ? 'active' : ''}`}
                                onClick={() => setSortBy('name')}
                            >
                                <span className="filter-icon">🔤</span>
                                <span>По названию</span>
                            </button>
                        </div>
                    </div>
                </div>
                
                <button className="theme-toggle-sidebar" onClick={toggleTheme}>
                    <span>{isLightTheme ? '🌙' : '☀️'}</span>
                    <span>{isLightTheme ? 'Тёмная тема' : 'Светлая тема'}</span>
                </button>
            </aside>
            
            {/* Основной контент */}
            <main className="main-content">
                <div className="form-container">
                    <TodoForm onAdd={addTodo} />
                </div>
                
                <TodoList
                    todos={sortedTodos}
                    onToggle={toggleTodo}
                    onDelete={deleteTodo}
                    onEdit={editTodo}
                />
            </main>
        </div>
    );
}

export default App;
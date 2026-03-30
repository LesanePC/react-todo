import { useState } from 'react';
import type { Todo, Priority } from '../types/todo';

interface TodoItemProps {
    todo: Todo;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
    onEdit: (id: string, newText: string) => void;
}

const priorityColors: Record<Priority, string> = {
    low: '#4caf50',
    medium: '#ffc107',
    high: '#f44336'
};

const priorityLabels: Record<Priority, string> = {
    low: 'Низкий',
    medium: 'Средний',
    high: 'Высокий'
};

export const TodoItem = ({ todo, onToggle, onDelete, onEdit }: TodoItemProps) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(todo.text);

    const handleSave = () => {
        if (editText.trim()) {
            onEdit(todo.id, editText.trim());
            setIsEditing(false);
        }
    };

    const formatDate = (date: Date | null) => {
        if (!date) return null;
        const d = new Date(date);
        return `${d.getDate().toString().padStart(2, '0')}.${(d.getMonth() + 1).toString().padStart(2, '0')}.${d.getFullYear()}`;
    };

    if (isEditing) {
        return (
            <div className="todo-item editing">
                <input
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSave()}
                    autoFocus
                />
                <button onClick={handleSave}>💾</button>
                <button onClick={() => setIsEditing(false)}>✖</button>
            </div>
        );
    }

    return (
        <div className="todo-item" style={{ borderLeftColor: priorityColors[todo.priority] }}>
            <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => onToggle(todo.id)}
            />
            <div className="todo-content">
                <span className={todo.completed ? 'todo-text completed' : 'todo-text'}>
                    {todo.text}
                </span>
                <div className="todo-meta">
                    <span className="priority-badge" style={{ background: priorityColors[todo.priority] }}>
                        {priorityLabels[todo.priority]}
                    </span>
                    {todo.dueDate && (
                        <span className="date-badge">
                            📅 {formatDate(todo.dueDate)}
                        </span>
                    )}
                </div>
            </div>
            <div className="todo-item-actions">
                <button onClick={() => setIsEditing(true)}>✏️</button>
                <button onClick={() => onDelete(todo.id)}>🗑️</button>
            </div>
        </div>
    );
};
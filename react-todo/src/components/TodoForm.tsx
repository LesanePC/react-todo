import { useState } from 'react';
import type { Priority } from '../types/todo';

interface TodoFormProps {
    onAdd: (text: string, priority: Priority, dueDate: Date | null) => void;
}

export const TodoForm = ({ onAdd }: TodoFormProps) => {
    const [text, setText] = useState('');
    const [priority, setPriority] = useState<Priority>('medium');
    const [dueDate, setDueDate] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (text.trim()) {
            onAdd(
                text.trim(),
                priority,
                dueDate ? new Date(dueDate) : null
            );
            setText('');
            setPriority('medium');
            setDueDate('');
        }
    };

    const priorityColors = {
        low: '#4caf50',
        medium: '#ffc107',
        high: '#f44336'
    };

    return (
        <form onSubmit={handleSubmit} className="todo-form">
            <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Добавить задачу..."
            />
            
            <div className="form-row">
                <select 
                    value={priority} 
                    onChange={(e) => setPriority(e.target.value as Priority)}
                    style={{ borderColor: priorityColors[priority] }}
                >
                    <option value="low">🔵 Низкий приоритет</option>
                    <option value="medium">🟡 Средний приоритет</option>
                    <option value="high">🔴 Высокий приоритет</option>
                </select>
                
                <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    placeholder="Дата"
                />
                
                <button type="submit">+ Добавить</button>
            </div>
        </form>
    );
};
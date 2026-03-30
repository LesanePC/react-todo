import type { FilterType, DateFilter } from '../types/todo';

interface TodoFiltersProps {
    currentFilter: FilterType;
    onFilterChange: (filter: FilterType) => void;
    dateFilter: DateFilter;
    onDateFilterChange: (filter: DateFilter) => void;
    activeCount: number;
    completedCount: number;
}

export const TodoFilters = ({
    currentFilter,
    onFilterChange,
    dateFilter,
    onDateFilterChange,
    activeCount,
    completedCount
}: TodoFiltersProps) => {
    const statusFilters: FilterType[] = ['all', 'active', 'completed'];
    const dateFilters: DateFilter[] = ['all', 'today', 'tomorrow', 'week'];

    const getDateLabel = (filter: DateFilter) => {
        switch (filter) {
            case 'today': return 'Сегодня';
            case 'tomorrow': return 'Завтра';
            case 'week': return 'Неделя';
            default: return 'Все даты';
        }
    };

    return (
        <div className="todo-filters">
            <div className="filter-group">
                <span className="filter-label">Статус:</span>
                <div className="filter-buttons">
                    {statusFilters.map(filter => (
                        <button
                            key={filter}
                            className={currentFilter === filter ? 'active' : ''}
                            onClick={() => onFilterChange(filter)}
                        >
                            {filter === 'all' && 'Все'}
                            {filter === 'active' && `Активные (${activeCount})`}
                            {filter === 'completed' && `Выполненные (${completedCount})`}
                        </button>
                    ))}
                </div>
            </div>
            
            <div className="filter-group">
                <span className="filter-label">Дата:</span>
                <div className="filter-buttons">
                    {dateFilters.map(filter => (
                        <button
                            key={filter}
                            className={dateFilter === filter ? 'active' : ''}
                            onClick={() => onDateFilterChange(filter)}
                        >
                            {getDateLabel(filter)}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};
export type Priority = 'low' | 'medium' | 'high';
export type DateFilter = 'today' | 'tomorrow' | 'week' | 'all';

export interface Todo {
    id: string;
    text: string;
    completed: boolean;
    priority: Priority;
    dueDate: Date | null;
    createdAt: Date;
}

export type FilterType = 'all' | 'active' | 'completed';
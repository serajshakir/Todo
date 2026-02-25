import type { KanbanColumn } from './types';

export const mockKanbanData: KanbanColumn[] = [
  {
    id: 'todo',
    title: 'Todo',
    cards: [
      { id: 'todo-1', title: 'Task 1' },
      { id: 'todo-2', title: 'Task 2' }
    ]
  },
  {
    id: 'inprogress',
    title: 'In Progress',
    cards: [
      { id: 'inprogress-1', title: 'Task 3' }
    ]
  },
  {
    id: 'done',
    title: 'Done',
    cards: [
      { id: 'done-1', title: 'Task 4' }
    ]
  }
];

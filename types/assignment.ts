export interface Assignment {
  id: number;
  title: string;
  date: string;
  description: string;
  dueDate: string;
  status: 'Create' | 'On Process' | 'Submitted';
}
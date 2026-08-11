export class CreateTaskDto {
  title: string;
  description?: string;
  status?: 'To Do' | 'Doing' | 'Completed' | 'On Hold';
  priority?: 'Low' | 'Medium' | 'High';
  dueDate?: string;
  member?: string;
}
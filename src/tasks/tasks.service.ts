import { v4 as uuid } from 'uuid';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { TaskPriority, TaskStatus, Task } from './tasks.entity';
import { Injectable, NotFoundException } from '@nestjs/common';
@Injectable()
export class TasksService {
  private tasks: Task[] = [
    {
      id: uuid(),
      title: 'Dandy',
      description: 'Comprar Gorra "LA Mago"',
      status: TaskStatus.in_progress,
      priority: TaskPriority.high,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];
  // GET /tasks
  findAll(): Task[] {
    return this.tasks;
  }
  // GET /tasks/:id
  findOne(id: string): Task {
    const task = this.tasks.find(t => t.id === id);
    if (!task) throw new NotFoundException(`Task with ID ${id} not found`);
    return task;
  }
  // POST /tasks
  create(dto: CreateTaskDto): Task {
    const now = new Date();
    const newTask: Task = {
      id: uuid(),
      title: dto.title,
      description: dto.description ?? '',
      status: dto.status,
      priority: dto.priority,
      createdAt: now,
      updatedAt: now,
    };
    this.tasks.push(newTask);
    return newTask;
  }
  // PUT /tasks/:id (reemplazo completo)
  replace(id: string, dto: CreateTaskDto): Task {
    const index = this.tasks.findIndex(t => t.id === id);
    if (index === -1) throw new NotFoundException(`Task with ID ${id} not found`);
    const updatedTask: Task = {
      id,
      title: dto.title,
      description: dto.description ?? '',
      status: dto.status,
      priority: dto.priority,
      createdAt: this.tasks[index].createdAt,
      updatedAt: new Date(),
    };
    this.tasks[index] = updatedTask;
    return updatedTask;
  }
  // PATCH /tasks/:id (parcial)
  update(id: string, dto: UpdateTaskDto): Task {
    const task = this.findOne(id);
    if (dto.title !== undefined) task.title = dto.title;
    if (dto.description !== undefined) task.description = dto.description;
    if (dto.status !== undefined) task.status = dto.status;
    if (dto.priority !== undefined) task.priority = dto.priority;
    task.updatedAt = new Date();
    return task;
  }
  // DELETE /tasks/:id
  remove(id: string): { message: string } {
    const index = this.tasks.findIndex(t => t.id === id);
    if (index === -1) throw new NotFoundException(`Task with ID ${id} not found`);
    this.tasks.splice(index, 1);
    return { message: `Task with ID ${id} deleted successfully` };
  }
}
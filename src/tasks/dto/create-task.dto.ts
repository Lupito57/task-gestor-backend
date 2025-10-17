import { IsString, IsOptional, IsEnum, IsDateString } from 'class-validator';
import { TaskPriority, TaskStatus } from '../tasks.entity';
export class CreateTaskDto {
  @IsString()
  title: string;
  @IsOptional()
  @IsString()
  description?: string;
  @IsEnum(TaskStatus)
  status: TaskStatus;
  @IsEnum(TaskPriority)
  priority: TaskPriority;
  @IsOptional()
  @IsDateString()
  createdAt?: string;
  @IsOptional()
  @IsDateString()
  updatedAt?: string;
}
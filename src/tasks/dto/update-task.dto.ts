import { IsString, IsOptional, IsEnum, IsDateString } from 'class-validator';
import { TaskPriority, TaskStatus } from '../tasks.entity';
export class UpdateTaskDto {
  @IsOptional()
  @IsString()
  title?: string;
  @IsOptional()
  @IsString()
  description?: string;
  @IsOptional()
  @IsEnum(TaskStatus)
  status?: TaskStatus;
  @IsOptional()
  @IsEnum(TaskPriority)
  priority?: TaskPriority;
  @IsOptional()
  @IsDateString()
  createdAt?: string;
  @IsOptional()
  @IsDateString()
  updatedAt?: string;
}

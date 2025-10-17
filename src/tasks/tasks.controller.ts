import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { Controller, Get, Post, Put, Patch, Delete, Param, Body, NotFoundException, ParseUUIDPipe } from '@nestjs/common';
@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}
  @Get()
  getAllTasks() {
    return this.tasksService.findAll();
  }
  @Get(':id')
  getTaskById(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.tasksService.findOne(id);
  }
  @Post()
  createTask(@Body() createTaskDto: CreateTaskDto) {
    return this.tasksService.create(createTaskDto);
  }
  @Put(':id')
  replaceTask(@Param('id', new ParseUUIDPipe()) id: string, @Body() dto: CreateTaskDto) {
    return this.tasksService.replace(id, dto);
  }
  @Patch(':id')
  updateTask(@Param('id', new ParseUUIDPipe()) id: string, @Body() dto: UpdateTaskDto) {
    return this.tasksService.update(id, dto);
  }
  @Delete(':id')
  deleteTask(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.tasksService.remove(id);
  }
}
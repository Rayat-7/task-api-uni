import { Injectable, NotFoundException } from '@nestjs/common';
import { Task } from './task.entity';
import { TaskRepository } from './task.repository';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TasksService {
  private repo = new TaskRepository();

  findAll(): Task[] {
    return this.repo.findAll();
  }

  findOne(id: number): Task {
    const task = this.repo.findOne(id);
    if (!task) throw new NotFoundException(`Task ${id} not found`);
    return task;
  }

  create(dto: CreateTaskDto): Task {
    return this.repo.create({ id: 0, title: dto.title, completed: false });
  }

  update(id: number, dto: UpdateTaskDto): Task {
    const task = this.repo.update(id, dto);
    if (!task) throw new NotFoundException(`Task ${id} not found`);
    return task;
  }

  remove(id: number): void {
    const success = this.repo.remove(id);
    if (!success) throw new NotFoundException(`Task ${id} not found`);
  }
}

import { Task } from './task.entity';
import * as fs from 'fs';

const FILE_PATH = 'tasks.json';

export class TaskRepository {
  private readFile(): Task[] {
    if (!fs.existsSync(FILE_PATH)) return [];
    return JSON.parse(fs.readFileSync(FILE_PATH, 'utf-8'));
  }

  private writeFile(tasks: Task[]): void {
    fs.writeFileSync(FILE_PATH, JSON.stringify(tasks, null, 2));
  }

  findAll(): Task[] {
    return this.readFile();
  }

  findOne(id: number): Task | undefined {
    return this.readFile().find(t => t.id === id);
  }

  create(task: Task): Task {
    const tasks = this.readFile();
    task.id = tasks.length ? tasks[tasks.length - 1].id + 1 : 1;
    tasks.push(task);
    this.writeFile(tasks);
    return task;
  }

  update(id: number, updated: Partial<Task>): Task | undefined {
    const tasks = this.readFile();
    const index = tasks.findIndex(t => t.id === id);
    if (index === -1) return undefined;
    tasks[index] = { ...tasks[index], ...updated };
    this.writeFile(tasks);
    return tasks[index];
  }

  remove(id: number): boolean {
    const tasks = this.readFile();
    const filtered = tasks.filter(t => t.id !== id);
    if (filtered.length === tasks.length) return false;
    this.writeFile(filtered);
    return true;
  }
}

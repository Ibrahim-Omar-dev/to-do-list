import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todolist',
  standalone:true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todolist.html',
  styleUrls: ['./todolist.scss'], 
})
export class Todolist {
  tasks: string[] = [];
  newTask: string = '';

  addTask() {
    if(this.newTask.trim()) {
      this.tasks.push(this.newTask.trim());
      this.newTask = '';
    }
  }
  removeTask(index: number) {
    this.tasks.splice(index, 1);
  }
}

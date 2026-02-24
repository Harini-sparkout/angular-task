import {  NgClass } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FilterPipe } from '../pipes/filter-pipe';
@Component({
  selector: 'app-todo',
  imports:[FormsModule,FilterPipe,NgClass],
  templateUrl: './todo.html',
  styleUrls: ['./todo.css']
})
export class Todo {

  newTodo: string = '';
  searchText: string = '';
  todos: any[] = [
    { id: 1, title: 'Learn Angular', completed: true },
    { id: 2, title: 'Build Todo App', completed: false }
  ];
 addTodo() {
    if (this.newTodo.trim()) {
      this.todos.push({
        id: Date.now(),
        title: this.newTodo,
        completed: false
      });
      this.newTodo = '';
    }
  }

  toggleTodo(todo: any) {
    todo.completed = !todo.completed;
  }

  deleteTodo(id: number) {
    this.todos = this.todos.filter(todo => todo.id !== id);
  }
}
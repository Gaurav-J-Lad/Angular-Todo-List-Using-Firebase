import { Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { Auth, signOut } from '@angular/fire/auth';
import { TodoServices } from '../../services/todo.services';
import { LoadingService } from '../../core/loading.service';

@Component({
  selector: 'app-todo-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './todo-page.component.html',
  styleUrls: ['./todo-page.component.css'],
})
export class TodoPageComponent implements OnInit {
  private loadingService = inject(LoadingService);
  loading$ = this.loadingService.loading$;
  // service to read / add / update / delete todos from Firebase
  private todoService = inject(TodoServices);

  // FormBuilder helps create reactive forms easily
  private fb = inject(FormBuilder);

  // Router is used to move between pages
  private router = inject(Router);

  // Firebase auth instance (used for logout)
  private auth = inject(Auth);

  // Used to check browser vs server (SSR safety)
  private platformId = inject(PLATFORM_ID);

  // stores all todo items coming from Firebase
  todos: any[] = [];

  // reactive form for adding todo
  todoForm!: FormGroup;

  ngOnInit(): void {
    // create form with two required fields
    this.todoForm = this.fb.group({
      title: ['', Validators.required],
      task: ['', Validators.required],
    });

    // fetch todos only in browser (not on server)
    if (isPlatformBrowser(this.platformId)) {
      this.todoService.fetchTodos().subscribe({
        // save todos into local array
        next: (data) => (this.todos = data),

        // show error if fetch fails
        error: (err) => alert(err.message),
      });
    }
  }

  async addTodo() {
    // stop if form is empty or invalid
    if (this.todoForm.invalid) return;

    // get values from form fields
    const title = this.todoForm.value.title;
    const task = this.todoForm.value.task;

    // add todo to Firebase
    try {
      this.loadingService.show(); // Start loader
      await this.todoService.addTodo(title, task);
      this.todoForm.reset(); // Clear form
    } finally {
      this.loadingService.hide(); // Stop loader
    }
  }

  async changeStatus(todo: any, event: Event) {
    // get selected value from dropdown
    const value = (event.target as HTMLSelectElement).value;

    // convert string to boolean
    const completed = value === 'true';

    // update status in Firebase
    try {
      this.loadingService.show();
      await this.todoService.updateStatus(todo.id, completed);
    } finally {
      this.loadingService.hide();
    }
  }

  async deleteTodo(todo: any) {
    // confirm before deleting
    if (confirm(`Delete "${todo.title}"?`)) {
      try {
        this.loadingService.show();
        await this.todoService.deleteTodo(todo);
      } finally {
        this.loadingService.hide();
      }
    }
  }

  // logout current user from Firebase
  async logout() {
    try {
      this.loadingService.show();
      // end user session
      await signOut(this.auth);

      // redirect to signup / create account page
      this.router.navigate(['/login']);
    } catch (error: any) {
      console.error('Logout failed:', error.message);
    } finally {
      this.loadingService.hide();
    }
  }
}

import { inject, Injectable } from '@angular/core';
import {
  addDoc,
  collection,
  collectionData,
  deleteDoc,
  doc,
  Firestore,
  updateDoc,
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TodoServices {
  firestore = inject(Firestore);

  // Firestore collection reference
  todosCollection = collection(this.firestore, 'todos');

  // Fetch all todos
  fetchTodos(): Observable<any[]> {
    return collectionData(this.todosCollection, { idField: 'id' });
  }

  // Add new todo
  async addTodo(title: string, task: string) {
    if (!title.trim() && !task.trim()) return; // ignore empty
    await addDoc(this.todosCollection, { title, task, completed: false });
  }

  async updateStatus(todoId: string, completed: boolean) {
    // Create reference to a specific todo document
    const todoRef = doc(this.firestore, `todos/${todoId}`);

    // Update only the completed field
    await updateDoc(todoRef, { completed });
  }

  // Delete Tasks
  async deleteTodo(todo: any) {
    const docRef = doc(this.firestore, `todos/${todo.id}`);
    await deleteDoc(docRef);
  }
}

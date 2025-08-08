import { MatSnackBar } from '@angular/material/snack-bar';
import { Injectable } from '@angular/core';

import { Router } from '@angular/router';
import { User } from './Interfaces/User';
import { BehaviorSubject, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private currentUserSubject: BehaviorSubject<User | null>;
  private usersKey = 'users';
  constructor(private router: Router,private snackBar: MatSnackBar) {
    const storedUser = localStorage.getItem('currentUser');
    const currentUser = storedUser ? JSON.parse(storedUser) : null;
    this.currentUserSubject = new BehaviorSubject<User | null>(currentUser);
  }

  getAllUsers() {
    return JSON.parse(localStorage.getItem('users') || '[]');
  }

  addUser(user: User): void {
    const users = this.getAllUsers();
    const maxId =
      users.length > 0
        ? Math.max(...users.map((u: { userId: any }) => u.userId))
        : 0;
    user.userId = maxId + 1;
    const existingUser = users.find((u: any) => u.userName == user.userName);
    if (existingUser) {
      this.snackBar.open('Username already exists!', 'Close', {
        duration: 3000,
        horizontalPosition: 'right',
        verticalPosition: 'top',
      });
    } else {
      users.push(user);
      localStorage.setItem('users', JSON.stringify(users));
      this.snackBar.open('user added successfully!', 'Close', {
        duration: 3000,
        horizontalPosition: 'right',
        verticalPosition: 'top',
      });
      this.router.navigate(['/login']);
    }
  }

  getUserById(id: number) {
    return this.getAllUsers().find((user: User) => user.userId == id);
  }

  login(userName: string, password: string): boolean {
    const users = this.getAllUsers();
    const user = users.find(
      (u: { userName: string; password: string }) =>
        u.userName === userName && u.password === password
    );

    if (user) {
      this.setCurrentUser(user);
      return true; 
    } else {
      alert('Invalid username or password');
      return false; 
    }
  }

  private setCurrentUser(user: User): void {
    localStorage.setItem('currentUser', JSON.stringify(user));
    this.currentUserSubject.next(user);
  }
  getCurrentUser() {
    return this.currentUserSubject.asObservable();
  }

 
  logout(): void {
    localStorage.removeItem('currentUser');
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }

  updateUser(updatedUser: User): Observable<User | null> {
    const users = this.getAllUsers();
    const index = users.findIndex((u: User) => u.userId === updatedUser.userId);
  
    if (index !== -1) {
      users[index] = updatedUser;
      localStorage.setItem(this.usersKey, JSON.stringify(users));
      this.setCurrentUser(updatedUser);
      this.currentUserSubject.next(updatedUser);
  
      this.snackBar.open('User updated successfully!', 'Close', {
        duration: 3000,
        horizontalPosition: 'right',
        verticalPosition: 'top',
      });
  
      return of(updatedUser);
    }
  
    return of(null);
  }
  
}

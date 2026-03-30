import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = 'http://localhost:5002/api/auth';
  private userSubject = new BehaviorSubject<any>(this.getStoredUser());

  constructor(private http: HttpClient, private router: Router) {}

  private getStoredUser() {
    try { const u = localStorage.getItem('user'); return u ? JSON.parse(u) : null; }
    catch { return null; }
  }

  get currentUser() { return this.userSubject.value; }
  get token() { return localStorage.getItem('token'); }
  get isLoggedIn() { return !!localStorage.getItem('token'); }
  get role() { return this.getStoredUser()?.role; }

  register(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, data).pipe(tap((res: any) => this.storeSession(res)));
  }

  login(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, data).pipe(tap((res: any) => this.storeSession(res)));
  }

  private storeSession(res: any) {
    localStorage.setItem('token', res.token);
    localStorage.setItem('user', JSON.stringify(res.user));
    this.userSubject.next(res.user);
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.userSubject.next(null);
    this.router.navigate(['/login']);
  }
}

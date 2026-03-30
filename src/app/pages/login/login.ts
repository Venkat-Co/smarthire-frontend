import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
    <div style="min-height:100vh;display:flex;align-items:center;justify-content:center">
      <div class="card" style="width:380px">
        <h1 style="color:#00d4ff;text-align:center;margin-bottom:8px">⚡ SmartHire</h1>
        <p style="color:#aaa;text-align:center;margin-bottom:24px;font-size:14px">AI-Powered Recruitment</p>
        @if (error) {
          <div class="error-msg">{{error}}</div>
        }
        <div class="form-group"><label>Email</label><input type="email" [(ngModel)]="email" placeholder="your@email.com"/></div>
        <div class="form-group"><label>Password</label><input type="password" [(ngModel)]="password" placeholder="••••••••"/></div>
        <button class="btn-primary" style="width:100%;padding:14px;font-size:16px" (click)="login()" [disabled]="loading">
          {{loading?'Signing in...':'Sign In'}}
        </button>
        <p style="color:#aaa;text-align:center;margin-top:16px;font-size:14px">
          No account? <a routerLink="/register" style="color:#00d4ff">Register here</a>
        </p>
      </div>
    </div>
  `
})
export class LoginComponent {
  email=''; password=''; error=''; loading=false;
  constructor(private auth: AuthService, private router: Router) {}

  login() {
    this.loading=true; this.error='';
    this.auth.login({email:this.email, password:this.password}).subscribe({
      next: () => {
        setTimeout(() => this.router.navigate(['/jobs']), 100);
      },
      error: (err) => { this.error=err.error?.message||'Login failed'; this.loading=false; }
    });
  }
}

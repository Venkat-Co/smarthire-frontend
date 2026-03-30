import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink, CommonModule],
  template: `
    <div style="min-height:100vh;display:flex;align-items:center;justify-content:center">
      <div class="card" style="width:380px">
        <h1 style="color:#00d4ff;text-align:center;margin-bottom:8px">⚡ SmartHire</h1>
        <p style="color:#aaa;text-align:center;margin-bottom:24px;font-size:14px">Create your account</p>
        <div class="error-msg" *ngIf="error">{{error}}</div>
        <div class="form-group"><label>Full Name</label><input type="text" [(ngModel)]="name" placeholder="Your name"/></div>
        <div class="form-group"><label>Email</label><input type="email" [(ngModel)]="email" placeholder="your@email.com"/></div>
        <div class="form-group"><label>Password</label><input type="password" [(ngModel)]="password" placeholder="••••••••"/></div>
        <div class="form-group">
          <label>I am a...</label>
          <select [(ngModel)]="role">
            <option value="candidate">Candidate — looking for jobs</option>
            <option value="recruiter">Recruiter — hiring talent</option>
          </select>
        </div>
        <button class="btn-primary" style="width:100%;padding:14px;font-size:16px" (click)="register()" [disabled]="loading">{{loading?'Creating...':'Create Account'}}</button>
        <p style="color:#aaa;text-align:center;margin-top:16px;font-size:14px">Have account? <a routerLink="/login" style="color:#00d4ff">Sign in</a></p>
      </div>
    </div>
  `
})
export class RegisterComponent {
  name=''; email=''; password=''; role='candidate'; error=''; loading=false;
  constructor(private auth: AuthService, private router: Router) {}
  register() {
    this.loading=true; this.error='';
    this.auth.register({name:this.name,email:this.email,password:this.password,role:this.role}).subscribe({
      next: () => this.router.navigate(['/jobs']),
      error: (err) => { this.error=err.error?.message||'Registration failed'; this.loading=false; }
    });
  }
}

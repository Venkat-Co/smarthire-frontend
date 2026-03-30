import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  template: `
    <nav style="display:flex;justify-content:space-between;align-items:center;padding:14px 32px;background:#1a1a2e;border-bottom:1px solid #0f3460">
      <a routerLink="/jobs" style="color:#00d4ff;font-weight:bold;font-size:22px">⚡ SmartHire</a>
      <div style="display:flex;align-items:center;gap:16px">
        <a routerLink="/jobs" style="color:#aaa;font-size:14px">Browse Jobs</a>
        <span style="background:#0f3460;color:#00d4ff;padding:4px 12px;border-radius:20px;font-size:12px;text-transform:uppercase">{{auth.role}}</span>
        @if (auth.role==='recruiter'||auth.role==='admin') {
          <a routerLink="/create-job" class="btn-primary" style="padding:8px 16px;font-size:13px">+ Post Job</a>
        }
        @if (auth.role==='candidate') {
          <a routerLink="/my-applications" style="color:#aaa;font-size:14px">My Applications</a>
        }
        <span style="color:#aaa;font-size:14px">👤 {{auth.currentUser?.name}}</span>
        <button class="btn-danger" (click)="auth.logout()">Logout</button>
      </div>
    </nav>
  `
})
export class NavbarComponent {
  constructor(public auth: AuthService) {}
}

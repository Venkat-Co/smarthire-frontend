import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Router } from '@angular/router';
import { NavbarComponent } from '../../components/navbar/navbar';
import { ApplicationService } from '../../services/application.service';

@Component({
  selector: 'app-my-applications',
  standalone: true,
  imports: [NavbarComponent, DatePipe],
  template: `
    <app-navbar></app-navbar>
    <div class="container">
      <h2 style="margin-bottom:24px">My Applications</h2>
      @if (loading) {
        <div style="color:#aaa">Loading...</div>
      }
      @if (!loading && applications.length===0) {
        <div style="color:#aaa;text-align:center;padding:40px">
          No applications yet.
          <span style="color:#00d4ff;cursor:pointer" (click)="router.navigate(['/jobs'])"> Browse jobs</span>
        </div>
      }
      @for (app of applications; track app._id) {
        <div class="card" style="margin-bottom:16px">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px">
            <div>
              <h3>{{app.job?.title}}</h3>
              <p style="color:#aaa;font-size:14px">{{app.job?.company}} · {{app.job?.location}}</p>
            </div>
            <div style="text-align:right">
              <div [class]="getScoreClass(app.aiScore)" style="font-size:24px;margin-bottom:4px">
                {{app.aiScore!==null?app.aiScore+'/100':'Scoring...'}}
              </div>
              <span [class]="'badge-'+app.status">{{app.status}}</span>
            </div>
          </div>
          @if (app.aiReasoning) {
            <p style="color:#aaa;font-size:13px;margin:12px 0">{{app.aiReasoning}}</p>
          }
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">
            @for (s of app.aiStrengths; track s) {
              <span style="background:#00c85322;color:#00c853;padding:3px 10px;border-radius:20px;font-size:12px">✅ {{s}}</span>
            }
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">
            @for (w of app.aiWeaknesses; track w) {
              <span style="background:#f0a50022;color:#f0a500;padding:3px 10px;border-radius:20px;font-size:12px">⚠️ {{w}}</span>
            }
          </div>
          <p style="color:#555;font-size:12px;margin-top:12px">Applied {{app.createdAt | date:'mediumDate'}}</p>
        </div>
      }
    </div>
  `
})
export class MyApplicationsComponent implements OnInit {
  applications: any[] = [];
  loading = true;

  constructor(
    private appService: ApplicationService,
    public router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    setTimeout(() => this.loadApplications(), 200);
  }

  loadApplications() {
    this.appService.getMyApplications().subscribe({
      next: (apps) => {
        this.applications = apps;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  getScoreClass(score: number) { return score>=75?'score-high':score>=50?'score-mid':'score-low'; }
}

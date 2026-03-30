import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { NavbarComponent } from '../../components/navbar/navbar';
import { JobService } from '../../services/job.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-job-list',
  standalone: true,
  imports: [NavbarComponent],
  template: `
    <app-navbar></app-navbar>
    <div class="container">
      <div style="display:flex;align-items:center;gap:16px;margin-bottom:24px">
        <h2>Available Jobs</h2>
        <span style="color:#aaa;font-size:14px">{{jobs.length}} open positions</span>
      </div>
      @if (loading) {
        <div style="color:#aaa;padding:20px">Loading jobs...</div>
      }
      @if (!loading && jobs.length === 0) {
        <div style="color:#aaa;text-align:center;padding:60px">No jobs posted yet.</div>
      }
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:20px">
        @for (job of jobs; track job._id) {
          <div class="card" (click)="goToJob(job._id)" style="cursor:pointer">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:12px">
              <div>
                <h3 style="font-size:18px;margin-bottom:4px">{{job.title}}</h3>
                <p style="color:#aaa;font-size:14px">{{job.company}} · {{job.location}}</p>
              </div>
              <span style="background:#00c853;color:white;padding:4px 10px;border-radius:20px;font-size:12px">Active</span>
            </div>
            <p style="color:#aaa;font-size:14px;line-height:1.6;margin-bottom:12px">{{job.description?.slice(0,120)}}...</p>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px">
              @for (s of job.skills; track s) {
                <span style="background:#0f3460;color:#00d4ff;padding:3px 10px;border-radius:20px;font-size:12px">{{s}}</span>
              }
            </div>
            <p style="color:#555;font-size:12px">Posted by {{job.postedBy?.name}}</p>
          </div>
        }
      </div>
    </div>
  `
})
export class JobListComponent implements OnInit {
  jobs: any[] = [];
  loading = true;

  constructor(
    private jobService: JobService,
    public auth: AuthService,
    public router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    setTimeout(() => this.loadJobs(), 200);
  }

  loadJobs() {
    this.jobService.getJobs().subscribe({
      next: (jobs) => {
        this.jobs = jobs;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  goToJob(id: string) { this.router.navigate(['/jobs', id]); }
}

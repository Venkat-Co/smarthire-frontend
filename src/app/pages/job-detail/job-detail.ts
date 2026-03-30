import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NavbarComponent } from '../../components/navbar/navbar';
import { JobService } from '../../services/job.service';
import { ApplicationService } from '../../services/application.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-job-detail',
  standalone: true,
  imports: [FormsModule, NavbarComponent],
  template: `
    <app-navbar></app-navbar>
    <div class="container">
      <button style="background:transparent;color:#aaa;border:none;cursor:pointer;font-size:14px;margin-bottom:16px;padding:0"
        (click)="router.navigate(['/jobs'])">← Back to Jobs</button>
      @if (loading) {
        <div style="color:#aaa;padding:20px">Loading job...</div>
      }
      @if (!loading && job) {
        <div class="card" style="margin-bottom:24px">
          <div style="display:flex;justify-content:space-between;align-items:flex-start">
            <div>
              <h2>{{job.title}}</h2>
              <p style="color:#aaa;margin-top:4px">{{job.company}} · {{job.location}}</p>
            </div>
            @if (auth.role==='recruiter'||auth.role==='admin') {
              <button class="btn-danger" (click)="deleteJob()">Delete</button>
            }
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin:16px 0">
            @for (s of job.skills; track s) {
              <span style="background:#0f3460;color:#00d4ff;padding:3px 10px;border-radius:20px;font-size:12px">{{s}}</span>
            }
          </div>
          <h4 style="color:#aaa;margin-bottom:8px">Description</h4>
          <p style="line-height:1.7;color:#ddd;margin-bottom:16px">{{job.description}}</p>
          <h4 style="color:#aaa;margin-bottom:8px">Requirements</h4>
          <p style="line-height:1.7;color:#ddd">{{job.requirements}}</p>
        </div>

        @if (auth.role==='candidate') {
          <div class="card">
            <h3 style="margin-bottom:16px">Apply for this position</h3>
            @if (applyError) { <div class="error-msg">{{applyError}}</div> }
            @if (applied) {
              <div style="background:#00c85322;border:1px solid #00c853;color:#00c853;padding:12px;border-radius:6px;margin-bottom:16px">
                ✅ Application submitted! AI is scoring your resume...
              </div>
            }
            @if (!applied) {
              <div class="form-group">
                <label>Paste your resume here</label>
                <textarea [(ngModel)]="resumeText" rows="10" placeholder="Paste your full resume text here..."></textarea>
              </div>
              <button class="btn-primary" (click)="apply()" [disabled]="applying" style="width:100%;padding:14px;font-size:16px">
                {{applying?'Submitting...':'🚀 Apply Now — AI will score your resume'}}
              </button>
            }
          </div>
        }

        @if (auth.role==='recruiter'||auth.role==='admin') {
          <div class="card">
            <h3 style="margin-bottom:20px">Candidates — Ranked by AI Score</h3>
            @if (applications.length===0) {
              <div style="color:#aaa">No applications yet.</div>
            }
            @for (app of applications; track app._id; let i = $index) {
              <div style="background:#0f0f1a;border:1px solid #0f3460;border-radius:8px;padding:16px;margin-bottom:12px">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
                  <div>
                    <span style="background:#0f3460;color:#00d4ff;padding:2px 8px;border-radius:4px;font-size:12px;margin-right:8px">#{{i+1}}</span>
                    <strong>{{app.candidate?.name}}</strong>
                    <span style="color:#aaa;font-size:13px;margin-left:8px">{{app.candidate?.email}}</span>
                  </div>
                  <div style="display:flex;align-items:center;gap:12px">
                    <span [class]="getScoreClass(app.aiScore)" style="font-size:20px">
                      {{app.aiScore!==null?app.aiScore+'/100':'Scoring...'}}
                    </span>
                    <select [(ngModel)]="app.status" (change)="updateStatus(app)"
                      style="background:#1a1a2e;border:1px solid #0f3460;color:white;padding:4px 8px;border-radius:6px">
                      <option value="pending">Pending</option>
                      <option value="reviewed">Reviewed</option>
                      <option value="shortlisted">Shortlisted</option>
                      <option value="rejected">Rejected</option>
                    </select>
                  </div>
                </div>
                @if (app.aiReasoning) {
                  <p style="color:#aaa;font-size:13px;margin:8px 0">{{app.aiReasoning}}</p>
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
              </div>
            }
          </div>
        }
      }
    </div>
  `
})
export class JobDetailComponent implements OnInit {
  job: any=null; applications: any[]=[]; resumeText=''; applying=false; applied=false; applyError=''; loading=true;

  constructor(
    private route: ActivatedRoute,
    public router: Router,
    private jobService: JobService,
    private appService: ApplicationService,
    public auth: AuthService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) { this.router.navigate(['/jobs']); return; }
    setTimeout(() => this.loadJob(id), 200);
  }

  loadJob(id: string) {
    this.jobService.getJob(id).subscribe({
      next: (job) => {
        this.job = job;
        this.loading = false;
        this.cdr.detectChanges();
        if (this.auth.role==='recruiter'||this.auth.role==='admin') {
          this.appService.getJobApplications(id).subscribe({
            next: (apps) => { this.applications = apps; this.cdr.detectChanges(); },
            error: () => {}
          });
        }
      },
      error: (err) => { console.error(err); this.loading = false; this.cdr.detectChanges(); }
    });
  }

  apply() {
    if (!this.resumeText.trim()) return;
    this.applying=true; this.applyError='';
    this.appService.apply(this.job._id, this.resumeText).subscribe({
      next: () => { this.applied=true; this.applying=false; this.cdr.detectChanges(); },
      error: (err) => { this.applyError=err.error?.message||'Failed to apply'; this.applying=false; this.cdr.detectChanges(); }
    });
  }

  deleteJob() {
    if (confirm('Delete this job?')) this.jobService.deleteJob(this.job._id).subscribe(()=>this.router.navigate(['/jobs']));
  }

  updateStatus(app: any) { this.appService.updateStatus(app._id, app.status).subscribe(); }
  getScoreClass(score: number) { return score>=75?'score-high':score>=50?'score-mid':'score-low'; }
}

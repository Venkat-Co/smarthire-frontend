import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavbarComponent } from '../../components/navbar/navbar';
import { JobService } from '../../services/job.service';

@Component({
  selector: 'app-create-job',
  standalone: true,
  imports: [FormsModule, NavbarComponent],
  template: `
    <app-navbar></app-navbar>
    <div class="container">
      <h2 style="margin-bottom:24px">Post a New Job</h2>
      <div class="card" style="max-width:700px">
        @if (error) { <div class="error-msg">{{error}}</div> }
        <div class="form-group"><label>Job Title</label><input type="text" [(ngModel)]="form.title" placeholder="e.g. Full Stack Engineer"/></div>
        <div class="form-group"><label>Company</label><input type="text" [(ngModel)]="form.company" placeholder="e.g. TechCorp"/></div>
        <div class="form-group"><label>Location</label><input type="text" [(ngModel)]="form.location" placeholder="e.g. Remote"/></div>
        <div class="form-group"><label>Job Description</label><textarea [(ngModel)]="form.description" rows="5" placeholder="Describe the role..."></textarea></div>
        <div class="form-group"><label>Requirements</label><textarea [(ngModel)]="form.requirements" rows="4" placeholder="List requirements..."></textarea></div>
        <div class="form-group"><label>Required Skills (comma separated)</label><input type="text" [(ngModel)]="skillsInput" placeholder="e.g. React, Node.js, Docker"/></div>
        <button class="btn-primary" (click)="createJob()" [disabled]="loading" style="width:100%;padding:14px;font-size:16px">
          {{loading?'Posting...':'Post Job'}}
        </button>
      </div>
    </div>
  `
})
export class CreateJobComponent {
  form={title:'',company:'',location:'Remote',description:'',requirements:''};
  skillsInput=''; error=''; loading=false;
  constructor(private jobService: JobService, private router: Router) {}
  createJob() {
    this.loading=true; this.error='';
    const skills = this.skillsInput.split(',').map(s=>s.trim()).filter(Boolean);
    this.jobService.createJob({...this.form,skills}).subscribe({
      next: (job) => this.router.navigate(['/jobs',job._id]),
      error: (err) => { this.error=err.error?.message||'Failed'; this.loading=false; }
    });
  }
}

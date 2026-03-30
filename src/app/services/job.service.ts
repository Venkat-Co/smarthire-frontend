import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class JobService {
  private apiUrl = 'http://localhost:5002/api/jobs';
  constructor(private http: HttpClient) {}

  getJobs() {
    return this.http.get<any[]>(this.apiUrl).pipe(
      tap(jobs => console.log('Jobs received:', jobs))
    );
  }

  getJob(id: string) {
    return this.http.get<any>(`${this.apiUrl}/${id}`).pipe(
      tap(job => console.log('Job received:', job))
    );
  }

  createJob(data: any) { return this.http.post<any>(this.apiUrl, data); }
  deleteJob(id: string) { return this.http.delete(`${this.apiUrl}/${id}`); }
}

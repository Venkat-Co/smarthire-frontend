import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ApplicationService {
  private apiUrl = 'http://localhost:5002/api/applications';
  constructor(private http: HttpClient) {}
  apply(jobId: string, resumeText: string) { return this.http.post<any>(`${this.apiUrl}/job/${jobId}`, { resumeText }); }
  getJobApplications(jobId: string) { return this.http.get<any[]>(`${this.apiUrl}/job/${jobId}`); }
  getMyApplications() { return this.http.get<any[]>(`${this.apiUrl}/my`); }
  updateStatus(id: string, status: string) { return this.http.patch(`${this.apiUrl}/${id}/status`, { status }); }
}

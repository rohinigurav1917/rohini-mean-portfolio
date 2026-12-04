import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PortfolioProfile } from '../models/portfolio.model';

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {
  private apiUrl =
    window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
      ? 'http://localhost:5000/api'
      : 'https://rohini-portfolio-api.onrender.com/api'; // Replace with your exact Render URL after deploying backend

  constructor(private http: HttpClient) {}

  getPortfolio(): Observable<PortfolioProfile> {
    return this.http.get<PortfolioProfile>(`${this.apiUrl}/portfolio`);
  }

  sendContactMessage(payload: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }): Observable<any> {
    return this.http.post(`${this.apiUrl}/contact`, payload);
  }
}

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Patientclass } from './patientclass';

@Injectable({
  providedIn: 'root'
})
export class PatientService {
  private apiUrl = 'http://localhost:8000/patient'; // Adjust the base URL as needed

  constructor(private http: HttpClient) { }

  createPatient(patient: Patientclass): Observable<Patientclass> {
    return this.http.post<Patientclass>(`${this.apiUrl}/create/`, patient);
  }

  getPatients(): Observable<Patientclass[]> {
    return this.http.get<Patientclass[]>(`${this.apiUrl}/list/`);
  }

  getPatient(id: number): Observable<Patientclass> {
    return this.http.get<Patientclass>(`${this.apiUrl}/detail/${id}/`);
  }

  updatePatient(id: number, patient: Patientclass): Observable<Patientclass> {
    return this.http.put<Patientclass>(`${this.apiUrl}/update/${id}/`, patient);
  }

  deletePatient(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/delete/${id}/`);
  }
}
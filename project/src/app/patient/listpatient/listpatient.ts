import { Component, OnInit } from '@angular/core';
import { PatientService } from '../patient.service';
import { Patientclass } from '../patientclass';
import { Router } from '@angular/router';

@Component({
  selector: 'app-listpatient',
  standalone: false,
  templateUrl: './listpatient.html',
  styleUrl: './listpatient.css',
})
export class Listpatient implements OnInit {
  patients: Patientclass[] = [];
  loading = false;

  constructor(private patientService: PatientService, private router: Router) {}


  ngOnInit(): void {
    this.loadPatients();
  }

  async loadPatients(): Promise<void> {
    await this.patientService.getPatients().subscribe({
      next: (data) => {
            this.loading = true;

        this.patients = data;
        console.log('Patients loaded:', this.loading && this.patients.length > 0);
        console.log('Patients loaded:', this.patients);
      },
      error: (error) => {
        console.error('Error loading patients:', error);
        alert('Error loading patients. Please try again.');
      },
      complete: () => {
        this.loading = false;
      }
    });
  }

  viewPatient(id: number): void {
    this.router.navigate(['/patient/detail', id]);
  }
  listPatient(): void {
    this.router.navigate(['/patient']);
  }

  editPatient(id: number): void {
    this.router.navigate(['/patient/update', id]);
  }
  navigateToCreate(): void {
    this.router.navigate(['/patient/create']);
  }
  deletePatient(id: number): void {
    if (confirm('Are you sure you want to delete this patient?')) {
      this.patientService.deletePatient(id).subscribe({
        next: () => {
          alert('Patient deleted successfully!');
          this.loadPatients();
        },
        error: (error) => {
          console.error('Error deleting patient:', error);
          alert('Error deleting patient. Please try again.');
        }
      });
    }
  }

}

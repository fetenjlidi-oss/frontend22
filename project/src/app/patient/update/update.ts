import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PatientService } from '../patient.service';
import { Patientclass } from '../patientclass';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-update',
  standalone: false,
  templateUrl: './update.html',
  styleUrl: './update.css'
})
export class Update implements OnInit {
  patientForm!: FormGroup;
  submitted = false;
  loading = false;
  patientId!: number;

  constructor(
    private formBuilder: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private patientService: PatientService
  ) {}

  ngOnInit(): void {
    this.patientId = +this.route.snapshot.paramMap.get('id')!;
    this.initializeForm();
    this.loadPatient();
  }

  initializeForm(): void {
    this.patientForm = this.formBuilder.group({
      password: ['', [Validators.minLength(6)]],
      email: ['', [Validators.required, Validators.email]],
      first_name: ['', [Validators.required, Validators.minLength(2)]],
      last_name: ['', [Validators.required, Validators.minLength(2)]],
      age: ['', [Validators.required, Validators.min(0), Validators.max(150)]],
      weight: ['', [Validators.required, Validators.min(0)]],
      height: ['', [Validators.required, Validators.min(0)]],
      chronic_diseases: ['']
    });
  }

  loadPatient(): void {
    this.loading = true;
    this.patientService.getPatient(this.patientId).subscribe({
      next: (patient) => {
        this.patientForm.patchValue(patient);
      },
      error: (error) => {
        console.error('Error loading patient:', error);
        alert('Error loading patient details. Please try again.');
        this.router.navigate(['/patient']);
      },
      complete: () => {
        this.loading = false;
      }
    });
  }

  get f() {
    return this.patientForm.controls;
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.patientForm.invalid) {
      return;
    }

    this.loading = true;
    this.patientService.updatePatient(this.patientId, this.patientForm.value).subscribe({
      next: (patient) => {
        console.log('Patient updated:', patient);
        alert('Patient updated successfully!');
        this.router.navigate(['/patient']);
      },
      error: (error) => {
        console.error('Error updating patient:', error);
        alert('Error updating patient. Please try again.');
      },
      complete: () => {
        this.loading = false;
      }
    });
  }

  resetForm(): void {
    this.submitted = false;
    this.patientForm.reset();
  }

  goBack(): void {
    this.router.navigate(['/patient']);
  }
}
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { PatientService } from '../patient.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create',
  standalone: false,
  templateUrl: './create.html',
  styleUrl: './create.css',
})
export class Create implements OnInit {
  patientForm!: FormGroup;
  submitted = false;
  loading = false;

  constructor(private formBuilder: FormBuilder, private patientService: PatientService, private router: Router) {}

  ngOnInit(): void {
    this.initializeForm();
  }

  initializeForm(): void {
    this.patientForm = this.formBuilder.group({
      password: ['', [Validators.required, Validators.minLength(6)]],
      email: ['', [Validators.required, Validators.email]],
      first_name: ['', [Validators.required, Validators.minLength(2)]],
      last_name: ['', [Validators.required, Validators.minLength(2)]],
      age: ['', [Validators.required, Validators.min(0), Validators.max(150)]],
      weight: ['', [Validators.required, Validators.min(0)]],
      height: ['', [Validators.required, Validators.min(0)]],
      chronic_diseases: [''],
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
    this.patientService.createPatient(this.patientForm.value).subscribe({
      next: (patient) => {
        console.log('Patient created:', patient);
        alert('Patient created successfully!');
        this.router.navigate(['/patient']);
      },
      error: (error) => {
        console.error('Error creating patient:', error);
        alert('Error creating patient. Please try again.');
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
}

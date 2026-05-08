import { Component, OnInit } from '@angular/core';
import { Patient } from '../../patient/patient';
import { Patientclass } from '../../patient/patientclass';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {

  patientsActifs = 0;
  prisesOubliees: number = 0;
  rdvManques = 0;
  tauxAdhesion = 0;
  patients: Patientclass[] = [];
  constructor(private patientService: Patient) {}
  
  ngOnInit(): void {
    this.patientService.getAllPatient().subscribe(
      (response) => {
        this.patientsActifs = response.length;
        this.patients = response;
        console.log('Patients fetched successfully:!!!!!!!!!!!!!!!!!!!!', response);
      },
    (error) => {
      console.error('Error fetching patients:', error);
    }
  );
  this.patientService.getPatientCount().subscribe(
    (response) => {
      console.log('Patient count response:', response);
      this.patientsActifs = response.count;

    },
    (error) => {
      console.error('Error fetching patient count:', error);
    }
  );
  this.patientService.getPatientSnoozedCount().subscribe(
    (response) => {
      console.log('Snoozed patient count response:', response);
      this.prisesOubliees = response.count; 
    },                                                     
    (error) => {
      console.error('Error fetching snoozed patient count:', error);
    } 
  );

}
}

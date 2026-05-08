import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { PatientService } from '../../patient/patient.service';
import { Patient } from '../../patient/patient';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.html',
  styleUrls: ['./header.css'], 
})
export class Header implements OnInit {

  firstName?: string | null;
  lastName?: string | null;
searchTerm: string = '';
showSearchResults: boolean = false;
  searchResults: any;
  constructor(@Inject(PLATFORM_ID) private platformId: Object ,private patientService:Patient) {}

  ngOnInit(): void {
    this.firstName = this.getCookie('firstName');
    this.lastName = this.getCookie('lastName');
  }

  getCookie(name: string): string | null {
    if (isPlatformBrowser(this.platformId)) {
      const value = `; ${document.cookie}`;
      const parts = value.split(`; ${name}=`);
      if (parts.length === 2) {
        return parts.pop()?.split(';').shift() || null;
      }
    }
    return null;
  }
  searchPatients(): void {
    console.log('Searching for patients with term:', this.searchTerm);
    this.patientService.searchPatients(this.searchTerm).subscribe({
      next: (data) => {
                this.searchResults=data

        console.log('Search results:', data);
        this.showSearchResults=true
      },
      error: (error) => {
        console.error('Error searching patients:', error);
        alert('Error searching patients. Please try again.');
      }
    });
      }
}
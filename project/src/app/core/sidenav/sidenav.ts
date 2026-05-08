import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sidenav',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sidenav.html',
  styleUrls: ['./sidenav.css']
})
export class Sidenav {
  constructor(private router: Router) {

  }

  showPatients = false;
  showRappel = false;
  showUsers = false;

  togglePatients() {
    this.showPatients = !this.showPatients;
    this.showRappel = false;
    this.showUsers = false;
  }
  goToPatients() {
    this.router.navigate(['/patient/']);}
    gotoUsers() {
      this.router.navigate(['/user/list/']);
    }

  toggleRappel() {
    this.showRappel = !this.showRappel;
    this.showPatients = false;
    this.showUsers = false;
  }

  toggleUsers() {
    this.showUsers = !this.showUsers;
    this.showPatients = false;
    this.showRappel = false;
  }
  goToDashboard() {
    this.router.navigate(['/dashboard/']);
  }
}
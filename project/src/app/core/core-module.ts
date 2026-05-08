import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { RouterModule } from '@angular/router'; 
import { Sidenav } from './sidenav/sidenav';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PatientModule } from '../patient/patient.module';
import { SearchModule } from '../search/search-module';



@NgModule({
  declarations: [
    Header,
    Footer
  ],
  imports: [
    CommonModule  ,RouterModule, Sidenav,FormsModule,ReactiveFormsModule,PatientModule,SearchModule
  ],exports:[   
    Header,
    Sidenav,
    Footer]
})
export class CoreModule { }

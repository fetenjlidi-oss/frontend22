import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {path:"auth", loadChildren:()=>import("./auth/auth-module").then(m=>m.AuthModule)},
  {path:"user",loadChildren:()=>import("./user/user-module").then(m=>m.UserModule)},
  {path:'dashboard',loadChildren:()=>import("./dashboard/dashboard-module").then(m=>m.DashboardModule)},
  {path:"patient",loadChildren:()=>import("./patient/patient-routing.module").then(m=>m.PatientRoutingModule)},
{path:"recherche",loadChildren:()=>import("./search/search-routing-module").then(m=>m.SearchRoutingModule)},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

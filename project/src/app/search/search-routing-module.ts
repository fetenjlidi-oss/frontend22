import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Result } from './result/result';

const routes: Routes = [
  {path:'',component:Result}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SearchRoutingModule { }

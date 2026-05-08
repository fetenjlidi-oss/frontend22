import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SearchRoutingModule } from './search-routing-module';
import { Result } from './result/result';


@NgModule({
  declarations: [
    Result
  ],
  imports: [
    CommonModule,
    SearchRoutingModule
  ],exports:[Result]
})
export class SearchModule { }

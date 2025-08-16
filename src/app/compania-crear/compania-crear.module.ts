import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CompaniaCrearPageRoutingModule } from './compania-crear-routing.module';

import { CompaniaCrearPage } from './compania-crear.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CompaniaCrearPageRoutingModule,
    ReactiveFormsModule
  ],
  declarations: [CompaniaCrearPage]
})
export class CompaniaCrearPageModule {}

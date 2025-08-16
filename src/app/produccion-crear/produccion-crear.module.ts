import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ProduccionCrearPageRoutingModule } from './produccion-crear-routing.module';

import { ProduccionCrearPage } from './produccion-crear.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ReactiveFormsModule,
    ProduccionCrearPageRoutingModule
  ],
  declarations: [ProduccionCrearPage]
})
export class ProduccionCrearPageModule {}

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PlataformaCrearPageRoutingModule } from './plataforma-crear-routing.module';

import { PlataformaCrearPage } from './plataforma-crear.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PlataformaCrearPageRoutingModule,
    ReactiveFormsModule
  ],
  declarations: [PlataformaCrearPage]
})
export class PlataformaCrearPageModule {}

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ProduccionListadoPageRoutingModule } from './produccion-listado-routing.module';

import { ProduccionListadoPage } from './produccion-listado.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ProduccionListadoPageRoutingModule
  ],
  declarations: [ProduccionListadoPage]
})
export class ProduccionListadoPageModule {}

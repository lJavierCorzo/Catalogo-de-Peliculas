import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ProduccionDetallePageRoutingModule } from './produccion-detalle-routing.module';

import { ProduccionDetallePage } from './produccion-detalle.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ProduccionDetallePageRoutingModule
  ],
  declarations: [ProduccionDetallePage]
})
export class ProduccionDetallePageModule {}

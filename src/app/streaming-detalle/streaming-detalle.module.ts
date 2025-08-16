import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { StreamingDetallePageRoutingModule } from './streaming-detalle-routing.module';

import { StreamingDetallePage } from './streaming-detalle.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    StreamingDetallePageRoutingModule
  ],
  declarations: [StreamingDetallePage]
})
export class StreamingDetallePageModule {}

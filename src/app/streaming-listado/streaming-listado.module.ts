import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { StreamingListadoPageRoutingModule } from './streaming-listado-routing.module';

import { StreamingListadoPage } from './streaming-listado.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    StreamingListadoPageRoutingModule
  ],
  declarations: [StreamingListadoPage]
})
export class StreamingListadoPageModule {}

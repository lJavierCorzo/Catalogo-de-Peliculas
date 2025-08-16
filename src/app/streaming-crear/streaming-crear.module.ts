import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { StreamingCrearPageRoutingModule } from './streaming-crear-routing.module';

import { StreamingCrearPage } from './streaming-crear.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ReactiveFormsModule,
    StreamingCrearPageRoutingModule
  ],
  declarations: [StreamingCrearPage]
})
export class StreamingCrearPageModule {}

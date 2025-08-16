import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PantallaPageRoutingModule } from './pantalla-routing.module';

import { PantallaPage } from './pantalla.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PantallaPageRoutingModule
  ],
  declarations: [PantallaPage]
})
export class PantallaPageModule {}

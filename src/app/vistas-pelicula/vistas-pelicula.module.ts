import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { VistasPeliculaPageRoutingModule } from './vistas-pelicula-routing.module';

import { VistasPeliculaPage } from './vistas-pelicula.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    VistasPeliculaPageRoutingModule
  ],
  declarations: [VistasPeliculaPage]
})
export class VistasPeliculaPageModule {}

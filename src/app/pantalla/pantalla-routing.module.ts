import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PantallaPage } from './pantalla.page';

const routes: Routes = [
  {
    path: '',
    component: PantallaPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PantallaPageRoutingModule {}

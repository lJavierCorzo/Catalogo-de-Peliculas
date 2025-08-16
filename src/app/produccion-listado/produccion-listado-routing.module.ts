import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ProduccionListadoPage } from './produccion-listado.page';

const routes: Routes = [
  {
    path: '',
    component: ProduccionListadoPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ProduccionListadoPageRoutingModule {}

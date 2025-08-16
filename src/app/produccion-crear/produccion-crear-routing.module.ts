import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ProduccionCrearPage } from './produccion-crear.page';

const routes: Routes = [
  {
    path: '',
    component: ProduccionCrearPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ProduccionCrearPageRoutingModule {}

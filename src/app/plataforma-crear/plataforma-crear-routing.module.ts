import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PlataformaCrearPage } from './plataforma-crear.page';

const routes: Routes = [
  {
    path: '',
    component: PlataformaCrearPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PlataformaCrearPageRoutingModule {}

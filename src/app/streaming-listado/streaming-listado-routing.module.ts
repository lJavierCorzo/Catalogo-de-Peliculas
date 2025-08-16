import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { StreamingListadoPage } from './streaming-listado.page';

const routes: Routes = [
  {
    path: '',
    component: StreamingListadoPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class StreamingListadoPageRoutingModule {}

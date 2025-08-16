import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { StreamingDetallePage } from './streaming-detalle.page';

const routes: Routes = [
  {
    path: '',
    component: StreamingDetallePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class StreamingDetallePageRoutingModule {}

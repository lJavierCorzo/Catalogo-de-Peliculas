import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { StreamingCrearPage } from './streaming-crear.page';

const routes: Routes = [
  {
    path: '',
    component: StreamingCrearPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class StreamingCrearPageRoutingModule {}

import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./tabs/tabs.module').then(m => m.TabsPageModule)
  },
  {
    path: 'streaming-listado',
    loadChildren: () => import('./streaming-listado/streaming-listado.module').then( m => m.StreamingListadoPageModule)
  },
  {
    path: 'compania-detalle/:companiaId',
    loadChildren: () => import('./compania-detalle/compania-detalle.module').then( m => m.CompaniaDetallePageModule)
  },
  {
    path: 'plataforma-detalle/:plataformaId',
    loadChildren: () => import('./plataforma-detalle/plataforma-detalle.module').then( m => m.PlataformaDetallePageModule)
  },
  {
    path: 'streaming-detalle/:peliculaId',
    loadChildren: () => import('./streaming-detalle/streaming-detalle.module').then( m => m.StreamingDetallePageModule)
  },
  {
    path: 'produccion-detalle/:peliculaId',
    loadChildren: () => import('./produccion-detalle/produccion-detalle.module').then( m => m.ProduccionDetallePageModule)
  },
  {
    path: 'compania-listado',
    loadChildren: () => import('./compania-listado/compania-listado.module').then( m => m.CompaniaListadoPageModule)
  },
  {
    path: 'plataforma-listado',
    loadChildren: () => import('./plataforma-listado/plataforma-listado.module').then( m => m.PlataformaListadoPageModule)
  },
  {
    path: 'produccion-listado',
    loadChildren: () => import('./produccion-listado/produccion-listado.module').then( m => m.ProduccionListadoPageModule)
  },
  {
    path: 'plataforma-crear',
    loadChildren: () => import('./plataforma-crear/plataforma-crear.module').then( m => m.PlataformaCrearPageModule)
  },
  {
    path: 'compania-crear',
    loadChildren: () => import('./compania-crear/compania-crear.module').then( m => m.CompaniaCrearPageModule)
  },
  {
    path: 'streaming-crear',
    loadChildren: () => import('./streaming-crear/streaming-crear.module').then( m => m.StreamingCrearPageModule)
  },
  {
    path: 'produccion-crear',
    loadChildren: () => import('./produccion-crear/produccion-crear.module').then( m => m.ProduccionCrearPageModule)
  },
  {
    path: 'pantalla/:peliculaId',
    loadChildren: () => import('./pantalla/pantalla.module').then( m => m.PantallaPageModule)
  },
  {
    path: 'pantalla2/:companiaId',
    loadChildren: () => import('./pantalla2/pantalla2.module').then( m => m.Pantalla2PageModule)
  },
  {
    path: 'vistas-pelicula',
    loadChildren: () => import('./vistas-pelicula/vistas-pelicula.module').then( m => m.VistasPeliculaPageModule)
  }
];
@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}

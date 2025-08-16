import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, LoadingController, ModalController } from '@ionic/angular';
import axios from 'axios';
import { environment } from 'src/environments/environment.prod';

@Component({
  selector: 'app-vistas-pelicula',
  templateUrl: './vistas-pelicula.page.html',
  styleUrls: ['./vistas-pelicula.page.scss'],
})
export class VistasPeliculaPage implements OnInit {
  constructor(
    private loadingCtrl : LoadingController,
    private modalCtrl  :  ModalController,
    private alertCtrl : AlertController,
    private router : Router
  ) { }

  ngOnInit() {
    this.cargarPelicula()
  }

  peliculas:any = [];
  baseUrl:string = environment.proyectoUrl+"pelicula"

  async cargarPelicula() {
    const loading = await this.loadingCtrl.create({
        message : 'Cargando',
        spinner : 'bubbles',
    });
    await loading.present();
    const response = await axios({
        method: 'get',
        url : environment.proyectoUrl+"pelicula",
        withCredentials: true,
        headers: {
            'Accept': 'application/json'
        }
    }).then( (response) => {
        this.peliculas = response.data;
        
    }).catch(function (error) {
        console.log(error);     
    });
    loading.dismiss();
}

async eliminar(id:string) {
  const response = await axios({
  method: 'delete',
  url: this.baseUrl + 's/' + id,
  withCredentials: true,
  headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer 100-token'
  }
  }).then((response) => {
  if (response?.status == 204) {
      this.alertEliminado(id, 'La Pelicula con ID ' + id + ' ha sido eliminada');
  }
  }).catch(function (error) {
  console.log(error);
  });
}

async alertEliminado(id: String, msg = "") {
  const alert = await this.alertCtrl.create({
  header: 'Pelicula',
  subHeader: 'Eliminado',
  message: msg,
  cssClass: 'alert-center',
  buttons: [
      {
      text: 'Continuar',
      role: 'cancel',
      },
      {
      text: 'Salir',
      role: 'confirm',
      handler: () => {
          this.regresar();
      },
      },
  ],
  });

  await alert.present();
}

private regresar() {
  this.router.navigate(['/pelicula']).then(() => {
  window.location.reload();
  });
}

async alertEliminar(id: string) {
  const alert = await this.alertCtrl.create({
  header: 'Pelicula',
  subHeader: 'Eliminar',
  message: '¿Estás seguro de eliminar la Pelicula con ID ' + id + '?',
  cssClass: 'alert-center',
  buttons: [
      {
      text: 'Cancelar',
      role: 'cancel'
      },
      {
      text: 'Confirmar',
      role: 'confirm',
      handler: () => {
          this.eliminar(id);
      }
      }
  ]
  });
  await alert.present();
}

}

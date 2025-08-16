import { Component, OnInit } from '@angular/core';
import { AlertController, InfiniteScrollCustomEvent, LoadingController, ModalController } from '@ionic/angular';
import axios from 'axios';
import { PlataformaCrearPage } from '../plataforma-crear/plataforma-crear.page';
import { environment } from 'src/environments/environment.prod';
import { Router } from '@angular/router';

@Component({
  selector: 'app-plataforma-listado',
  templateUrl: './plataforma-listado.page.html',
  styleUrls: ['./plataforma-listado.page.scss'],
})
export class PlataformaListadoPage implements OnInit {
  constructor(
    private loadingCtrl : LoadingController,
    private modalCtrl : ModalController,
    private alertCtrl : AlertController, 
    private router : Router
  )  {}

  plataformas:any = [];
  baseUrl:string = environment.proyectoUrl +"plataformas"

  ngOnInit() {
    this.cargarPlataformas();
}

async cargarPlataformas(event?: InfiniteScrollCustomEvent) {
  const loading = await this.loadingCtrl.create({
      message : 'Cargando',
      spinner : 'bubbles',
  });
  await loading.present();
  const response = await axios({
      method: 'get',
      url : environment.proyectoUrl + "plataforma",
      withCredentials: true,
      headers: {
          'Accept': 'application/json'
      }
  }).then( (response) => {
      this.plataformas = response.data;
      event?.target.complete();
  }).catch(function (error) {
      console.log(error);     
  });
  loading.dismiss();
}

async new() {
  const paginaModal = await this.modalCtrl.create({
  component: PlataformaCrearPage,
  breakpoints : [0, 0.3, 0.5, 0.95],
  initialBreakpoint: 0.95
  });
  await paginaModal.present();
}

async editar(plataforma_id: string) {

  const paginaModal = await this.modalCtrl.create({
  component: PlataformaCrearPage,
  componentProps: {
      'plataforma_id': plataforma_id
  },
  breakpoints: [0, 0.3, 0.5, 0.95],
  initialBreakpoint: 0.95
  });
  await paginaModal.present();

  paginaModal.onDidDismiss().then((data) => {
      this.cargarPlataformas();
  });
}

async alertEliminar(plataforma_id: string) {
  const alert = await this.alertCtrl.create({
  header: 'Plataforma',
  subHeader: 'Eliminar',
  message: '¿Estás seguro de eliminar la plataforma con id ' + plataforma_id
   + '?',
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
          this.eliminar(plataforma_id);
      }
      }
  ]
  });
  await alert.present();
}

async eliminar(plataforma_id:string) {
  const response = await axios({
  method: 'delete',
  url: this.baseUrl + '/' + plataforma_id,
  withCredentials: true,
  headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer 100-token'
  }
  }).then((response) => {
  if (response?.status == 204) {
      this.alertEliminado(plataforma_id, 'La plataforma con id ' + plataforma_id + ' ha sido eliminado');
  }
  }).catch(function (error) {
  console.log(error);
  });
}

async alertEliminado(plataforma_id: String, msg = "") {
  const alert = await this.alertCtrl.create({
  header: 'Plataforma',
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
  this.router.navigate(['/plataforma-listado']).then(() => {
  window.location.reload();
  });
}
}

import { Component, OnInit } from '@angular/core';
import { AlertController, InfiniteScrollCustomEvent, LoadingController, ModalController } from '@ionic/angular';
import axios from 'axios';
import { CompaniaCrearPage } from '../compania-crear/compania-crear.page';
import { environment } from 'src/environments/environment.prod';
import { Router } from '@angular/router';

@Component({
  selector: 'app-compania-listado',
  templateUrl: './compania-listado.page.html',
  styleUrls: ['./compania-listado.page.scss'],
})
export class CompaniaListadoPage implements OnInit {

  constructor(
    private loadingCtrl : LoadingController,
    private modalCtrl : ModalController,
    private alertCtrl : AlertController, 
    private router : Router
  )  {}

  companias:any = [];
  baseUrl:string = environment.proyectoUrl +"companias"

  ngOnInit() {
    this.cargarCompanias();
}

async cargarCompanias(event?: InfiniteScrollCustomEvent) {
  const loading = await this.loadingCtrl.create({
      message : 'Cargando',
      spinner : 'bubbles',
  });
  await loading.present();
  const response = await axios({
      method: 'get',
      url : environment.proyectoUrl +"compania",
      withCredentials: true,
      headers: {
          'Accept': 'application/json'
      }
  }).then( (response) => {
      this.companias = response.data;
      event?.target.complete();
  }).catch(function (error) {
      console.log(error);     
  });
  loading.dismiss();
}

async new() {
  const paginaModal = await this.modalCtrl.create({
  component: CompaniaCrearPage,
  breakpoints : [0, 0.3, 0.5, 0.95],
  initialBreakpoint: 0.95
  });
  await paginaModal.present();
}

async editar(compania_id: string) {

  const paginaModal = await this.modalCtrl.create({
  component: CompaniaCrearPage,
  componentProps: {
      'compania_id': compania_id
  },
  breakpoints: [0, 0.3, 0.5, 0.95],
  initialBreakpoint: 0.95
  });
  await paginaModal.present();

  paginaModal.onDidDismiss().then((data) => {
      this.cargarCompanias();
  });
}

async alertEliminar(compania_id: string) {
  const alert = await this.alertCtrl.create({
  header: 'Compania',
  subHeader: 'Eliminar',
  message: '¿Estás seguro de eliminar la compania con id ' + compania_id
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
          this.eliminar(compania_id);
      }
      }
  ]
  });
  await alert.present();
}

async eliminar(compania_id:string) {
  const response = await axios({
  method: 'delete',
  url: this.baseUrl + '/' + compania_id,
  withCredentials: true,
  headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer 100-token'
  }
  }).then((response) => {
  if (response?.status == 204) {
      this.alertEliminado(compania_id, 'La compania con id ' + compania_id + ' ha sido eliminado');
  }
  }).catch(function (error) {
  console.log(error);
  });
}

async alertEliminado(compania_id: String, msg = "") {
  const alert = await this.alertCtrl.create({
  header: 'Compania',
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
  this.router.navigate(['/compania-listado']).then(() => {
  window.location.reload();
  });
}
}

import { Component, OnInit } from '@angular/core';
import { InfiniteScrollCustomEvent, LoadingController, ModalController } from '@ionic/angular';
import axios from 'axios';
import { ProduccionCrearPage } from '../produccion-crear/produccion-crear.page';
import { environment } from 'src/environments/environment.prod';

@Component({
  selector: 'app-produccion-listado',
  templateUrl: './produccion-listado.page.html',
  styleUrls: ['./produccion-listado.page.scss'],
})
export class ProduccionListadoPage implements OnInit {
  constructor(
    private loadingCtrl : LoadingController,
    private modalCtrl : ModalController
  )  {}

  producciones:any = [];

  ngOnInit() {
    this.cargarProducciones();
}

async cargarProducciones(event?: InfiniteScrollCustomEvent) {
  const loading = await this.loadingCtrl.create({
      message : 'Cargando',
      spinner : 'bubbles',
  });
  await loading.present();
  const response = await axios({
      method: 'get',
      url : environment.proyectoUrl + "produccion",
      withCredentials: true,
      headers: {
          'Accept': 'application/json'
      }
  }).then( (response) => {
      this.producciones = response.data;
      event?.target.complete();
  }).catch(function (error) {
      console.log(error);     
  });
  loading.dismiss();
}

async new() {
  const paginaModal = await this.modalCtrl.create({
  component: ProduccionCrearPage,
  breakpoints : [0, 0.3, 0.5, 0.95],
  initialBreakpoint: 0.95
  });
  await paginaModal.present();
}
}

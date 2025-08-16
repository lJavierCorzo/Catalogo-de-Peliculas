import { Component, OnInit } from '@angular/core';
import { InfiniteScrollCustomEvent, LoadingController, ModalController } from '@ionic/angular';
import axios from 'axios';
import { StreamingCrearPage } from '../streaming-crear/streaming-crear.page';
import { environment } from 'src/environments/environment.prod';


@Component({
  selector: 'app-streaming-listado',
  templateUrl: './streaming-listado.page.html',
  styleUrls: ['./streaming-listado.page.scss'],
})
export class StreamingListadoPage implements OnInit {

  constructor(
    private loadingCtrl : LoadingController,
    private modalCtrl : ModalController
  )  {}

  streamings:any = [];

  ngOnInit() {
    this.cargarStreamings();
}

async cargarStreamings(event?: InfiniteScrollCustomEvent) {
  const loading = await this.loadingCtrl.create({
      message : 'Cargando',
      spinner : 'bubbles',
  });
  await loading.present();
  const response = await axios({
      method: 'get',
      url : environment.proyectoUrl + "streaming",
      withCredentials: true,
      headers: {
          'Accept': 'application/json'
      }
  }).then( (response) => {
      this.streamings = response.data;
      event?.target.complete();
  }).catch(function (error) {
      console.log(error);     
  });
  loading.dismiss();
}

async new() {
  const paginaModal = await this.modalCtrl.create({
  component: StreamingCrearPage,
  breakpoints : [0, 0.3, 0.5, 0.95],
  initialBreakpoint: 0.95
  });
  await paginaModal.present();
}
}

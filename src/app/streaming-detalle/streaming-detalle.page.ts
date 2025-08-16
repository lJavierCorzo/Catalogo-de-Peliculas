import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LoadingController } from '@ionic/angular';
import axios from 'axios';
import { environment } from 'src/environments/environment.prod';

@Component({
  selector: 'app-streaming-detalle',
  templateUrl: './streaming-detalle.page.html',
  styleUrls: ['./streaming-detalle.page.scss'],
})
export class StreamingDetallePage implements OnInit {

  constructor(
    private route: ActivatedRoute,
    private loading : LoadingController
  ) { }

  streaming: any = null;

  ngOnInit(): void {
    this.cargarStreaming();
  }

  async cargarStreaming() {
    const peliculaId = this.route.snapshot.paramMap.get('peliculaId');
    const loading = await this.loading.create({
      message: 'Cargando',
      spinner: 'bubbles',
    });
    await loading.present();
    const response = await axios({
      method: 'get',
      url : environment.proyectoUrl + "streamings/"+peliculaId,
      withCredentials: true,
      headers: {
        'Accept': 'application/json'
      }
    }).then((response) => {
      this.streaming = response.data;
    }).catch(function (error) {
      console.log(error);
    });
    loading.dismiss();
  }
}

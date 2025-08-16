import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LoadingController } from '@ionic/angular';
import axios from 'axios';
import { environment } from 'src/environments/environment.prod';

@Component({
  selector: 'app-produccion-detalle',
  templateUrl: './produccion-detalle.page.html',
  styleUrls: ['./produccion-detalle.page.scss'],
})
export class ProduccionDetallePage implements OnInit {

  constructor(
    private route: ActivatedRoute,
    private loading : LoadingController
  ) { }

  produccion: any = null;

  ngOnInit(): void {
    this.cargarProduccion();
  }

  async cargarProduccion() {
    const peliculaId = this.route.snapshot.paramMap.get('peliculaId');
    const loading = await this.loading.create({
      message: 'Cargando',
      spinner: 'bubbles',
    });
    await loading.present();
    const response = await axios({
      method: 'get',
      url : environment.proyectoUrl +"produccions/"+peliculaId,
      withCredentials: true,
      headers: {
        'Accept': 'application/json'
      }
    }).then((response) => {
      this.produccion = response.data;
    }).catch(function (error) {
      console.log(error);
    });
    loading.dismiss();
  }
}

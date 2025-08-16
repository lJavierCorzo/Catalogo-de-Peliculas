import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LoadingController } from '@ionic/angular';
import axios from 'axios';
import { environment } from 'src/environments/environment.prod';

@Component({
  selector: 'app-plataforma-detalle',
  templateUrl: './plataforma-detalle.page.html',
  styleUrls: ['./plataforma-detalle.page.scss'],
})
export class PlataformaDetallePage implements OnInit {
  constructor(
    private route: ActivatedRoute,
    private loading : LoadingController
  ) { }

  plataforma: any = null;

  ngOnInit(): void {
    this.cargarPlataforma();
  }

  async cargarPlataforma() {
    const plataformaId = this.route.snapshot.paramMap.get('plataformaId');
    const loading = await this.loading.create({
      message: 'Cargando',
      spinner: 'bubbles',
    });
    await loading.present();
    const response = await axios({
      method: 'get',
      url : environment.proyectoUrl +"plataformas/"+plataformaId,
      withCredentials: true,
      headers: {
        'Accept': 'application/json'
      }
    }).then((response) => {
      this.plataforma = response.data;
    }).catch(function (error) {
      console.log(error);
    });
    loading.dismiss();
  }
}

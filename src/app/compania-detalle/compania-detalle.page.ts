import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LoadingController } from '@ionic/angular';
import axios from 'axios';
import { environment } from 'src/environments/environment.prod';

@Component({
  selector: 'app-compania-detalle',
  templateUrl: './compania-detalle.page.html',
  styleUrls: ['./compania-detalle.page.scss'],
})
export class CompaniaDetallePage implements OnInit {

  constructor(
    private route: ActivatedRoute,
    private loading : LoadingController
  ) { }

  compania: any = null;

  ngOnInit(): void {
    this.cargarCompania();
  }

  async cargarCompania() {
    const companiaId = this.route.snapshot.paramMap.get('companiaId');
    const loading = await this.loading.create({
      message: 'Cargando',
      spinner: 'bubbles',
    });
    await loading.present();
    const response = await axios({
      method: 'get',
      url: environment.proyectoUrl +"companias/"+companiaId,
      withCredentials: true,
      headers: {
        'Accept': 'application/json'
      }
    }).then((response) => {
      this.compania = response.data;
    }).catch(function (error) {
      console.log(error);
    });
    loading.dismiss();
  }

}

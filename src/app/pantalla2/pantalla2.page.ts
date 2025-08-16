import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LoadingController } from '@ionic/angular';
import axios from 'axios';
import { environment } from 'src/environments/environment.prod';

@Component({
  selector: 'app-pantalla2',
  templateUrl: './pantalla2.page.html',
  styleUrls: ['./pantalla2.page.scss'],
})
export class Pantalla2Page implements OnInit {

  public compania: any = null;
  baseUrl: string = environment.proyectoUrl + 'companias';

  constructor(private route: ActivatedRoute, private loadingCtrl: LoadingController) {}

  ngOnInit(): void {
    this.cargarCompania();
  }

  async cargarCompania() {
    const companiaId = this.route.snapshot.paramMap.get('companiaId');
    if (!companiaId) {
      console.error('No se encontró el ID de la compañía en los parámetros de la ruta.');
      return;
    }

    const loading = await this.loadingCtrl.create({
      message: 'Cargando',
      spinner: 'bubbles',
    });
    await loading.present();

    try {
      const response = await axios.get(`${this.baseUrl}/${companiaId}?expand=peliculas`, {
        withCredentials: true,
        headers: { Accept: 'application/json' },
      });
      this.compania = response.data;
    } catch (error) {
      console.error('Error al cargar la compañía:', error);
    } finally {
      loading.dismiss();
    }
  }
  
}

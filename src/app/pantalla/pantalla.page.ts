import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import axios from 'axios';
import { environment } from 'src/environments/environment.prod';

@Component({
  selector: 'app-pantalla',
  templateUrl: './pantalla.page.html',
  styleUrls: ['./pantalla.page.scss'],
})
export class PantallaPage implements OnInit {
  

  constructor(
    private route: ActivatedRoute,
    private router: Router,
  ) {
   }
  
  public pelicula : any = [];
  public compania : any = [];
  public streaming : any = [];


  ngOnInit() {
    this.getDetalles();
    this.getStreaming();
  }

  baseUrl: string = environment.proyectoUrl + "peliculas"
  plataformaUrl: string = environment.proyectoUrl + "plataformas"
  companiaUrl: string = environment.proyectoUrl + "companias"
  streamingUrl: string = environment.proyectoUrl + "streamings"

  async getDetalles() {
    const peliculaId = this.route.snapshot.paramMap.get('peliculaId');
    const response = await axios({
      method: 'get',
      url: this.baseUrl + "/" + peliculaId+"?expand=streaming,compa",
      withCredentials: true,
      headers: {
        'Accept': 'application/json'
      }
    }).then((response) => {
      this.pelicula = response.data;
      console.log(this.pelicula.compa)
    }).catch(function (error) {
      console.log(error);
    });
  }

  async getStreaming() {
    const response = await axios({
        method: 'get',
        url :this.streamingUrl,
        withCredentials: true,
        headers: {
            'Accept': 'application/json'
        }
    }).then( (response) => {
        this.streaming = response.data;
    }).catch(function (error) {
        console.log(error);     
    });
  }

  navigateToPantalla2(companiaId: string) {
    this.router.navigate(['/pantalla2', companiaId]);
  }
}

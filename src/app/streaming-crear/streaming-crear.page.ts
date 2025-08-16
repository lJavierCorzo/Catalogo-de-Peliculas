import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertController, InfiniteScrollCustomEvent, ModalController } from '@ionic/angular';
import axios from 'axios';
import { environment } from 'src/environments/environment.prod';

@Component({
  selector: 'app-streaming-crear',
  templateUrl: './streaming-crear.page.html',
  styleUrls: ['./streaming-crear.page.scss'],
})

export class StreamingCrearPage implements OnInit {

  constructor(
    private formBuilder : FormBuilder,
    private alert : AlertController,
    private modalCtrl: ModalController
) { }

ngOnInit() {
    this.formulario();
    this.cargarPeliculas();
    this.cargarPlataformas();
}

baseUrl:string = environment.proyectoUrl + "streamings"
peliculaUrl:string = environment.proyectoUrl +"pelicula"
peliculas:any = [];
plataformaUrl:string = environment.proyectoUrl +"plataforma"
plataformas:any = [];

public streaming!: FormGroup;

mensajes_validacion:any = {
  'pelicula_id' : [
    {type : 'required' , message : 'Pelicula requerido.'},
],
  'plataforma_id' : [
    {type : 'required' , message : 'Compania requerido.'},
],
}

private formulario() {
  this.streaming = this.formBuilder.group({
    pelicula_id: ['', [Validators.required]],
    plataforma_id: ['', [Validators.required]],
  })
}

async guardarDatos() {
  try {
  const plataforma = this.streaming?.value;
  const response = await axios({
      method: 'post',
      url : this.baseUrl,
      data: plataforma,
      headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer 100-token'
      }
  }).then( (response) => {
      if(response?.status == 201) {
      this.alertGuardado(response.data.nombre, 'La plataforma con nombre ' + response.data.nombre + ' ha sido registrada');
      }
  }).catch( (error) => {
      if(error?.response?.status == 422) {
      this.alertGuardado(plataforma.nombre, error?.response?.data[0]?.message, "Error");
      }     
  });
  } catch(e){
  console.log(e);
  }
}

private async alertGuardado(nombre: String, msg = "",  subMsg= "Guardado") {
  const alert = await this.alert.create({
  header: 'Streaming',
  subHeader: subMsg,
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
          this.modalCtrl.dismiss();
      },
      },
  ],
  });

  await alert.present();
}

public getError(controlName: string) {
  let errors: any[] = [];
  const control = this.streaming.get(controlName);
  if (control?.touched && control?.errors != null) {
  errors = JSON.parse(JSON.stringify(control?.errors));
  }
  return errors;
}

async cargarPeliculas() {
  const response = await axios({
      method: 'get',
      url : this.peliculaUrl,
      withCredentials: true,
      headers: {
          'Accept': 'application/json'
      }
  }).then( (response) => {
      this.peliculas = response.data;
      console.log(this.peliculas)
  }).catch(function (error) {
      console.log(error);     
  });
} 

async cargarPlataformas() {
  const response = await axios({
      method: 'get',
      url : this.plataformaUrl,
      withCredentials: true,
      headers: {
          'Accept': 'application/json'
      }
  }).then( (response) => {
      this.plataformas = response.data;
      console.log(this.plataformas)
  }).catch(function (error) {
      console.log(error);     
  });
} 
}

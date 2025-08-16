import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertController, InfiniteScrollCustomEvent, ModalController } from '@ionic/angular';
import axios from 'axios';
import { environment } from 'src/environments/environment.prod';

@Component({
  selector: 'app-produccion-crear',
  templateUrl: './produccion-crear.page.html',
  styleUrls: ['./produccion-crear.page.scss'],
})
export class ProduccionCrearPage implements OnInit {

  constructor(
    private formBuilder : FormBuilder,
    private alert : AlertController,
    private modalCtrl: ModalController
) { }

ngOnInit() {
  this.cargarPeliculas();
    this.formulario();
    this.cargarCompanias();
}

baseUrl:string = environment.proyectoUrl + "producciones"
peliculaUrl:string = environment.proyectoUrl + "pelicula"
peliculas:any = [];
companiaUrl:string = environment.proyectoUrl + "compania"
companias:any = [];

public produccion!: FormGroup;

mensajes_validacion:any = {
  'pelicula_id' : [
      {type : 'required' , message : 'Pelicula requerido.'},
  ],
  'compania_id' : [
    {type : 'required' , message : 'Compania requerido.'},
],
}

private formulario() {
  this.produccion = this.formBuilder.group({
    pelicula_id: ['', [Validators.required]],
    compania_id: ['', [Validators.required]],
  })
}

async guardarDatos() {
  try {
  const plataforma = this.produccion?.value;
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
      this.alertGuardado(response.data.nombre, 'La produccion con nombre ' + response.data.nombre + ' ha sido registrada');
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
  header: 'Produccion',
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
  const control = this.produccion.get(controlName);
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

async cargarCompanias() {
  const response = await axios({
      method: 'get',
      url : this.companiaUrl,
      withCredentials: true,
      headers: {
          'Accept': 'application/json'
      }
  }).then( (response) => {
      this.companias = response.data;
      console.log(this.companias)
  }).catch(function (error) {
      console.log(error);     
  });
}
}

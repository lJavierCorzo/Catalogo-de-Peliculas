import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertController, ModalController } from '@ionic/angular';
import axios from 'axios';
import { environment } from 'src/environments/environment.prod';

@Component({
  selector: 'app-compania-crear',
  templateUrl: './compania-crear.page.html',
  styleUrls: ['./compania-crear.page.scss'],
})
export class CompaniaCrearPage implements OnInit {

  constructor(
    private formBuilder: FormBuilder,
    private alert: AlertController,
    private modalCtrl: ModalController
  ) { }

  ngOnInit() {
    if (this.compania_id !== undefined) {
      this.getDetalles();
    }
    this.formulario();
  }

  baseUrl: string = environment.proyectoUrl + "companias"

  public compania!: FormGroup;
  @Input() compania_id: string | undefined;
  private editarDatos = [];


  mensajes_validacion: any = {
    'nombre': [
      { type: 'required', message: 'Nombre requerido.' },
    ],
    'fundacion': [
      { type: 'required', message: 'Fecha de fundacion requerida.' },
    ],
    'pais_id': [
      { type: 'required', message: 'Pais requerido.' },
    ],
    'pagina': [
      { type: 'required', message: 'Sitio Web requerido.' },
    ],
    'duenio': [
      { type: 'required', message: 'Duenio requerido.' },
    ],
    'telefono': [
      { type: 'required', message: 'Telefono requerido.' },
    ],
    'direccion': [
      { type: 'required', message: 'Direccion requerida.' },
    ],
  }

  private formulario() {
    this.compania = this.formBuilder.group({
      nombre: ['', [Validators.required]],
      fundacion: ['', [Validators.required]],
      pais_id: ['', [Validators.required]],
      pagina: ['', [Validators.required]],
      duenio: ['', [Validators.required]],
      telefono: ['', [Validators.required]],
      direccion: ['', [Validators.required]],
    })
  }

  private async alertGuardado(nombre: String, msg = "", subMsg = "Guardado") {
    const alert = await this.alert.create({
      header: 'Compania',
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
    const control = this.compania.get(controlName);
    if (control?.touched && control?.errors != null) {
      errors = JSON.parse(JSON.stringify(control?.errors));
    }
    return errors;
  }

  async getDetalles() {
    const response = await axios({
      method: 'get',
      url: this.baseUrl + "/" + this.compania_id,
      withCredentials: true,
      headers: {
        'Accept': 'application/json'
      }
    }).then((response) => {
      this.editarDatos = response.data;
      Object.keys(this.editarDatos).forEach((key: any) => {
        const control = this.compania.get(String(key));
        if (control !== null) {
          control.markAsTouched();
          control.patchValue(this.editarDatos[key]);
        }
      })
    }).catch(function (error) {
      console.log(error);
    });
  }

  async guardarDatos() {
    try {
      const compania = this.compania?.value;
      if (this.compania_id === undefined) {
        const response = await axios({
          method: 'post',
          url: this.baseUrl,
          data: compania,
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer 100-token'
          }
        }).then((response) => {
          if (response?.status == 201) {
            this.alertGuardado(response.data.nombre, 'La compania con nombre ' + response.data.nombre + ' ha sido registrada');
          }
        }).catch((error) => {
          if (error?.response?.status == 422) {
            this.alertGuardado(compania.nombre, error?.response?.data[0]?.message, "Error");
          }
        });
      } else {
        const response = await axios({
          method: 'put',
          url: this.baseUrl + '/' + this.compania_id,
          data: compania,
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer 100-token'
          }
        }).then((response) => {
          if (response?.status == 200) {
            this.alertGuardado(response.data.nombre, 'La compania con nombre ' + response.data.nombre + ' ha sido actualizada');
          }
        }).catch((error) => {
          if (error?.response?.status == 422) {
            this.alertGuardado(compania.nombre, error?.response?.data[0]?.message, "Error");
          }
        });
      }
    } catch (e) {
      console.log(e);
    }
  }
}

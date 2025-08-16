import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertController, ModalController } from '@ionic/angular';
import axios from 'axios';
import { environment } from 'src/environments/environment.prod';

@Component({
  selector: 'app-plataforma-crear',
  templateUrl: './plataforma-crear.page.html',
  styleUrls: ['./plataforma-crear.page.scss'],
})
export class PlataformaCrearPage implements OnInit {

  constructor(
    private formBuilder : FormBuilder,
    private alert : AlertController,
    private modalCtrl: ModalController
) { }

ngOnInit() {
  if (this.plataforma_id !== undefined) {
    this.getDetalles();
  }
    this.formulario();
}

baseUrl:string = environment.proyectoUrl +"plataformas"

public plataforma!: FormGroup;
@Input() plataforma_id: string | undefined;
private editarDatos = [];

mensajes_validacion:any = {
  'nombre' : [
      {type : 'required' , message : 'Nombre requerido.'},
  ],
}

private formulario() {
  this.plataforma = this.formBuilder.group({
  nombre: ['', [Validators.required]],
  })
}

private async alertGuardado(nombre: String, msg = "",  subMsg= "Guardado") {
  const alert = await this.alert.create({
  header: 'Plataforma',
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
  const control = this.plataforma.get(controlName);
  if (control?.touched && control?.errors != null) {
  errors = JSON.parse(JSON.stringify(control?.errors));
  }
  return errors;
}

async getDetalles() {
  const response = await axios({
  method: 'get',
  url: this.baseUrl + "/" + this.plataforma_id,
  withCredentials: true,
  headers: {
      'Accept': 'application/json'
  }
  }).then((response) => {
      this.editarDatos = response.data;
      Object.keys(this.editarDatos).forEach((key: any) => {
          const control = this.plataforma.get(String(key));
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
      const plataforma = this.plataforma?.value;
      if (this.plataforma_id === undefined) {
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
      } else {
          const response = await axios({
          method: 'put',
          url: this.baseUrl + '/' + this.plataforma_id,
          data: plataforma,
          headers: {
              'Content-Type': 'application/json',
              'Authorization': 'Bearer 100-token'
          }
          }).then((response) => {
            if(response?.status == 200) {
              this.alertGuardado(response.data.nombre, 'La plataforma con nombre ' + response.data.nombre + ' ha sido actualizada');
              }
              }).catch((error) => {
                if(error?.response?.status == 422) {
                  this.alertGuardado(plataforma.nombre, error?.response?.data[0]?.message, "Error");
                  }  
          });
      }
  } catch (e) {
      console.log(e);
  }
}
}

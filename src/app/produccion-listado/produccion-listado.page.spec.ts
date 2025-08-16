import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProduccionListadoPage } from './produccion-listado.page';

describe('ProduccionListadoPage', () => {
  let component: ProduccionListadoPage;
  let fixture: ComponentFixture<ProduccionListadoPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ProduccionListadoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

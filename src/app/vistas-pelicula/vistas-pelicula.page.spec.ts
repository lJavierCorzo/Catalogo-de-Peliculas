import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VistasPeliculaPage } from './vistas-pelicula.page';

describe('VistasPeliculaPage', () => {
  let component: VistasPeliculaPage;
  let fixture: ComponentFixture<VistasPeliculaPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(VistasPeliculaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PlataformaCrearPage } from './plataforma-crear.page';

describe('PlataformaCrearPage', () => {
  let component: PlataformaCrearPage;
  let fixture: ComponentFixture<PlataformaCrearPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PlataformaCrearPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

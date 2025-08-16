import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProduccionDetallePage } from './produccion-detalle.page';

describe('ProduccionDetallePage', () => {
  let component: ProduccionDetallePage;
  let fixture: ComponentFixture<ProduccionDetallePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ProduccionDetallePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

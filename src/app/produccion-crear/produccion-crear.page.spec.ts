import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProduccionCrearPage } from './produccion-crear.page';

describe('ProduccionCrearPage', () => {
  let component: ProduccionCrearPage;
  let fixture: ComponentFixture<ProduccionCrearPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ProduccionCrearPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

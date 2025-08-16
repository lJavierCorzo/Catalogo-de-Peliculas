import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CompaniaCrearPage } from './compania-crear.page';

describe('CompaniaCrearPage', () => {
  let component: CompaniaCrearPage;
  let fixture: ComponentFixture<CompaniaCrearPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(CompaniaCrearPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StreamingListadoPage } from './streaming-listado.page';

describe('StreamingListadoPage', () => {
  let component: StreamingListadoPage;
  let fixture: ComponentFixture<StreamingListadoPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(StreamingListadoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

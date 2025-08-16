import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StreamingDetallePage } from './streaming-detalle.page';

describe('StreamingDetallePage', () => {
  let component: StreamingDetallePage;
  let fixture: ComponentFixture<StreamingDetallePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(StreamingDetallePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StreamingCrearPage } from './streaming-crear.page';

describe('StreamingCrearPage', () => {
  let component: StreamingCrearPage;
  let fixture: ComponentFixture<StreamingCrearPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(StreamingCrearPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

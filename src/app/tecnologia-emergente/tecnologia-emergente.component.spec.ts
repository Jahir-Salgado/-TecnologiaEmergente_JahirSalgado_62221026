import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TecnologiaEmergenteComponent } from './tecnologia-emergente.component';

describe('TecnologiaEmergenteComponent', () => {
  let component: TecnologiaEmergenteComponent;
  let fixture: ComponentFixture<TecnologiaEmergenteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TecnologiaEmergenteComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TecnologiaEmergenteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

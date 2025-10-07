import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MensajePri } from './mensaje-pri';

describe('MensajePri', () => {
  let component: MensajePri;
  let fixture: ComponentFixture<MensajePri>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MensajePri]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MensajePri);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

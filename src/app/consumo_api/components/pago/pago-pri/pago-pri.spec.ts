import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PagoPri } from './pago-pri';

describe('PagoPri', () => {
  let component: PagoPri;
  let fixture: ComponentFixture<PagoPri>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PagoPri]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PagoPri);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

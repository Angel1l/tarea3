import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClientesPri } from './clientes-pri';

describe('ClientesPri', () => {
  let component: ClientesPri;
  let fixture: ComponentFixture<ClientesPri>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClientesPri]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClientesPri);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

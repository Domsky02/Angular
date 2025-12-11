import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms'; // Ważne: bo używasz ngModel
import { Router } from '@angular/router';
import { AddPersonComponent } from './add-person'; // Upewnij się, że import pasuje do nazwy pliku
import { PersonService } from '../../person';      // Import serwisu

describe('AddPersonComponent', () => {
  let component: AddPersonComponent;
  let fixture: ComponentFixture<AddPersonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      // Deklarujemy testowany komponent
      declarations: [AddPersonComponent],

      // Importujemy moduły używane w HTML (np. formularze)
      imports: [FormsModule],

      // Dostarczamy atrapy serwisów, żeby nie używać prawdziwego routera/local storage w testach
      providers: [
        {
          provide: Router,
          useValue: { navigate: () => {} } // Atrapa routera
        },
        {
          provide: PersonService,
          useValue: { add: () => {} } // Atrapa serwisu
        }
      ]
    })
      .compileComponents();

    fixture = TestBed.createComponent(AddPersonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { CardTransferAvailableTotalComponent } from './card-transfer-available-total.component';

describe('CardTransferAvailableTotalComponent', () => {
  let component: CardTransferAvailableTotalComponent;
  let fixture: ComponentFixture<CardTransferAvailableTotalComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ CardTransferAvailableTotalComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(CardTransferAvailableTotalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

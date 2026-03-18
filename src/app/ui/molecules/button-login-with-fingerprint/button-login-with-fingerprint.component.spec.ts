import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { ButtonLoginWithFingerprintComponent } from './button-login-with-fingerprint.component';

describe('ButtonLoginWithFingerprintComponent', () => {
  let component: ButtonLoginWithFingerprintComponent;
  let fixture: ComponentFixture<ButtonLoginWithFingerprintComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ButtonLoginWithFingerprintComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(ButtonLoginWithFingerprintComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

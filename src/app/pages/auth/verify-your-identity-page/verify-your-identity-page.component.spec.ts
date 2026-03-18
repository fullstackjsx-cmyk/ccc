import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { VerifyYourIdentityPageComponent } from './verify-your-identity-page.component';

describe('VerifyYourIdentityPageComponent', () => {
  let component: VerifyYourIdentityPageComponent;
  let fixture: ComponentFixture<VerifyYourIdentityPageComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ VerifyYourIdentityPageComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(VerifyYourIdentityPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

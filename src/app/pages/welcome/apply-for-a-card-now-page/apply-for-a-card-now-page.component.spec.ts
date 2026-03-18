import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { ApplyForACardNowPageComponent } from './apply-for-a-card-now-page.component';

describe('ApplyForACardNowPageComponent', () => {
  let component: ApplyForACardNowPageComponent;
  let fixture: ComponentFixture<ApplyForACardNowPageComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ApplyForACardNowPageComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(ApplyForACardNowPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

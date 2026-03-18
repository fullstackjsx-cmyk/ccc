import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { TheseArentYourContactDetailsPageComponent } from './these-arent-your-contact-details-page.component';

describe('TheseArentYourContactDetailsPageComponent', () => {
  let component: TheseArentYourContactDetailsPageComponent;
  let fixture: ComponentFixture<TheseArentYourContactDetailsPageComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ TheseArentYourContactDetailsPageComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(TheseArentYourContactDetailsPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

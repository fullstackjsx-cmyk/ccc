import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { CardUpdateProfileLinkComponent } from './card-update-profile-link.component';

describe('CardUpdateProfileLinkComponent', () => {
  let component: CardUpdateProfileLinkComponent;
  let fixture: ComponentFixture<CardUpdateProfileLinkComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ CardUpdateProfileLinkComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(CardUpdateProfileLinkComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
